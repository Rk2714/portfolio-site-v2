import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/noto-serif-jp"; // Japanese serif headings on this page
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Camera,
  Check,
  ChevronLeft,
  Clock3,
  ExternalLink,
  Globe,
  Mail,
  Mic2,
  Share2,
  Sparkles,
  UserRound,
} from "lucide-react";
import {
  getMediaByIdFromCMS,
  getAllMediaFromCMS,
  getAllMediaPosts,
  getSafeYouTubeEmbedUrl,
  type MediaPost,
} from "../../../lib/media-data";
import { hosts, siteContacts } from "../../../lib/site-data";
import { SHARE_SITE_URL, SITE_URL } from "../../../lib/site-config";
import { buildGuestShareCopy, getGuestTakeaways } from "../../../lib/radio-pulse";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import ShareButtons from "../../components/ShareButtons";
import EpisodePulseBar from "../../components/EpisodePulseBar";
import GuestShareSnippet from "../../components/GuestShareSnippet";
import {
  RadioChapterTimeline,
  RadioHeroPlayer,
  RadioPlayerProvider,
  RadioPlayTriggerButton,
} from "../../components/RadioEpisodePlayer";
import TrackedLink from "../../components/TrackedLink";
import TranscriptSection from "../../components/TranscriptSection";

interface Props {
  params: Promise<{ id: string }>;
}

type Guest = NonNullable<MediaPost["guests"]>[number];

const GENERIC_SUMMARY_WORDS = /オープニング|パーソナリティ|ありがとうございました|前半|後半|曲「/;

