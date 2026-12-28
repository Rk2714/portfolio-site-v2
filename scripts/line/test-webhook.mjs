#!/usr/bin/env node
/**
 * Unit tests for Yazirusi Official LINE modules (signature, config, richmenus, diagnosis, intent).
 * Compiles only the relevant TypeScript files to a temporary directory via local tsc.
 *
 * Usage:
 *   node scripts/line/test-webhook.mjs
 */

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../..");
const require = createRequire(import.meta.url);

function loadCompiledModules() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "yazirusi-line-test-"));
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
        "--resolveJsonModule",
        "true",
        "--esModuleInterop",
        "true",
        "--skipLibCheck",
        "true",
        path.join(repoRoot, "src", "lib", "line", "config.ts"),
        path.join(repoRoot, "src", "lib", "line", "signature.ts"),
        path.join(repoRoot, "src", "lib", "line", "richmenus.ts"),
        path.join(repoRoot, "src", "lib", "line", "diagnosis.ts"),
        path.join(repoRoot, "src", "lib", "line", "gifts.ts"),
        path.join(repoRoot, "src", "lib", "line", "intent.ts"),
        path.join(repoRoot, "src", "lib", "yohaku-check.ts"),
        path.join(repoRoot, "src", "lib", "support-catalog.ts"),
        path.join(repoRoot, "src", "lib", "training-data.ts"),
      ],
      { cwd: repoRoot, stdio: "inherit" },
    );

    const base = path.join(tmpDir, "src", "lib");
    return {
      config: require(path.join(base, "line", "config.js")),
      signature: require(path.join(base, "line", "signature.js")),
      richmenus: require(path.join(base, "line", "richmenus.js")),
      diagnosis: require(path.join(base, "line", "diagnosis.js")),
      gifts: require(path.join(base, "line", "gifts.js")),
      intent: require(path.join(base, "line", "intent.js")),
      yohaku: require(path.join(base, "yohaku-check.js")),
      catalog: require(path.join(base, "support-catalog.js")),
      training: require(path.join(base, "training-data.js")),
    };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function collectStrings(value, out = []) {
  if (typeof value === "string") {
    out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
  } else if (value && typeof value === "object") {
    for (const v of Object.values(value)) collectStrings(v, out);
  }
  return out;
}

const mods = loadCompiledModules();
const results = [];
let failed = 0;

function test(name, fn) {
  try {
    fn();
    results.push(`PASS: ${name}`);
  } catch (err) {
    failed += 1;
    results.push(`FAIL: ${name}\n  -> ${err.message}`);
  }
}

const fixedNow = new Date("2026-12-28T01:23:00Z"); // 2026/12/28 10:23 JST

function withBookingEnv(value, fn) {
  const prev = process.env.LINE_BOOKING_CALENDAR_URL;
  if (value === undefined) {
    delete process.env.LINE_BOOKING_CALENDAR_URL;
  } else {
    process.env.LINE_BOOKING_CALENDAR_URL = value;
  }
  try {
    fn();
  } finally {
    if (prev === undefined) {
      delete process.env.LINE_BOOKING_CALENDAR_URL;
    } else {
      process.env.LINE_BOOKING_CALENDAR_URL = prev;
    }
  }
}

// 1. Signature tests
test("signature verifies valid HMAC-SHA256", () => {
  const secret = "0123456789abcdef0123456789abcdef";
  const body = JSON.stringify({ events: [] });
  const sig = mods.signature.computeLineSignature(body, secret);
  assert.equal(mods.signature.verifyLineSignature(body, sig, secret), true);
});

test("signature rejects tampered body, wrong secret, missing header, length mismatch", () => {
  const secret = "0123456789abcdef0123456789abcdef";
  const body = JSON.stringify({ events: [{ type: "follow" }] });
  const sig = mods.signature.computeLineSignature(body, secret);
  assert.equal(mods.signature.verifyLineSignature(body + " ", sig, secret), false);
  assert.equal(mods.signature.verifyLineSignature(body, sig, "fedcba9876543210fedcba9876543210"), false);
  assert.equal(mods.signature.verifyLineSignature(body, null, secret), false);
  assert.equal(mods.signature.verifyLineSignature(body, "short", secret), false);
  assert.equal(mods.signature.verifyLineSignature(body, sig, ""), false);
});

// 2. Config & calendar env toggle tests
test("buildLineOaMessageUrl returns oaMessage on mobile and lin.ee on desktop", () => {
  const msg = "初回相談を申し込みたいです。";
  const mobileUrl = mods.config.buildLineOaMessageUrl(msg, true);
  assert.ok(mobileUrl.startsWith("https://line.me/R/oaMessage/%40914fukjd/?"));
  assert.ok(mobileUrl.includes(encodeURIComponent(msg)));
  assert.equal(mods.config.buildLineOaMessageUrl(msg, false), mods.config.LINE_ADD_FRIEND_URL);
});

