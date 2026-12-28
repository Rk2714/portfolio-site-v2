#!/usr/bin/env python3
"""Render 11 Yazirusi Official LINE Flex card hero images (1200x780, 20:13, <250KB JPEG).

Strictly follows Yazirusi_研修資料トンマナ規定_v1.md:
- Background: washi off-white #F7F6F1
- Surface: #FCFCFA, Border: #CFD8DA
- Text: #202C31 (primary), #52616A (secondary)
- Accent: #174F34 (single accent), Tint: #E3EFE6
- Real photos only (kinjo-working.webp, headshot.webp) — never AI-generated portraits.
- No '!', no '【】', separator '｜', kanji counts (一つ/三つ/一件), no DX/ST/無料相談.
"""

from __future__ import annotations

import base64
import os
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = REPO_ROOT / "public" / "images" / "line" / "cards"
CHROME = "/usr/bin/google-chrome"

WIDTH = 1200
HEIGHT = 780
TARGET_MAX_BYTES = 250_000


def to_data_uri(path: Path) -> str:
    data = path.read_bytes()
    b64 = base64.b64encode(data).decode("ascii")
    mime = "image/webp" if path.suffix.lower() == ".webp" else "image/jpeg"
    return f"data:{mime};base64,{b64}"


WORKING_URI = to_data_uri(REPO_ROOT / "public" / "images" / "kinjo-working.webp")
HEADSHOT_URI = to_data_uri(REPO_ROOT / "public" / "images" / "headshot.webp")


BASE_CSS = f"""
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: {WIDTH}px;
    height: {HEIGHT}px;
    overflow: hidden;
    background: #F7F6F1;
    color: #202C31;
    font-family: "Noto Sans CJK JP", "IPAGothic", sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .canvas {{
    position: relative;
    width: {WIDTH}px;
    height: {HEIGHT}px;
    background: #F7F6F1;
    padding: 58px 64px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  .top-stripe {{
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 12px;
    background: #174F34;
  }}
  .label {{
    display: inline-flex;
    align-items: center;
    gap: 10px;
    align-self: flex-start;
    padding: 9px 22px;
    border-radius: 999px;
    background: #E3EFE6;
    color: #174F34;
    font-size: 23px;
    font-weight: 700;
    letter-spacing: 0.02em;
    white-space: nowrap;
  }}
  .label svg {{
    width: 22px;
    height: 22px;
    flex-shrink: 0;
  }}
  .heading {{
    font-size: 52px;
    font-weight: 900;
    line-height: 1.28;
    letter-spacing: -0.025em;
    color: #202C31;
  }}
  .lead {{
    font-size: 26px;
    font-weight: 500;
    line-height: 1.55;
    color: #52616A;
  }}
  .chip-row {{
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }}
  .chip {{
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: 12px;
    background: #FCFCFA;
    border: 2px solid #CFD8DA;
    color: #202C31;
    font-size: 22px;
    font-weight: 700;
    white-space: nowrap;
  }}
  .chip--green {{
    background: #E3EFE6;
    border-color: #B8D1BE;
    color: #174F34;
  }}
  .brand-footer {{
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 22px;
    border-top: 2px solid #CFD8DA;
  }}
  .author {{
    display: flex;
    align-items: center;
    gap: 18px;
  }}
  .avatar {{
    width: 72px;
    height: 72px;
    border-radius: 50%;
    object-fit: cover;
    object-position: 50% 18%;
    border: 3px solid #FFFFFF;
    box-shadow: 0 2px 8px rgba(32, 44, 49, 0.12);
    flex-shrink: 0;
  }}
  .author-text strong {{
    display: block;
    font-size: 23px;
    font-weight: 800;
    color: #202C31;
  }}
  .author-text span {{
    display: block;
    font-size: 19px;
    font-weight: 500;
    color: #52616A;
    margin-top: 2px;
  }}
  .wordmark {{
    font-size: 24px;
    font-weight: 900;
    color: #174F34;
    letter-spacing: 0.02em;
  }}
"""


