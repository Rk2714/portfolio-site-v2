#!/usr/bin/env python3
"""Render Yazirusi Official LINE rich menu images (2500x1686, <1MB JPEG).

Uses headless Google Chrome to render crisp Japanese typography (Noto Sans CJK JP)
and clean Lucide-style SVG icons, then converts PNG -> optimized JPEG via Pillow.
"""

from __future__ import annotations

import os
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = REPO_ROOT / "public" / "images" / "line"
CHROME = "/usr/bin/google-chrome"

WIDTH = 2500
HEIGHT = 1686
MAX_BYTES = 1_000_000  # LINE Messaging API rich menu image limit: 1 MB


MAIN_HTML = f"""<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8" />
<style>
  * {{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }}
  html, body {{
    width: {WIDTH}px;
    height: {HEIGHT}px;
    overflow: hidden;
    background: #F7F6F1;
    font-family: "Noto Sans CJK JP", "IPAGothic", sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .grid {{
    display: grid;
    width: {WIDTH}px;
    height: {HEIGHT}px;
    grid-template-columns: 833px 833px 834px;
    grid-template-rows: 843px 843px;
  }}
  .cell {{
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 64px 48px;
    text-align: center;
    border-right: 4px solid #CFD8DA;
    border-bottom: 4px solid #CFD8DA;
    background: #F7F6F1;
    color: #202C31;
  }}
  .cell:nth-child(3n) {{
    border-right: none;
  }}
  .cell:nth-child(n+4) {{
    border-bottom: none;
  }}
  .cell--primary {{
    background: #174F34;
    color: #ffffff;
    border-right-color: #103b27;
    border-bottom-color: #103b27;
  }}
  .cell--highlight {{
    background: #F7F6F1;
    color: #202C31;
    box-shadow: inset 0 0 0 8px #174F34;
  }}
  .cell--tint {{
    background: #E3EFE6;
    color: #202C31;
  }}
  .badge {{
    position: absolute;
    top: 46px;
    left: 50%;
    transform: translateX(-50%);
    background: #E3EFE6;
    color: #174F34;
    font-size: 32px;
    font-weight: 700;
    letter-spacing: 0.04em;
    padding: 12px 34px;
    border-radius: 999px;
    white-space: nowrap;
  }}
  .badge--outline {{
    background: #174F34;
    color: #ffffff;
    font-size: 30px;
    padding: 10px 30px;
  }}
  .cell--primary .icon-wrap,
  .cell--highlight .icon-wrap {{
    margin-top: 56px;
  }}
  .cell--primary .icon-wrap {{
    background: rgba(255, 255, 255, 0.14);
    border: 3px solid rgba(255, 255, 255, 0.24);
  }}
  .icon-wrap {{
    width: 210px;
    height: 210px;
    border-radius: 52px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 46px;
    background: #eef4ef;
  }}
  .cell--tint .icon-wrap {{
    background: #ffffff;
  }}
  .icon-wrap svg {{
    width: 112px;
    height: 112px;
  }}
  .title {{
    font-size: 80px;
    font-weight: 900;
    line-height: 1.22;
    letter-spacing: -0.02em;
    white-space: nowrap;
  }}
  .title--primary {{
    font-size: 74px;
  }}
  .subtitle {{
    margin-top: 28px;
    font-size: 38px;
    font-weight: 700;
    line-height: 1.35;
    color: #52616A;
    white-space: nowrap;
  }}
  .cell--primary .subtitle {{
    color: #E3EFE6;
    font-size: 37px;
  }}
  .cell--tint .subtitle {{
    color: #2f4f3e;
  }}
  .accent-bar {{
    margin-top: 32px;
    width: 68px;
    height: 8px;
    border-radius: 999px;
    background: #174F34;
    opacity: 0.22;
  }}
  .cell--primary .accent-bar {{
    background: #ffffff;
    opacity: 0.4;
  }}
  .cell--highlight .accent-bar {{
    background: #174F34;
    opacity: 0.45;
  }}
  .cell--tint .accent-bar {{
    background: #174F34;
    opacity: 0.35;
  }}
  .tab-hint {{
    position: absolute;
    bottom: 36px;
    right: 40px;
    font-size: 26px;
    font-weight: 700;
    color: #174F34;
    background: rgba(255, 255, 255, 0.78);
    border: 2px solid #c5d7ca;
    border-radius: 999px;
    padding: 6px 20px;
    white-space: nowrap;
  }}
</style>
</head>
<body>
  <div class="grid">
    <!-- Top Left: 初回相談を申込む -->
    <div class="cell cell--primary">
      <div class="badge">まずはここから</div>
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="17" rx="2.5"></rect>
          <path d="M16 2v4M8 2v4M3 10h18"></path>
          <path d="M9 15.5l2 2 4.5-4.5"></path>
        </svg>
      </div>
      <div class="title title--primary">初回相談を申込む</div>
      <div class="subtitle">60分・5,000円（方針メモ付）</div>
      <div class="accent-bar"></div>
    </div>

    <!-- Top Center: 30秒お悩み診断 -->
    <div class="cell cell--highlight">
      <div class="badge badge--outline">迷ったらこちら</div>
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#174F34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="9.5"></circle>
          <polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"></polygon>
        </svg>
      </div>
      <div class="title title--primary">30秒お悩み診断</div>
      <div class="subtitle">3問で合う改善例が分かる</div>
      <div class="accent-bar"></div>
    </div>

    <!-- Top Right: 料金・法人伴走 -->
    <div class="cell">
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#174F34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 21h18"></path>
          <path d="M5 21V7l7-4 7 4v14"></path>
          <path d="M9 10h.01M15 10h.01M9 14h.01M15 14h.01"></path>
          <path d="M10 21v-3.5a2 2 0 0 1 4 0V21"></path>
        </svg>
      </div>
      <div class="title">料金・法人伴走</div>
      <div class="subtitle">個別60分〜・月2.5万〜10万</div>
      <div class="accent-bar"></div>
    </div>

    <!-- Bottom Left: AI・PC研修 -->
    <div class="cell">
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#174F34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      </div>
      <div class="title">AI・PC研修</div>
      <div class="subtitle">2名から・5名まで同額</div>
      <div class="accent-bar"></div>
    </div>

    <!-- Bottom Center: 購入済みの方 -->
    <div class="cell cell--tint">
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#174F34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"></path>
          <path d="M13 6v2M13 11v2M13 16v2"></path>
        </svg>
      </div>
      <div class="title">購入済みの方</div>
      <div class="subtitle">日程・残回数・変更</div>
      <div class="accent-bar"></div>
      <div class="tab-hint">メニュー切替 ▸</div>
    </div>

    <!-- Bottom Right: 事例・ラジオ -->
    <div class="cell">
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#174F34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
          <path d="M19 10v1a7 7 0 0 1-14 0v-1"></path>
          <path d="M12 18v4M8 22h8"></path>
        </svg>
      </div>
      <div class="title">事例・ラジオ</div>
      <div class="subtitle">方針メモ見本・FM21</div>
      <div class="accent-bar"></div>
    </div>
  </div>
</body>
</html>
"""