test("getBookingCalendarUrl defaults to 60-min link and respects off/none", () => {
  withBookingEnv(undefined, () => {
    assert.equal(mods.config.getBookingCalendarUrl(), "https://calendar.app.google/pR1qA4hqeMkX8kSj7");
  });
  withBookingEnv("off", () => {
    assert.equal(mods.config.getBookingCalendarUrl(), null);
  });
  withBookingEnv("NONE", () => {
    assert.equal(mods.config.getBookingCalendarUrl(), null);
  });
  withBookingEnv("https://example.com/booking", () => {
    assert.equal(mods.config.getBookingCalendarUrl(), "https://example.com/booking");
  });
  withBookingEnv("http://insecure.example.com", () => {
    assert.equal(mods.config.getBookingCalendarUrl(), null);
  });
});

// 3. Rich menu structure & alias consistency
test("rich menu definitions match 2500x1686 grid, diagnosis button, and switch aliases", () => {
  const { MAIN_RICH_MENU, MEMBER_RICH_MENU, RICH_MENU_ALIASES } = mods.richmenus;
  const mainSwitch = MAIN_RICH_MENU.areas.find((a) => a.action.type === "richmenuswitch");
  const memberSwitch = MEMBER_RICH_MENU.areas.find((a) => a.action.type === "richmenuswitch");
  assert.equal(mainSwitch.action.richMenuAliasId, RICH_MENU_ALIASES.member);
  assert.equal(memberSwitch.action.richMenuAliasId, RICH_MENU_ALIASES.main);
  assert.equal(MAIN_RICH_MENU.areas[1].action.data, "diag=start");
  assert.equal(MAIN_RICH_MENU.areas.length, 6);
  assert.equal(MEMBER_RICH_MENU.areas.length, 4);
  for (const menu of [MAIN_RICH_MENU, MEMBER_RICH_MENU]) {
    const areaSum = menu.areas.reduce((s, a) => s + a.bounds.width * a.bounds.height, 0);
    assert.equal(areaSum, 2500 * 1686);
    assert.ok([...menu.chatBarText].length <= 14);
  }
});

// 4. Follow event
test("follow event returns short reassurance + welcome.jpg Flex card + diag=start + owner notification", () => {
  const res = mods.intent.handleLineEvent(
    { type: "follow", replyToken: "rt", source: { userId: "U123" } },
    fixedNow,
  );
  assert.equal(res.intent, "follow");
  assert.equal(res.replies.length, 2);
  assert.equal(res.replies[0].type, "text");
  assert.equal(res.replies[1].type, "flex");
  assert.equal(res.replies[1].contents.hero.url, "https://yazirusi.com/images/line/cards/welcome.jpg");
  assert.equal(res.replies[1].contents.footer.contents[0].action.data, "diag=start");
  assert.equal(res.replies[1].quickReply.items[0].action.data, "diag=start");
  assert.ok(res.notifyOwner);
  assert.equal(res.notifyOwner.receivedAtJst, "2026/12/28 10:23");
});

// 5. All postbacks
const postbackCases = [
  ["menu=switch_to_member", "menu_switch_member", 0, false],
  ["menu=switch_to_main", "menu_switch_main", 0, false],
  ["menu=initial_consultation", "menu_initial_consultation", 2, false],
  ["menu=pricing", "menu_pricing", 1, false],
  ["menu=business", "menu_business", 2, false],
  ["menu=training", "menu_training", 2, false],
  ["menu=media_info", "menu_media_info", 1, false],
  ["menu=member_schedule", "menu_member_schedule", 2, false],
  ["menu=member_balance", "menu_member_balance", 1, false],
  ["menu=member_question", "menu_member_question", 1, false],
];
for (const [data, expectedIntent, expectedReplyCount, expectNotify] of postbackCases) {
  test(`postback ${data}`, () => {
    const res = mods.intent.handleLineEvent({ type: "postback", postback: { data } }, fixedNow);
    assert.equal(res.intent, expectedIntent);
    assert.equal(res.replies.length, expectedReplyCount);
    assert.equal(Boolean(res.notifyOwner), expectNotify);
  });
}