def wrap_doc(body_html: str, extra_css: str = "") -> str:
    return f"""<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8" />
<style>{BASE_CSS}{extra_css}</style>
</head>
<body>{body_html}</body>
</html>
"""


def card_welcome() -> str:
    return wrap_doc(
        f"""
        <div class="canvas split">
          <div class="top-stripe"></div>
          <div class="left">
            <div class="label">Yazirusi 公式LINE</div>
            <div class="heading" style="font-size:49px;margin-top:26px;">現場の仕事、<br>一件だけ一緒に<br>整えます。</div>
            <div class="lead" style="font-size:22px;margin-top:22px;">医療・介護現場の業務改善パートナー<br>金城竜弥｜看護師経験 約15年</div>
            <div class="chip-row" style="margin-top:34px;gap:11px;">
              <div class="chip chip--green">押し売りなし</div>
              <div class="chip chip--green">一斉配信なし</div>
              <div class="chip">相談のみで終了可</div>
            </div>
          </div>
          <div class="right">
            <div class="photo-frame">
              <img src="{WORKING_URI}" alt="金城竜弥" />
            </div>
            <div class="photo-caption">沖縄県中城村｜オンライン全国対応</div>
          </div>
        </div>
        """,
        """
        .split {
          flex-direction: row;
          align-items: stretch;
          gap: 44px;
          padding: 58px 56px 54px 64px;
        }
        .left {
          flex: 1.08;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .right {
          flex: 0.92;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 16px;
        }
        .photo-frame {
          width: 100%;
          height: 556px;
          border-radius: 28px;
          overflow: hidden;
          border: 4px solid #FCFCFA;
          box-shadow: 0 12px 32px rgba(32, 44, 49, 0.12);
          background: #E3EFE6;
        }
        .photo-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 72% 22%;
        }
        .photo-caption {
          text-align: center;
          font-size: 20px;
          font-weight: 700;
          color: #52616A;
        }
        """,
    )


def card_consultation() -> str:
    return wrap_doc(
        f"""
        <div class="canvas">
          <div class="top-stripe"></div>
          <div>
            <div class="label">初回AI活用相談｜60分・5,000円（税込）</div>
            <div class="heading" style="margin-top:26px;">一件の困りごとを、<br>一枚の方針メモに。</div>
            <div class="lead" style="margin-top:16px;">記録・請求・集計から一つ選び、次の一手を整理します。</div>
          </div>
          <div class="steps">
            <div class="step">
              <div class="time">10分</div>
              <div class="name">ヒアリング</div>
              <div class="desc">今の困りごとを確認</div>
            </div>
            <div class="arrow">→</div>
            <div class="step step--accent">
              <div class="time">30分</div>
              <div class="name">事例と対話</div>
              <div class="desc">似た現場の例を共有</div>
            </div>
            <div class="arrow">→</div>
            <div class="step">
              <div class="time">10分</div>
              <div class="name">振り返り</div>
              <div class="desc">整理内容を確認</div>
            </div>
            <div class="arrow">→</div>
            <div class="step step--tint">
              <div class="time">10分</div>
              <div class="name">方針メモ</div>
              <div class="desc">次の一手を一枚に</div>
            </div>
          </div>
          <div class="brand-footer">
            <div class="author">
              <img class="avatar" src="{HEADSHOT_URI}" alt="金城竜弥" />
              <div class="author-text">
                <strong>相談だけで終わっても大丈夫です</strong>
                <span>オンライン全国対応｜訪問もご相談いただけます</span>
              </div>
            </div>
            <div class="wordmark">Yazirusi</div>
          </div>
        </div>
        """,
        """
        .steps {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .step {
          flex: 1;
          background: #FCFCFA;
          border: 2px solid #CFD8DA;
          border-radius: 20px;
          padding: 26px 18px;
          text-align: center;
        }
        .step--accent {
          border-color: #174F34;
          border-width: 3px;
        }
        .step--tint {
          background: #E3EFE6;
          border-color: #B8D1BE;
        }
        .time {
          font-size: 38px;
          font-weight: 900;
          color: #174F34;
          line-height: 1.1;
        }
        .name {
          margin-top: 12px;
          font-size: 24px;
          font-weight: 800;
          color: #202C31;
        }
        .desc {
          margin-top: 8px;
          font-size: 18px;
          color: #52616A;
          font-weight: 500;
        }
        .arrow {
          font-size: 30px;
          font-weight: 900;
          color: #52616A;
          flex-shrink: 0;
        }
        """,
    )


