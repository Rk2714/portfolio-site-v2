"use client";

import { useEffect, useState } from "react";
import { Heart, Radio, Sparkles } from "lucide-react";
import { trackEvent } from "../../lib/analytics";
import { getReachTier } from "../../lib/radio-pulse";

interface Props {
  postId: string;
  postTitle: string;
  category: string;
  guestName: string;
}

const MAX_SESSION_CHEERS = 5;

export default function EpisodePulseBar({ postId, postTitle, category, guestName }: Props) {
  const [views, setViews] = useState<number | null>(null);
  const [cheers, setCheers] = useState<number>(0);
  const [configured, setConfigured] = useState<boolean>(true);
  const [sessionCheers, setSessionCheers] = useState<number>(0);
  const [popping, setPopping] = useState<boolean>(false);
  const [loadingCheer, setLoadingCheer] = useState<boolean>(false);

  useEffect(() => {
    const viewKey = `viewed:${postId}`;
    const cheerKey = `cheered:${postId}`;
    let alreadyViewed = true;
    let savedCheers = 0;
    try {
      alreadyViewed = Boolean(sessionStorage.getItem(viewKey));
      if (!alreadyViewed) {
        sessionStorage.setItem(viewKey, "1");
      }
      const parsed = Number.parseInt(sessionStorage.getItem(cheerKey) || "0", 10);
      if (Number.isFinite(parsed) && parsed > 0) {
        savedCheers = Math.min(MAX_SESSION_CHEERS, parsed);
      }
    } catch {
      alreadyViewed = true;
    }

    let cancelled = false;
    fetch(`/api/views/${encodeURIComponent(postId)}`, alreadyViewed ? undefined : { method: "POST" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: unknown; cheers?: unknown; configured?: unknown } | null) => {
        if (cancelled) return;
        if (savedCheers > 0) {
          setSessionCheers(savedCheers);
        }
        if (!data) return;
        setConfigured(data.configured !== false);
        setViews(typeof data.count === "number" ? data.count : null);
        if (typeof data.cheers === "number" && data.cheers >= 0) {
          setCheers(data.cheers);
        }
      })
      .catch(() => {
        if (cancelled) return;
        if (savedCheers > 0) {
          setSessionCheers(savedCheers);
        }
        setConfigured(false);
      });

    return () => {
      cancelled = true;
    };
  }, [postId]);

  const reach = getReachTier(views);
  const hasCheered = sessionCheers > 0;
  const reachedCap = sessionCheers >= MAX_SESSION_CHEERS;

  const handleCheer = async () => {
    if (loadingCheer || reachedCap) return;
    setLoadingCheer(true);
    setPopping(true);
    window.setTimeout(() => setPopping(false), 380);

    const nextSession = sessionCheers + 1;
    setSessionCheers(nextSession);
    setCheers((prev) => prev + 1);

    try {
      sessionStorage.setItem(`cheered:${postId}`, String(nextSession));
    } catch {
      // Ignore storage errors
    }

    trackEvent("cheer_click", {
      page_type: "media_post",
      post_id: postId,
      post_title: postTitle,
      category,
      guest_name: guestName,
      position: "episode_pulse_bar",
    });

    try {
      const res = await fetch(`/api/cheers/${encodeURIComponent(postId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ delta: 1 }),
      });
      if (res.ok) {
        const data = (await res.json()) as { cheers?: unknown; configured?: unknown };
        if (data.configured === false) {
          setConfigured(false);
        } else if (typeof data.cheers === "number") {
          setCheers(data.cheers);
        }
      }
    } catch {
      // Keep optimistic feedback gently
    } finally {
      setLoadingCheer(false);
    }
  };

  return (
    <div className={`episode-pulse episode-pulse--${reach.tier}`} aria-label="この回の反響と応援">
      <div className="episode-pulse__reach">
        <div className="episode-pulse__badge-row">
          <span className={`episode-pulse__badge episode-pulse__badge--${reach.tier}`}>
            {reach.tier === "popular" || reach.tier === "featured" ? (
              <Sparkles size={12} aria-hidden="true" />
            ) : (
              <Radio size={12} aria-hidden="true" />
            )}
            {reach.badge}
          </span>
          {reach.showCount && views !== null && (
            <span className="episode-pulse__goal">次の節目 {reach.nextGoal.toLocaleString("ja-JP")}人</span>
          )}
        </div>

        {reach.showCount && views !== null ? (
          <>
            <p className="episode-pulse__headline">
              <strong>{views.toLocaleString("ja-JP")}</strong>
              <span>
                {reach.tier === "popular"
                  ? "人以上に届いた人気回"
                  : "人がこの回を読みました"}
              </span>
            </p>
            <div className="episode-pulse__meter" aria-hidden="true">
              <span style={{ width: `${reach.progressPct}%` }} />
            </div>
          </>
        ) : (
          <p className="episode-pulse__fresh-copy">
            このページをシェアしたり、「この回を応援する」ボタンで気持ちを届けられます。
          </p>
        )}
      </div>

      <div className="episode-pulse__cheer">
        <button
          type="button"
          onClick={handleCheer}
          disabled={reachedCap}
          className={`episode-pulse__cheer-btn${hasCheered ? " is-cheered" : ""}${popping ? " is-pop" : ""}`}
          aria-live="polite"
        >
          <Heart
            size={16}
            fill={hasCheered ? "currentColor" : "none"}
            aria-hidden="true"
          />
          <span>
            {reachedCap
              ? "たくさんの応援ありがとう"
              : hasCheered
                ? "応援を届けました"
                : "この回を応援する"}
          </span>
        </button>
        {cheers >= 1 && (
          <span className="episode-pulse__cheer-count" aria-label={`応援 ${cheers}回`}>
            応援 <strong>{cheers.toLocaleString("ja-JP")}</strong>
          </span>
        )}
        {!configured && !hasCheered && (
          <span className="episode-pulse__note">集計連携準備中</span>
        )}
      </div>
    </div>
  );
}
