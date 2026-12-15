// 광고·블로그 배너 틀 (2026-12-15 사용자: 16:9 · 1:1 · 9:16 세 크기 · 레퍼 = 기존 Orbis 금·달러 배너 구성)
// 구성: 왼쪽 위 로고 · 큰 제목 · 한 줄 설명 · [지금 시작 →] 버튼 · 물체 이미지(검은 배경) · 위험 고지 한 줄
// req = { layout:'banner', sizes:['16x9','1x1','9x16'], theme:'navy'|'gold'|'silver', title:'금값이 떨어져도\n[[걱정하지 마세요]]',
//         sub:'…', cta:'지금 시작', image:'경로 · 검은 배경 위 물체 한 개', risk? }
//   [[글자]] = 테마 강조색 · gold 테마는 금 주제일 때만 (메모리 orbis-onboarding-tone-ep01)
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const FONT = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
const LOGO = readFileSync(join(here, '..', 'templates', 'orbis-logo-white.svg'), 'utf8').replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '');
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const br = s => esc(s).replace(/\n/g, '<br>').replace(/\[\[(.+?)\]\]/g, '<span class="hl">$1</span>');
const src = p => !p ? '' : /^(https?|file|data):/.test(p) ? p : pathToFileURL(resolve(here, '..', p)).href;
const RISK = '*거래에는 손실 위험이 있습니다. 이용약관이 적용됩니다.';

export const SIZES = { '16x9': [1920, 1080], '1x1': [1080, 1080], '9x16': [1080, 1920] };
// 강조색: 브랜드 가이드 다크 무드 (#8FB0EA) · 금 주제만 채도 낮춘 금색 · 은 주제는 실버
const THEME = {
  navy: { hl: 'linear-gradient(180deg,#C9D8F2,#8FB0EA)', btn: 'linear-gradient(180deg,#FFFFFF,#DCE2EC)', glow: 'rgba(46,78,140,.30)' },
  gold: { hl: 'linear-gradient(180deg,#F1DFAE,#C9A45C)', btn: 'linear-gradient(180deg,#F0DDAA,#C9A45C)', glow: 'rgba(150,115,50,.22)' },
  silver: { hl: 'linear-gradient(180deg,#FFFFFF,#AEB7C4)', btn: 'linear-gradient(180deg,#FFFFFF,#D3D8E0)', glow: 'rgba(150,165,195,.18)' },
};
const ARROW = '<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="#F5F6F8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

// 크기별 자리 (px) — 이미지는 늘리거나 줄이지 않게 이 판형 크기로 따로 뽑는 것이 원칙 (orbis-image-flow ⑦)
const L = {
  '16x9': { logo: 'left:96px;top:84px;width:230px', text: 'left:100px;top:300px;width:1050px;text-align:left', t: 112, s: 44, gap: 34, btn: 88, img: 'left:820px;top:0;width:1100px;height:1080px', mask: 'linear-gradient(90deg,transparent 0%,#000 32%)', risk: 'right:56px;top:46px;font-size:22px', glowAt: '78% 60%' },
  '1x1': { logo: 'left:64px;top:64px;width:190px', text: 'left:68px;top:200px;width:950px;text-align:left', t: 84, s: 34, gap: 26, btn: 76, img: 'left:300px;top:380px;width:780px;height:700px', mask: 'radial-gradient(ellipse 75% 80% at 72% 70%,#000 40%,transparent 78%)', risk: 'left:68px;bottom:40px;font-size:20px', glowAt: '72% 78%' },
  '9x16': { logo: 'left:76px;top:96px;width:210px', text: 'left:70px;top:330px;width:940px;text-align:center', t: 96, s: 40, gap: 34, btn: 86, img: 'left:0;top:900px;width:1080px;height:1020px', mask: 'linear-gradient(180deg,transparent 0%,#000 26%)', risk: 'left:0;right:0;bottom:60px;text-align:center;font-size:22px', glowAt: '50% 75%' },
};

export function bannerPage(r, size) {
  const [W, H] = SIZES[size], p = L[size], th = THEME[r.theme] || THEME.navy, center = size === '9x16';
  return `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${FONT}"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:#05070B;color:#F5F6F8;font-family:'Pretendard Variable',Pretendard,sans-serif;-webkit-font-smoothing:antialiased;word-break:keep-all}
.a{position:absolute}.lg svg{width:100%;height:auto;display:block}.lg svg *{fill:#fff!important}
.ttl{font-size:${p.t}px;font-weight:700;line-height:1.16;letter-spacing:-.035em;color:#F5F6F8}
.hl{background:${th.hl};-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{margin-top:${p.gap}px;font-size:${p.s}px;font-weight:500;line-height:1.42;letter-spacing:-.02em;color:rgba(245,246,248,.82)}
.cta{margin-top:${p.gap + 14}px;display:inline-flex;align-items:center;gap:${Math.round(p.btn * .32)}px;height:${p.btn}px;padding:0 ${Math.round(p.btn * .14)}px 0 ${Math.round(p.btn * .48)}px;border-radius:999px;background:${th.btn};color:#05070B;font-size:${Math.round(p.btn * .38)}px;font-weight:700;box-shadow:0 18px 44px rgba(0,0,0,.55)}
.cta i{display:block;width:${Math.round(p.btn * .72)}px;height:${Math.round(p.btn * .72)}px;border-radius:50%;background:#05070B;padding:${Math.round(p.btn * .17)}px}
</style><body>
<div class="a" style="inset:0;background:radial-gradient(ellipse 55% 50% at ${p.glowAt},${th.glow},rgba(0,0,0,0) 70%)"></div>
${r.image ? `<img class="a" src="${esc(src(r.image))}" style="${p.img};object-fit:cover;object-position:${esc(r.imgPos || 'center')};-webkit-mask-image:${p.mask};mask-image:${p.mask}">` : ''}
<div class="a lg" style="${p.logo}">${LOGO}</div>
<div class="a" style="${p.risk};color:rgba(245,246,248,.62);font-weight:500">${esc(r.risk || RISK)}</div>
<div class="a" style="${p.text}">
  <div class="ttl">${br((r.titles && r.titles[size]) || r.title)}</div>
  ${r.sub ? `<div class="sub">${br((r.subs && r.subs[size]) || r.sub)}</div>` : ''}
  ${r.cta !== '' ? `<div style="${center ? 'text-align:center' : ''}"><span class="cta">${esc(r.cta || '지금 시작')}<i>${ARROW}</i></span></div>` : ''}
</div>
<script>document.fonts.ready.then(()=>document.body.dataset.ready='1')</script>`;
}

// 명령줄: node insta/banner.mjs req.json outDir  → outDir/b_16x9.jpg · b_1x1.jpg · b_9x16.jpg
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const { chromium } = await import('playwright-core');
  const r = JSON.parse(readFileSync(process.argv[2], 'utf8')), out = process.argv[3] || join(here, '..', 'out', '_banner'); mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(process.env.PW_EXEC ? { executablePath: process.env.PW_EXEC } : { channel: process.env.PW_CHANNEL || 'msedge' });
  for (const size of (r.sizes && r.sizes.length ? r.sizes : Object.keys(SIZES))) {
    const [W, H] = SIZES[size]; const pg = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    const tmp = join(out, '_b.html'); writeFileSync(tmp, bannerPage(r, size)); await pg.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
    await pg.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 15000 }).catch(() => { });
    await pg.screenshot({ path: join(out, `b_${size}.jpg`), type: 'jpeg', quality: 92 }); await pg.close();
  }
  try { rmSync(join(out, '_b.html')); } catch (e) { }
  await browser.close(); console.log('ok', out);
}