def card_diagnosis() -> str:
    return wrap_doc(
        f"""
        <div class="canvas">
          <div class="top-stripe"></div>
          <div>
            <div class="label">30秒お悩み診断｜文字入力なし</div>
            <div class="heading" style="margin-top:26px;">三つの質問で、<br>合う進め方をご案内。</div>
            <div class="lead" style="margin-top:16px;">ボタンをタップするだけで、改善アプローチと匿名事例が届きます。</div>
          </div>
          <div class="grid4">
            <div class="tile">
              <div class="num">01</div>
              <div>
                <strong>記録・転記の手間</strong>
                <span>録音とAIで下書きづくり</span>
              </div>
            </div>
            <div class="tile">
              <div class="num">02</div>
              <div>
                <strong>月末の請求・集計</strong>
                <span>定型作業の整理と自動化</span>
              </div>
            </div>
            <div class="tile">
              <div class="num">03</div>
              <div>
                <strong>引き継ぎ・資料探し</strong>
                <span>資料から根拠ある答えへ</span>
              </div>
            </div>
            <div class="tile">
              <div class="num">04</div>
              <div>
                <strong>AIの現場定着</strong>
                <span>今ある道具のまま続ける</span>
              </div>
            </div>
          </div>
          <div class="brand-footer">
            <div class="author">
              <img class="avatar" src="{HEADSHOT_URI}" alt="金城竜弥" />
              <div class="author-text">
                <strong>まだ相談内容をまとめていなくて大丈夫です</strong>
                <span>個人情報の入力は不要｜何度でもやり直せます</span>
              </div>
            </div>
            <div class="wordmark">Yazirusi</div>
          </div>
        </div>
        """,
        """
        .grid4 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }
        .tile {
          background: #FCFCFA;
          border: 2px solid #CFD8DA;
          border-radius: 20px;
          padding: 24px 26px;
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .num {
          width: 58px;
          height: 58px;
          border-radius: 16px;
          background: #E3EFE6;
          color: #174F34;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 900;
          flex-shrink: 0;
        }
        .tile strong {
          display: block;
          font-size: 25px;
          font-weight: 800;
          color: #202C31;
        }
        .tile span {
          display: block;
          font-size: 19px;
          color: #52616A;
          margin-top: 4px;
        }
        """,
    )


