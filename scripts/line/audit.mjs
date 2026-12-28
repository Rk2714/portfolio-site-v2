#!/usr/bin/env node
/**
 * Read-only audit script for Yazirusi Official LINE (@914fukjd).
 * Never prints or saves secret token/secret values.
 *
 * Usage:
 *   LINE_CHANNEL_ACCESS_TOKEN=... node scripts/line/audit.mjs [--out path.json]
 */

import fs from "node:fs";
import path from "node:path";

const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
if (!token) {
  console.error("ERROR: LINE_CHANNEL_ACCESS_TOKEN is not set.");
  process.exit(1);
}

const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
const outPath = outIdx >= 0 ? args[outIdx + 1] : null;

async function lineGet(endpoint) {
  const res = await fetch(`https://api.line.me${endpoint}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  return { status: res.status, body };
}

function todayCompactJst() {
  const fmt = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = fmt.formatToParts(new Date());
  const y = parts.find((p) => p.type === "year")?.value;
  const m = parts.find((p) => p.type === "month")?.value;
  const d = parts.find((p) => p.type === "day")?.value;
  return `${y}${m}${d}`;
}

async function main() {
  const dateStr = todayCompactJst();
  const [info, webhook, defaultRichMenu, richMenus, aliases, quota, consumption, followers] =
    await Promise.all([
      lineGet("/v2/bot/info"),
      lineGet("/v2/bot/channel/webhook/endpoint"),
      lineGet("/v2/bot/user/all/richmenu"),
      lineGet("/v2/bot/richmenu/list"),
      lineGet("/v2/bot/richmenu/alias/list"),
      lineGet("/v2/bot/message/quota"),
      lineGet("/v2/bot/message/quota/consumption"),
      lineGet(`/v2/bot/insight/followers?date=${dateStr}`),
    ]);

  const snapshot = {
    checkedAtUtc: new Date().toISOString(),
    dateJst: dateStr,
    secretFormatCheck: process.env.LINE_CHANNEL_SECRET
      ? {
          present: true,
          length: process.env.LINE_CHANNEL_SECRET.length,
          matches32LowerHex: /^[0-9a-f]{32}$/.test(process.env.LINE_CHANNEL_SECRET),
        }
      : { present: false },
    info,
    webhook,
    defaultRichMenu,
    richMenus,
    aliases,
    quota,
    consumption,
    followers,
  };

  if (outPath) {
    fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2), "utf8");
    console.log(`[ok] Saved read-only audit snapshot to ${outPath}`);
  } else {
    console.log(JSON.stringify(snapshot, null, 2));
  }
}

main().catch((err) => {
  console.error("Audit failed:", err.message);
  process.exit(1);
});
