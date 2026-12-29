"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock3,
  Coins,
  FlaskConical,
  Handshake,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
  UserX,
  Users,
  UsersRound,
} from "lucide-react";
import { trackEvent } from "../../../lib/analytics";
import {
  evaluateYohakuCheck,
  YOHAKU_QUESTIONS,
  type YohakuAnswers,
} from "../../../lib/yohaku-check";
import ExecShareBar from "./ExecShareBar";
import LineActionLink from "./LineActionLink";
import LineBrandIcon from "./LineBrandIcon";

interface BackofficeMarginCheckProps {
  placement: "home" | "guides";
}

function renderOptionIcon(value: string) {
  switch (value) {
    case "manual":
      return <UserX size={20} />;
    case "transfer":
      return <Clock3 size={20} />;
    case "meeting":
      return <Briefcase size={20} />;
    case "scale":
      return <TrendingUp size={20} />;
    case "small_1_5":
      return <User size={20} />;
    case "mid_6_20":
      return <Users size={20} />;
    case "large_20plus":
      return <Building2 size={20} />;
    case "pilot":
      return <FlaskConical size={20} />;
    case "team_buyin":
      return <UsersRound size={20} />;
    case "accompany":
      return <Handshake size={20} />;
    default:
      return <Sparkles size={20} />;
  }
}

