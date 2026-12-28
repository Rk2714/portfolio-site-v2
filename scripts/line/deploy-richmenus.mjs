#!/usr/bin/env node
/**
 * Validate and deploy Yazirusi Official LINE rich menus (main + member).
 * Defaults to --dry-run (reads definitions & JPEG files only; ZERO API writes).
 *
 * Usage:
 *   node scripts/line/deploy-richmenus.mjs --dry-run
 *   LINE_CHANNEL_ACCESS_TOKEN=... node scripts/line/deploy-richmenus.mjs --apply
 *   LINE_CHANNEL_ACCESS_TOKEN=... node scripts/line/deploy-richmenus.mjs --apply --cleanup-old
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../..");
const require = createRequire(import.meta.url);

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const cleanupOld = args.includes("--cleanup-old");

function readJpegDimensions(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    throw new Error("File is not a valid JPEG (missing SOI marker).");
  }
  let offset = 2;
  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) break;
    const marker = buffer[offset + 1];
    offset += 2;
    if (marker === 0xd8 || marker === 0xd9) continue;
    if (offset + 2 > buffer.length) break;
    const segLen = buffer.readUInt16BE(offset);
    if (
      marker === 0xc0 ||
      marker === 0xc1 ||
      marker === 0xc2
    ) {
      const height = buffer.readUInt16BE(offset + 3);
      const width = buffer.readUInt16BE(offset + 5);
      return { width, height };
    }
    offset += segLen;
  }
  throw new Error("Could not parse JPEG SOF dimensions.");
}

function loadRichMenuDefinitions() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "yazirusi-richmenu-"));
  try {
    const tscBin = path.join(repoRoot, "node_modules", ".bin", "tsc");
    execFileSync(
      tscBin,
      [
        "--outDir",
        tmpDir,
        "--rootDir",
        repoRoot,
        "--module",
        "commonjs",
        "--moduleResolution",
        "node",
        "--target",
        "es2022",
        "--esModuleInterop",
        "true",
        "--skipLibCheck",
        "true",
        path.join(repoRoot, "src", "lib", "line", "richmenus.ts"),
      ],
      { cwd: repoRoot, stdio: "inherit" },
    );
    return require(path.join(tmpDir, "src", "lib", "line", "richmenus.js"));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function validateMenu(label, menu, imageRelPath) {
  const imgPath = path.join(repoRoot, imageRelPath);
  if (!fs.existsSync(imgPath)) {
    throw new Error(`[${label}] Missing image file: ${imgPath}`);
  }
  const buf = fs.readFileSync(imgPath);
  const maxBytes = 1_000_000;
  if (buf.length >= maxBytes) {
    throw new Error(`[${label}] Image exceeds 1MB LINE limit: ${buf.length} bytes`);
  }
  const { width, height } = readJpegDimensions(buf);
  if (width !== 2500 || height !== 1686) {
    throw new Error(`[${label}] Expected 2500x1686, got ${width}x${height}`);
  }
  if (menu.size.width !== 2500 || menu.size.height !== 1686) {
    throw new Error(`[${label}] Menu JSON size mismatch: ${JSON.stringify(menu.size)}`);
  }
  if ([...menu.chatBarText].length > 14) {
    throw new Error(`[${label}] chatBarText exceeds 14 chars: ${menu.chatBarText}`);
  }
  for (const area of menu.areas) {
    const { x, y, width: w, height: h } = area.bounds;
    if (x < 0 || y < 0 || w <= 0 || h <= 0 || x + w > 2500 || y + h > 1686) {
      throw new Error(`[${label}] Invalid bounds: ${JSON.stringify(area.bounds)}`);
    }
  }
  const totalArea = menu.areas.reduce((sum, a) => sum + a.bounds.width * a.bounds.height, 0);
  if (totalArea !== 2500 * 1686) {
    throw new Error(`[${label}] Area coverage mismatch: ${totalArea} !== ${2500 * 1686}`);
  }

  console.log(
    `[ok] ${label}: ${width}x${height}, ${buf.length.toLocaleString("en-US")} bytes (< 1MB), ${menu.areas.length} areas, chatBarText="${menu.chatBarText}"`,
  );
  return { imgPath, buf };
}

async function lineJson(method, url, token, body) {
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`${method} ${url} failed (${res.status}): ${text}`);
  }
  return text ? JSON.parse(text) : {};
}

async function uploadRichMenuImage(richMenuId, buf, token) {
  const res = await fetch(`https://api-data.line.me/v2/bot/richmenu/${richMenuId}/content`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "image/jpeg",
    },
    body: buf,
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Image upload failed for ${richMenuId} (${res.status}): ${errText}`);
  }
}

async function upsertAlias(aliasId, richMenuId, token) {
  const listRes = await lineJson("GET", "https://api.line.me/v2/bot/richmenu/alias/list", token);
  const exists = Array.isArray(listRes.aliases)
    ? listRes.aliases.some((a) => a.richMenuAliasId === aliasId)
    : false;
  if (exists) {
    await lineJson("POST", `https://api.line.me/v2/bot/richmenu/alias/${aliasId}`, token, {
      richMenuId,
    });
    console.log(`[ok] Updated alias ${aliasId} -> ${richMenuId}`);
  } else {
    await lineJson("POST", "https://api.line.me/v2/bot/richmenu/alias", token, {
      richMenuAliasId: aliasId,
      richMenuId,
    });
    console.log(`[ok] Created alias ${aliasId} -> ${richMenuId}`);
  }
}

async function main() {
  const defs = loadRichMenuDefinitions();
  const mainAsset = validateMenu("main", defs.MAIN_RICH_MENU, defs.RICH_MENU_IMAGES.main);
  const memberAsset = validateMenu("member", defs.MEMBER_RICH_MENU, defs.RICH_MENU_IMAGES.member);

  if (!apply) {
    console.log("Dry-run complete. Both rich menu definitions and images are valid. ZERO LINE API calls were made.");
    return;
  }

  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) {
    console.error("ERROR: LINE_CHANNEL_ACCESS_TOKEN is required for --apply.");
    process.exit(1);
  }

  const existingList = await lineJson("GET", "https://api.line.me/v2/bot/richmenu/list", token);
  const oldIds = Array.isArray(existingList.richmenus)
    ? existingList.richmenus.map((m) => m.richMenuId)
    : [];

  const mainCreated = await lineJson("POST", "https://api.line.me/v2/bot/richmenu", token, defs.MAIN_RICH_MENU);
  const memberCreated = await lineJson("POST", "https://api.line.me/v2/bot/richmenu", token, defs.MEMBER_RICH_MENU);
  console.log(`[ok] Created main=${mainCreated.richMenuId}, member=${memberCreated.richMenuId}`);

  await uploadRichMenuImage(mainCreated.richMenuId, mainAsset.buf, token);
  await uploadRichMenuImage(memberCreated.richMenuId, memberAsset.buf, token);
  console.log("[ok] Uploaded both rich menu JPEG images.");

  await upsertAlias(defs.RICH_MENU_ALIASES.main, mainCreated.richMenuId, token);
  await upsertAlias(defs.RICH_MENU_ALIASES.member, memberCreated.richMenuId, token);

  await lineJson(
    "POST",
    `https://api.line.me/v2/bot/user/all/richmenu/${mainCreated.richMenuId}`,
    token,
  );
  console.log(`[ok] Set default rich menu to ${mainCreated.richMenuId}`);

  if (cleanupOld && oldIds.length > 0) {
    const newSet = new Set([mainCreated.richMenuId, memberCreated.richMenuId]);
    for (const oldId of oldIds) {
      if (newSet.has(oldId)) continue;
      await lineJson("DELETE", `https://api.line.me/v2/bot/richmenu/${oldId}`, token);
      console.log(`[ok] Deleted old rich menu ${oldId}`);
    }
  }
}

main().catch((err) => {
  console.error("Rich menu deploy script failed:", err.message);
  process.exit(1);
});
