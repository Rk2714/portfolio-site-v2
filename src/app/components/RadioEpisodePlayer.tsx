"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ArrowUpRight, Mic2, Play } from "lucide-react";
import { trackEvent } from "../../lib/analytics";
import { computeTimelinePositions } from "../../lib/radio-pulse";

interface RadioPlayerContextValue {
  embedUrl: string | null;
  postId: string;
  postTitle: string;
  category: string;
  isPlaying: boolean;
  activeStartSeconds: number;
  activeLabel: string | null;
  playAt: (seconds: number, label?: string, source?: string) => void;
}

const RadioPlayerContext = createContext<RadioPlayerContextValue | null>(null);

export function RadioPlayerProvider({
  embedUrl,
  postId,
  postTitle,
  category,
  children,
}: {
  embedUrl: string | null;
  postId: string;
  postTitle: string;
  category: string;
  children: ReactNode;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeStartSeconds, setActiveStartSeconds] = useState(0);
  const [activeLabel, setActiveLabel] = useState<string | null>(null);

  const playAt = useCallback(
    (seconds: number, label?: string, source = "player") => {
      const safeSeconds = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
      setActiveStartSeconds(safeSeconds);
      setActiveLabel(label ?? null);
      setIsPlaying(true);

      trackEvent("video_chapter_play", {
        page_type: "media_post",
        post_id: postId,
        post_title: postTitle,
        category,
        position: source,
        link_label: label,
      });

      const target = document.getElementById("episode-player");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    },
    [postId, postTitle, category],
  );

  const value = useMemo(
    () => ({
      embedUrl,
      postId,
      postTitle,
      category,
      isPlaying,
      activeStartSeconds,
      activeLabel,
      playAt,
    }),
    [embedUrl, postId, postTitle, category, isPlaying, activeStartSeconds, activeLabel, playAt],
  );

  return <RadioPlayerContext.Provider value={value}>{children}</RadioPlayerContext.Provider>;
}