def card_diag_result(
    title: str,
    before_head: str,
    before_desc: str,
    after_head: str,
    after_desc: str,
    tools: str,
    case_line: str,
) -> str:
    return wrap_doc(
        f"""
        <div class="canvas">
          <div class="top-stripe"></div>
          <div>
            <div class="label">診断結果｜{title}</div>
            <div class="heading" style="font-size:46px;margin-top:24px;">{after_head}</div>
          </div>
          <div class="compare">
            <div class="box box--before">
              <div class="tag">よくある状態</div>
              <div class="box-title">{before_head}</div>
              <div class="box-desc">{before_desc}</div>
            </div>
            <div class="c-arrow">→</div>
            <div class="box box--after">
              <div class="tag tag--green">改善の方向性</div>
              <div class="box-title box-title--green">{after_head}</div>
              <div class="box-desc">{after_desc}</div>
              <div class="tool-pill">{tools}</div>
            </div>
          </div>
          <div class="brand-footer">
            <div class="case-note">匿名事例｜{case_line}</div>
            <div class="wordmark">Yazirusi</div>
          </div>
        </div>
        """,
        """
        .compare {
          display: flex;
          align-items: stretch;
          gap: 20px;
        }
        .box {
          flex: 1;
          border-radius: 24px;
          padding: 34px 30px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 16px;
        }
        .box--before {
          background: #FCFCFA;
          border: 2px solid #CFD8DA;
        }
        .box--after {
          background: #E3EFE6;
          border: 3px solid #174F34;
        }
        .tag {
          align-self: flex-start;
          font-size: 19px;
          font-weight: 800;
          color: #52616A;
          background: #ECEFE9;
          padding: 6px 16px;
          border-radius: 999px;
        }
        .tag--green {
          background: #174F34;
          color: #FFFFFF;
        }
        .box-title {
          font-size: 25px;
          font-weight: 900;
          line-height: 1.35;
          color: #202C31;
          white-space: nowrap;
        }
        .box-title--green {
          color: #174F34;
        }
        .box-desc {
          font-size: 20px;
          line-height: 1.55;
          color: #52616A;
          font-weight: 500;
        }
        .box--after .box-desc {
          color: #202C31;
        }
        .tool-pill {
          align-self: flex-start;
          background: #FCFCFA;
          border: 2px solid #B8D1BE;
          color: #174F34;
          font-size: 16.5px;
          font-weight: 800;
          padding: 8px 16px;
          border-radius: 10px;
          margin-top: 4px;
          white-space: nowrap;
        }
        .c-arrow {
          display: flex;
          align-items: center;
          font-size: 44px;
          font-weight: 900;
          color: #174F34;
          flex-shrink: 0;
        }
        .case-note {
          font-size: 21px;
          font-weight: 700;
          color: #52616A;
        }
        """,
    )


def card_business() -> str:
    return wrap_doc(
        """
        <div class="canvas">
          <div class="top-stripe"></div>
          <div>
            <div class="label">法人伴走｜チーム全体の定着を支援</div>
            <div class="heading" style="margin-top:26px;">現場で続く仕組みを、<br>一緒に整える。</div>
            <div class="lead" style="margin-top:14px;">まず1か月から試せます。現場訪問・オンラインの両方に対応。</div>
          </div>
          <div class="plans">
            <div class="plan plan--main">
              <div class="p-badge">基本</div>
              <div class="p-freq">週1回・月4回</div>
              <div class="p-price">月10万円</div>
              <div class="p-tax">税抜（税込110,000円）</div>
            </div>
            <div class="plan">
              <div class="p-freq">2週に1回</div>
              <div class="p-price">月5万円</div>
              <div class="p-tax">税抜（税込55,000円）</div>
            </div>
            <div class="plan">
              <div class="p-freq">月1回</div>
              <div class="p-price">月2万5千円</div>
              <div class="p-tax">税抜（税込27,500円）</div>
            </div>
          </div>
          <div class="brand-footer">
            <div class="case-note">月末レポート・LINE相談付き｜請求書払い・見積書発行に対応</div>
            <div class="wordmark">Yazirusi</div>
          </div>
        </div>
        """,
        """
        .plans {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .plan {
          background: #FCFCFA;
          border: 2px solid #CFD8DA;
          border-radius: 22px;
          padding: 36px 24px 32px;
          text-align: center;
          position: relative;
        }
        .plan--main {
          background: #E3EFE6;
          border: 3px solid #174F34;
        }
        .p-badge {
          position: absolute;
          top: -16px;
          left: 50%;
          transform: translateX(-50%);
          background: #174F34;
          color: #FFFFFF;
          font-size: 19px;
          font-weight: 800;
          padding: 4px 20px;
          border-radius: 999px;
        }
        .p-freq {
          font-size: 24px;
          font-weight: 800;
          color: #202C31;
        }
        .p-price {
          margin-top: 14px;
          font-size: 46px;
          font-weight: 900;
          color: #174F34;
          line-height: 1.15;
        }
        .p-tax {
          margin-top: 10px;
          font-size: 19px;
          color: #52616A;
          font-weight: 600;
        }
        .case-note {
          font-size: 21px;
          font-weight: 700;
          color: #52616A;
        }
        """,
    )


