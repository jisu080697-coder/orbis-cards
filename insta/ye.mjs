// ORBIS YEAR IN REVIEW — 연말 결산 신문형 틀 (2026-12-21 · 레퍼 renderer/refs/yearend_2026: 13번 신문 1면 · 1번 숫자 3줄 · 16번 세로 타임라인)
// 라이트 종이 톤 + 딥 네이비 잉크 + 포인트 #164492 · 하락은 차콜 회색 (빨강 안 씀)
// r = { layout:'ye', series:'ORBIS YEAR IN REVIEW 2026', issue:'연말 특집 제1호', date:'2026. 12. 22', basis:'…기준 문구', pages:[{ t, ... }] }
//   ye.cover { title, sub, photo, photoCss?, pos?, top? }
//   ye.bars  { kick, title, lead, dir:'up'|'down', max, rows:[[이름, 설명, 값(숫자 %), 시작→끝 문구]] }
//   ye.time  { kick, title, rows:[[날짜, 제목, 설명]] , note }
//   ye.dual  { kick, title, lead, max, rows:[[이름, 연간 %, 고점 대비 %, 고점 날짜]], body }
//   ye.end   { title, sub }
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const FONT = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
const SERIF = 'https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500;700;900&display=swap';
const LOGO_C = readFileSync(join(here, '..', 'templates', 'orbis-logo.svg'), 'utf8').replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '');   // 원본 컬러 로고 그대로
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const br = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<em>$1</em>').replace(/\n/g, '<br>');
const src = p => !p ? '' : /^(https?|file|data):/.test(p) ? p : pathToFileURL(resolve(here, '..', p)).href;
const RISK = '*모든 거래에는 손실 위험이 있으며, 관련 이용약관이 적용됩니다.';
const PAPER = '#F2EDE2', INK = '#101B30', MC = '#164492', GRAY = '#6E6A61', DOWN = '#5B6069', RULE = 'rgba(16,27,48,.85)';
const pct = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + '%';
// 종이 결 (아주 옅은 입자)
const GRAIN = `url("data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .22 0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>')}")`;

const CSS = `<link rel="stylesheet" href="${FONT}"><link rel="stylesheet" href="${SERIF}"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;background:${PAPER};color:${INK};font-family:'Pretendard Variable',Pretendard,sans-serif;-webkit-font-smoothing:antialiased;word-break:keep-all;letter-spacing:-.01em}
.grain{position:absolute;inset:0;background-image:${GRAIN};opacity:.32;mix-blend-mode:multiply;pointer-events:none}
.vig{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 40%,rgba(255,255,255,0) 60%,rgba(120,100,70,.10) 100%);pointer-events:none}
.a{position:absolute}em{font-style:normal;color:${MC}}
.sf{font-family:'Noto Serif KR',serif}
.num{font-feature-settings:'tnum';letter-spacing:-.02em}
.lg svg{width:100%;height:auto;display:block}
.r2{height:0;border-top:3px solid ${RULE};border-bottom:1px solid ${RULE};padding-top:4px}
.r1{height:1px;background:${RULE}}
.kick{display:flex;align-items:center;gap:14px;font-size:24px;font-weight:700;letter-spacing:.14em;color:${MC}}.kick i{display:block;width:14px;height:14px;background:${MC}}
.ttl{font-family:'Noto Serif KR',serif;font-weight:900;line-height:1.22;letter-spacing:-.035em}
.lead{font-size:30px;line-height:1.55;color:${GRAY};font-weight:500}
.foot{left:84px;right:84px;bottom:52px;font-size:20px;line-height:1.6;color:${GRAY}}
</style>`;
const shell = (r, i, inner) => `<!doctype html><html lang="ko"><head><meta charset="utf-8">${CSS}</head><body>${inner}<div class="grain"></div><div class="vig"></div>
<script>window.addEventListener('load',()=>document.fonts.ready.then(()=>{document.querySelectorAll('[data-max]').forEach(el=>{const mx=+el.dataset.max,mn=+el.dataset.min||24;let fs=parseFloat(getComputedStyle(el).fontSize);while(el.scrollHeight>mx&&fs>mn){fs-=2;el.style.fontSize=fs+'px'}});document.body.dataset.ready='1'}))</script></body></html>`;
const pn = (r, i) => String(i + 1).padStart(2, '0') + ' / ' + String(r.pages.length).padStart(2, '0');
// 속 장 머리글: 왼쪽 로고 · 가운데 제호 · 오른쪽 쪽수 · 아래 겹선
const HEAD = (r, i) => `<div class="a lg" style="left:84px;top:64px;width:128px">${LOGO_C}</div>
  <div class="a sf" style="left:0;right:0;top:70px;text-align:center;font-weight:700;font-size:24px;letter-spacing:.2em">${esc(r.series)}</div>
  <div class="a num" style="right:84px;top:70px;font-size:24px;font-weight:600;color:${GRAY}">${pn(r, i)}</div>
  <div class="a r2" style="left:84px;right:84px;top:128px"></div>`;