export function RadioPlayTriggerButton({
  watchUrl,
  label = "この場で聴く・見る",
}: {
  watchUrl: string | null;
  label?: string;
}) {
  const ctx = useContext(RadioPlayerContext);
  if (!ctx?.embedUrl) {
    if (!watchUrl) return null;
    return (
      <a
        href={watchUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="guest-feature-button"
      >
        <Play size={15} fill="currentColor" aria-hidden="true" />
        {label}
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => ctx.playAt(0, "本編スタート", "hero_button")}
      className="guest-feature-button guest-feature-button--play"
    >
      <Play size={15} fill="currentColor" aria-hidden="true" />
      {ctx.isPlaying ? "最初から再生する" : label}
    </button>
  );
}

export function RadioHeroPlayer({
  heroImage,
  imageAlt,
  programLabel,
  date,
}: {
  heroImage: string | null;
  imageAlt: string;
  programLabel: string;
  date: string;
}) {
  const ctx = useContext(RadioPlayerContext);
  const canPlayInline = Boolean(ctx?.embedUrl);
  const isPlaying = Boolean(ctx?.isPlaying && ctx?.embedUrl);

  const iframeSrc =
    isPlaying && ctx?.embedUrl
      ? `${ctx.embedUrl}?autoplay=1&start=${ctx.activeStartSeconds}&rel=0`
      : null;

  return (
    <figure
      id="episode-player"
      className={`guest-feature-hero__media radio-hero-player${isPlaying ? " is-playing" : ""}`}
    >
      {iframeSrc ? (
        <iframe
          key={iframeSrc}
          src={iframeSrc}
          title={`${programLabel} ${date} 放送アーカイブ`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="radio-hero-player__iframe"
        />
      ) : (
        <>
          {heroImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={heroImage} alt={imageAlt} />
          ) : (
            <div className="guest-feature-image-fallback" aria-label="写真は準備中です">
              <Mic2 size={42} aria-hidden="true" />
              <span>PHOTO / SOON</span>
            </div>
          )}
          {canPlayInline && (
            <button
              type="button"
              className="radio-hero-player__overlay"
              onClick={() => ctx?.playAt(0, "本編スタート", "hero_thumbnail")}
              aria-label="このページでラジオ動画を再生する"
            >
              <span className="radio-hero-player__play-circle" aria-hidden="true">
                <Play size={26} fill="currentColor" />
              </span>
              <span className="radio-hero-player__play-label">この場で聴く・見る</span>
            </button>
          )}
          <figcaption>
            <span>{programLabel}</span>
            <span>{date}</span>
          </figcaption>
        </>
      )}
      {isPlaying && ctx?.activeLabel && (
        <div className="radio-hero-player__now-playing" aria-live="polite">
          <span>再生中</span>
          <strong>{ctx.activeLabel}</strong>
        </div>
      )}
    </figure>
  );
}

export interface HighlightChapterItem {
  time: string;
  title: string;
  detail: string;
  externalUrl: string | null;
}

export function RadioChapterTimeline({ items }: { items: HighlightChapterItem[] }) {
  const ctx = useContext(RadioPlayerContext);
  const timeline = computeTimelinePositions(items);

  if (timeline.length === 0) {
    return <p className="guest-feature-empty">この回の見どころは動画でご覧いただけます。</p>;
  }

  const externalByTime = new Map(items.map((item) => [item.time, item.externalUrl]));
  const activeSeconds = ctx?.isPlaying ? ctx.activeStartSeconds : null;

  return (
    <div className="radio-timeline-wrap">
      <div className="radio-timeline" aria-label="放送タイムライン（クリックでその場面へジャンプ）">
        <div className="radio-timeline__header">
          <span>放送タイムライン</span>
          <small>丸印を選ぶと、上のプレイヤーがその場面から再生されます</small>
        </div>
        <div className="radio-timeline__track">
          <div className="radio-timeline__rail" aria-hidden="true" />
          {timeline.map((ch, index) => {
            const isActive = activeSeconds !== null && activeSeconds === ch.seconds;
            return (
              <button
                key={`${ch.time}-${index}`}
                type="button"
                className={`radio-timeline__pin${isActive ? " is-active" : ""}`}
                style={{ left: `${ch.percent}%` }}
                onClick={() => ctx?.playAt(ch.seconds, `${ch.time} ${ch.title}`, "timeline_pin")}
                aria-label={`${ch.time} ${ch.title} を再生`}
              >
                <span className="radio-timeline__dot" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="radio-timeline__time">{ch.time}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="guest-feature-chapters">
        {timeline.map((ch, index) => {
          const isActive = activeSeconds !== null && activeSeconds === ch.seconds;
          const externalUrl = externalByTime.get(ch.time) ?? null;

          return (
            <div
              key={`${ch.time}-card-${index}`}
              className={`guest-feature-chapter-row${isActive ? " is-active" : ""}`}
            >
              {ctx?.embedUrl ? (
                <button
                  type="button"
                  className="guest-feature-chapter-btn"
                  onClick={() => ctx.playAt(ch.seconds, `${ch.time} ${ch.title}`, "chapter_card")}
                >
                  <span className="guest-feature-chapter-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="guest-feature-chapter-copy">
                    <small>
                      {ch.time} / この場面から再生
                    </small>
                    <strong>{ch.title}</strong>
                    {ch.detail && <span>{ch.detail}</span>}
                  </span>
                  <span className="guest-feature-chapter-play" aria-hidden="true">
                    <Play size={14} fill="currentColor" />
                  </span>
                </button>
              ) : (
                <div className="guest-feature-chapter guest-feature-chapter--static">
                  <span className="guest-feature-chapter-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="guest-feature-chapter-copy">
                    <small>{ch.time} / VIDEO CHAPTER</small>
                    <strong>{ch.title}</strong>
                    {ch.detail && <span>{ch.detail}</span>}
                  </span>
                </div>
              )}
              {externalUrl && (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="guest-feature-chapter-ext"
                  aria-label={`${ch.time} ${ch.title} をYouTubeで開く`}
                  title="YouTubeで開く"
                >
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
