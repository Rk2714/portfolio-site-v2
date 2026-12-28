import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getMediaByIdFromCMS, type MediaPost } from "./media-data";
import { hosts } from "./site-data";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

const SAFARI_5_UA =
  "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1";
const BASELINE_FONT_CHARS =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.-:/|｜・〜～「」『』（）()、。！？…#↗&+　 FM21 76.8MHz いえろーかっし〜 Yazirusi 金城竜弥 聴く読む GUEST FEATURE RADIO ARCHIVE APPEARANCE NOTE ON AIR";
const FALLBACK_LOCAL_IMAGE = "/images/okinawa-sea.jpg";
const SYSTEM_JP_FONT_PATH = "/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf";

export interface RadioOgViewModel {
  isGuestEpisode: boolean;
  isHostsOnly: boolean;
  eyebrow: string;
  programLabel: string;
  headline: string;
  headlineFontSize: number;
  subline: string;
  quote: string;
  date: string;
  tags: string[];
  photoCandidates: Array<
    | { kind: "local"; publicPath: string }
    | { kind: "remote"; url: string; timeoutMs: number }
  >;
}

function truncateText(text: string, maxChars: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  const chars = Array.from(normalized);
  if (chars.length <= maxChars) return normalized;
  return `${chars.slice(0, maxChars - 1).join("").trim()}…`;
}

function stripProgramPrefix(title: string): string {
  return title
    .replace(/^FM21[｜|]いえろーかっし[〜～][｜|]\s*/u, "")
    .replace(/^いえろーかっし[〜～]\s*FM21[｜|]\s*/u, "")
    .trim();
}

function isSupportedLocalImage(value: string | undefined): value is string {
  if (!value || !value.startsWith("/images/")) return false;
  return /\.(jpe?g|png)$/i.test(value);
}

function extractYouTubeVideoId(url: string | undefined): string | null {
  if (!url) return null;
  const match = url.match(/i\.ytimg\.com\/vi\/([A-Za-z0-9_-]{6,20})\//);
  return match?.[1] ?? null;
}

function truncateAtBoundary(text: string, maxChars: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  const chars = Array.from(normalized);
  if (chars.length <= maxChars) return normalized;

  const slice = chars.slice(0, maxChars).join("");
  const lastPeriod = slice.lastIndexOf("。");
  if (lastPeriod >= Math.floor(maxChars * 0.45)) {
    return slice.slice(0, lastPeriod + 1);
  }
  return `${chars.slice(0, maxChars - 1).join("").trim()}…`;
}

export function extractRadioOgViewModel(post: MediaPost): RadioOgViewModel {
  const guest = post.guests?.[0];
  const isGuestEpisode = post.category === "guest" && Boolean(guest);
  const isHostsOnly = post.category === "radio" && !guest && Boolean(post.hostIds?.length);
  const isFm21 =
    post.category === "radio" ||
    (post.category === "guest" &&
      /いえろーかっし/.test(`${post.title} ${post.programLabel ?? ""}`));

  const eyebrow = isGuestEpisode
    ? "GUEST FEATURE"
    : post.category === "radio"
      ? "RADIO ARCHIVE"
      : post.category === "appear"
        ? "GUEST APPEARANCE"
        : "NOTE";

  const programLabel = isFm21 ? "FM21 76.8MHz｜いえろーかっし〜" : "YAZIRUSI MEDIA";

  const hostNames =
    post.hostIds
      ?.map((hostId) => hosts[hostId]?.name)
      .filter(Boolean)
      .join("・") || "";

  const rawHeadline = isGuestEpisode
    ? guest!.name
    : post.episodeTitle
      ? post.episodeTitle.replace(/\n+/g, " ")
      : stripProgramPrefix(post.title);

  const headline = truncateText(rawHeadline || post.title, 28);
  const headlineLen = Array.from(headline).length;
  const headlineFontSize = headlineLen <= 8 ? 58 : headlineLen <= 14 ? 46 : 36;

  const rawSubline = isGuestEpisode
    ? guest!.role
    : isHostsOnly
      ? hostNames || "パーソナリティ回"
      : post.categoryLabel;
  const subline = truncateText(rawSubline, 34);

  const rawQuote =
    guest?.quote ||
    (isGuestEpisode ? post.episodeTitle?.replace(/\n+/g, " ") : "") ||
    post.quotes?.[0] ||
    post.theme ||
    post.excerpt ||
    "";
  const quote = truncateAtBoundary(rawQuote, 58);

  const date = post.date ? post.date.slice(0, 10).replace(/-/g, ".") : "";
  const tags = (post.tags ?? [])
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 3)
    .map((tag) => truncateText(tag, 12));

  const photoCandidates: RadioOgViewModel["photoCandidates"] = [];

  if (isSupportedLocalImage(post.thumbnail)) {
    photoCandidates.push({ kind: "local", publicPath: post.thumbnail });
  }
  if (isSupportedLocalImage(guest?.image)) {
    photoCandidates.push({ kind: "local", publicPath: guest!.image });
  }

  const ytVideoId = extractYouTubeVideoId(post.thumbnail);
  if (ytVideoId) {
    photoCandidates.push(
      {
        kind: "remote",
        url: `https://i.ytimg.com/vi/${ytVideoId}/maxresdefault.jpg`,
        timeoutMs: 2500,
      },
      {
        kind: "remote",
        url: `https://i.ytimg.com/vi/${ytVideoId}/mqdefault.jpg`,
        timeoutMs: 2500,
      },
      {
        kind: "remote",
        url: `https://i.ytimg.com/vi/${ytVideoId}/hqdefault.jpg`,
        timeoutMs: 2500,
      },
    );
  } else if (post.thumbnail && /^https:\/\//i.test(post.thumbnail)) {
    photoCandidates.push({ kind: "remote", url: post.thumbnail, timeoutMs: 2500 });
  }

  if (guest?.image && /^https:\/\//i.test(guest.image)) {
    photoCandidates.push({ kind: "remote", url: guest.image, timeoutMs: 2000 });
  }

  photoCandidates.push({ kind: "local", publicPath: FALLBACK_LOCAL_IMAGE });

  return {
    isGuestEpisode,
    isHostsOnly,
    eyebrow,
    programLabel,
    headline,
    headlineFontSize,
    subline,
    quote,
    date,
    tags,
    photoCandidates,
  };
}