// 6. Calendar toggle reflected in initial consultation, member schedule, and diagnosis result
test("calendar booking button shown by default and hidden when LINE_BOOKING_CALENDAR_URL=off", () => {
  withBookingEnv(undefined, () => {
    const initStrs = collectStrings(
      mods.intent.handleLineEvent({ type: "postback", postback: { data: "menu=initial_consultation" } }, fixedNow),
    );
    assert.ok(initStrs.some((s) => s.includes("calendar.app.google/pR1qA4hqeMkX8kSj7")));

    const memberStrs = collectStrings(
      mods.intent.handleLineEvent({ type: "postback", postback: { data: "menu=member_schedule" } }, fixedNow),
    );
    assert.ok(memberStrs.some((s) => s.includes("calendar.app.google/pR1qA4hqeMkX8kSj7")));

    const diagStrs = collectStrings(
      mods.intent.handleLineEvent(
        { type: "postback", postback: { data: "diag=done&c=copy&r=biz&g=consult" } },
        fixedNow,
      ),
    );
    assert.ok(diagStrs.some((s) => s.includes("calendar.app.google/pR1qA4hqeMkX8kSj7")));
  });

  withBookingEnv("off", () => {
    const initStrs = collectStrings(
      mods.intent.handleLineEvent({ type: "postback", postback: { data: "menu=initial_consultation" } }, fixedNow),
    );
    assert.equal(initStrs.some((s) => s.includes("calendar.app.google")), false);

    const memberStrs = collectStrings(
      mods.intent.handleLineEvent({ type: "postback", postback: { data: "menu=member_schedule" } }, fixedNow),
    );
    assert.equal(memberStrs.some((s) => s.includes("calendar.app.google")), false);

    const diagStrs = collectStrings(
      mods.intent.handleLineEvent(
        { type: "postback", postback: { data: "diag=done&c=copy&r=biz&g=consult" } },
        fixedNow,
      ),
    );
    assert.equal(diagStrs.some((s) => s.includes("calendar.app.google")), false);
  });
});

// 7. 3-step stateless diagnosis full matrix
const concerns = ["copy", "calendar", "folder", "sprout"];
const roles = ["biz", "personal", "explore"];
const goals = ["consult", "team", "sample"];

test("diagnosis start via postback and keywords", () => {
  for (const event of [
    { type: "postback", postback: { data: "diag=start" } },
    { type: "message", message: { type: "text", text: "診断" } },
    { type: "message", message: { type: "text", text: "お悩み診断" } },
    { type: "message", message: { type: "text", text: "30秒お悩み診断" } },
  ]) {
    const res = mods.intent.handleLineEvent(event, fixedNow);
    assert.equal(res.intent, "diagnosis_start");
    assert.equal(res.replies[0].type, "flex");
    assert.equal(res.notifyOwner, null);
  }
});

for (const c of concerns) {
  test(`diagnosis Q2 for concern=${c}`, () => {
    const res = mods.intent.handleLineEvent(
      { type: "postback", postback: { data: `diag=q2&c=${c}` } },
      fixedNow,
    );
    assert.equal(res.intent, "diagnosis_q2");
    assert.equal(res.notifyOwner, null);
  });
}

for (const r of roles) {
  test(`diagnosis Q3 for role=${r}`, () => {
    const res = mods.intent.handleLineEvent(
      { type: "postback", postback: { data: `diag=q3&c=copy&r=${r}` } },
      fixedNow,
    );
    assert.equal(res.intent, "diagnosis_q3");
    assert.equal(res.notifyOwner, null);
  });
}

for (const c of concerns) {
  for (const g of goals) {
    test(`diagnosis done c=${c} g=${g}`, () => {
      const res = mods.intent.handleLineEvent(
        { type: "postback", postback: { data: `diag=done&c=${c}&r=biz&g=${g}` }, source: { userId: "Udiag" } },
        fixedNow,
      );
      const expectedIntent = g === "sample" ? "diagnosis_complete_sample" : "diagnosis_complete_lead";
      assert.equal(res.intent, expectedIntent);
      assert.equal(res.replies.length, 2);
      assert.ok(res.notifyOwner);
      assert.ok(
        res.notifyOwner.subject.includes(g === "sample" ? "診断閲覧" : "診断完了"),
      );
      assert.ok(res.notifyOwner.replyDraft.length > 0);
    });
  }
}