def card_training() -> str:
    return wrap_doc(
        """
        <div class="canvas">
          <div class="top-stripe"></div>
          <div>
            <div class="label">AI・PC研修｜2名から・5名まで同額</div>
            <div class="heading" style="margin-top:26px;">いつもの仕事に、<br>使える学びを。</div>
            <div class="lead" style="margin-top:14px;">ChatGPT・Gemini・ClaudeやPC基本操作を、現場に合わせて学びます。</div>
          </div>
          <div class="offers">
            <div class="offer">
              <div class="o-time">90分｜講義・実演・質疑</div>
              <div class="o-title">AI・PC基礎レクチャー</div>
              <div class="o-price">27,500円<span>（税込・1組）</span></div>
            </div>
            <div class="offer offer--main">
              <div class="o-time">120分｜手を動かして体験</div>
              <div class="o-title">仕事の効率化・実践研修</div>
              <div class="o-price">44,000円<span>（税込・1組）</span></div>
            </div>
          </div>
          <div class="brand-footer">
            <div class="case-note">スタート記念価格｜事前打合せ30分・配布資料付き｜6名以上は個別見積</div>
            <div class="wordmark">Yazirusi</div>
          </div>
        </div>
        """,
        """
        .offers {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .offer {
          background: #FCFCFA;
          border: 2px solid #CFD8DA;
          border-radius: 24px;
          padding: 36px 32px;
        }
        .offer--main {
          background: #E3EFE6;
          border: 3px solid #174F34;
        }
        .o-time {
          font-size: 20px;
          font-weight: 800;
          color: #174F34;
        }
        .o-title {
          margin-top: 12px;
          font-size: 33px;
          font-weight: 900;
          color: #202C31;
          line-height: 1.25;
        }
        .o-price {
          margin-top: 18px;
          font-size: 46px;
          font-weight: 900;
          color: #174F34;
        }
        .o-price span {
          font-size: 20px;
          font-weight: 700;
          color: #52616A;
          margin-left: 6px;
        }
        .case-note {
          font-size: 21px;
          font-weight: 700;
          color: #52616A;
        }
        """,
    )


def card_member() -> str:
    return wrap_doc(
        f"""
        <div class="canvas member-canvas">
          <div class="top-stripe"></div>
          <div>
            <div class="label">購入済みの方専用｜日程・残回数</div>
            <div class="heading" style="font-size:44px;margin-top:18px;">購入時の条件そのまま、<br>安心してご相談ください。</div>
            <div class="lead" style="font-size:23px;margin-top:8px;">記録を照合のうえ、正確にご案内します。</div>
          </div>
          <div class="points">
            <div class="point">
              <div class="check">✓</div>
              <div>
                <strong>購入時の条件を維持</strong>
                <span>時間・料金・期限は変わりません</span>
              </div>
            </div>
            <div class="point">
              <div class="check">✓</div>
              <div>
                <strong>新しく購入し直す必要なし</strong>
                <span>残回数や次回日程をそのまま確認</span>
              </div>
            </div>
            <div class="point">
              <div class="check">✓</div>
              <div>
                <strong>前日までの変更は無料</strong>
                <span>急病などは当日もご相談ください</span>
              </div>
            </div>
          </div>
          <div class="brand-footer" style="padding-top:16px;">
            <div class="author">
              <img class="avatar" style="width:62px;height:62px;" src="{HEADSHOT_URI}" alt="金城竜弥" />
              <div class="author-text">
                <strong style="font-size:21px;">変更・取消のご連絡は金城が確認して確定します</strong>
                <span style="font-size:18px;">お申し込み時のお名前と希望日時をお知らせください</span>
              </div>
            </div>
            <div class="wordmark">Yazirusi</div>
          </div>
        </div>
        """,
        """
        .member-canvas {
          padding: 44px 64px 36px;
        }
        .points {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .point {
          background: #FCFCFA;
          border: 2px solid #CFD8DA;
          border-radius: 16px;
          padding: 15px 24px;
          display: flex;
          align-items: center;
          gap: 18px;
        }
        .check {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #174F34;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 900;
          flex-shrink: 0;
        }
        .point strong {
          display: block;
          font-size: 24px;
          font-weight: 800;
          color: #202C31;
        }
        .point span {
          display: block;
          font-size: 18.5px;
          color: #52616A;
          margin-top: 2px;
        }
        """,
    )