type OgFontConfig = {
  name: string;
  data: ArrayBuffer;
  weight: 500 | 700;
  style: "normal";
};

function deduplicateChars(text: string): string {
  const seen = new Set<string>();
  for (const ch of Array.from(`${BASELINE_FONT_CHARS}${text}`)) {
    if (ch !== "\n" && ch !== "\r" && ch !== "\t") {
      seen.add(ch);
    }
  }
  return Array.from(seen).join("");
}

function toArrayBuffer(buf: Buffer): ArrayBuffer {
  const copy = new Uint8Array(buf.byteLength);
  copy.set(buf);
  return copy.buffer;
}

async function fetchGoogleFontTtf(
  family: string,
  weight: 500 | 700,
  chars: string,
): Promise<ArrayBuffer | null> {
  try {
    const query = `family=${encodeURIComponent(family).replace(/%20/g, "+")}:wght@${weight}&text=${encodeURIComponent(chars)}`;
    const cssRes = await fetch(`https://fonts.googleapis.com/css2?${query}`, {
      headers: { "User-Agent": SAFARI_5_UA },
      signal: AbortSignal.timeout(4500),
      next: { revalidate: 86400 },
    });
    if (!cssRes.ok) return null;

    const css = await cssRes.text();
    const match = css.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)\s*format\('truetype'\)/);
    if (!match?.[1]) return null;

    const fontRes = await fetch(match[1], {
      signal: AbortSignal.timeout(4500),
      next: { revalidate: 86400 },
    });
    if (!fontRes.ok) return null;

    return await fontRes.arrayBuffer();
  } catch {
    return null;
  }
}

async function loadJapaneseOgFonts(text: string): Promise<OgFontConfig[]> {
  const chars = deduplicateChars(text);
  const [serif700, sans700, sans500] = await Promise.all([
    fetchGoogleFontTtf("Noto Serif JP", 700, chars),
    fetchGoogleFontTtf("Noto Sans JP", 700, chars),
    fetchGoogleFontTtf("Noto Sans JP", 500, chars),
  ]);

  const fonts: OgFontConfig[] = [];
  if (serif700) {
    fonts.push({ name: "Noto Serif JP", data: serif700, weight: 700, style: "normal" });
  }
  if (sans700) {
    fonts.push({ name: "Noto Sans JP", data: sans700, weight: 700, style: "normal" });
  }
  if (sans500) {
    fonts.push({ name: "Noto Sans JP", data: sans500, weight: 500, style: "normal" });
  }

  if (fonts.length === 3) {
    return fonts;
  }

  // Fallback for offline/restricted builds or partial Google Fonts failure
  try {
    const fallbackBuf = await readFile(SYSTEM_JP_FONT_PATH);
    const fallbackData = toArrayBuffer(fallbackBuf);
    if (!serif700) {
      fonts.push({ name: "Noto Serif JP", data: fallbackData, weight: 700, style: "normal" });
    }
    if (!sans700) {
      fonts.push({ name: "Noto Sans JP", data: fallbackData, weight: 700, style: "normal" });
    }
    if (!sans500) {
      fonts.push({ name: "Noto Sans JP", data: fallbackData, weight: 500, style: "normal" });
    }
  } catch {
    // Graceful degradation if system font is absent on serverless runtime
  }

  return fonts;
}