// 8. Legacy LME rich menu backward compatibility (all 10 buttons)
const legacyCases = [
  ["action=rich_menu&type=postback&fromRichMenuId=758706&action_id=21962981", "menu_initial_consultation", "main"],
  ["action=rich_menu&type=postback&fromRichMenuId=758706&action_id=21962983", "menu_pricing", "main"],
  ["action=rich_menu&type=postback&fromRichMenuId=758706&action_id=21962985", "menu_training", "main"],
  ["action=rich_menu&type=postback&fromRichMenuId=758706&action_id=21962989&switch_richmenu=1&richmenuItem=4295213", "menu_member_schedule", "member"],
  ["action=rich_menu&type=postback&fromRichMenuId=758706&action_id=21962991", "diagnosis_start", "main"],
  ["action=rich_menu&type=postback&fromRichMenuId=758706&action_id=21962993", "menu_media_info", "main"],
  ["action=rich_menu&type=postback&fromRichMenuId=758708&action_id=21406617", "menu_member_schedule", "member"],
  ["action=rich_menu&type=postback&fromRichMenuId=758708&action_id=21406627", "menu_member_balance", "member"],
  ["action=rich_menu&type=postback&fromRichMenuId=758708&action_id=21406640", "menu_member_question", "member"],
  ["action=rich_menu&type=postback&fromRichMenuId=758708&action_id=21406656&switch_richmenu=1&richmenuItem=4248893", "menu_media_info", "main"],
];
for (const [data, expectedIntent, expectedUpgrade] of legacyCases) {
  test(`legacy LME button maps cleanly -> ${expectedIntent}`, () => {
    const res = mods.intent.handleLineEvent({ type: "postback", postback: { data } }, fixedNow);
    assert.equal(res.intent, expectedIntent);
    assert.equal(res.upgradeLegacyMenu, expectedUpgrade);
    assert.ok(res.replies.length >= 1);
  });
}

// 9. All 12 pricing viewer selections
for (const audience of ["個人・事業所", "法人・事業所"]) {
  for (const product of mods.catalog.SUPPORT_PRODUCTS) {
    const serviceName = mods.catalog.SUPPORT_SERVICES[product.service].name;
    const text = `有料プランについて相談したいです。\n${audience}での利用を希望します。\n${serviceName} ${product.minutes}分 × ${product.pack}回（${product.price.toLocaleString("ja-JP")}円・税込）\n対応内容と日程を相談させてください。`;
    test(`pricing inquiry ${audience} ${product.id}`, () => {
      const res = mods.intent.handleLineEvent(
        { type: "message", message: { type: "text", text }, source: { userId: "U1" } },
        fixedNow,
      );
      assert.equal(res.intent, "pricing_inquiry");
      assert.equal(res.replies.length, 1);
      assert.ok(res.replies[0].text.includes("確定していません"));
      assert.ok(res.notifyOwner);
      assert.equal(res.notifyOwner.receivedText, text);
    });
  }
}

// 10. Training offers (2 plans)
for (const offer of mods.training.TRAINING_OFFERS) {
  const text = `AI・PC研修について相談したいです。\n${offer.name} ${offer.minutes}分・2〜5名（1組 ${offer.price.toLocaleString("ja-JP")}円・税込）を希望します。\n参加人数：3名`;
  test(`training inquiry ${offer.id}`, () => {
    const res = mods.intent.handleLineEvent(
      { type: "message", message: { type: "text", text } },
      fixedNow,
    );
    assert.equal(res.intent, "training_inquiry");
    assert.equal(res.replies.length, 2);
    assert.ok(res.notifyOwner);
  });
}

// 11. Business accompaniment, existing customer, booking choice guard, initial consultation
test("business accompaniment prefill routes cleanly", () => {
  const res = mods.intent.handleLineEvent(
    { type: "message", message: { type: "text", text: mods.config.LINE_PREFILL_MESSAGES.businessAccompaniment } },
    fixedNow,
  );
  assert.equal(res.intent, "business_inquiry");
  assert.ok(res.notifyOwner);
});

test("existing customer prefill routes cleanly and keeps existing terms", () => {
  const res = mods.intent.handleLineEvent(
    { type: "message", message: { type: "text", text: mods.config.LINE_PREFILL_MESSAGES.existingCustomer } },
    fixedNow,
  );
  assert.equal(res.intent, "existing_customer_inquiry");
  assert.ok(res.replies[0].text.includes("新しく購入し直す必要はありません"));
  assert.ok(res.notifyOwner);
});

test("single-word '予約' returns 2-option guard card (first-time vs existing customer)", () => {
  const res = mods.intent.handleLineEvent(
    { type: "message", message: { type: "text", text: "予約" } },
    fixedNow,
  );
  assert.equal(res.intent, "booking_choice");
  assert.equal(res.replies.length, 1);
  assert.equal(res.replies[0].type, "flex");
  const strs = collectStrings(res.replies[0]);
  assert.ok(strs.includes("menu=initial_consultation"));
  assert.ok(strs.includes("menu=member_schedule"));
  assert.ok(res.notifyOwner);
});