def card_media() -> str:
    return wrap_doc(
        f"""
        <div class="canvas">
          <div class="top-stripe"></div>
          <div>
            <div class="label">事例・方針メモ・ラジオ｜Yazirusi</div>
            <div class="heading" style="margin-top:26px;">現場の記録と、<br>FM21の放送アーカイブ。</div>
            <div class="lead" style="margin-top:14px;">自社で測った時間と、方針メモの見本をご覧いただけます。</div>
          </div>
          <div class="metrics">
            <div class="metric">
              <div class="m-label">請求書作成（1枚）</div>
              <div class="m-val">5分以内</div>
              <div class="m-sub">15〜20分から3〜4分の1</div>
            </div>
            <div class="metric metric--tint">
              <div class="m-label">会計・領収書整理</div>
              <div class="m-val">15時間未満</div>
              <div class="m-sub">年間28時間以上を削減</div>
            </div>
            <div class="metric">
              <div class="m-label">プレゼン資料作成</div>
              <div class="m-val">約1時間</div>
              <div class="m-sub">ほぼ丸1日から短縮</div>
            </div>
          </div>
          <div class="brand-footer">
            <div class="author">
              <img class="avatar" src="{HEADSHOT_URI}" alt="金城竜弥" />
              <div class="author-text">
                <strong>FM21「いえろーかっし～」パーソナリティ</strong>
                <span>医療・働き方・地域活動の発信も公開中</span>
              </div>
            </div>
            <div class="wordmark">Yazirusi</div>
          </div>
        </div>
        """,
        """
        .metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .metric {
          background: #FCFCFA;
          border: 2px solid #CFD8DA;
          border-radius: 22px;
          padding: 32px 24px;
          text-align: center;
        }
        .metric--tint {
          background: #E3EFE6;
          border-color: #B8D1BE;
        }
        .m-label {
          font-size: 20px;
          font-weight: 700;
          color: #52616A;
        }
        .m-val {
          margin-top: 12px;
          font-size: 46px;
          font-weight: 900;
          color: #174F34;
          line-height: 1.15;
        }
        .m-sub {
          margin-top: 10px;
          font-size: 19px;
          font-weight: 700;
          color: #202C31;
        }
        """,
    )