async function readLocalImageDataUri(publicPath: string): Promise<string | null> {
  try {
    const relative = publicPath.replace(/^\/+/, "");
    const absPath = path.join(process.cwd(), "public", relative);
    const resolved = path.resolve(absPath);
    const publicRoot = path.resolve(path.join(process.cwd(), "public"));
    if (!resolved.startsWith(`${publicRoot}${path.sep}`)) return null;

    const ext = path.extname(resolved).toLowerCase();
    const mime = ext === ".png" ? "image/png" : "image/jpeg";
    const buffer = await readFile(resolved);
    if (buffer.byteLength < 100) return null;
    return `data:${mime};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

async function fetchRemoteImageDataUri(url: string, timeoutMs: number): Promise<string | null> {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(timeoutMs),
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;

    const contentType = res.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() ?? "";
    if (!contentType.startsWith("image/") || contentType.includes("svg") || contentType.includes("webp")) {
      return null;
    }

    const arrayBuffer = await res.arrayBuffer();
    if (arrayBuffer.byteLength < 2000) return null;

    const base64 = Buffer.from(arrayBuffer).toString("base64");
    return `data:${contentType};base64,${base64}`;
  } catch {
    return null;
  }
}

async function resolveOgPhotoDataUri(
  candidates: RadioOgViewModel["photoCandidates"],
): Promise<string | null> {
  for (const candidate of candidates) {
    const uri =
      candidate.kind === "local"
        ? await readLocalImageDataUri(candidate.publicPath)
        : await fetchRemoteImageDataUri(candidate.url, candidate.timeoutMs);
    if (uri) return uri;
  }
  return null;
}

function buildFallbackCover(fonts: OgFontConfig[], photoDataUri: string | null) {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          backgroundColor: "#F7F6F1",
          fontFamily: "'Noto Sans JP', sans-serif",
        }}
      >
        <div
          style={{
            width: 690,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 52px 44px",
            background: "linear-gradient(145deg, #103824 0%, #174F34 65%, #1E5D3F 100%)",
            color: "#FFFFFF",
            borderRight: "2px solid #D8B25E",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "8px 18px",
                borderRadius: 999,
                border: "1.5px solid #D8B25E",
                backgroundColor: "rgba(216,178,94,0.16)",
                color: "#F3D999",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              FM21 76.8MHz｜いえろーかっし〜
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                display: "flex",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#E8C97E",
              }}
            >
              RADIO ARCHIVE
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "'Noto Serif JP', serif",
                fontSize: 54,
                fontWeight: 700,
                lineHeight: 1.25,
                color: "#FFFFFF",
              }}
            >
              沖縄で動く人の、そのままの声を届ける。
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 22,
              borderTop: "1px solid rgba(216,178,94,0.45)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ display: "flex", fontSize: 20, fontWeight: 700, color: "#FFFFFF" }}>
                Yazirusi｜金城竜弥
              </div>
              <div style={{ display: "flex", fontSize: 15, fontWeight: 500, color: "#CFE0D5" }}>
                yazirusi.com/radio
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "#D8B25E",
                color: "#103824",
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              聴く・読む ↗
            </div>
          </div>
        </div>

        <div
          style={{
            width: 510,
            height: 630,
            display: "flex",
            padding: 28,
            backgroundColor: "#F7F6F1",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 454,
              height: 574,
              display: "flex",
              borderRadius: 20,
              overflow: "hidden",
              backgroundColor: "#174F34",
            }}
          >
            {photoDataUri && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photoDataUri}
                alt=""
                width={454}
                height={574}
                style={{ width: 454, height: 574, objectFit: "cover" }}
              />
            )}
          </div>
        </div>
      </div>
    ),
    { ...OG_IMAGE_SIZE, fonts },
  );
}

export async function renderMediaOgResponse(id: string): Promise<ImageResponse> {
  const post = await getMediaByIdFromCMS(id);
  if (!post) {
    const [fonts, photoDataUri] = await Promise.all([
      loadJapaneseOgFonts("沖縄で動く人の、そのままの声を届ける。"),
      readLocalImageDataUri(FALLBACK_LOCAL_IMAGE),
    ]);
    return buildFallbackCover(fonts, photoDataUri);
  }

  const vm = extractRadioOgViewModel(post);
  const allText = [
    vm.programLabel,
    vm.eyebrow,
    vm.date,
    vm.headline,
    vm.subline,
    vm.quote,
    ...vm.tags,
  ].join(" ");

  const [fonts, photoDataUri] = await Promise.all([
    loadJapaneseOgFonts(allText),
    resolveOgPhotoDataUri(vm.photoCandidates),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          backgroundColor: "#F7F6F1",
          fontFamily: "'Noto Sans JP', sans-serif",
        }}
      >
        {/* Left Editorial Panel */}
        <div
          style={{
            width: 690,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "46px 50px 42px",
            background: "linear-gradient(145deg, #103824 0%, #174F34 65%, #1E5D3F 100%)",
            color: "#FFFFFF",
            borderRight: "2px solid #D8B25E",
          }}
        >
          {/* Top Bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "7px 16px",
                borderRadius: 999,
                border: "1.5px solid #D8B25E",
                backgroundColor: "rgba(216,178,94,0.16)",
                color: "#F3D999",
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              {vm.programLabel}
            </div>
            {vm.date && (
              <div
                style={{
                  display: "flex",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#E4EFE7",
                  letterSpacing: "0.06em",
                }}
              >
                {vm.date}
              </div>
            )}
          </div>

          {/* Center Magazine Headline & Quote */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 34,
                  height: 2,
                  backgroundColor: "#E8C97E",
                  display: "flex",
                }}
              />
              <div
                style={{
                  display: "flex",
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  color: "#E8C97E",
                }}
              >
                {vm.eyebrow}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                fontFamily: "'Noto Serif JP', serif",
                fontSize: vm.headlineFontSize,
                fontWeight: 700,
                lineHeight: 1.24,
                color: "#FFFFFF",
              }}
            >
              {vm.headline}
            </div>

            {vm.subline && (
              <div
                style={{
                  display: "flex",
                  fontSize: 20,
                  fontWeight: 500,
                  lineHeight: 1.4,
                  color: "#D4E4DA",
                }}
              >
                {vm.subline}
              </div>
            )}

            {vm.quote && (
              <div
                style={{
                  display: "flex",
                  marginTop: 10,
                  padding: "16px 22px",
                  borderRadius: "0 14px 14px 0",
                  borderLeft: "4px solid #D8B25E",
                  backgroundColor: "rgba(255,255,255,0.08)",
                  fontSize: 22,
                  fontWeight: 700,
                  lineHeight: 1.48,
                  color: "#FAF6EB",
                }}
              >
                {vm.quote.includes("「") || vm.quote.includes("『")
                  ? vm.quote
                  : `「${vm.quote}」`}
              </div>
            )}
          </div>

          {/* Bottom Signature Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 20,
              borderTop: "1px solid rgba(216,178,94,0.45)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <div style={{ display: "flex", fontSize: 19, fontWeight: 700, color: "#FFFFFF" }}>
                Yazirusi｜金城竜弥
              </div>
              <div style={{ display: "flex", fontSize: 14, fontWeight: 500, color: "#CFE0D5" }}>
                yazirusi.com/radio
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 22px",
                borderRadius: 999,
                backgroundColor: "#D8B25E",
                color: "#103824",
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              聴く・読む ↗
            </div>
          </div>
        </div>

        {/* Right Framed Photo Panel */}
        <div
          style={{
            width: 510,
            height: 630,
            display: "flex",
            padding: 28,
            backgroundColor: "#F7F6F1",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 454,
              height: 574,
              display: "flex",
              borderRadius: 20,
              overflow: "hidden",
              backgroundColor: "#174F34",
              border: "1px solid #D9DED6",
            }}
          >
            {photoDataUri && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photoDataUri}
                alt=""
                width={454}
                height={574}
                style={{ width: 454, height: 574, objectFit: "cover" }}
              />
            )}

            {/* Top-Right Stamp Badge */}
            <div
              style={{
                position: "absolute",
                top: 18,
                right: 18,
                display: "flex",
                padding: "7px 14px",
                borderRadius: 999,
                backgroundColor: "rgba(16,56,36,0.88)",
                border: "1px solid #D8B25E",
                color: "#F3D999",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.14em",
              }}
            >
              ON AIR ARCHIVE
            </div>

            {/* Bottom Scrim with Tag Chips */}
            {vm.tags.length > 0 && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  padding: "64px 20px 20px",
                  background:
                    "linear-gradient(180deg, rgba(16,56,36,0) 0%, rgba(16,56,36,0.76) 100%)",
                }}
              >
                {vm.tags.map((tag) => (
                  <div
                    key={tag}
                    style={{
                      display: "flex",
                      padding: "6px 12px",
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.92)",
                      color: "#174F34",
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {`#${tag}`}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
      fonts,
    },
  );
}