test("initial consultation prefill routes to initial consultation (60min 5,000 JPY)", () => {
  for (const text of [mods.config.LINE_PREFILL_MESSAGES.initialConsultation, "初回相談"]) {
    const res = mods.intent.handleLineEvent(
      { type: "message", message: { type: "text", text } },
      fixedNow,
    );
    assert.equal(res.intent, "initial_consultation_inquiry");
    assert.ok(res.replies[0].text.includes("60分・5,000円"));
    assert.ok(res.notifyOwner);
  }
});

// 12. Cancel / reschedule priority
for (const word of ["予約をキャンセルしたいです", "日程変更をお願いできますか", "明日の予約変更", "取消したい"]) {
  test(`cancel/reschedule priority: ${word}`, () => {
    const res = mods.intent.handleLineEvent(
      { type: "message", message: { type: "text", text: word } },
      fixedNow,
    );
    assert.equal(res.intent, "schedule_change_or_cancel");
    assert.ok(res.replies[0].text.includes("変更や取消は完了していません"));
    assert.equal(res.notifyOwner.priority, "high");
  });
}

// 13. Browse-only keywords do not spam owner notifications
test("pricing, radio, and case browse keywords reply without notifying owner", () => {
  for (const text of ["料金", "メニュー", "プラン"]) {
    const res = mods.intent.handleLineEvent({ type: "message", message: { type: "text", text } }, fixedNow);
    assert.equal(res.intent, "pricing_browse");
    assert.equal(res.notifyOwner, null);
    assert.equal(res.replies[0].type, "flex");
  }
  for (const text of ["ラジオ", "fm21", "FM21", "事例"]) {
    const res = mods.intent.handleLineEvent({ type: "message", message: { type: "text", text } }, fixedNow);
    assert.equal(res.intent, "radio_browse");
    assert.equal(res.notifyOwner, null);
  }
});

// 14. Free text sends zero auto-replies and notifies owner (including shift keyword inside normal sentence)
test("free text (including broad 'AI' and 'シフト' in sentences) sends zero auto-replies and notifies owner", () => {
  for (const text of [
    "来週火曜の14時はいかがでしょうか？",
    "AIのことでちょっと聞きたいことがあります",
    "来週のシフト作成で相談したいことがあります",
    "ありがとうございました！",
  ]) {
    const res = mods.intent.handleLineEvent(
      { type: "message", message: { type: "text", text }, source: { userId: "U999" } },
      fixedNow,
    );
    assert.equal(res.intent, "free_text");
    assert.equal(res.replies.length, 0);
    assert.ok(res.notifyOwner);
    assert.equal(res.notifyOwner.receivedText, text);
  }
});

// 14b. Gift catalog & delivery postbacks and keywords
test("gift catalog postback and keywords return 3-item carousel without notifying owner", () => {
  for (const event of [
    { type: "postback", postback: { data: "gift=catalog" } },
    { type: "message", message: { type: "text", text: "お土産" } },
    { type: "message", message: { type: "text", text: "特典" } },
    { type: "message", message: { type: "text", text: "無料ガイド（お土産）を見たいです" } },
    { type: "message", message: { type: "text", text: mods.config.LINE_PREFILL_MESSAGES.giftFromCard } },
    { type: "message", message: { type: "text", text: mods.config.LINE_PREFILL_MESSAGES.giftFromRadio } },
    { type: "message", message: { type: "text", text: mods.config.LINE_PREFILL_MESSAGES.giftFromIg } },
    { type: "message", message: { type: "text", text: mods.config.LINE_PREFILL_MESSAGES.giftFromSeminar } },
  ]) {
    const res = mods.intent.handleLineEvent(event, fixedNow);
    assert.equal(res.intent, "gift_catalog");
    assert.equal(res.notifyOwner, null);
    const flex = res.replies.find((m) => m.type === "flex");
    assert.ok(flex && flex.contents.type === "carousel" && flex.contents.contents.length === 3);
  }
});

test("ordinary free text mentioning '名刺' still routes to free_text without auto-reply", () => {
  const res = mods.intent.handleLineEvent(
    { type: "message", message: { type: "text", text: "名刺の相談をしたいです" }, source: { userId: "Ucard" } },
    fixedNow,
  );
  assert.equal(res.intent, "free_text");
  assert.equal(res.replies.length, 0);
  assert.ok(res.notifyOwner);
});