def card_gift_notebooklm() -> str:
    return wrap_doc(
        f"""
        <div class="canvas">
          <div class="top-stripe"></div>
          <div>
            <div class="label">無料ガイド 01｜NotebookLM × Googleの道具</div>
            <div class="heading" style="margin-top:24px;">バックオフィス向け<br>NotebookLM はじめの三つの型</div>
            <div class="lead" style="margin-top:14px;">売り込みや一斉配信はありません。社内共有してお使いいただけます。</div>
          </div>
          <div class="gift-grid">
            <div class="gift-tile gift-tile--tint">
              <div class="g-num">型 01｜総務・新人教育</div>
              <div class="g-title">就業規則を<br>勉強ノート帳に</div>
              <div class="g-desc">要約・図解・マインドマップで<br>すぐ振り返れる</div>
            </div>
            <div class="gift-tile">
              <div class="g-num">型 02｜会議・資料づくり</div>
              <div class="g-title">会議録から<br>資料編集まで</div>
              <div class="g-desc">Gemini連携で文書・表・<br>スライドへつなぐ</div>
            </div>
            <div class="gift-tile">
              <div class="g-num">型 03｜シフト検討</div>
              <div class="g-title">勤務ルールの<br>整理と確認</div>
              <div class="g-desc">仮名メモでたたき台補助<br>最終確定は人が確認</div>
            </div>
          </div>
          <div class="brand-footer">
            <div class="author">
              <img class="avatar" src="{HEADSHOT_URI}" alt="金城竜弥" />
              <div class="author-text">
                <strong>合言葉「ノート」でいつでも受け取れます</strong>
                <span>架空データ中心｜個人情報なしで試せる手順つき</span>
              </div>
            </div>
            <div class="wordmark">Yazirusi</div>
          </div>
        </div>
        """,
        """
        .gift-grid {
          display: flex;
          gap: 18px;
        }
        .gift-tile {
          flex: 1;
          background: #FCFCFA;
          border: 2px solid #CFD8DA;
          border-radius: 22px;
          padding: 24px 22px;
        }
        .gift-tile--tint {
          background: #E3EFE6;
          border-color: #174F34;
          border-width: 3px;
        }
        .g-num {
          font-size: 18px;
          font-weight: 800;
          color: #174F34;
          white-space: nowrap;
        }
        .g-title {
          margin-top: 12px;
          font-size: 27px;
          font-weight: 900;
          color: #202C31;
          line-height: 1.32;
        }
        .g-desc {
          margin-top: 12px;
          font-size: 18px;
          font-weight: 500;
          color: #52616A;
          line-height: 1.55;
        }
        """,
    )


def card_gift_checklist() -> str:
    return wrap_doc(
        f"""
        <div class="canvas">
          <div class="top-stripe"></div>
          <div>
            <div class="label">無料ガイド 02｜はじめ方チェックリスト</div>
            <div class="heading" style="margin-top:24px;">バックオフィスが楽になる<br>最初の一業務えらび</div>
            <div class="lead" style="margin-top:14px;">一般企業の事務から医療・介護・福祉の裏方業務まで使えます。</div>
          </div>
          <div class="check-rows">
            <div class="check-row check-row--accent">
              <div class="c-badge">五つの基準</div>
              <div class="c-text">くり返す・打ち直す・戻せる・個人情報なし・属人化を点検</div>
            </div>
            <div class="check-row">
              <div class="c-badge">業種例</div>
              <div class="c-text">総務・経理・会議録・シフト調整・訪問看護ステーション</div>
            </div>
            <div class="check-row">
              <div class="c-badge">三つの安全</div>
              <div class="c-text">対象は一件だけ・試す期間を区切る・人が最後に確認</div>
            </div>
          </div>
          <div class="brand-footer">
            <div class="author">
              <img class="avatar" src="{HEADSHOT_URI}" alt="金城竜弥" />
              <div class="author-text">
                <strong>合言葉「チェック」でいつでも受け取れます</strong>
                <span>社内打合せでそのまま使えるチェック項目つき</span>
              </div>
            </div>
            <div class="wordmark">Yazirusi</div>
          </div>
        </div>
        """,
        """
        .check-rows {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .check-row {
          display: flex;
          align-items: center;
          gap: 22px;
          background: #FCFCFA;
          border: 2px solid #CFD8DA;
          border-radius: 18px;
          padding: 22px 26px;
        }
        .check-row--accent {
          background: #E3EFE6;
          border-color: #174F34;
          border-width: 3px;
        }
        .c-badge {
          min-width: 146px;
          text-align: center;
          padding: 10px 16px;
          border-radius: 12px;
          background: #174F34;
          color: #FFFFFF;
          font-size: 22px;
          font-weight: 800;
          white-space: nowrap;
        }
        .c-text {
          font-size: 24px;
          font-weight: 800;
          color: #202C31;
          line-height: 1.4;
        }
        """,
    )