export async function generateStaticParams() {
  const cmsPosts = await getAllMediaFromCMS();
  const staticPosts = getAllMediaPosts();
  const allPosts = cmsPosts.length > 0 ? cmsPosts : staticPosts;
  return allPosts.map((post) => ({ id: post.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getMediaByIdFromCMS(id);
  if (!post) return { title: "Not Found" };

  const canonicalUrl = `/media/${post.id}`;
  const socialImage = post.thumbnail || "/images/okinawa-sea.jpg";

  return {
    title: `${post.title}｜メディア活動・金城竜弥`,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonicalUrl,
      siteName: "金城竜弥",
      locale: "ja_JP",
      type: "article",
      authors: ["金城竜弥"],
      images: [{ url: socialImage, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [socialImage],
    },
  };
}

function getWatchUrl(embedUrl: string | null, time?: string): string | null {
  if (!embedUrl) return null;
  const videoId = embedUrl.match(/\/embed\/([^?]+)/)?.[1];
  if (!videoId) return null;
  if (!time) return `https://www.youtube.com/watch?v=${videoId}`;

  const [minutes, seconds] = time.split(":").map(Number);
  if (!Number.isFinite(minutes) || !Number.isFinite(seconds)) return null;
  return `https://www.youtube.com/watch?v=${videoId}&t=${minutes * 60 + seconds}`;
}

function getHighlights(post: MediaPost, guest?: Guest) {
  const preferred = guest?.highlightTimes
    ?.map((time) => post.summary.find((item) => item.time === time))
    .filter((item): item is MediaPost["summary"][number] => Boolean(item));

  if (preferred && preferred.length > 0) return preferred.slice(0, 3);
  return post.summary.filter((item) => !GENERIC_SUMMARY_WORDS.test(item.text)).slice(0, 3);
}

function splitHighlightText(text: string) {
  const [titlePart, ...detailParts] = text.split("——");
  const title = titlePart.replace(/^[^：:]+[：:]\s*/, "").trim();
  return {
    title: title || text,
    detail: detailParts.join("——").trim(),
  };
}

function renderGuestName(name: string) {
  if (!name.endsWith("さん")) return name;

  return (
    <>
      {name.slice(0, -2)}
      <span className="guest-feature-honorific">さん</span>
    </>
  );
}

function getGuestLinkPresentation(link: { label: string; url: string }) {
  const normalizedLabel = link.label.toLowerCase();
  const isInstagram = normalizedLabel.includes("instagram") || link.url.includes("instagram.com");
  const isShopOrService = /店舗|予約|サービス|booking|shop|store/i.test(`${link.label} ${link.url}`);

  if (isInstagram) {
    return {
      label: link.label === "Instagram" ? "Instagramで活動を見る" : link.label,
      shortLabel: "Instagram",
      note: "Instagram（外部サイト）",
      icon: Share2,
    };
  }

  if (isShopOrService) {
    return {
      label: link.label,
      shortLabel: link.label,
      note: "店舗・サービス（外部サイト）",
      icon: Globe,
    };
  }

  if (link.url.startsWith("tel:")) {
    return {
      label: link.label,
      shortLabel: "電話で問い合わせる",
      note: "お電話（外部発信）",
      icon: Globe,
    };
  }

  const isGenericOfficialLabel = /^(公式|公式ホームページ|ホームページ|公式hp|公式サイト|web|website|hp)$/i.test(
    link.label.trim(),
  );

  return {
    label: /公式|ホームページ|web|website|hp/i.test(link.label)
      ? link.label
      : `${link.label}を見る`,
    shortLabel: isGenericOfficialLabel ? "公式サイト" : link.label,
    note: "公式ホームページ（外部サイト）",
    icon: Globe,
  };
}

export default async function MediaPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getMediaByIdFromCMS(id);
  if (!post) notFound();

  const guest = post.guests?.[0];
  const isHostsOnly = post.category === "radio" && !guest && Boolean(post.hostIds?.length);
  const hostNames = post.hostIds?.map((hostId) => hosts[hostId]?.name).filter(Boolean).join("・") || "";
  const guestName = (isHostsOnly ? hostNames : guest?.name) || (post.category === "radio" ? "FM21" : "金城竜弥");
  const guestRole = guest?.role || (post.category === "appear" ? "ゲスト出演" : post.categoryLabel);
  const guestQuote = guest?.quote || post.quotes[0] || "";
  const guestClosingQuote =
    guest?.closingQuote || post.quotes.find((quote) => quote !== guestQuote) || "";
  const guestImage = guest?.image || post.thumbnail;
  const heroImage = post.episodeTitle ? post.thumbnail : guestImage;
  const youtubeEmbedUrl = getSafeYouTubeEmbedUrl(post.youtubeUrl);
  const watchUrl = getWatchUrl(youtubeEmbedUrl);
  const highlights = getHighlights(post, guest);
  const chapterItems = highlights.map((item) => {
    const copy = splitHighlightText(item.text);
    return {
      time: item.time,
      title: copy.title,
      detail: copy.detail,
      externalUrl: getWatchUrl(youtubeEmbedUrl, item.time),
    };
  });
  const takeaways = getGuestTakeaways(
    guest,
    chapterItems.map((item) => item.title),
  );
  const recommendedFor = guest?.recommendedFor?.slice(0, 4) || post.tags.slice(0, 4);
  const guestLinks = guest?.links || [];
  const webGuestLinks = guestLinks.filter((l) => /^https?:\/\//i.test(l.url)).slice(0, 2);
  const isRadioEpisode =
    post.category === "radio" || (post.category === "guest" && post.title.includes("いえろーかっし"));
  const shareUrl = `${SHARE_SITE_URL}/media/${post.id}`;
  const shareSnippetText = buildGuestShareCopy(post, guestName, shareUrl, guest);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}/media/${post.id}#article`,
    url: `${SITE_URL}/media/${post.id}`,
    mainEntityOfPage: `${SITE_URL}/media/${post.id}`,
    headline: post.title,
    description: post.excerpt,
    image: heroImage ? new URL(heroImage, SITE_URL).href : undefined,
    inLanguage: "ja",
    isPartOf: { "@type": "WebSite", name: "Yazirusi", url: SITE_URL },
  };

  return (
    <>
      <Navigation />
      <main className="guest-feature-page">
        <RadioPlayerProvider
          embedUrl={youtubeEmbedUrl}
          postId={post.id}
          postTitle={post.title}
          category={post.category}
        >
          <section className="guest-feature-hero">
            <div className="guest-feature-shell guest-feature-hero__grid">
              <div className="guest-feature-hero__copy">
                <Link
                  href={post.category === "radio" || post.category === "guest" ? "/radio" : "/media"}
                  className="guest-feature-back"
                >
                  <ChevronLeft size={14} aria-hidden="true" />
                  {post.category === "radio" || post.category === "guest" ? "放送一覧へ" : "メディア一覧へ"}
                </Link>

                <div className="guest-feature-meta">
                  <span>{post.episodeTitle ? "RADIO / 放送アーカイブ" : `GUEST / ${post.categoryLabel}`}</span>
                  <span>{post.date}</span>
                </div>

                <h1 className={post.episodeTitle ? "guest-feature-episode-title" : undefined}>
                  {post.episodeTitle || renderGuestName(guestName)}
                </h1>
                <p className="guest-feature-role">
                  {post.episodeTitle
                    ? `${post.programLabel}｜${isHostsOnly ? "パーソナリティ" : "ゲスト"}：${guestName}`
                    : guestRole}
                </p>

                {post.episodeTitle ? (
                  <p className="guest-feature-episode-lead">{post.theme}</p>
                ) : (
                  guestQuote && <blockquote className="guest-feature-hero__quote">{guestQuote}</blockquote>
                )}

                <div className="guest-feature-hero__actions">
                  <RadioPlayTriggerButton
                    watchUrl={watchUrl}
                    label={youtubeEmbedUrl ? "この場で聴く・見る" : "この回を聴く"}
                  />
                  {watchUrl && (
                    <a
                      href={watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="guest-feature-secondary-btn"
                    >
                      YouTubeで開く
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>

                {webGuestLinks.length > 0 && (
                  <div className="guest-hero-quicklinks" aria-label="ゲストの活動先リンク">
                    <span className="guest-hero-quicklinks__label">ゲストの活動先</span>
                    {webGuestLinks.map((link) => {
                      const presentation = getGuestLinkPresentation(link);
                      const Icon = presentation.icon;
                      return (
                        <TrackedLink
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          eventName="guest_link_click"
                          eventParams={{
                            page_type: "media_post",
                            post_id: post.id,
                            post_title: post.title,
                            category: post.category,
                            guest_name: guestName,
                            link_label: presentation.shortLabel,
                            position: "hero_quicklink",
                          }}
                          className="guest-hero-quicklink"
                        >
                          <Icon size={13} aria-hidden="true" />
                          <span>{presentation.shortLabel}</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </TrackedLink>
                      );
                    })}
                  </div>
                )}

                <EpisodePulseBar
                  postId={post.id}
                  postTitle={post.title}
                  category={post.category}
                  guestName={guestName}
                />

                <div className="guest-feature-hero__share">
                  <ShareButtons
                    url={shareUrl}
                    title={post.title}
                    postId={post.id}
                    category={post.category}
                  />
                </div>
              </div>

              <RadioHeroPlayer
                heroImage={heroImage}
                imageAlt={
                  post.episodeTitle
                    ? `${post.programLabel}・${post.date}放送の動画サムネイル`
                    : `${guestName}の出演写真`
                }
                programLabel={post.programLabel || "FM21 / RADIO GUEST"}
                date={post.date}
              />
            </div>
          </section>

          <section className="guest-feature-info" data-reveal aria-label="この回の概要">
            <div className="guest-feature-shell guest-feature-info__grid guest-feature-info__grid--spotlight">
              <div className="guest-feature-info__spotlight">
                {guestImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={guestImage}
                    alt=""
                    className="guest-feature-info__avatar"
                  />
                )}
                <div>
                  <span>{isHostsOnly ? "HOSTS｜パーソナリティ" : "GUEST｜ご出演ゲスト"}</span>
                  <strong>{renderGuestName(guestName)}</strong>
                  <small>{guestRole}</small>
                </div>
              </div>
              <div>
                <span>EPISODE</span>
                <strong>{post.date}</strong>
              </div>
              <div>
                <span>HIGHLIGHTS</span>
                <strong>{chapterItems.length ? `${chapterItems.length}つの場面` : "動画で聴く"}</strong>
              </div>
              <div>
                <span>PROGRAM</span>
                <strong>{post.programLabel ? post.programLabel.replace("FM21｜", "FM21 ") : "FM21"}</strong>
              </div>
            </div>
          </section>

          {(takeaways.length > 0 || recommendedFor.length > 0) && (
            <section className="guest-takeaways" data-reveal aria-label="3秒でわかるこの回のポイント">
              <div className="guest-feature-shell">
                <div className="guest-takeaways__head">
                  <p className="guest-feature-eyebrow">
                    <Sparkles size={12} aria-hidden="true" />
                    3 POINTS AT A GLANCE
                  </p>
                  <h2>この回で持ち帰れる3つのこと</h2>
                </div>

                {takeaways.length > 0 && (
                  <div className="guest-takeaways__grid">
                    {takeaways.map((point, idx) => (
                      <article key={point} className="guest-takeaways__card">
                        <span className="guest-takeaways__num">
                          <Check size={13} aria-hidden="true" />
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <p>{point}</p>
                      </article>
                    ))}
                  </div>
                )}

                {recommendedFor.length > 0 && (
                  <div className="guest-takeaways__for">
                    <span>こんな方に聴いてほしい</span>
                    <ul>
                      {recommendedFor.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {post.episodeSummary && post.episodeSummary.length > 0 && (
            <section className="guest-feature-section guest-feature-episode-summary" data-reveal aria-label="放送内容の紹介">
              <div className="guest-feature-shell guest-feature-story__grid">
                <div className="guest-feature-section-intro">
                  <p className="guest-feature-eyebrow">EPISODE STORY</p>
                  <h2>この放送で<br />話したこと。</h2>
                  <p><time dateTime={post.date}>{post.date}</time>放送分。ゲストのお話と放送の見どころをご紹介します。</p>
                </div>
                <div className="guest-feature-episode-summary__body">
                  {post.episodeSummary.map((part) =>
                    typeof part === "string" ? (
                      <p key={part}>{part}</p>
                    ) : (
                      <section key={part.heading} className="guest-feature-story-block">
                        <h3>{part.heading}</h3>
                        {part.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </section>
                    ),
                  )}
                  {post.id === "moshimo-talk-20261126" && (
                    <p>
                      前回は「究極の二択」に挑戦。かっしーときんちゃん、それぞれの選択と理由も、あわせてお楽しみください。<br />
                      <Link href="/media/kyukyoku-nitaku-20261112" className="guest-feature-text-link">前回の放送紹介を読む ↗</Link>
                    </p>
                  )}
                  {post.id === "q-mndi4y_99" && (
                    <p>
                      やよいさんの2回目の出演では、ウォークキャンプと子どもたちの挑戦について伺いました。<br />
                      <Link href="/media/ikeda-yayoi-walk-camp-20261022" className="guest-feature-text-link">2回目のゲスト紹介を見る ↗</Link>
                    </p>
                  )}
                  {post.id === "ikeda-yayoi-walk-camp-20261022" && (
                    <>
                      <p>
                        <strong>やよいさんの前回の出演も、あわせてどうぞ。</strong><br />
                        2026年5月14日の放送では、ベビーシッターのお仕事や、子どもたちに伝える「いのちのおはなし」について伺いました。<br />
                        <Link href="/media/q-mndi4y_99" className="guest-feature-text-link">前回のゲスト紹介を見る ↗</Link><br />
                        <a href="https://www.youtube.com/watch?v=A-P9Zx0D2Vo" target="_blank" rel="noopener noreferrer" className="guest-feature-text-link">前回のラジオをYouTubeで聴く ↗</a>
                      </p>
                      <p>
                        やよいさんの活動は、Instagramでもご覧いただけます。<br />
                        <a href="https://www.instagram.com/ikeda841841/" target="_blank" rel="noopener noreferrer" className="guest-feature-text-link">やよいさんのInstagramを見る ↗</a>
                      </p>
                    </>
                  )}
                </div>
              </div>
            </section>
          )}

          <section id="highlights" className="guest-feature-section guest-feature-story" data-reveal>
            <div className="guest-feature-shell guest-feature-story__grid">
              <div className="guest-feature-section-intro">
                <p className="guest-feature-eyebrow">HIGHLIGHTS / TIMELINE</p>
                <h2>
                  {post.episodeTitle ? "この放送の" : "ゲストの話を"}
                  <br />
                  3つの場面で。
                </h2>
                <p>
                  タイムラインの丸印か見出しを押すと、ページ上部のプレイヤーからその場面がそのまま再生されます。
                </p>
                <span className="guest-feature-marker">右上の ↗ からYouTubeでも開けます</span>
              </div>

              <RadioChapterTimeline items={chapterItems} />
            </div>
          </section>

          {guestClosingQuote && (
            <section className="guest-feature-quote" data-reveal>
              <div className="guest-feature-shell guest-feature-quote__grid">
                <div className="guest-feature-quote__main">
                  <span className="guest-feature-quote-mark">“</span>
                  <blockquote>{guestClosingQuote}</blockquote>
                </div>
                <aside className="guest-feature-listen">
                  <p className="guest-feature-eyebrow">LISTEN TO THE EPISODE</p>
                  <p>{post.excerpt || post.theme || "ゲストの言葉を、そのままの声で。"}</p>
                  {watchUrl && (
                    <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="guest-feature-button guest-feature-button--yellow">
                      YouTubeで聴く
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </aside>
              </div>
            </section>
          )}

          {guest && (
            <section id="guest-profile" className="guest-feature-section guest-feature-profile" data-reveal>
              <div className={`guest-feature-shell guest-feature-profile__grid${guestLinks.length > 0 ? " guest-feature-profile__grid--with-links" : ""}`}>
                <div className="guest-feature-profile__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {guestImage ? <img src={guestImage} alt={`${guestName}のプロフィール写真`} /> : <UserRound size={42} aria-hidden="true" />}
                </div>
                <div className="guest-feature-profile__copy">
                  <p className="guest-feature-eyebrow">ABOUT THE GUEST</p>
                  <h2>{renderGuestName(guestName)}</h2>
                  <p className="guest-feature-role">{guestRole}</p>
                  {guest.bio && <p className="guest-feature-profile__bio">{guest.bio}</p>}

                  {recommendedFor.length > 0 && (
                    <ul className="guest-feature-profile__tags">
                      {recommendedFor.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </div>
                {guestLinks.length > 0 && (
                  <aside className="guest-feature-links" aria-label={`${guestName}の外部リンク`}>
                    <p>EXTERNAL LINKS</p>
                    <h3>ゲストの活動を見る</h3>
                    <div>
                      {guestLinks.map((link) => {
                        const presentation = getGuestLinkPresentation(link);
                        const Icon = presentation.icon;

                        return (
                          <TrackedLink
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            eventName="guest_link_click"
                            eventParams={{
                              page_type: "media_post",
                              post_id: post.id,
                              post_title: post.title,
                              category: post.category,
                              guest_name: guestName,
                              link_label: presentation.label,
                              position: "guest_profile_links",
                            }}
                          >
                            <Icon size={18} aria-hidden="true" />
                            <span>
                              <strong>{presentation.label}</strong>
                              <small>{presentation.note}</small>
                            </span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </TrackedLink>
                        );
                      })}
                    </div>
                  </aside>
                )}
              </div>
            </section>
          )}

          {isRadioEpisode && (
            <section className="guest-share-section" data-reveal aria-label="SNS・LINE紹介用テンプレート">
              <div className="guest-feature-shell">
                <GuestShareSnippet
                  text={shareSnippetText}
                  shareUrl={shareUrl}
                  postId={post.id}
                  postTitle={post.title}
                  category={post.category}
                  guestName={guestName}
                />
              </div>
            </section>
          )}

          {post.summary.length > 0 && (
            <section className="guest-feature-details" data-reveal>
              <div className="guest-feature-shell">
                <details>
                  <summary>
                    <span><Clock3 size={16} aria-hidden="true" />時間付きの内容一覧</span>
                    <span>詳しく見る <ArrowUpRight size={14} aria-hidden="true" /></span>
                  </summary>
                  <div className="guest-feature-details__list">
                    {post.summary.map((item) => {
                      const itemUrl = getWatchUrl(youtubeEmbedUrl, item.time);
                      const content = (
                        <>
                          <time>{item.time}</time>
                          <span>{item.text}</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </>
                      );
                      return itemUrl ? (
                        <a key={`${item.time}-${item.text}`} href={itemUrl} target="_blank" rel="noopener noreferrer">{content}</a>
                      ) : (
                        <div key={`${item.time}-${item.text}`}>{content}</div>
                      );
                    })}
                  </div>
                </details>
              </div>
            </section>
          )}

          {post.transcript && post.id !== "49s43zcmzif8" && (
            <TranscriptSection
              transcript={post.transcript}
              postId={post.id}
              postTitle={post.title}
              category={post.category}
            />
          )}

          {post.hostIds && post.hostIds.length > 0 && (
            <section className="guest-feature-hosts" data-reveal>
              <div className="guest-feature-shell">
                <p className="guest-feature-eyebrow">HOSTS</p>
                <div className="guest-feature-hosts__grid">
                  {post.hostIds.map((hostId) => {
                    const host = hosts[hostId];
                    if (!host) return null;
                    return (
                      <div key={hostId}>
                        <Mic2 size={18} aria-hidden="true" />
                        <strong>{host.name}</strong>
                        <span>{host.role}</span>
                        {host.links?.map((link) => (
                          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                            <Camera size={13} aria-hidden="true" />{link.label}
                          </a>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          <section className="guest-feature-contact" data-reveal>
            <div className="guest-feature-shell guest-feature-contact__inner">
              <div>
                <p className="guest-feature-eyebrow">CONTACT</p>
                <h2>出演・取材のご相談はこちら。</h2>
                <p>ラジオへのゲスト出演や取材・対談のご依頼は、メールまたはInstagramのDMで受け付けています。</p>
                {isRadioEpisode && (
                  <p>
                    金城竜弥への仕事のご相談：<Link href="/training" className="guest-feature-text-link">AI・PC研修</Link> / <Link href="/pricing" className="guest-feature-text-link">個別支援の内容と料金</Link>
                  </p>
                )}
              </div>
              <div className="guest-feature-contact__actions">
                <TrackedLink
                  href="mailto:ryuyakinjo@yazirusi.com"
                  eventName="contact_cta_click"
                  eventParams={{ page_type: "media_post", post_id: post.id, post_title: post.title, category: post.category, position: "media_post_footer", cta_target: "email" }}
                  className="guest-feature-button"
                >
                  <Mail size={15} aria-hidden="true" />メールで連絡する<ArrowUpRight size={15} aria-hidden="true" />
                </TrackedLink>
                <TrackedLink
                  href={siteContacts.instagram}
                  aria-label="YazirusiのInstagram（@yazirusi_kinjo）で連絡"
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="contact_cta_click"
                  eventParams={{ page_type: "media_post", post_id: post.id, post_title: post.title, category: post.category, position: "media_post_footer", cta_target: "instagram" }}
                  className="guest-feature-text-link"
                >
                  <Share2 size={15} aria-hidden="true" />Instagram DM<ArrowUpRight size={15} aria-hidden="true" />
                </TrackedLink>
              </div>
            </div>
          </section>
        </RadioPlayerProvider>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Footer />
    </>
  );
}