test("gift item postbacks and exact keywords deliver matching gift without notifying owner", () => {
  for (const gift of mods.gifts.LINE_GIFTS) {
    const pbRes = mods.intent.handleLineEvent(
      { type: "postback", postback: { data: `gift=item&id=${gift.id}` } },
      fixedNow,
    );
    assert.equal(pbRes.intent, "gift_delivery");
    assert.equal(pbRes.notifyOwner, null);
    assert.ok(collectStrings(pbRes.replies).some((s) => s.includes(gift.guidePath)));
  }

  const kwCases = [
    ["ノート", "notebooklm-backoffice"],
    ["NotebookLM", "notebooklm-backoffice"],
    ["チェック", "first-task-checklist"],
    ["方針メモ", "policy-memo-accompaniment"],
  ];
  for (const [kw, expectedId] of kwCases) {
    const res = mods.intent.handleLineEvent(
      { type: "message", message: { type: "text", text: kw } },
      fixedNow,
    );
    assert.equal(res.intent, "gift_delivery");
    assert.equal(res.notifyOwner, null);
    assert.ok(collectStrings(res.replies).some((s) => s.includes(`/guides/${expectedId}`)));
  }
});

test("all 4 ConcernSwitcher prefill messages route to initial_consultation_inquiry", () => {
  for (const key of ["concernCopy", "concernCalendar", "concernFolder", "concernSprout"]) {
    const text = mods.config.LINE_PREFILL_MESSAGES[key];
    assert.ok(typeof text === "string" && text.startsWith("初回相談を申し込みたいです。"));
    const res = mods.intent.handleLineEvent(
      { type: "message", message: { type: "text", text } },
      fixedNow,
    );
    assert.equal(res.intent, "initial_consultation_inquiry");
    assert.ok(res.notifyOwner);
  }
});

// 15. AGENTS.md forbidden terms check across ALL outputs
test("no forbidden words ('DX', '30分無料', '無料相談', 'ST') in any LINE output", () => {
  const allOutputs = [
    mods.config.LINE_PREFILL_MESSAGES,
    mods.richmenus.MAIN_RICH_MENU,
    mods.richmenus.MEMBER_RICH_MENU,
    mods.gifts.LINE_GIFTS,
    mods.intent.handleLineEvent({ type: "follow" }, fixedNow),
    ...postbackCases.map(([data]) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data } }, fixedNow),
    ),
    mods.intent.handleLineEvent({ type: "postback", postback: { data: "gift=catalog" } }, fixedNow),
    ...mods.gifts.LINE_GIFTS.map((g) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data: `gift=item&id=${g.id}` } }, fixedNow),
    ),
    mods.intent.handleLineEvent({ type: "postback", postback: { data: "diag=start" } }, fixedNow),
    ...concerns.map((c) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data: `diag=q2&c=${c}` } }, fixedNow),
    ),
    ...roles.map((r) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data: `diag=q3&c=copy&r=${r}` } }, fixedNow),
    ),
    ...concerns.flatMap((c) =>
      goals.map((g) =>
        mods.intent.handleLineEvent({ type: "postback", postback: { data: `diag=done&c=${c}&r=biz&g=${g}` } }, fixedNow),
      ),
    ),
    ...legacyCases.map(([data]) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data } }, fixedNow),
    ),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "予約" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "初回相談" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "研修" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "法人伴走" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "残回数" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "キャンセル" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "ノート" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "チェック" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "方針メモ" } }, fixedNow),
  ];

  const strings = collectStrings(allOutputs);
  for (const s of strings) {
    assert.equal(/DX/i.test(s), false, `Found forbidden 'DX' in: ${s}`);
    assert.equal(s.includes("30分無料"), false, `Found outdated '30分無料' in: ${s}`);
    assert.equal(s.includes("無料相談"), false, `Found outdated '無料相談' in: ${s}`);
    assert.equal(/(?<![A-Za-z])ST(?![A-Za-z])/.test(s), false, `Found forbidden 'ST' in: ${s}`);
  }
});

function readJpegDimensions(buffer) {
  assert.ok(buffer.length >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8, "Not a JPEG");
  let offset = 2;
  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) break;
    const marker = buffer[offset + 1];
    offset += 2;
    if (marker === 0xd8 || marker === 0xd9) continue;
    const segLen = buffer.readUInt16BE(offset);
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return {
        height: buffer.readUInt16BE(offset + 3),
        width: buffer.readUInt16BE(offset + 5),
      };
    }
    offset += segLen;
  }
  throw new Error("Could not parse JPEG SOF dimensions");
}

function collectHeroUrls(value, out = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectHeroUrls(item, out);
  } else if (value && typeof value === "object") {
    if (value.hero && typeof value.hero === "object" && typeof value.hero.url === "string") {
      out.push(value.hero.url);
    }
    for (const v of Object.values(value)) collectHeroUrls(v, out);
  }
  return out;
}

