function getRedisConfig(): { url: string; token: string } | null {
  const rawUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!rawUrl || !token) return null;
  return { url: rawUrl.replace(/\/+$/, ""), token };
}

export function isViewsStoreConfigured(): boolean {
  return getRedisConfig() !== null;
}

async function redisCommand<T>(command: (string | number)[]): Promise<{ ok: true; result: T } | { ok: false }> {
  const config = getRedisConfig();
  if (!config) return { ok: false };

  try {
    const response = await fetch(config.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(command),
      cache: "no-store",
    });
    if (!response.ok) return { ok: false };
    const data = (await response.json()) as { result?: T; error?: string };
    if (data.error) return { ok: false };
    return { ok: true, result: data.result as T };
  } catch {
    return { ok: false };
  }
}

function parseCount(value: unknown): number {
  const parsed = typeof value === "number" ? value : typeof value === "string" ? Number.parseInt(value, 10) : 0;
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
}

export async function incrementView(key: string): Promise<number | null> {
  const res = await redisCommand<number | string>(["INCR", key]);
  if (!res.ok) return null;
  return parseCount(res.result);
}

export async function incrementBy(key: string, delta: number): Promise<number | null> {
  const safeDelta = Math.max(1, Math.min(5, Math.floor(Number.isFinite(delta) ? delta : 1)));
  const res = await redisCommand<number | string>(["INCRBY", key, safeDelta]);
  if (!res.ok) return null;
  return parseCount(res.result);
}

export async function expireKey(key: string, seconds: number): Promise<void> {
  await redisCommand<number>(["EXPIRE", key, seconds]);
}

export async function getViewCount(key: string): Promise<number | null> {
  const res = await redisCommand<number | string | null>(["GET", key]);
  if (!res.ok) return null;
  return res.result === null ? 0 : parseCount(res.result);
}

export async function getViewCounts(keys: string[]): Promise<Record<string, number> | null> {
  if (keys.length === 0) return {};
  const res = await redisCommand<(number | string | null)[]>(["MGET", ...keys]);
  if (!res.ok || !Array.isArray(res.result)) return null;

  const map: Record<string, number> = {};
  keys.forEach((key, index) => {
    map[key] = parseCount(res.result[index]);
  });
  return map;
}
