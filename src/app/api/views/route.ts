import { NextRequest, NextResponse } from "next/server";
import { isValidMediaId } from "../../../lib/media-data";
import { getViewCounts, isViewsStoreConfigured } from "../../../lib/views-store";

const MAX_BATCH_IDS = 50;

export async function GET(request: NextRequest) {
  const rawIds = request.nextUrl.searchParams.get("ids") ?? "";
  const validIds = Array.from(
    new Set(
      rawIds
        .split(",")
        .map((id) => id.trim())
        .filter((id) => isValidMediaId(id)),
    ),
  ).slice(0, MAX_BATCH_IDS);

  if (!isViewsStoreConfigured() || validIds.length === 0) {
    return NextResponse.json({ counts: {}, cheers: {}, configured: false }, { status: 200 });
  }

  const viewKeys = validIds.map((id) => `views:${id}`);
  const cheerKeys = validIds.map((id) => `cheers:${id}`);
  const rawCounts = await getViewCounts([...viewKeys, ...cheerKeys]);
  if (!rawCounts) {
    return NextResponse.json({ counts: {}, cheers: {}, configured: true }, { status: 200 });
  }

  const counts: Record<string, number> = {};
  const cheers: Record<string, number> = {};
  for (const id of validIds) {
    counts[id] = rawCounts[`views:${id}`] ?? 0;
    cheers[id] = rawCounts[`cheers:${id}`] ?? 0;
  }

  return NextResponse.json(
    { counts, cheers, configured: true },
    {
      status: 200,
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
    },
  );
}