CARDS = {
    "welcome.jpg": card_welcome,
    "consultation.jpg": card_consultation,
    "diagnosis.jpg": card_diagnosis,
    "diag-copy.jpg": lambda: card_diag_result(
        "記録・転記の手間",
        "同じ情報を何度も入力",
        "記録・請求・集計で、同じ内容を打ち直す手間が増えている状態。",
        "録音＋AIで、記録の下書きづくり",
        "会議や面談の録音から下書きをつくり、人は内容を確認して整えるだけにします。",
        "PLAUD Note ＋ Gemini",
        "福祉の現場｜記録のどこに手間がかかるかを整理",
    ),
    "diag-calendar.jpg": lambda: card_diag_result(
        "月末の請求・集計",
        "月末に集計作業が集中",
        "数字をそろえるだけで時間がかかり、確認に追われてしまう状態。",
        "定型作業＋自動化",
        "請求・集計・転記の流れを小さな範囲から整え、例外だけを人が見ます。",
        "Google Workspace ＋ ノーコードツール",
        "レジャー施設｜受付から精算までを扱える仕組みに",
    ),
    "diag-folder.jpg": lambda: card_diag_result(
        "引き継ぎ・資料探し",
        "資料の場所がバラバラ",
        "分かる人が限られ、担当者が休むと探すのに時間がかかる状態。",
        "資料＋AIで、根拠のある答え",
        "マニュアルや過去の資料とAIを組み合わせ、根拠を示して調べ直しを減らします。",
        "NotebookLM ＋ Gemini",
        "建設業｜業務の見直しをスタッフ育成と並行して進行",
    ),
    "diag-sprout.jpg": lambda: card_diag_result(
        "AIの現場定着",
        "使う場面が決まらず続かない",
        "試してはみたものの、毎日の手順に入らず元に戻ってしまう状態。",
        "今ある道具＋AIで、手順のまま使う",
        "慣れたスプレッドシートや会計ソフトと手順を組み合わせ、無理なく続けます。",
        "Google Workspace・MoneyForward・Excel",
        "医療・介護の現場｜業務に合わせてAIの使い方を整理",
    ),
    "business.jpg": card_business,
    "training.jpg": card_training,
    "member.jpg": card_member,
    "media.jpg": card_media,
    "gift-notebooklm.jpg": card_gift_notebooklm,
    "gift-checklist.jpg": card_gift_checklist,
}


def render_card(filename: str, html: str, out_jpg: Path) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        html_path = tmp_path / f"{filename}.html"
        png_path = tmp_path / f"{filename}.png"
        html_path.write_text(html, encoding="utf-8")

        cmd = [
            CHROME,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            "--disable-dev-shm-usage",
            "--hide-scrollbars",
            f"--window-size={WIDTH},{HEIGHT}",
            "--force-device-scale-factor=1",
            "--default-background-color=F7F6F1",
            f"--screenshot={png_path}",
            f"file://{html_path}",
        ]
        env = dict(os.environ)
        env["LANG"] = "ja_JP.UTF-8"
        subprocess.run(cmd, check=True, env=env, capture_output=True, text=True)

        with Image.open(png_path) as img:
            rgb = img.convert("RGB")
            if rgb.size != (WIDTH, HEIGHT):
                rgb = rgb.crop((0, 0, WIDTH, HEIGHT))
            quality = 88
            while quality >= 72:
                rgb.save(
                    out_jpg,
                    format="JPEG",
                    quality=quality,
                    optimize=True,
                )
                if out_jpg.stat().st_size <= TARGET_MAX_BYTES:
                    break
                quality -= 4

        size = out_jpg.stat().st_size
        print(f"[ok] {out_jpg.name}: {WIDTH}x{HEIGHT}, {size:,} bytes (quality={quality})")
        if size >= 1_000_000:
            raise RuntimeError(f"{out_jpg} exceeds 1MB limit: {size}")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for filename, builder in CARDS.items():
        render_card(filename, builder(), OUT_DIR / filename)


if __name__ == "__main__":
    main()