MEMBER_HTML = f"""<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8" />
<style>
  * {{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }}
  html, body {{
    width: {WIDTH}px;
    height: {HEIGHT}px;
    overflow: hidden;
    background: #F7F6F1;
    font-family: "Noto Sans CJK JP", "IPAGothic", sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .grid {{
    display: grid;
    width: {WIDTH}px;
    height: {HEIGHT}px;
    grid-template-columns: 1250px 1250px;
    grid-template-rows: 843px 843px;
  }}
  .cell {{
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 64px 72px;
    text-align: center;
    border-right: 4px solid #CFD8DA;
    border-bottom: 4px solid #CFD8DA;
    background: #F7F6F1;
    color: #202C31;
  }}
  .cell:nth-child(2n) {{
    border-right: none;
  }}
  .cell:nth-child(n+3) {{
    border-bottom: none;
  }}
  .cell--primary {{
    background: #174F34;
    color: #ffffff;
    border-right-color: #103b27;
    border-bottom-color: #103b27;
  }}
  .cell--tint {{
    background: #E3EFE6;
    color: #202C31;
  }}
  .badge {{
    position: absolute;
    top: 44px;
    left: 50%;
    transform: translateX(-50%);
    background: #E3EFE6;
    color: #174F34;
    font-size: 32px;
    font-weight: 700;
    letter-spacing: 0.04em;
    padding: 10px 32px;
    border-radius: 999px;
    white-space: nowrap;
  }}
  .icon-wrap {{
    width: 220px;
    height: 220px;
    border-radius: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 46px;
    background: #eef4ef;
  }}
  .cell--primary .icon-wrap {{
    margin-top: 48px;
    background: rgba(255, 255, 255, 0.14);
    border: 3px solid rgba(255, 255, 255, 0.24);
  }}
  .cell--tint .icon-wrap {{
    background: #ffffff;
  }}
  .icon-wrap svg {{
    width: 116px;
    height: 116px;
  }}
  .title {{
    font-size: 92px;
    font-weight: 900;
    line-height: 1.22;
    letter-spacing: -0.02em;
    white-space: nowrap;
  }}
  .subtitle {{
    margin-top: 28px;
    font-size: 46px;
    font-weight: 700;
    line-height: 1.35;
    color: #52616A;
    white-space: nowrap;
  }}
  .cell--primary .subtitle {{
    color: #E3EFE6;
  }}
  .cell--tint .subtitle {{
    color: #2f4f3e;
  }}
  .accent-bar {{
    margin-top: 32px;
    width: 84px;
    height: 8px;
    border-radius: 999px;
    background: #174F34;
    opacity: 0.22;
  }}
  .cell--primary .accent-bar {{
    background: #ffffff;
    opacity: 0.4;
  }}
  .cell--tint .accent-bar {{
    background: #174F34;
    opacity: 0.35;
  }}
  .tab-hint {{
    position: absolute;
    bottom: 36px;
    right: 48px;
    font-size: 28px;
    font-weight: 700;
    color: #174F34;
    background: rgba(255, 255, 255, 0.78);
    border: 2px solid #c5d7ca;
    border-radius: 999px;
    padding: 8px 24px;
    white-space: nowrap;
  }}
</style>
</head>
<body>
  <div class="grid">
    <!-- Top Left: 日程の相談・変更 -->
    <div class="cell cell--primary">
      <div class="badge">購入済みの方専用</div>
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="17" rx="2.5"></rect>
          <path d="M16 2v4M8 2v4M3 10h18"></path>
          <circle cx="12" cy="15.5" r="2.2"></circle>
        </svg>
      </div>
      <div class="title">日程の相談・変更</div>
      <div class="subtitle">次回予約・前日まで変更無料</div>
      <div class="accent-bar"></div>
    </div>

    <!-- Top Right: 残回数・期限確認 -->
    <div class="cell">
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#174F34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"></path>
          <path d="M13 6v2M13 11v2M13 16v2"></path>
        </svg>
      </div>
      <div class="title">残回数・期限確認</div>
      <div class="subtitle">購入時の条件をそのまま維持</div>
      <div class="accent-bar"></div>
    </div>

    <!-- Bottom Left: 質問・困りごと -->
    <div class="cell">
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#174F34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          <path d="M8 10h8M8 14h5"></path>
        </svg>
      </div>
      <div class="title">質問・困りごと</div>
      <div class="subtitle">金城へ直接メッセージ</div>
      <div class="accent-bar"></div>
    </div>

    <!-- Bottom Right: 基本メニューへ戻る -->
    <div class="cell cell--tint">
      <div class="icon-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="#174F34" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 10.5L12 3l9 7.5"></path>
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"></path>
          <path d="M10 21v-6h4v6"></path>
        </svg>
      </div>
      <div class="title">基本メニューへ戻る</div>
      <div class="subtitle">初回相談・診断・料金・研修</div>
      <div class="accent-bar"></div>
      <div class="tab-hint">◂ 元のメニューへ</div>
    </div>
  </div>
</body>
</html>
"""


def render_menu(name: str, html: str, out_jpg: Path) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        html_path = tmp_path / f"{name}.html"
        png_path = tmp_path / f"{name}.png"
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
            assert rgb.size == (WIDTH, HEIGHT), f"Unexpected size: {rgb.size}"

            quality = 90
            while quality >= 70:
                rgb.save(
                    out_jpg,
                    format="JPEG",
                    quality=quality,
                    optimize=True,
                    subsampling=0 if quality >= 90 else 2,
                )
                size = out_jpg.stat().st_size
                if size < min(MAX_BYTES, 900_000):
                    break
                quality -= 5

        final_size = out_jpg.stat().st_size
        print(f"[ok] {out_jpg}: {WIDTH}x{HEIGHT}, {final_size:,} bytes (quality={quality})")
        if final_size >= MAX_BYTES:
            raise RuntimeError(f"{out_jpg} exceeds 1MB LINE limit: {final_size} bytes")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    render_menu("richmenu-main", MAIN_HTML, OUT_DIR / "richmenu-main.jpg")
    render_menu("richmenu-member", MEMBER_HTML, OUT_DIR / "richmenu-member.jpg")


if __name__ == "__main__":
    main()
