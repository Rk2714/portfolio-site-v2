#!/usr/bin/env node
/**
 * Switch or roll back LINE Messaging API webhook endpoint.
 * Defaults to --dry-run (no remote mutations).
 *
 * Usage:
 *   node scripts/line/set-webhook.mjs --dry-run [--url https://yazirusi.com/api/line/webhook]
 *   LINE_CHANNEL_ACCESS_TOKEN=... node scripts/line/set-webhook.mjs --apply --url https://yazirusi.com/api/line/webhook
 *   LINE_CHANNEL_ACCESS_TOKEN=... node scripts/line/set-webhook.mjs --rollback
 */

const DEFAULT_NEW_URL = "https://yazirusi.com/api/line/webhook";
const LME_ROLLBACK_URL = "https://cb.lmes.jp/line/callback/add/220294";

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const rollback = args.includes("--rollback");
const urlIdx = args.indexOf("--url");
const targetUrl = rollback
  ? LME_ROLLBACK_URL
  : urlIdx >= 0 && args[urlIdx + 1]
    ? args[urlIdx + 1]
    : DEFAULT_NEW_URL;

async function main() {
  let parsed;
  try {
    parsed = new URL(targetUrl);
  } catch {
    console.error(`ERROR: Invalid URL: ${targetUrl}`);
    process.exit(1);
  }

  if (parsed.protocol !== "https:") {
    console.error("ERROR: LINE webhook URL must use HTTPS.");
    process.exit(1);
  }

  const mode = rollback ? "ROLLBACK (to LME)" : apply ? "APPLY" : "DRY-RUN";
  console.log(`[${mode}] Target webhook URL: ${targetUrl}`);

  if (!apply && !rollback) {
    console.log("Dry-run complete. No changes were sent to LINE.");
    return;
  }

  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) {
    console.error("ERROR: LINE_CHANNEL_ACCESS_TOKEN is required for --apply / --rollback.");
    process.exit(1);
  }

  const putRes = await fetch("https://api.line.me/v2/bot/channel/webhook/endpoint", {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ endpoint: targetUrl }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    console.error(`ERROR: Failed to update webhook (${putRes.status}): ${errText}`);
    process.exit(1);
  }
  console.log("[ok] Webhook endpoint updated.");

  const testRes = await fetch("https://api.line.me/v2/bot/channel/webhook/test", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ endpoint: targetUrl }),
  });
  const testBody = await testRes.json().catch(() => ({}));
  console.log("[test]", JSON.stringify(testBody));

  if (!testRes.ok || testBody.success === false) {
    console.error("WARNING: Webhook test did not succeed. Check endpoint logs and LINE_CHANNEL_SECRET.");
    process.exit(2);
  }
}

main().catch((err) => {
  console.error("Webhook script failed:", err.message);
  process.exit(1);
});