export default function BackofficeMarginCheck({ placement }: BackofficeMarginCheckProps) {
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [draft, setDraft] = useState<Partial<YohakuAnswers>>({});

  const isComplete = stepIndex >= YOHAKU_QUESTIONS.length;
  const currentQuestion = !isComplete ? YOHAKU_QUESTIONS[stepIndex] : null;
  const pageType = placement === "home" ? "home" : "guides";

  const result = useMemo(() => {
    if (!isComplete || !draft.bottleneck || !draft.orgScale || !draft.approach) {
      return null;
    }
    return evaluateYohakuCheck({
      bottleneck: draft.bottleneck,
      orgScale: draft.orgScale,
      approach: draft.approach,
    });
  }, [isComplete, draft.bottleneck, draft.orgScale, draft.approach]);

  const progressPercent = isComplete
    ? 100
    : Math.round(((stepIndex + 1) / YOHAKU_QUESTIONS.length) * 100);

  function handleSelect(questionKey: keyof YohakuAnswers, value: string) {
    const nextDraft: Partial<YohakuAnswers> = {
      ...draft,
      [questionKey]: value,
    };
    setDraft(nextDraft);

    trackEvent("yohaku_check_step", {
      page_type: pageType,
      position: `${placement}_step_${stepIndex + 1}`,
      category: `${questionKey}:${value}`,
    });

    const nextStep = stepIndex + 1;
    setStepIndex(nextStep);

    if (
      nextStep >= YOHAKU_QUESTIONS.length &&
      nextDraft.bottleneck &&
      nextDraft.orgScale &&
      nextDraft.approach
    ) {
      const evaluated = evaluateYohakuCheck({
        bottleneck: nextDraft.bottleneck,
        orgScale: nextDraft.orgScale,
        approach: nextDraft.approach,
      });
      trackEvent("yohaku_check_complete", {
        page_type: pageType,
        position: placement,
        category: `${evaluated.answers.bottleneck}_${evaluated.answers.orgScale}_${evaluated.answers.approach}`,
        cta_target: evaluated.recommendedGuide.id,
      });
    }
  }

  function handleBack() {
    setStepIndex((prev) => Math.max(0, prev - 1));
  }

  function handleReset() {
    setDraft({});
    setStepIndex(0);
  }

  return (
    <div className="yohaku-check" aria-live="polite">
      <div className="yohaku-check__top">
        <div className="yohaku-check__status">
          <span className="yohaku-check__badge">
            <Sparkles size={13} aria-hidden="true" />
            {isComplete ? "診断結果" : currentQuestion?.stepLabel}
          </span>
          <span className="yohaku-check__time">
            {isComplete ? "最初の一手" : "3タップ・約30秒"}
          </span>
        </div>
        <div
          className="yohaku-check__progress"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="診断の進行状況"
        >
          <span style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {!isComplete && currentQuestion && (
        <div key={currentQuestion.key} className="yohaku-check__body">
          <h3 className="yohaku-check__question">{currentQuestion.title}</h3>
          {currentQuestion.helper && (
            <p className="yohaku-check__helper">{currentQuestion.helper}</p>
          )}

          <div className="yohaku-check__options" role="group" aria-label={currentQuestion.title}>
            {currentQuestion.options.map((opt) => {
              const selected = draft[currentQuestion.key] === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  className={`yohaku-check__option${selected ? " is-selected" : ""}`}
                  aria-pressed={selected}
                  onClick={() => handleSelect(currentQuestion.key, opt.value)}
                >
                  <span className="yohaku-check__option-icon" aria-hidden="true">
                    {renderOptionIcon(opt.value)}
                  </span>
                  <span className="yohaku-check__option-main">
                    <strong>{opt.label}</strong>
                    <small>{opt.hint}</small>
                  </span>
                  <ArrowRight className="yohaku-check__option-arrow" size={18} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {stepIndex > 0 && (
            <div className="yohaku-check__nav">
              <button type="button" className="yohaku-check__text-btn" onClick={handleBack}>
                <ArrowLeft size={15} aria-hidden="true" />
                ひとつ戻る
              </button>
            </div>
          )}
        </div>
      )}

      {isComplete && result && (
        <div className="yohaku-check__result">
          <ul className="yohaku-check__chips" aria-label="選んだ内容">
            <li>{result.answerLabels.bottleneck}</li>
            <li>{result.answerLabels.orgScale}</li>
            <li>{result.answerLabels.approach}</li>
          </ul>

          <div className="yohaku-check__result-card">
            <div className="yohaku-check__result-head">
              <span className="yohaku-check__result-eyebrow">
                <CheckCircle2 size={15} aria-hidden="true" />
                最初の一手
              </span>
              <h3>{result.firstTaskTitle}</h3>
            </div>

            <div className="yohaku-check__result-body">
              <p className="yohaku-check__why">{result.whyThisFirst}</p>

              <dl className="yohaku-check__details">
                <div>
                  <dt>
                    <Coins size={14} aria-hidden="true" />
                    目安
                  </dt>
                  <dd>{result.costAndPace}</dd>
                </div>
                <div>
                  <dt>
                    <ShieldCheck size={14} aria-hidden="true" />
                    安全ライン
                  </dt>
                  <dd>{result.riskGuardrail}</dd>
                </div>
              </dl>

              <div className="yohaku-check__actions">
                <LineActionLink
                  className="refresh-button refresh-button--primary"
                  prefillMessage={result.linePrefillMessage}
                  eventName="contact_cta_click"
                  eventParams={{
                    page_type: pageType,
                    position: `${placement}_yohaku_result_line`,
                    cta_target: `line_yohaku_${result.recommendedGuide.id}`,
                  }}
                >
                  <LineBrandIcon variant="badge" size={16} />
                  <span>
                    この結果で相談<span className="sr-only">（LINE）</span>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </LineActionLink>
                <Link
                  className="refresh-button refresh-button--secondary"
                  href={result.recommendedGuide.path}
                >
                  ガイドを見る
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <ExecShareBar
                compact
                placement="yohaku_result"
                targetGuidePath={result.recommendedGuide.path}
                heading="事務局へ「見てみて」と送る"
              />
            </div>
          </div>

          <div className="yohaku-check__nav yohaku-check__nav--split">
            <button type="button" className="yohaku-check__text-btn" onClick={handleReset}>
              <RotateCcw size={15} aria-hidden="true" />
              もう一度試す
            </button>
            <Link href={result.recommendedStep.href} className="yohaku-check__detail-link">
              進め方の詳細を見る →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