// 16. Card hero image URL & file verification
test("all Flex card hero URLs resolve to valid 1200x780 JPEGs under 1MB", () => {
  const events = [
    mods.intent.handleLineEvent({ type: "follow" }, fixedNow),
    ...postbackCases.map(([data]) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data } }, fixedNow),
    ),
    mods.intent.handleLineEvent({ type: "postback", postback: { data: "gift=catalog" } }, fixedNow),
    ...mods.gifts.LINE_GIFTS.map((g) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data: `gift=item&id=${g.id}` } }, fixedNow),
    ),
    mods.intent.handleLineEvent({ type: "postback", postback: { data: "diag=start" } }, fixedNow),
    ...concerns.flatMap((c) =>
      goals.map((g) =>
        mods.intent.handleLineEvent({ type: "postback", postback: { data: `diag=done&c=${c}&r=biz&g=${g}` } }, fixedNow),
      ),
    ),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "予約" } }, fixedNow),
  ];

  const urls = [...new Set(collectHeroUrls(events.map((e) => e.replies)))];
  assert.ok(urls.length >= 13, `Expected >=13 unique hero URLs, got ${urls.length}`);

  const prefix = "https://yazirusi.com/images/line/cards/";
  const cardsDir = path.join(repoRoot, "public", "images", "line", "cards");
  for (const url of urls) {
    assert.ok(url.startsWith(prefix) && url.endsWith(".jpg"), `Unexpected hero URL: ${url}`);
    const filePath = path.join(cardsDir, url.slice(prefix.length));
    assert.ok(fs.existsSync(filePath), `Missing card image file: ${filePath}`);
    const buf = fs.readFileSync(filePath);
    assert.ok(buf.length < 1_000_000, `Card image exceeds 1MB: ${filePath} (${buf.length})`);
    const { width, height } = readJpegDimensions(buf);
    assert.equal(width, 1200, `Unexpected width for ${url}: ${width}`);
    assert.equal(height, 780, `Unexpected height for ${url}: ${height}`);
  }
});

// 17. Tonmana v1 check on customer-facing replies (no '!'/'！', no '【'/'】')
test("customer-facing LINE replies follow tonmana v1 (no exclamation marks or 【】 brackets)", () => {
  const events = [
    mods.intent.handleLineEvent({ type: "follow" }, fixedNow),
    ...postbackCases.map(([data]) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data } }, fixedNow),
    ),
    mods.intent.handleLineEvent({ type: "postback", postback: { data: "gift=catalog" } }, fixedNow),
    ...mods.gifts.LINE_GIFTS.map((g) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data: `gift=item&id=${g.id}` } }, fixedNow),
    ),
    mods.intent.handleLineEvent({ type: "postback", postback: { data: "diag=start" } }, fixedNow),
    ...concerns.map((c) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data: `diag=q2&c=${c}` } }, fixedNow),
    ),
    ...roles.map((r) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data: `diag=q3&c=copy&r=${r}` } }, fixedNow),
    ),
    ...concerns.flatMap((c) =>
      goals.map((g) =>
        mods.intent.handleLineEvent({ type: "postback", postback: { data: `diag=done&c=${c}&r=biz&g=${g}` } }, fixedNow),
      ),
    ),
    ...legacyCases.map(([data]) =>
      mods.intent.handleLineEvent({ type: "postback", postback: { data } }, fixedNow),
    ),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "予約" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "初回相談" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "研修" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "法人伴走" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "残回数" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "キャンセル" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "ノート" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "チェック" } }, fixedNow),
    mods.intent.handleLineEvent({ type: "message", message: { type: "text", text: "方針メモ" } }, fixedNow),
  ];

  const replyStrings = collectStrings(events.map((e) => e.replies));
  for (const s of replyStrings) {
    assert.equal(/[！!【】]/.test(s), false, `Found tonmana-forbidden punctuation in reply: ${s}`);
  }
});