const FOOT = (r, note) => `<div class="a r1" style="left:84px;right:84px;bottom:118px;opacity:.5"></div>
  <div class="a foot">${note ? esc(note) + '<br>' : ''}${RISK}</div>`;
const TITLE = (p, top) => `<div class="a" style="left:84px;right:84px;top:${top}px">${p.kick ? `<div class="kick"><i></i>${esc(p.kick)}</div>` : ''}
  <div class="ttl" data-max="${p.tmax || 200}" data-min="52" style="font-size:${p.size || 70}px;margin-top:22px">${br(p.title)}</div>${p.lead ? `<div class="lead" style="margin-top:22px">${br(p.lead)}</div>` : ''}</div>`;

const T = {
  // 1면 표지: 로고·발행 줄 → 겹선 → 제호 → 겹선 → 큰 제목 → 부제 → 사진 칸 (사진은 아래 종이 쪽으로 길게 흐려짐 · 검정 띠 없음)
  'ye.cover': (r, i, p) => shell(r, i, `<div class="a lg" style="left:84px;top:62px;width:150px">${LOGO_C}</div>
    <div class="a num" style="right:84px;top:74px;font-size:24px;font-weight:600;color:${GRAY}">${esc(r.issue)} · ${esc(r.date)}</div>
    <div class="a r2" style="left:84px;right:84px;top:138px"></div>
    <div class="a sf" style="left:0;right:0;top:164px;text-align:center;font-weight:900;font-size:${p.mast || 66}px;letter-spacing:.03em;line-height:1">ORBIS <span style="color:${MC}">YEAR IN REVIEW</span></div>
    <div class="a" style="left:0;right:0;top:266px;text-align:center;font-size:24px;font-weight:600;letter-spacing:.32em;color:${GRAY}">2026 GLOBAL MARKETS</div>
    <div class="a r2" style="left:84px;right:84px;top:316px"></div>
    <div class="a ttl" data-max="250" data-min="64" style="left:84px;right:84px;top:${p.top || 360}px;font-size:${p.size || 90}px">${br(p.title)}</div>
    <div class="a" style="left:84px;right:84px;top:${(p.top || 360) + (p.subGap || 250)}px;font-size:34px;font-weight:500;color:${GRAY}">${br(p.sub)}</div>
    ${p.photo ? `<div class="a" style="left:0;right:0;top:${p.photoTop || 700}px;bottom:0;overflow:hidden"><img src="${esc(src(p.photo))}" style="width:100%;height:100%;object-fit:cover;object-position:${p.pos || '50% 50%'};display:block;filter:${p.filter || 'saturate(.8) contrast(1.02)'}">
      <div class="a" style="inset:0;background:linear-gradient(180deg,${PAPER} 0%,rgba(242,237,226,.78) ${p.fade1 || 3}%,rgba(242,237,226,.42) ${p.fade2 || 6.5}%,rgba(242,237,226,.15) ${p.fade3 || 10}%,rgba(242,237,226,0) ${p.fade4 || 14}%)"></div>
      <div class="a" style="inset:0;background:radial-gradient(${p.cornerW || 70}% ${p.cornerH || 34}% at 100% 0%,rgba(242,237,226,.95) 0%,rgba(242,237,226,.7) 35%,rgba(242,237,226,.3) 65%,rgba(242,237,226,0) 100%)"></div>
      <div class="a" style="inset:0;background:linear-gradient(0deg,rgba(242,237,226,.55) 0%,rgba(242,237,226,0) 22%)"></div></div>` : ''}
    <div class="a" style="left:84px;right:84px;bottom:46px;font-size:20px;color:${INK};opacity:.7">${RISK}</div>`),

  // 오른·내린 자산 3: 큰 숫자 + 가로 막대 (오름 = 왼쪽에서 남색 · 내림 = 오른쪽에서 차콜)
  'ye.bars': (r, i, p) => { const up = p.dir !== 'down', mx = p.max || 50, rows = p.rows || [], top0 = p.listTop || 470, gap = p.gap || 236;
    return shell(r, i, `${HEAD(r, i)}${TITLE(p, 190)}
    ${rows.map(([name, desc, v, path], k) => { const y = top0 + k * gap, w = Math.round(912 * Math.min(Math.abs(v), mx) / mx), col = up ? MC : DOWN;
      return `<div class="a r1" style="left:84px;right:84px;top:${y - 26}px;opacity:.25"></div>
      <div class="a sf num" style="left:84px;top:${y}px;font-size:30px;font-weight:700;color:${GRAY}">${String(k + 1).padStart(2, '0')}</div>
      <div class="a" style="left:150px;top:${y - 4}px;font-size:42px;font-weight:800;letter-spacing:-.02em">${esc(name)}</div>
      <div class="a" style="left:150px;top:${y + 52}px;font-size:24px;font-weight:500;color:${GRAY}">${esc(desc)}</div>
      <div class="a num" style="left:150px;top:${y + 88}px;font-size:24px;font-weight:600;color:${GRAY}">${esc(path)}</div>
      <div class="a sf num" style="right:84px;top:${y - 14}px;font-size:108px;font-weight:900;line-height:1;color:${col}">${pct(v)}</div>
      <div class="a" style="left:84px;right:84px;top:${y + 140}px;height:16px;background:rgba(16,27,48,.08)"></div>
      <div class="a" style="${up ? 'left:84px' : 'right:84px'};top:${y + 140}px;width:${w}px;height:16px;background:${col}"></div>`; }).join('')}
    ${FOOT(r, p.note || r.basis)}`); },

  // 올해 장면 5: 세로 타임라인 (날짜 왼쪽 · 점·선 · 오른쪽 제목+설명)
  'ye.time': (r, i, p) => { const rows = p.rows || [], top0 = p.listTop || 470, gap = p.gap || 150, LX = 300;
    return shell(r, i, `${HEAD(r, i)}${TITLE(p, 190)}
    <div class="a" style="left:${LX}px;top:${top0 + 22}px;width:2px;height:${(rows.length - 1) * gap}px;background:${INK};opacity:.35"></div>
    ${rows.map(([d, h, s], k) => { const y = top0 + k * gap;
      return `<div class="a sf num" style="left:84px;top:${y}px;width:170px;font-size:40px;font-weight:900;color:${k === rows.length - 1 ? MC : INK}">${esc(d)}</div>
      <div class="a" style="left:${LX - 11}px;top:${y + 11}px;width:24px;height:24px;border-radius:50%;background:${PAPER};border:3px solid ${MC}"></div>
      <div class="a" style="left:${LX - 3}px;top:${y + 19}px;width:8px;height:8px;border-radius:50%;background:${MC}"></div>
      <div class="a" style="left:${LX + 46}px;right:84px;top:${y - 2}px;font-size:36px;font-weight:800;letter-spacing:-.02em">${esc(h)}</div>
      <div class="a" style="left:${LX + 46}px;right:84px;top:${y + 52}px;font-size:26px;font-weight:500;color:${GRAY};line-height:1.45">${esc(s)}</div>`; }).join('')}
    ${FOOT(r, p.note || r.basis)}`); },

  // 연간 등락 vs 고점 대비: 가운데 0선 기준 두 줄 막대 + 칼럼 글
  'ye.dual': (r, i, p) => { const rows = p.rows || [], mx = p.max || 50, Z = 640, S = 312 / mx, top0 = p.listTop || 520, gap = p.gap || 128;
    const bar = (v, y, solid) => { const w = Math.round(Math.abs(v) * S), x = v >= 0 ? Z : Z - w, col = v >= 0 ? MC : DOWN;
      return `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:26px;${solid ? `background:${col}` : `background:repeating-linear-gradient(135deg,${col} 0 3px,transparent 3px 8px);outline:2px solid ${col};outline-offset:-2px`}"></div>
      <div class="a num" style="${v >= 0 ? `left:${x + w + 12}px` : `right:${1080 - x + 12}px`};top:${y - 6}px;font-size:28px;font-weight:800;color:${col}">${pct(v)}</div>`; };
    return shell(r, i, `${HEAD(r, i)}${TITLE(p, 190)}
    <div class="a" style="left:84px;top:${top0 - 74}px;display:flex;gap:34px;font-size:24px;font-weight:600;color:${GRAY}">
      <span style="display:flex;align-items:center;gap:10px"><i style="display:block;width:26px;height:18px;background:${MC}"></i>연간 등락</span>
      <span style="display:flex;align-items:center;gap:10px"><i style="display:block;width:26px;height:18px;background:repeating-linear-gradient(135deg,${DOWN} 0 3px,transparent 3px 8px);outline:2px solid ${DOWN};outline-offset:-2px"></i>올해 고점 대비</span></div>
    <div class="a" style="left:${Z - 1}px;top:${top0 - 20}px;width:2px;height:${rows.length * gap}px;background:${INK};opacity:.5"></div>
    ${rows.map(([name, a, b, hd], k) => { const y = top0 + k * gap;
      return `<div class="a" style="left:84px;top:${y + 2}px;font-size:34px;font-weight:800">${esc(name)}</div>
      <div class="a" style="left:84px;top:${y + 50}px;font-size:21px;font-weight:500;color:${GRAY}">고점 ${esc(hd)}</div>
      ${bar(a, y + 4, true)}${bar(b, y + 44, false)}`; }).join('')}
    ${p.body ? `<div class="a r1" style="left:84px;right:84px;top:${top0 + rows.length * gap}px;opacity:.25"></div>
    <div class="a sf" data-max="${p.bmax || 200}" data-min="24" style="left:84px;right:84px;top:${top0 + rows.length * gap + 30}px;font-size:${p.bsize || 30}px;line-height:1.62;font-weight:500">${br(p.body)}</div>` : ''}
    ${FOOT(r, p.note || r.basis)}`); },

  // 마무리: 가운데 제목 · 부제 · 프로필 카드 · 아래 로고 (원래 마지막 장 구성을 종이 톤으로)
  'ye.end': (r, i, p) => shell(r, i, `<div class="a sf" style="left:0;right:0;top:110px;text-align:center;font-weight:700;font-size:24px;letter-spacing:.2em">${esc(r.series)}</div>
    <div class="a r2" style="left:84px;right:84px;top:160px"></div>
    <div class="a" style="left:60px;right:60px;top:${p.top || 400}px;text-align:center"><div class="ttl" style="font-size:${p.size || 56}px;line-height:1.4">${br(p.title)}</div>
      ${p.sub ? `<div style="margin-top:40px;font-size:32px;font-weight:600;color:${GRAY}">${br(p.sub)}</div>` : ''}</div>
    <div class="a" style="left:120px;right:120px;top:${p.cardTop || 720}px;height:166px;border-radius:999px;display:flex;align-items:center;gap:32px;padding:0 40px 0 26px;background:#FBF9F4;box-shadow:0 18px 44px rgba(16,27,48,.10);border:1px solid rgba(16,27,48,.10)">
      <div style="width:112px;height:112px;border-radius:50%;background:#fff;border:1.5px solid rgba(16,27,48,.1);display:grid;place-items:center;flex:none;overflow:hidden"><div style="width:96px">${LOGO_C.replace('viewBox="0 0 552 201"', 'viewBox="0 0 201 201"').replace('<svg', '<svg style="width:96px;height:auto;display:block"')}</div></div>
      <div style="flex:1"><div style="font-size:36px;font-weight:700;letter-spacing:-.01em">@orbis_securities</div><div style="font-size:26px;margin-top:6px;color:${GRAY}">오르비스 시큐리티즈</div></div></div>
    <div class="a r1" style="left:84px;right:84px;bottom:180px;opacity:.5"></div>
    <div class="a lg" style="left:465px;bottom:92px;width:150px">${LOGO_C}</div>
    <div class="a" style="left:0;right:0;bottom:46px;text-align:center;font-size:20px;color:${GRAY}">${RISK}</div>`),
};

export const yePages = r => (r.pages || []).map((p, i) => (T[p.t] || T['ye.bars'])(r, i, p));
export const YE_TYPES = Object.keys(T);
