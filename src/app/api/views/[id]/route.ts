import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getMediaByIdFromCMS, isValidMediaId } from "../../../../lib/media-data";
import {
  expireKey,
  getViewCount,
  incrementView,
  isViewsStoreConfigured,
} from "../../../../lib/views-store";

const RATE_LIMIT_WINDOW_SECONDS = 60;
const RATE_LIMIT_MAX_WRITES = 30;

function getRateLimitKey(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const clientAddress = forwardedFor || request.headers.get("x-real-ip") || "unknown";
  const digest = createHash("sha256").update(clientAddress).digest("hex").slice(0, 24);
  return `views:rate:${digest}`;
}

async function isRateLimited(request: NextRequest): Promise<boolean> {
  const key = getRateLimitKey(request);
  const count = await incrementView(key);
  if (count === null) return false;
  if (count === 1) await expireKey(key, RATE_LIMIT_WINDOW_SECONDS);
  return count > RATE_LIMIT_MAX_WRITES;
}

async function isPublishedMediaId(id: string): Promise<boolean> {
  if (!isValidMediaId(id)) return false;
  return Boolean(await getMediaByIdFromCMS(id));
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    if (!isValidMediaId(id)) {
      return NextResponse.json({ error: "Invalid media id" }, { status: 400 });
    }
    if (!isViewsStoreConfigured()) {
      return NextResponse.json({ count: null, cheers: null, configured: false }, { status: 200 });
    }
    if (await isRateLimited(request)) {
      return NextResponse.json(
        { error: "Too many requests" },
        { status: 429, headers: { "Retry-After": String(RATE_LIMIT_WINDOW_SECONDS) } },
      );
    }
    if (!(await isPublishedMediaId(id))) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }
    const [count, cheers] = await Promise.all([
      incrementView(`views:${id}`),
      getViewCount(`cheers:${id}`),
    ]);
    if (count === null) {
      return NextResponse.json({ count: null, cheers: cheers ?? null, configured: true }, { status: 200 });
    }
    return NextResponse.json({ count, cheers: cheers ?? 0, configured: true }, { status: 200 });
  } catch {
    return NextResponse.json({ count: null, cheers: null, configured: false }, { status: 200 });
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  try {
    if (!isValidMediaId(id)) {
      return NextResponse.json({ error: "Invalid media id" }, { status: 400 });
    }
    if (!isViewsStoreConfigured()) {
      return NextResponse.json({ count: null, cheers: null, configured: false }, { status: 200 });
    }
    if (!(await isPublishedMediaId(id))) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }
    const [count, cheers] = await Promise.all([
      getViewCount(`views:${id}`),
      getViewCount(`cheers:${id}`),
    ]);
    return NextResponse.json({ count, cheers: cheers ?? 0, configured: true }, { status: 200 });
  } catch {
    return NextResponse.json({ count: null, cheers: null, configured: false }, { status: 200 });
  }
}