// 18. Web 30-second executive diagnosis (all 36 combinations)
test("evaluateYohakuCheck covers all 36 combinations cleanly with no forbidden words and valid paths", () => {
  const bottlenecks = ["manual", "transfer", "meeting", "scale"];
  const orgScales = ["small_1_5", "mid_6_20", "large_20plus"];
  const approaches = ["pilot", "team_buyin", "accompany"];
  const validGuidePaths = new Set([
    "/guides/notebooklm-backoffice",
    "/guides/first-task-checklist",
    "/guides/policy-memo-accompaniment",
  ]);
  const validStepPaths = new Set(["/consultation", "/training", "/#business"]);

  let count = 0;
  for (const bottleneck of bottlenecks) {
    for (const orgScale of orgScales) {
      for (const approach of approaches) {
        count += 1;
        const result = mods.yohaku.evaluateYohakuCheck({ bottleneck, orgScale, approach });
        assert.ok(validGuidePaths.has(result.recommendedGuide.path), `Invalid guide path: ${result.recommendedGuide.path}`);
        assert.ok(validGuidePaths.has(result.secondaryGuide.path), `Invalid secondary path: ${result.secondaryGuide.path}`);
        assert.ok(validStepPaths.has(result.recommendedStep.href), `Invalid step href: ${result.recommendedStep.href}`);
        assert.ok(result.linePrefillMessage.startsWith("Webの30秒余白チェックから連絡しました。"));

        for (const s of collectStrings(result)) {
          assert.equal(/(?<![A-Za-z])DX(?![A-Za-z])/.test(s), false, `Found 'DX' in yohaku result: ${s}`);
          assert.equal(s.includes("30分無料"), false, `Found '30分無料' in yohaku result: ${s}`);
          assert.equal(s.includes("無料相談"), false, `Found '無料相談' in yohaku result: ${s}`);
          assert.equal(/(?<![A-Za-z])ST(?![A-Za-z])/.test(s), false, `Found 'ST' in yohaku result: ${s}`);
        }
      }
    }
  }
  assert.equal(count, 36);
});

// 19. LINE webhook handoff for Web 30-second executive diagnosis & exec_share prefill
test("LINE webhook routes Webの30秒余白チェック and giftFromExecShare cleanly", () => {
  const manualRes = mods.yohaku.evaluateYohakuCheck({
    bottleneck: "manual",
    orgScale: "mid_6_20",
    approach: "pilot",
  });
  const notebookWebhook = mods.intent.handleLineEvent(
    { type: "message", message: { type: "text", text: manualRes.linePrefillMessage }, source: { userId: "Uy1" } },
    fixedNow,
  );
  assert.equal(notebookWebhook.intent, "yohaku_check_handoff");
  assert.equal(notebookWebhook.replies.length, 2);
  assert.ok(notebookWebhook.replies[0].text.includes("NotebookLM"));
  assert.ok(notebookWebhook.replies[1].contents.hero.url.endsWith("gift-notebooklm.jpg"));
  assert.equal(notebookWebhook.notifyOwner?.subject, "【公式LINE】Web「30秒余白チェック」からのご連絡");

  const transferRes = mods.yohaku.evaluateYohakuCheck({
    bottleneck: "transfer",
    orgScale: "small_1_5",
    approach: "team_buyin",
  });
  const checklistWebhook = mods.intent.handleLineEvent(
    { type: "message", message: { type: "text", text: transferRes.linePrefillMessage }, source: { userId: "Uy2" } },
    fixedNow,
  );
  assert.equal(checklistWebhook.intent, "yohaku_check_handoff");
  assert.ok(checklistWebhook.replies[1].contents.hero.url.endsWith("gift-checklist.jpg"));

  const scaleRes = mods.yohaku.evaluateYohakuCheck({
    bottleneck: "scale",
    orgScale: "large_20plus",
    approach: "accompany",
  });
  const policyWebhook = mods.intent.handleLineEvent(
    { type: "message", message: { type: "text", text: scaleRes.linePrefillMessage }, source: { userId: "Uy3" } },
    fixedNow,
  );
  assert.equal(policyWebhook.intent, "yohaku_check_handoff");
  assert.ok(policyWebhook.replies[1].contents.hero.url.endsWith("business.jpg"));

  const fallbackWebhook = mods.intent.handleLineEvent(
    { type: "message", message: { type: "text", text: "Webの30秒余白チェックから連絡しました。" }, source: { userId: "Uy4" } },
    fixedNow,
  );
  assert.equal(fallbackWebhook.intent, "yohaku_check_handoff");
  assert.equal(fallbackWebhook.replies[1].contents.type, "carousel");

  const execShareWebhook = mods.intent.handleLineEvent(
    { type: "message", message: { type: "text", text: mods.config.LINE_PREFILL_MESSAGES.giftFromExecShare }, source: { userId: "Uy5" } },
    fixedNow,
  );
  assert.equal(execShareWebhook.intent, "gift_catalog");
  assert.equal(execShareWebhook.notifyOwner, null);

  for (const s of collectStrings([
    notebookWebhook.replies,
    checklistWebhook.replies,
    policyWebhook.replies,
    fallbackWebhook.replies,
    execShareWebhook.replies,
  ])) {
    assert.equal(/[！!【】]/.test(s), false, `Found tonmana-forbidden punctuation in yohaku reply: ${s}`);
  }
});

console.log(results.join("\n"));
console.log(`\nSummary: ${results.length - failed} passed, ${failed} failed (total ${results.length})`);
if (failed > 0) {
  process.exit(1);
}
