import { NextResponse } from "next/server";
import {
  getLineUserProfile,
  notifyOwnerViaResend,
  replyLineMessages,
  unlinkUserRichMenu,
} from "../../../../lib/line/client";
import { handleLineEvent, type LineWebhookEvent } from "../../../../lib/line/intent";
import { verifyLineSignature } from "../../../../lib/line/signature";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    ok: true,
    configured: {
      channelSecret: Boolean(process.env.LINE_CHANNEL_SECRET),
      channelAccessToken: Boolean(process.env.LINE_CHANNEL_ACCESS_TOKEN),
      resend: Boolean(process.env.RESEND_API_KEY),
    },
  });
}

export async function POST(request: Request) {
  const channelSecret = process.env.LINE_CHANNEL_SECRET ?? "";
  if (!channelSecret) {
    console.error("LINE_CHANNEL_SECRET is not configured.");
    return NextResponse.json({ error: "LINE webhook is not configured." }, { status: 503 });
  }

  const rawBody = await request.text();
  const signature = request.headers.get("x-line-signature");

  if (!verifyLineSignature(rawBody, signature, channelSecret)) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  let payload: { events?: unknown };
  try {
    payload = JSON.parse(rawBody) as { events?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const events = Array.isArray(payload.events) ? (payload.events as LineWebhookEvent[]) : [];
  if (events.length === 0) {
    return NextResponse.json({ ok: true, processed: 0 });
  }

  const accessToken = process.env.LINE_CHANNEL_ACCESS_TOKEN ?? "";

  await Promise.allSettled(
    events.map(async (event) => {
      const result = handleLineEvent(event);
      const tasks: Promise<unknown>[] = [];

      if (result.replies.length > 0 && event.replyToken && accessToken) {
        tasks.push(replyLineMessages(event.replyToken, result.replies, accessToken));
      }

      if (result.upgradeLegacyMenu && event.source?.userId && accessToken) {
        tasks.push(unlinkUserRichMenu(event.source.userId, accessToken));
      }

      if (result.notifyOwner) {
        const notify = result.notifyOwner;
        tasks.push(
          (async () => {
            const profile = accessToken
              ? await getLineUserProfile(event.source?.userId, accessToken)
              : null;
            await notifyOwnerViaResend(notify, profile?.displayName);
          })(),
        );
      }

      await Promise.allSettled(tasks);
    }),
  );

  return NextResponse.json({ ok: true, processed: events.length });
}
