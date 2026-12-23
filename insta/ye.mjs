// ORBIS YEAR IN REVIEW — 연말 결산 틀 (2026-12-21 · 다크 무드 · orbis-design 브랜드 가이드)
// 장별 주 레퍼 (renderer/refs/yearend_2026): 표지 = 13번 신문 1면(fin_15) · 상승/하락 = 1번 숫자 3줄(yir_1) · 다섯 장면 = 16번 세로 타임라인(yir_9) · 시장의 시각 = 10번 두 시기 나란히(econ_7) · 마무리 = 기존 end.1
// 다크 팔레트: 배경 #05070B · 제목 #F5F6F8 · 보조 흰색 투명 · Line Blue #2B64A6 · Accent #8FB0EA · 글꼴 Wanted Sans(제목·숫자) + Pretendard(본문) · 로고 흰색 왼쪽 위 190px · 그림자 없음
// r = { layout:'ye', series, issue, date, basis, pages:[{ t, ... }] }
//   ye.cover { title, sub, photo, pos?, toc:[[번호, 제목]] }
//   ye.bars  { kick, title, sub, dir:'up'|'down', max, rows:[[이름, 설명, 값(%), 시작→끝]] }
//   ye.time  { kick, title, rows:[[날짜, 라벨, 설명]], note }
//   ye.dual  { title, sub, labels:[왼쪽, 오른쪽], rows:[[이름, 연간 %, 고점 대비 %, 고점 날짜]], body, note }
//   ye.end   { title, sub }
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const PRET = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
const WANTED = 'https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css';
const LOGO_W = readFileSync(join(here, '..', 'templates', 'orbis-logo-white.svg'), 'utf8').replace(/<\?xml[^>]*>/, '');
const LOGO_C = readFileSync(join(here, '..', 'templates', 'orbis-logo.svg'), 'utf8').replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '');
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const br = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<em>$1</em>').replace(/\n/g, '<br>');
const src = p => !p ? '' : /^(https?|file|data):/.test(p) ? p : pathToFileURL(resolve(here, '..', p)).href;
const RISK = '*거래에는 손실 위험이 있습니다. 이용약관이 적용됩니다.';
const BG = '#05070B', TT = '#F5F6F8', LB = '#2B64A6', AC = '#8FB0EA', S1 = 'rgba(245,246,248,.84)', S2 = 'rgba(245,246,248,.62)', LN = 'rgba(245,246,248,.22)', DN = 'rgba(245,246,248,.38)';
const pct = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + '%';

const CSS = `<link rel="stylesheet" href="${PRET}"><link rel="stylesheet" href="${WANTED}"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;background:${BG};color:${TT};font-family:'Pretendard Variable',Pretendard,sans-serif;-webkit-font-smoothing:antialiased;word-break:keep-all;letter-spacing:-.01em}
.a{position:absolute}em{font-style:normal;color:${AC}}
.w{font-family:'Wanted Sans Variable','Wanted Sans','Pretendard Variable',sans-serif}
.num{font-family:'Wanted Sans Variable','Wanted Sans',sans-serif;font-feature-settings:'tnum';letter-spacing:-.02em}
.lg svg{width:100%;height:auto;display:block}.lg svg *{fill:#fff!important}
.hl{height:1px;background:${LN}}
.kick{display:flex;align-items:center;gap:14px;font-family:'Wanted Sans Variable','Wanted Sans',sans-serif;font-size:24px;font-weight:600;letter-spacing:.12em;color:${AC}}.kick i{display:block;width:12px;height:12px;background:${LB}}
.ttl{font-family:'Wanted Sans Variable','Wanted Sans','Pretendard Variable',sans-serif;font-weight:600;line-height:1.24;letter-spacing:-.03em}
.risk{left:80px;right:80px;bottom:46px;font-size:20px;color:${TT};opacity:.62}
.basis{left:80px;right:80px;bottom:84px;font-size:24px;color:${S1}}
</style>`;
const MAGP = (p, st) => `<div class="a" data-bleed style="inset:0;background:#05070B"></div><img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;object-position:${p.pos || '50% 50%'};filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,${p.top || .5}) 0%,rgba(5,7,11,${p.top2 || 0}) 10%,rgba(5,7,11,0) 21%,rgba(5,7,11,0) ${p.st || st}%,${p.mid ? `rgba(5,7,11,${p.mid}) 69%,` : ''}rgba(5,7,11,.84) 78%,rgba(5,7,11,.95) 100%)"></div>${p.tl ? `<div class="a" data-bleed style="inset:0;background:radial-gradient(ellipse 420px 260px at 170px 110px,rgba(5,7,11,${p.tl}),rgba(5,7,11,0))"></div>` : ''}`;
const shell = inner => `<!doctype html><html lang="ko"><head><meta charset="utf-8">${CSS}</head><body>${inner}
<script>window.addEventListener('load',()=>document.fonts.ready.then(()=>{document.querySelectorAll('[data-max]').forEach(el=>{const mx=+el.dataset.max,mn=+el.dataset.min||24;let fs=parseFloat(getComputedStyle(el).fontSize);while(el.scrollHeight>mx&&fs>mn){fs-=2;el.style.fontSize=fs+'px'}});document.body.dataset.ready='1'}))</script></body></html>`;
const pn = (r, i) => String(i + 1).padStart(2, '0') + ' / ' + String(r.pages.length).padStart(2, '0');
// 모든 장 공통: 왼쪽 위 흰 로고 190px · 오른쪽 위 쪽수 24px
const TOP = (r, i, right) => `<div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
  <div class="a num" style="right:80px;top:92px;font-size:24px;font-weight:600;color:${S2}">${right || pn(r, i)}</div>
  ${right ? '' : `<div class="a num" style="left:0;right:0;top:96px;text-align:center;font-size:20px;font-weight:600;letter-spacing:.28em;color:${S2}">${esc(r.series)}</div><div class="a hl" style="left:80px;right:80px;top:172px;background:${S2}"></div><div class="a hl" style="left:80px;right:80px;top:178px"></div>`}`;
const FOOT = (note) => `${note ? `<div class="a basis">${esc(note)}</div>` : ''}<div class="a risk">${RISK}</div>`;

// 표지 시안 공용 장치 (카드뉴스 표지 신호)
const CV_DOTS = (y, n = 6) => `<div class="a" style="left:0;right:0;top:${y}px;display:flex;justify-content:center;gap:12px">${Array.from({ length: n }, (_, k) => `<i style="display:block;width:${k ? 10 : 28}px;height:10px;border-radius:5px;background:${k ? 'rgba(245,246,248,.3)' : TT}"></i>`).join('')}</div>`;
const CV_TOC = (toc, bottom = 104) => `<div class="a" style="left:80px;right:80px;bottom:${bottom}px;display:flex;align-items:center;gap:28px;padding-top:22px;border-top:1px solid ${LN};font-size:22px;font-weight:600;color:${S1}">${(toc || []).map(([n, t]) => `<span><b class="num" style="color:${AC};margin-right:8px">${esc(n)}</b>${esc(t)}</span>`).join('')}<span class="num" style="margin-left:auto;color:${TT};font-size:30px">→</span></div>`;
const CV_STATS = (rows, top, center) => `<div class="a" style="left:80px;right:80px;top:${top}px;display:flex;gap:14px;${center ? 'justify-content:center' : ''}">${(rows || []).map(([n, v]) => `<div style="padding:14px 22px;border:1px solid ${LN};border-radius:14px;background:rgba(5,7,11,.55)"><div style="font-size:20px;font-weight:600;color:${S2}">${esc(n)}</div><div class="num" style="margin-top:4px;font-size:40px;font-weight:600;color:${v < 0 ? '#C3CFE0' : AC}">${pct(v)}</div></div>`).join('')}</div>`;

// 작은 불꽃 (x, y, 반지름, 갈래, 색, 끝점 색) — 마무리 장을 표지 불꽃과 잇는 장식
const FXB = (x, y, q, n, c, c2) => [...Array(n)].map((_, k) => { const a = k / n * Math.PI * 2 - Math.PI / 2, L = k % 2 ? q * .74 : q, u = Math.cos(a), z = Math.sin(a), F = v => v.toFixed(1); return `<line x1="${F(x + u * q * .24)}" y1="${F(y + z * q * .24)}" x2="${F(x + u * L)}" y2="${F(y + z * L)}" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="${F(x + u * (L + q * .14))}" cy="${F(y + z * (L + q * .14))}" r="3.5" fill="${k % 2 ? c2 : c}"/>`; }).join('');
// 차분한 판 머리: 로고 + 쪽수만
const HDM = (r, i) => `<div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div><div class="a num" style="right:80px;top:98px;font-size:26px;font-weight:600;color:${S2}">${pn(r, i)}</div>`;
// ── 프리미엄 판 도구: 배경 · 데이터 불꽃 · 가는 선 그래프
const QF = `font-family:'Cormorant Garamond',serif;font-weight:500;font-feature-settings:'lnum'`;
const QS = (inner, gx, gy) => shell(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&display=swap"><script>document.fonts.load("500 100px 'Cormorant Garamond'","0123456789+−%.,YEARINREVIEW—")</script><div class="a" data-bleed style="inset:0;background:radial-gradient(900px 760px at ${gx}% ${gy}%,#0D1B38 0%,#070D1B 52%,#04060C 100%)"></div>${inner}`);
const QT = t => `<div class="a ttl" style="left:80px;right:80px;top:230px;font-size:72px;font-weight:700;line-height:1.26">${br(t)}</div>`;
// 거래일 하나 = 한 줄기 (12시 방향이 1월, 시계 방향). 길이 = 그날 등락 폭, 하늘색 = 상승, 흰색 = 하락
const QB = (cx, cy, r0, R, day) => { const mx = 11; return day.map((d, k) => { const a = -Math.PI / 2 + k / day.length * Math.PI * 2, L = r0 + 16 + (R - r0 - 16) * Math.pow(Math.min(1, Math.abs(d) / mx), .72), c = d >= 0 ? AC : TT, u = Math.cos(a), v = Math.sin(a), f = n => n.toFixed(1), o = .4 + .6 * Math.min(1, Math.abs(d) / 5); return `<line x1="${f(cx + u * r0)}" y1="${f(cy + v * r0)}" x2="${f(cx + u * L)}" y2="${f(cy + v * L)}" stroke="${c}" stroke-opacity="${o.toFixed(2)}" stroke-width="2.2" stroke-linecap="round"/><circle cx="${f(cx + u * (L + 9))}" cy="${f(cy + v * (L + 9))}" r="${(1.8 + 2.6 * Math.min(1, Math.abs(d) / 8)).toFixed(1)}" fill="${c}" fill-opacity="${o.toFixed(2)}"/>`; }).join(''); };
let QN = 0;
const QL = (D, x0, x1, y0, y1, o = {}) => { const V = D.map(d => d[1]), mn = o.mn ?? Math.min(...V), mx = o.mx ?? Math.max(...V), X = d => x0 + (x1 - x0) * d, Y = v => y1 - (v - mn) / (mx - mn) * (y1 - y0), P = D.map(d => `${X(d[0]).toFixed(1)},${Y(d[1]).toFixed(1)}`).join(' '), e = D[D.length - 1], c = o.c || AC, id = 'q' + (QN++);
  return `${o.fill ? `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".34"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><polygon points="${x0},${y1 + 20} ${P} ${x1},${y1 + 20}" fill="url(#${id})"/>` : ''}<polyline points="${P}" fill="none" stroke="${c}" stroke-width="${o.w || 4}" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(e[0])}" cy="${Y(e[1])}" r="${o.dot || 10}" fill="${o.dc || TT}"/>`; };
const SG = v => esc(v).replace(/^([+−])/, '<span style="margin-right:.05em">$1</span>');
const zIMG = f => readFileSync(join(here, f)).toString('base64');
const zPH = p => `<img class="a" data-bleed style="left:0;top:${p.dy || 0}px;width:1080px;height:1350px;object-fit:cover;filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${zIMG(p.img)}">`;
const zLB = `font-size:34px;font-weight:700;line-height:1.3;letter-spacing:-.01em;white-space:nowrap`;
const zLBT = p => `<span style="color:#B4BAC5">${esc(p.m)}</span><span style="display:inline-block;width:2px;height:24px;background:rgba(245,246,248,.45);margin:0 18px;vertical-align:-2px"></span>${esc(p.n)}`;
const zDS = `font-size:34px;font-weight:500;line-height:1.5;letter-spacing:-.02em;color:#D3D7DF`;
const zFT = (note, c) => `<style>.risk,.basis{transform:translateY(-30px)}${c ? '.risk{left:0!important;width:1080px;text-align:center}' : ''}</style>${FOOT(note)}`;
let SKY = ''; // 특집: 단색 장에 본문 하늘색을 깐다
const OL = v => 71 + ({ 1: 0, 2: 3, 5: 1, 7: 5, 9: 1 }[v[0]] || 0); // 첫 숫자 왼쪽 끝을 글줄(82)에 맞춘다
const SS = inner => shell(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&display=swap"><script>document.fonts.load("500 100px 'Cormorant Garamond'","0123456789+−%.,")</script><div class="a" data-bleed style="inset:0;background:${SKY || '#030409'}"></div>${inner}`);
// 장면판 공용: 달·자산 제목, 단위, 문장 묶음
const VT = (p, y, c) => `<div class="a ttl" style="left:80px;top:${y}px;font-size:72px;font-weight:700;line-height:1.2;white-space:nowrap">${esc(p.m)} <span style="color:${c || AC}">${esc(p.n)}</span></div>`;
const VU = (u, z) => u ? `<span style="font-family:'Pretendard Variable',Pretendard,sans-serif;font-size:${z}px;font-weight:600;letter-spacing:0;margin-left:20px">${esc(u)}</span>` : '';
const VL = (p, y) => `<div class="a" style="left:80px;right:80px;top:${y}px"><div style="font-size:42px;font-weight:700;line-height:1.35">${br(p.line)}</div><div style="margin-top:12px;font-size:32px;font-weight:500;line-height:1.45;color:${S1}">${br(p.desc)}</div></div>`;
const WS = `font-family:'Wanted Sans Variable','Wanted Sans',sans-serif`, SV = `background:linear-gradient(180deg,#FFFFFF 22%,#C3CFE0 58%,#7D91B0 88%);-webkit-background-clip:text;color:transparent`;
const BGX = (x, y, c) => `<div class="a" data-bleed style="inset:0;background:radial-gradient(820px 520px at ${x}% ${y}%,rgba(${c || '34,66,128'},.36),rgba(${c ? '40,28,10' : '12,24,52'},.16) 50%,rgba(5,7,11,0) 78%),#05070B"></div>`;
const FXS = a => `<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs>${a.map((z, k) => `<linearGradient id="fx${k}" gradientUnits="userSpaceOnUse" x1="${z[0] - z[2]}" y1="${z[1] - z[2] * 1.1}" x2="${z[0] + z[2] * .7}" y2="${z[1] + z[2] * 1.1}"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#B9C8E2"/><stop offset="1" stop-color="#4F73AE"/></linearGradient>`).join('')}</defs>${a.map((z, k) => FXB(...z, `url(#fx${k})`, '#F5F6F8')).join('')}</svg>`;
const T = {
  // 1 표지 (주 레퍼 13번 신문 1면): 제호 띠·겹선 → 큰 제목 → 부제 → 폭 전체 사진 → 한 줄 차례
  'ye.cover': (r, i, p) => shell(`${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}
    <div class="a hl" style="left:80px;right:80px;top:172px;background:${S2}"></div><div class="a hl" style="left:80px;right:80px;top:178px"></div>
    <div class="a w" style="left:0;right:0;top:198px;text-align:center;font-weight:700;font-size:${p.mast || 50}px;letter-spacing:.06em;line-height:1">ORBIS <span style="color:${AC}">YEAR IN REVIEW</span></div>
    <div class="a num" style="left:0;right:0;top:262px;text-align:center;font-size:20px;font-weight:600;letter-spacing:.34em;color:${S2}">${esc(p.kicker || '2026 GLOBAL MARKETS')}</div>
    <div class="a hl" style="left:80px;right:80px;top:300px"></div><div class="a hl" style="left:80px;right:80px;top:306px;background:${S2}"></div>
    <div class="a ttl" data-max="250" data-min="72" style="left:80px;right:60px;top:${p.top || 334}px;font-size:${p.size || 96}px;line-height:1.18">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:${(p.top || 334) + (p.subGap || 244)}px;font-size:32px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${p.photo ? `<div class="a" style="left:80px;right:80px;top:${p.photoTop || 650}px;height:${p.photoH || 540}px;overflow:hidden"><img src="${esc(src(p.photo))}" style="width:100%;height:100%;object-fit:cover;object-position:${p.pos || '50% 50%'};display:block"></div>` : `<div class="a" style="left:80px;right:80px;top:${p.photoTop || 650}px;height:${p.photoH || 540}px;border:1px dashed ${LN};display:grid;place-items:center;color:${S2};font-size:24px">이미지 자리</div>`}
    <div class="a" style="left:80px;right:80px;top:${(p.photoTop || 650) + (p.photoH || 540) + 22}px;display:flex;gap:30px;font-size:22px;font-weight:600;color:${S1}">${(p.toc || []).map(([n, t]) => `<span><b class="num" style="color:${AC};margin-right:8px">${esc(n)}</b>${esc(t)}</span>`).join('')}</div>
    ${FOOT('')}`),

  // 1-A 표지 (핀 레퍼 024 '연도 숫자 안에 사진'): 큰 2026 글자 안에만 사진 · 위 제호 · 아래 제목·부제·차례
  'ye.coverA': (r, i, p) => { const Y = p.yTop || 296, FS = p.ySize || 372;
    return shell(`${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}
    <div class="a num" style="left:80px;right:80px;top:212px;font-size:24px;font-weight:600;letter-spacing:.3em;color:${S2}">ORBIS <span style="color:${AC}">YEAR IN REVIEW</span></div>
    <div class="a num" data-bleed style="left:0;right:0;top:${Y}px;text-align:center;font-size:${FS}px;font-weight:800;line-height:.9;letter-spacing:-.04em;color:transparent;background:${p.photo ? `url('${esc(src(p.photo))}')` : '#2A3242'};background-size:${p.bgSize || 'cover'};background-position:${p.pos || '50% 50%'};-webkit-background-clip:text;background-clip:text">${esc(p.year || '2026')}</div>
    <div class="a hl" style="left:80px;right:80px;top:${Y + FS * .9 + 56}px"></div>
    <div class="a ttl" style="left:80px;right:80px;top:${Y + FS * .9 + 96}px;font-size:${p.size || 80}px;line-height:1.18">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:${Y + FS * .9 + 96 + (p.subGap || 210)}px;font-size:30px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    <div class="a" style="left:80px;right:80px;bottom:110px;display:flex;gap:30px;font-size:22px;font-weight:600;color:${S1}">${(p.toc || []).map(([n, t]) => `<span><b class="num" style="color:${AC};margin-right:8px">${esc(n)}</b>${esc(t)}</span>`).join('')}</div>
    ${FOOT('')}`); },

  // 1-B 표지 (핀 레퍼 075 '큰 연도 숫자 + 사진 카드 겹침'): 화면 꽉 찬 20/26 두 줄(그래파이트) 위에 사진 카드 · 아래 제목
  'ye.coverB': (r, i, p) => { const CT = p.cardTop || 316, CW = p.cardW || 500, CH = p.cardH || 620, CL = (1080 - CW) / 2, FS = p.ySize || 660;
    return shell(`${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}
    <div class="a num" data-bleed style="left:-40px;right:-40px;top:${p.yTop || 150}px;text-align:center;font-size:${FS}px;font-weight:800;line-height:.8;letter-spacing:-.05em;color:${p.yCol || '#172030'}">${esc((p.year || '2026').slice(0, 2))}<br>${esc((p.year || '2026').slice(2))}</div>
    <div class="a num" style="left:0;right:0;top:206px;text-align:center;font-size:24px;font-weight:600;letter-spacing:.3em;color:${S2}">ORBIS <span style="color:${AC}">YEAR IN REVIEW</span></div>
    <div class="a" style="left:${CL + 26}px;top:${CT + 18}px;width:${CW}px;height:${CH}px;border-radius:28px;background:#1B2230;transform:rotate(${p.tilt || 4}deg)"></div>
    <div class="a" style="left:${CL}px;top:${CT}px;width:${CW}px;height:${CH}px;border-radius:28px;overflow:hidden;background:#2A3242">${p.photo ? `<img src="${esc(src(p.photo))}" style="width:100%;height:100%;object-fit:cover;object-position:${p.pos || '50% 50%'};display:block">` : ''}</div>
    <div class="a ttl" style="left:80px;right:80px;top:${CT + CH + 60}px;text-align:center;font-size:${p.size || 64}px;line-height:1.2">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:${CT + CH + 60 + (p.subGap || 166)}px;text-align:center;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${FOOT('')}`); },

  // (표지 시안 공용) 카드뉴스 표지 장치: 넘김 점 · 아래 차례 줄 · 넘김 화살표 · 핵심 숫자 칩
  // 표지 시안 c1 (핀 레퍼 카드뉴스 020): 위쪽 가운데 오브젝트 사진(배경 전체) · 왼쪽 아래 라벨 → 두 줄 제목 → 밑줄 → 부제
  'ye.c1': (r, i, p) => shell(`${p.photo ? `<img class="a" src="${esc(src(p.photo))}" style="left:0;top:${p.photoTop || 0}px;width:1080px;height:${p.photoH || 1350}px;object-fit:cover;object-position:${p.pos || '50% 0%'}">` : ''}
    <div class="a" style="left:0;right:0;bottom:0;height:620px;background:linear-gradient(to bottom,rgba(5,7,11,0),${BG} 62%)"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}
    <div class="a" style="left:80px;right:80px;top:${p.top || 820}px"><div class="kick"><i></i>ORBIS YEAR IN REVIEW 2026</div></div>
    <div class="a ttl" style="left:80px;right:80px;top:${(p.top || 820) + 50}px;font-size:${p.size || 86}px;font-weight:700;line-height:1.16"><div style="display:inline-block;border-bottom:4px solid ${LB};padding-bottom:18px">${br(p.title)}</div></div>
    <div class="a" style="left:80px;right:80px;top:${(p.top || 820) + 50 + (p.subGap || 250)}px;font-size:30px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${p.dots ? CV_DOTS(p.dotsY || 104) : ''}${p.stats ? CV_STATS(p.stats, p.statsTop || 640) : ''}${p.tocBar ? CV_TOC(p.toc) : ''}
    ${FOOT('')}`),

  // 표지 시안 c3 (핀 레퍼 433): 사진 전체 + 어둡게 · 가운데 초대형 2026 · 숫자 위 작은 알약 라벨 · 아래 제목·부제
  'ye.c3': (r, i, p) => shell(`${p.photo ? `<img class="a" src="${esc(src(p.photo))}" style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;object-position:${p.pos || '50% 50%'}">` : ''}
    <div class="a" style="inset:0;background:rgba(5,7,11,${p.dim || .5})"></div>
    <div class="a" style="left:0;right:0;bottom:0;height:520px;background:linear-gradient(to bottom,rgba(5,7,11,0),${BG} 70%)"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}
    <div class="a num" data-bleed style="left:0;right:0;top:${p.yTop || 300}px;text-align:center;font-size:${p.ySize || 380}px;font-weight:800;line-height:1;letter-spacing:-.05em;color:${TT}">${esc(p.year || '2026')}</div>
    <div class="a" style="left:0;right:0;top:${(p.yTop || 300) + (p.pillY || 176)}px;text-align:center;${p.pill === '' ? 'display:none' : ''}"><span style="display:inline-block;padding:12px 30px;border-radius:999px;background:${LB};color:#fff;font-size:28px;font-weight:700;letter-spacing:.02em">${esc(p.pill || 'Year in Review · 연말 결산')}</span></div>
    <div class="a ttl" style="left:80px;right:80px;top:${p.top || 820}px;text-align:center;font-size:${p.size || 70}px;line-height:1.2">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:${(p.top || 820) + (p.subGap || 190)}px;text-align:center;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${p.dots ? CV_DOTS(p.dotsY || 104) : ''}${p.stats ? CV_STATS(p.stats, p.statsTop || 690, true) : ''}${p.tocBar ? CV_TOC(p.toc) : ''}
    ${FOOT('')}`),

  // 표지 시안 c9 (핀 레퍼 213): 거리 사진 + 오브젝트 하나(배경 전체) · 아래 밝은 제목 카드(라벨·제목·설명)
  'ye.c9': (r, i, p) => { const CT = p.cardTop || 860;
    return shell(`${p.photo ? `<img class="a" src="${esc(src(p.photo))}" style="left:0;top:${p.photoY || 0}px;width:1080px;height:${1350 - (p.photoY || 0)}px;object-fit:cover;object-position:${p.pos || '50% 40%'}">` : ''}
    <div class="a" style="left:0;right:0;top:0;height:260px;background:linear-gradient(to bottom,rgba(5,7,11,.7),rgba(5,7,11,0))"></div>
    <div class="a" style="left:0;right:0;bottom:0;height:200px;background:linear-gradient(to bottom,rgba(5,7,11,0),rgba(5,7,11,.85))"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}
    <div class="a" style="left:80px;right:80px;top:${CT}px;padding:44px 52px 48px;border-radius:28px;background:${TT};color:${BG}">
      <span style="display:inline-block;padding:7px 18px;border-radius:999px;background:${BG};color:${TT};font-size:20px;font-weight:600;letter-spacing:.06em">ORBIS YEAR IN REVIEW 2026</span>
      <div class="ttl" style="margin-top:22px;font-size:${p.size || 60}px;font-weight:700;line-height:1.18;color:${BG}">${br(p.title).replace(/<em>/g, `<em style="color:${LB}">`)}</div>
      <div style="margin-top:18px;font-size:26px;font-weight:500;color:#3A4150">${br(p.sub)}</div>
    </div>
    ${FOOT('')}`); },

  // 표지 디벨롭 (2026-12-21): 같은 사진으로 구도만 바꾼 변형 6종 · 지구본 사진 원본 1122×1402, 지구 중심 (560,440) 반지름 약 280
  'ye.c1c': (r, i, p) => { const k = 1.43, gx = 760, gy = 1060; return shell(`<img class="a" src="${esc(src(p.photo))}" style="left:${gx - 560 * k}px;top:${gy - 440 * k}px;width:${1122 * k}px;-webkit-mask-image:radial-gradient(closest-side at 50% 31.4%,#000 62%,transparent 100%)">
    <div class="a" style="left:0;right:0;top:0;height:640px;background:linear-gradient(to bottom,${BG} 70%,rgba(5,7,11,0))"></div>
    <div class="a" style="left:0;right:0;bottom:0;height:140px;background:linear-gradient(to bottom,rgba(5,7,11,0),${BG})"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}${CV_DOTS(104)}
    <div class="a" style="left:80px;right:80px;top:236px"><div class="kick"><i></i>ORBIS YEAR IN REVIEW 2026</div></div>
    <div class="a ttl" style="left:80px;right:80px;top:288px;font-size:92px;font-weight:700;line-height:1.14">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:516px;font-size:30px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    <div class="a" style="left:80px;top:600px;display:flex;flex-direction:column;gap:12px;font-size:24px;font-weight:600;color:${S1}">${(p.toc || []).map(([n, t]) => `<span><b class="num" style="color:${AC};margin-right:10px">${esc(n)}</b>${esc(t)}</span>`).join('')}</div>
    ${FOOT('')}`); },

  'ye.c1d': (r, i, p) => { const k = .8, gx = 540, gy = 560, R = 280 * k, st = p.stats || [];
    const pos = [[80, 300, 'left'], [80, 300, 'right'], [80, 700, 'left'], [80, 700, 'right']];
    return shell(`<img class="a" src="${esc(src(p.photo))}" style="left:${gx - 560 * k}px;top:${gy - 440 * k}px;width:${1122 * k}px;-webkit-mask-image:radial-gradient(closest-side at 50% 31.4%,#000 62%,transparent 100%)">
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}${CV_DOTS(104)}
    <div class="a" style="left:${gx - R - 70}px;top:${gy - R - 70}px;width:${2 * R + 140}px;height:${2 * R + 140}px;border-radius:50%;border:1px solid ${LN}"></div>
    ${st.map(([n, v], j) => { const [m, y, side] = pos[j], dx = side === 'left' ? -1 : 1, ex = gx + dx * (R + 70) * .74, ey = gy + (y < gy ? -1 : 1) * (R + 70) * .67;
      return `<div class="a" style="${side}:${m}px;top:${y}px;text-align:${side}"><div style="font-size:22px;font-weight:600;color:${S2}">${esc(n)}</div><div class="num" style="font-size:52px;font-weight:600;line-height:1.1;color:${v < 0 ? '#C3CFE0' : AC}">${pct(v)}</div></div>
      <div class="a" style="left:${Math.min(ex, side === 'left' ? 250 : 830)}px;top:${y + 46}px;width:${Math.abs(ex - (side === 'left' ? 250 : 830))}px;height:1px;background:${LN}"></div>`; }).join('')}
    <div class="a" style="left:0;right:0;top:900px;text-align:center"><div class="kick" style="justify-content:center"><i></i>ORBIS YEAR IN REVIEW 2026</div></div>
    <div class="a ttl" style="left:80px;right:80px;top:950px;text-align:center;font-size:66px;font-weight:700;line-height:1.18">${br(p.title)}</div>
    ${CV_TOC(p.toc)}${FOOT('')}`); },

  'ye.c1e': (r, i, p) => { const k = 1.34, gx = 540, gy = 1270; return shell(`<img class="a" src="${esc(src(p.photo))}" style="left:${gx - 560 * k}px;top:${gy - 440 * k}px;width:${1122 * k}px;-webkit-mask-image:radial-gradient(closest-side at 50% 31.4%,#000 62%,transparent 100%)">
    <div class="a" style="left:0;right:0;top:0;height:720px;background:linear-gradient(to bottom,${BG} 80%,rgba(5,7,11,0))"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}${CV_DOTS(104)}
    <div class="a" style="left:0;right:0;top:226px;text-align:center"><div class="kick" style="justify-content:center"><i></i>ORBIS YEAR IN REVIEW 2026</div></div>
    <div class="a ttl" style="left:60px;right:60px;top:276px;text-align:center;font-size:88px;font-weight:700;line-height:1.14">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:500px;text-align:center;font-size:30px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${CV_STATS(p.stats, 580, true)}
    <div class="a" style="left:0;right:0;bottom:0;height:230px;background:linear-gradient(to bottom,rgba(5,7,11,0),rgba(5,7,11,.96) 70%)"></div>
    ${FOOT('')}`); },

  // 3번 디벨롭: c3c 20/26 두 줄 왼쪽 정렬 · c3d 외곽선 숫자 · c3e 위 사진 띠 + 경계에 걸친 2026
  'ye.c3c': (r, i, p) => shell(`<img class="a" src="${esc(src(p.photo))}" style="left:0;top:0;width:1080px;height:1350px;object-fit:cover">
    <div class="a" style="inset:0;background:rgba(5,7,11,.55)"></div>
    <div class="a" style="left:0;right:0;bottom:0;height:560px;background:linear-gradient(to bottom,rgba(5,7,11,0),${BG} 75%)"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}${CV_DOTS(104)}
    <div class="a num" data-bleed style="left:56px;top:176px;font-size:440px;font-weight:800;line-height:.8;letter-spacing:-.05em;color:${TT}">20<br><span style="color:${AC}">26</span></div>
    <div class="a" style="right:80px;top:236px;text-align:right;font-size:24px;font-weight:600;letter-spacing:.2em;line-height:1.7;color:${S1}">YEAR<br>IN<br>REVIEW</div>
    <div class="a ttl" style="left:80px;right:80px;top:930px;font-size:72px;font-weight:700;line-height:1.16">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:1112px;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${FOOT('')}`),

  'ye.c3d': (r, i, p) => shell(`<img class="a" src="${esc(src(p.photo))}" style="left:0;top:0;width:1080px;height:1350px;object-fit:cover">
    <div class="a" style="inset:0;background:rgba(5,7,11,.62)"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}${CV_DOTS(104)}
    <div class="a" style="left:0;right:0;top:220px;text-align:center"><div class="kick" style="justify-content:center"><i></i>ORBIS YEAR IN REVIEW</div></div>
    <div class="a num" data-bleed style="left:0;right:0;top:250px;text-align:center;font-size:390px;font-weight:800;line-height:1;letter-spacing:-.05em;color:${TT};filter:url(#ol)">2026</div><svg width="0" height="0" style="position:absolute"><filter id="ol"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feComposite in="d" in2="SourceAlpha" operator="out" result="o"/><feFlood flood-color="#F5F6F8"/><feComposite in2="o" operator="in"/></filter></svg>
    <div class="a ttl" style="left:80px;right:80px;top:700px;text-align:center;font-size:72px;font-weight:700;line-height:1.18">${br(p.title)}</div>
    ${CV_STATS(p.stats, 920, true)}
    ${CV_TOC(p.toc)}${FOOT('')}`),

  'ye.c3e': (r, i, p) => shell(`<img class="a" src="${esc(src(p.photo))}" style="left:0;top:0;width:1080px;height:760px;object-fit:cover;object-position:50% 60%">
    <div class="a" style="left:0;right:0;top:0;height:760px;background:linear-gradient(to bottom,rgba(5,7,11,.55),rgba(5,7,11,.15) 40%,rgba(5,7,11,.35))"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}${CV_DOTS(104)}
    <div class="a num" data-bleed style="left:50px;top:556px;font-size:330px;font-weight:800;line-height:.82;letter-spacing:-.05em;color:${TT}">2026</div>
    <div class="a" style="left:80px;right:80px;top:880px"><div class="kick"><i></i>ORBIS YEAR IN REVIEW · 연말 결산</div></div>
    <div class="a ttl" style="left:80px;right:80px;top:930px;font-size:66px;font-weight:700;line-height:1.18">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:1100px;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${CV_TOC(p.toc)}${FOOT('')}`),

  // 연말 신호 표지 (2026-12-21 "연말 느낌 부족"): y1 2026→2027 넘어가는 숫자 · y2 12월 달력(31일 표시) · y3 마지막 한 주 띠 + 12.31
  'ye.y1': (r, i, p) => shell(`<img class="a" src="${esc(src(p.photo))}" style="left:0;top:0;width:1080px;height:1350px;object-fit:cover">
    <div class="a" style="inset:0;background:rgba(5,7,11,.6)"></div>
    <div class="a" style="left:0;right:0;bottom:0;height:560px;background:linear-gradient(to bottom,rgba(5,7,11,0),${BG} 72%)"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}${CV_DOTS(104)}
    <div class="a" style="left:80px;right:80px;top:222px"><div class="kick"><i></i>YEAR END SPECIAL · 연말 특집</div></div>
    <div class="a num" data-bleed style="left:56px;top:272px;font-size:300px;font-weight:800;line-height:.86;letter-spacing:-.05em;color:${TT}">2026</div>
    <div class="a num" data-bleed style="left:56px;top:530px;font-size:300px;font-weight:800;line-height:.86;letter-spacing:-.05em;color:${TT};opacity:.22">2027</div>
    <div class="a" style="right:80px;top:452px;display:flex;align-items:center;gap:14px;font-size:24px;font-weight:600;color:${AC}">한 해를 닫고 <span class="num" style="font-size:44px">↓</span></div>
    <div class="a ttl" style="left:80px;right:80px;top:880px;font-size:70px;font-weight:700;line-height:1.16">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:1060px;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${CV_TOC(p.toc)}${FOOT('')}`),

  'ye.y2': (r, i, p) => { const k = .74, gx = 540, gy = 430;
    const days = [], first = 2; // 2026-12-01 = 화요일(일요일 시작 기준 칸 2)
    for (let j = 0; j < first; j++) days.push('');
    for (let d = 1; d <= 31; d++) days.push(d);
    return shell(`<img class="a" src="${esc(src(p.photo))}" style="left:${gx - 560 * k}px;top:${gy - 440 * k}px;width:${1122 * k}px;-webkit-mask-image:radial-gradient(closest-side at 50% 31.4%,#000 62%,transparent 100%)">
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}${CV_DOTS(104)}
    <div class="a" style="left:80px;right:80px;top:770px"><div class="kick"><i></i>YEAR END SPECIAL · 연말 특집</div></div>
    <div class="a ttl" style="left:80px;width:500px;top:820px;font-size:62px;font-weight:700;line-height:1.18">${br(p.title)}</div>
    <div class="a" style="left:80px;width:470px;top:1060px;font-size:26px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    <div class="a" style="left:610px;right:80px;top:770px;padding:26px 26px 22px;border:1px solid ${LN};border-radius:20px;background:rgba(245,246,248,.03)">
      <div style="display:flex;justify-content:space-between;align-items:baseline"><b class="num" style="font-size:44px;font-weight:700">12</b><span class="num" style="font-size:20px;font-weight:600;letter-spacing:.2em;color:${S2}">DEC 2026</span></div>
      <div style="margin-top:12px;display:grid;grid-template-columns:repeat(7,1fr);row-gap:6px;text-align:center;font-family:'Wanted Sans Variable',sans-serif;font-size:18px;font-weight:600;color:${S2}">
        ${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<span style="color:rgba(245,246,248,.4)">${d}</span>`).join('')}
        ${days.map(d => d === 31 ? `<span style="display:grid;place-items:center"><b style="display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:${LB};color:#fff">31</b></span>` : `<span style="line-height:34px;${d && d < 22 ? 'opacity:.4' : ''}">${d}</span>`).join('')}
      </div></div>
    ${CV_TOC(p.toc)}${FOOT('')}`); },

  'ye.y3': (r, i, p) => { const wk = [['FRI', 25], ['SAT', 26], ['SUN', 27], ['MON', 28], ['TUE', 29], ['WED', 30], ['THU', 31]];
    return shell(`<img class="a" src="${esc(src(p.photo))}" style="left:0;top:0;width:1080px;height:1350px;object-fit:cover">
    <div class="a" style="inset:0;background:rgba(5,7,11,.58)"></div>
    <div class="a" style="left:0;right:0;bottom:0;height:600px;background:linear-gradient(to bottom,rgba(5,7,11,0),${BG} 70%)"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}${CV_DOTS(104)}
    <div class="a" style="left:80px;right:80px;top:222px;display:flex;justify-content:space-between;align-items:center"><div class="kick"><i></i>YEAR END SPECIAL</div><span class="num" style="font-size:22px;font-weight:600;letter-spacing:.2em;color:${S2}">DECEMBER 2026</span></div>
    <div class="a num" data-bleed style="left:50px;top:262px;font-size:340px;font-weight:800;line-height:1;letter-spacing:-.05em;color:${TT}">12.31</div>
    <div class="a" style="left:80px;right:80px;top:640px;display:grid;grid-template-columns:repeat(7,1fr);border-top:1px solid ${LN};border-bottom:1px solid ${LN}">
      ${wk.map(([d, n], j) => `<div style="padding:16px 0 14px;text-align:center;${j ? `border-left:1px solid ${LN};` : ''}${n === 31 ? `background:${LB};` : ''}"><div class="num" style="font-size:16px;font-weight:600;letter-spacing:.12em;color:${n === 31 ? '#fff' : S2}">${d}</div><div class="num" style="margin-top:4px;font-size:34px;font-weight:600;color:${n === 31 ? '#fff' : S1}">${n}</div></div>`).join('')}
    </div>
    <div class="a ttl" style="left:80px;right:80px;top:870px;font-size:70px;font-weight:700;line-height:1.16">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:1050px;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${CV_TOC(p.toc)}${FOOT('')}`); },

  // 색 변형 (2026-12-21 "컬러에서 연말 느낌이 안 남"): 다른 틀(p.base)을 그대로 그리고 색만 바꿈 · p.pal = { bg:[r,g,b], ac, hl, img(사진 필터) }
  'ye.theme': (r, i, p) => { const P = p.pal || {}, [R, G, B] = P.bg || [5, 7, 11], hex = '#' + [R, G, B].map(v => v.toString(16).padStart(2, '0')).join('');
    let h = T[p.base](r, i, p);
    h = h.split('#8FB0EA').join(P.ac || AC).split('#2B64A6').join(P.hl || LB).split('#05070B').join(hex).split('rgba(5,7,11,').join(`rgba(${R},${G},${B},`);
    if (P.img) h = h.split('<img class="a"').join(`<img class="a" style="filter:${P.img}"`).replace(/<img class="a" style="filter:([^"]*)" src="([^"]*)" style="/g, '<img class="a" src="$2" style="filter:$1;');
    if (P.tint) h = h.replace('</body>', `<div class="a" style="inset:0;pointer-events:none;background:${P.tint};mix-blend-mode:soft-light"></div></body>`);
    return h; },

  // 레퍼 1(홀리데이 럭키박스) 구성: 아래 장면 사진 + 위 가운데 제목 · 오른쪽 위 기간 표시 (2026-12-21)
  'ye.gift': (r, i, p) => shell(`<div class="a" style="inset:0;background:${p.bg || BG}"></div><img class="a" src="${esc(src(p.photo))}" style="${p.scale ? `left:${540 - 540 * p.scale}px;bottom:0;width:${1080 * p.scale}px` : `left:0;top:${p.photoY || 0}px;width:1080px;height:${1350 - (p.photoY || 0)}px;object-fit:cover;object-position:50% 100%`}">
    <div class="a" style="left:0;right:0;bottom:0;height:${p.fade ?? 200}px;background:linear-gradient(to bottom,rgba(5,7,11,0),rgba(5,7,11,${p.fadeA ?? .9}) 75%)"></div>
    ${TOP(r, i, `${esc(r.issue)} · ${esc(r.date)}`)}
    <div class="a" style="left:0;right:0;top:${p.top || 250}px;text-align:center"><div class="kick" style="justify-content:center"><i></i>YEAR END SPECIAL · 연말 특집</div></div>
    <div class="a ttl" style="left:60px;right:60px;top:${(p.top || 250) + 52}px;text-align:center;font-size:${p.size || 86}px;font-weight:700;line-height:1.16">${br(p.title)}</div>
    <div class="a" style="left:0;right:0;top:${(p.top || 250) + 52 + (p.subGap || 230)}px;display:flex;justify-content:center"><div style="width:120px;height:1px;background:${AC}"></div></div>
    <div class="a" style="left:80px;right:80px;top:${(p.top || 250) + 52 + (p.subGap || 230) + 28}px;text-align:center;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    ${FOOT('')}`),

  // 레퍼 1 글자 조합 (2026-12-21 "글씨체도 레퍼처럼"): 곡선 필기체 + 가는 큰 제목 / 선+세리프 이탤릭 / 큰 제목 + 오른쪽 위 기간
  'ye.gift2': (r, i, p) => { const F = p.font || 'thin';
    const tf = F === 'serif' ? `font-family:'Noto Serif KR',serif;font-weight:600;letter-spacing:-.03em` : `font-family:'Pretendard Variable',Pretendard,sans-serif;font-weight:250;letter-spacing:-.04em`;
    const T0 = p.top || 200;
    return shell(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@1,500&family=Noto+Serif+KR:wght@600&display=swap"><script>document.fonts.load("600 100px 'Noto Serif KR'","글로벌 시장 숫자로 결산 ${esc(p.l1)}${esc(p.l2)}");document.fonts.load("64px 'Great Vibes'","Year in Review");document.fonts.load("italic 500 40px 'Cormorant Garamond'","${esc(p.mid)}")</script>
    <div class="a" style="inset:0;background:${p.bg || BG}"></div><img class="a" src="${esc(src(p.photo))}" style="left:${540 - 540 * (p.scale || 1)}px;bottom:0;width:${1080 * (p.scale || 1)}px">
    <div class="a" style="left:0;right:0;bottom:0;height:110px;background:linear-gradient(to bottom,rgba(5,7,11,0),rgba(5,7,11,.55) 75%)"></div>
    <div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a num" style="right:80px;top:86px;text-align:right;font-size:24px;font-weight:500;line-height:1.25;color:${S1}">12.22<br><span style="display:inline-block;width:14px;height:1px;background:${S2};vertical-align:middle"></span><br>12.31</div>
    <svg class="a" data-bleed viewBox="0 0 600 140" style="left:240px;top:${T0 - 30}px;width:600px;height:140px"><path id="arc" d="M60,120 Q300,10 540,120" fill="none"/><text style="font-family:'Great Vibes',cursive;font-size:64px;fill:${AC}" text-anchor="middle"><textPath href="#arc" startOffset="50%">Year in Review</textPath></text></svg>
    <div class="a ttl" style="left:40px;right:40px;top:${T0 + 92}px;text-align:center;font-size:${p.size || 116}px;line-height:1.02;${tf};color:${AC}">${esc(p.l1)}</div>
    <div class="a" style="left:120px;right:120px;top:${T0 + 228}px;display:flex;align-items:center;gap:18px"><div style="flex:1;height:1px;background:${S2}"></div><span style="font-family:'Cormorant Garamond',serif;font-style:italic;font-weight:500;font-size:40px;color:${TT}">${esc(p.mid)}</span></div>
    <div class="a ttl" style="left:40px;right:40px;top:${T0 + 284}px;text-align:center;font-size:${p.size || 116}px;line-height:1.02;${tf};color:${AC}">${esc(p.l2)}</div>
    <div class="a" style="left:80px;right:80px;top:${T0 + 432}px;text-align:center;font-size:28px;font-weight:500;line-height:1.5;color:${S1}">${br(p.sub)}</div>
    ${FOOT('')}`); },

  // 그래픽 표지 개선 (2026-12-21): 제목 흰색 굵게 · 그림 크게 · 영어는 필기체 하나만. p.font sans|serif|mix|wide · p.align center|left
  'ye.gift3': (r, i, p) => { const F = p.font || 'sans', L = p.align === 'left', T0 = p.top || 160, sz = p.size || 120;
    const FAM = { sans: `font-family:'Pretendard Variable',Pretendard,sans-serif;font-weight:800;letter-spacing:-.05em`,
      serif: `font-family:'Noto Serif KR',serif;font-weight:800;letter-spacing:-.04em`,
      wide: `font-family:'Wanted Sans Variable','Wanted Sans',sans-serif;font-weight:800;letter-spacing:-.04em` };
    const f1 = F === 'mix' ? FAM.sans : FAM[F], f2 = F === 'mix' ? `font-family:'Noto Serif KR',serif;font-weight:300;letter-spacing:-.04em` : f1;
    const F1 = p.ff1 ? `font-family:'${p.ff1}';font-weight:${p.fw1 || 400};letter-spacing:${p.ls1 ?? -.03}em` : f1, F2 = p.ff2 ? `font-family:'${p.ff2}';font-weight:${p.fw2 || 400};letter-spacing:${p.ls2 ?? -.03}em` : (p.ff1 ? F1 : f2), SF = p.sf || 'Great Vibes';
    const GF = (p.gf || []).map(g => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${g}&display=swap">`).join('');
    const PL = [[p.ff1, p.fw1, p.l1 + p.l2], [p.ff2, p.fw2, p.l2], [SF, 400, 'Year in Review']].filter(x => x[0]).map(([f, w, t]) => `document.fonts.load("${w || 400} 100px '${f}'","${esc(t)}");`).join('');
    const c2 = F === 'mix' ? AC : TT, al = L ? 'left' : 'center', X = L ? 'left:80px;right:80px' : 'left:40px;right:40px';
    const script = L
      ? `<div class="a" style="left:76px;top:${T0}px;font-family:'${SF}',cursive;font-size:${p.ss || 76}px;line-height:1;color:${AC}">Year in Review</div>`
      : `<svg class="a" data-bleed viewBox="0 0 640 150" style="left:220px;top:${T0 - 24}px;width:640px;height:150px"><path id="arc" d="M50,135 Q320,0 590,135" fill="none"/><text style="font-family:'${SF}',cursive;font-size:${p.ss || 76}px;fill:${AC}" text-anchor="middle"><textPath href="#arc" startOffset="50%">Year in Review</textPath></text></svg>`;
    const y1 = T0 + (L ? 96 : 108), y2 = y1 + sz * 1.04 + 54;
    const mid = L
      ? `<div class="a" style="left:80px;top:${y1 + sz * 1.04 + 10}px;display:flex;align-items:center;gap:16px;width:${p.lineW || 560}px"><span class="num" style="font-size:24px;font-weight:600;letter-spacing:.06em;color:${AC}">${esc(p.mid)}</span><div style="flex:1;height:1px;background:${AC};opacity:.6"></div></div>`
      : `<div class="a" style="left:110px;right:110px;top:${y1 + sz * 1.04 + 10}px;display:flex;align-items:center;gap:18px"><div style="flex:1;height:1px;background:${AC};opacity:.6"></div><span class="num" style="font-size:24px;font-weight:600;letter-spacing:.06em;color:${AC}">${esc(p.mid)}</span><div style="flex:1;height:1px;background:${AC};opacity:.6"></div></div>`;
    return shell(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Noto+Serif+KR:wght@300;800&display=swap"><script>document.fonts.load("800 100px 'Noto Serif KR'","${esc(p.l1)}${esc(p.l2)}");document.fonts.load("300 100px 'Noto Serif KR'","${esc(p.l2)}");document.fonts.load("76px 'Great Vibes'","Year in Review")</script>${GF}<script>${PL}</script>
    <div class="a" style="inset:0;background:${p.bg || BG}"></div><img class="a" src="${esc(src(p.photo))}" style="left:${540 - 540 * (p.scale || 1) + (p.dx || 0)}px;bottom:0;width:${1080 * (p.scale || 1)}px">
    <div class="a" style="left:0;right:0;bottom:0;height:110px;background:linear-gradient(to bottom,rgba(5,7,11,0),rgba(5,7,11,.55) 75%)"></div>
    <div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a num" style="right:80px;top:86px;text-align:right;font-size:24px;font-weight:500;line-height:1.25;color:${S1}">12.22<br><span style="display:inline-block;width:14px;height:1px;background:${S2};vertical-align:middle"></span><br>12.31</div>
    ${script}
    <div class="a ttl" style="${X};top:${y1}px;text-align:${al};font-size:${sz}px;line-height:1.04;${F1};color:${TT}">${esc(p.l1)}</div>
    ${mid}
    <div class="a ttl" style="${X};top:${y2}px;text-align:${al};font-size:${sz}px;line-height:1.04;${F2};color:${p.c2 === 'ac' ? AC : c2}">${esc(p.l2)}</div>
    <div class="a" style="${L ? 'left:80px;width:560px' : 'left:80px;right:80px'};top:${y2 + sz * 1.04 + 26}px;text-align:${al};font-size:28px;font-weight:500;line-height:1.5;color:${S1}">${br(p.sub)}</div>
    ${FOOT('')}`); },

  // 레퍼 1(홀리데이 럭키박스) 글자 배치 그대로 (2026-12-21 "레퍼처럼"): 곡선 필기체 → 큰 가는 제목 → 선+세리프 → 큰 가는 제목 → 두 색 두 줄 설명 · 오른쪽 위 기간
  'ye.ref1': (r, i, p) => { const C = p.tc || AC, sz = p.size || 150, T = p.top || 150, ff = p.ff || 'Gowun Dodum';
    return shell(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${(p.gf || 'Gowun+Dodum')}&family=Parisienne&family=Cormorant+Garamond:wght@400&display=swap"><script>document.fonts.load("${p.fw || 400} 100px '${ff}'","${esc(p.l1)}${esc(p.l2)}");document.fonts.load("60px 'Parisienne'","${esc(p.script)}");document.fonts.load("400 40px 'Cormorant Garamond'","${esc(p.mid)}")</script>
    <div class="a" style="inset:0;background:${p.bg || '#0A1530'}"></div><img class="a" src="${esc(src(p.photo))}" style="left:0;bottom:${-(p.dy || 0)}px;width:1080px">
    <div class="a" style="left:0;right:0;bottom:0;height:150px;background:linear-gradient(to bottom,rgba(10,21,48,0),rgba(10,21,48,.92) 70%)"></div>
    <div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a num" style="right:80px;top:84px;text-align:right;font-size:24px;font-weight:500;line-height:1.3;color:${S1}">12.22<br><span style="display:inline-block;width:12px;height:1px;background:${S1};vertical-align:middle"></span><br>12.31</div>
    <svg class="a" data-bleed viewBox="0 0 400 120" style="left:340px;top:${T}px;width:400px;height:120px"><path id="arc" d="M30,112 Q200,-6 370,112" fill="none"/><text style="font-family:'Parisienne',cursive;font-size:${p.ss || 58}px;fill:${p.sc || '#E7C9A6'};letter-spacing:4px" text-anchor="middle"><textPath href="#arc" startOffset="50%">${esc(p.script)}</textPath></text></svg>
    <div class="a ttl" style="left:0;right:0;top:${T + 96}px;text-align:center;font-family:'${ff}';font-weight:${p.fw || 400};font-size:${sz}px;line-height:1;letter-spacing:${p.ls ?? -.02}em;color:${C}">${esc(p.l1)}</div>
    <div class="a" style="left:${p.lineL || 200}px;right:${p.lineR || 200}px;top:${T + 96 + sz + 18}px;display:flex;align-items:center;gap:14px;line-height:1"><div style="flex:1;height:2px;background:${C}"></div><span style="font-family:'Cormorant Garamond',serif;font-size:42px;color:${TT};white-space:nowrap">${esc(p.mid)}</span></div>
    <div class="a ttl" style="left:0;right:0;top:${T + 96 + sz + 84}px;text-align:center;font-family:'${ff}';font-weight:${p.fw || 400};font-size:${sz}px;line-height:1;letter-spacing:${p.ls ?? -.02}em;color:${C}">${esc(p.l2)}</div>
    <div class="a" style="left:0;right:0;top:${T + 96 + 2 * sz + 124}px;text-align:center;font-size:30px;font-weight:500;line-height:1.5;color:${TT}">${esc(p.s1)}<br><span style="color:${p.sc || '#E7C9A6'}">${esc(p.s2)}</span></div>
    ${FOOT('')}`); },

  // 피드형 표지 (마켓 뉴스 표지 문법): 실사 전면 · 아래 가운데 작은 줄+큰 제목(연파랑 강조)+짧은 선+부제
  'ye.feed': (r, i, p) => shell(`<img class="a" src="${esc(src(p.photo))}" style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;object-position:${p.pos || '50% 50%'}">
    <div class="a" style="left:0;right:0;bottom:0;height:${p.shade || 620}px;background:linear-gradient(to bottom,rgba(5,7,11,0),rgba(5,7,11,.86) 52%,${BG})"></div>
    <div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a" style="left:80px;right:80px;top:${p.top || 860}px;text-align:center">
      <div style="font-size:${p.s1 || 46}px;font-weight:600;color:${TT};letter-spacing:-.02em">${br(p.l1)}</div>
      <div class="ttl" style="margin-top:10px;font-size:${p.size || 84}px;font-weight:800;line-height:1.12;color:${TT};letter-spacing:-.03em">${br(p.l2)}</div>
      <div style="margin:30px auto 0;width:56px;height:4px;background:${LB}"></div>
      <div style="margin-top:28px;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    </div>
    ${FOOT('')}`),

  // 피드형 표지 특집판: 사진 그대로, 글자만 특집 느낌 (v: A 세리프 영문 / B 큰 2026 / C 필기체 / D 라벨+얇은 대형)
  'ye.feed2': (r, i, p) => { const GF = `<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Parisienne&display=block" rel="stylesheet"><script>document.fonts.load('80px "Cormorant Garamond"');document.fonts.load('italic 80px "Cormorant Garamond"');document.fonts.load('80px Parisienne')</script>`;
    const CG = `font-family:'Cormorant Garamond',serif`, v = p.v || 'A', T0 = p.top || 820;
    const body = v === 'A' ? `<div style="${CG};font-style:italic;font-size:34px;color:${AC};letter-spacing:.08em">Orbis · 2026</div>
        <div style="${CG};font-weight:500;font-size:150px;line-height:.95;color:${TT};letter-spacing:-.01em;margin-top:8px">Year in Review</div>
        <div style="margin:34px auto 0;display:flex;align-items:center;gap:22px;justify-content:center"><i style="width:70px;height:1px;background:${S2}"></i><span style="font-size:36px;font-weight:700;color:${TT}">숫자로 돌아보는 <em>2026 글로벌 시장</em></span><i style="width:70px;height:1px;background:${S2}"></i></div>`
      : v === 'A2' ? `<div style="${CG};font-style:italic;font-weight:400;font-size:132px;line-height:1;color:${TT}">Year in Review</div>
        <div style="margin-top:22px;font-size:40px;font-weight:700;color:${TT}">2026, 숫자로 돌아보는 <em>글로벌 시장</em></div>`
      : v === 'A3' ? `<div style="text-align:left;padding-left:20px"><div style="${CG};font-weight:500;font-size:160px;line-height:1.02;color:${TT}">Year in<br><i style="font-weight:400;color:${AC}">Review</i></div>
        <div style="margin-top:30px;display:flex;align-items:center;gap:20px"><i style="width:60px;height:2px;background:${LB}"></i><span style="font-size:36px;font-weight:700;color:${TT}">2026 글로벌 시장 결산</span></div></div>`
      : v === 'A4' ? `<div style="${CG};font-weight:400;font-size:230px;line-height:.82;color:${TT};letter-spacing:.02em">2026</div>
        <div style="${CG};font-style:italic;font-size:64px;color:${AC};margin-top:6px">the Year in Review</div>
        <div style="margin-top:24px;font-size:36px;font-weight:700;color:${TT}">숫자로 돌아보는 글로벌 시장</div>`
      : v === 'A5' ? `<div style="display:flex;align-items:center;gap:24px;justify-content:center;${CG};font-size:30px;letter-spacing:.3em;color:${AC}"><i style="width:90px;height:1px;background:${AC}"></i>ORBIS · 2026<i style="width:90px;height:1px;background:${AC}"></i></div>
        <div style="${CG};font-weight:500;font-size:128px;line-height:1;color:${TT};margin-top:18px;letter-spacing:.06em">YEAR IN REVIEW</div>
        <div style="margin-top:28px;font-size:38px;font-weight:300;color:${TT};letter-spacing:.02em">숫자로 돌아보는 <b style="font-weight:800">글로벌 시장</b></div>`
      : v === 'A6' ? `<div style="${CG};font-style:italic;font-size:40px;color:${AC}">Orbis Year in Review</div>
        <div style="${CG};font-weight:500;font-size:190px;line-height:.9;color:${TT};margin-top:10px">2026</div>
        <div style="margin:26px auto 0;width:140px;height:1px;background:${S2}"></div>
        <div style="margin-top:26px;font-size:44px;font-weight:800;color:${TT}">숫자로 돌아본 <em>올해의 시장</em></div>`
      : v === 'B' ? `<div style="font-size:30px;font-weight:600;color:${AC};letter-spacing:.32em">YEAR IN REVIEW</div>
        <div style="font-family:'Wanted Sans';font-weight:200;font-size:300px;line-height:.86;color:${TT};letter-spacing:-.04em;margin-top:6px">2026</div>
        <div style="font-size:52px;font-weight:800;color:${TT};margin-top:26px;letter-spacing:-.02em">숫자로 돌아본 <em>글로벌 시장</em></div>`
      : v === 'C' ? `<div style="font-family:Parisienne;font-size:110px;line-height:1;color:${AC}">Year in Review</div>
        <div style="font-size:84px;font-weight:800;color:${TT};margin-top:4px;letter-spacing:-.03em">2026 글로벌 시장</div>
        <div style="margin:26px auto 0;width:56px;height:4px;background:${LB}"></div>`
      : `<div style="display:inline-block;padding:10px 26px;border:1.5px solid rgba(143,176,234,.7);border-radius:40px;font-size:24px;font-weight:600;color:${AC};letter-spacing:.24em">SPECIAL EDITION · 2026</div>
        <div style="font-size:96px;font-weight:300;color:${TT};margin-top:30px;letter-spacing:-.04em;line-height:1.08">올해의 시장,<br><b style="font-weight:800">숫자로 <em>결산</em></b></div>`;
    return shell(`${GF}<img class="a" src="${esc(src(p.photo))}" style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;object-position:${p.pos || '50% 0%'}">
    ${p.noShade ? '' : `<div class="a" style="left:0;right:0;bottom:0;height:680px;background:linear-gradient(to bottom,rgba(5,7,11,0),rgba(5,7,11,.88) 50%,${BG})"></div>`}
    <div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a" style="left:60px;right:60px;top:${T0}px;text-align:center">${body}
      <div style="margin-top:30px;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div></div>
    ${FOOT('')}`); },

  // 연말 특집 심플 표지: 검정 바탕 + 벡터 장식 하나 + 세리프 영문 (v 1~8)
  'ye.sv': (r, i, p) => { const R = '#D23A3A', Y = '#F5C84B', G = '#4E8F3A', G2 = '#3B7030', W = '#B9BCC4', v = p.v || 1, bg = '#030409';
    const GF = `<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&display=block" rel="stylesheet"><script>document.fonts.load('500 80px "Cormorant Garamond"');document.fonts.load('italic 80px "Cormorant Garamond"')</script>`;
    const CG = `font-family:'Cormorant Garamond',serif;font-feature-settings:'lnum'`;
    const ln = (a, b, c, d, s = W, w = 2) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${s}" stroke-width="${w}"/>`;
    const dot = (x, y, c, q = 10) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${c}"/>`;
    const star = (x, y, q, c) => `<polygon fill="${c}" points="${[...Array(10)].map((_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, z = k % 2 ? q * .42 : q; return `${(x + z * Math.cos(a)).toFixed(1)},${(y + z * Math.sin(a)).toFixed(1)}`; }).join(' ')}"/>`;
    const orn = (x, y, q, c, top = 0) => `${ln(x, top, x, y - q - q * .24)}<rect x="${x - q * .24}" y="${y - q * 1.24}" width="${q * .48}" height="${q * .3}" fill="${Y}"/>${dot(x, y, c, q)}`;
    const leaf = (x, y, a, l, w, c) => `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})" d="M0,0 Q${l / 2},${-w} ${l},0 Q${l / 2},${w} 0,0Z" fill="${c}"/>`;
    const wreath = (x, y, q, n, l, w) => [...Array(n)].map((_, k) => { const t = k / n * 360, a = t * Math.PI / 180, px = x + q * Math.cos(a), py = y + q * Math.sin(a); return leaf(px, py, t + 90 - 32, l, w, G) + leaf(px, py, t + 90 + 32, l, w, G2); }).join('');
    const fir = (x, y, a, len) => { let o = `<g transform="translate(${x} ${y}) rotate(${a})">${ln(0, 0, len, 0, G2, 7)}`; for (let k = 14; k < len; k += 15) { const h = 78 * (1 - k / len * .72); o += ln(k, 0, k + h * .62, -h, G, 6) + ln(k, 0, k + h * .62, h, k % 2 ? G : G2, 6); } return o + '</g>'; };
    const tx = (top, sz, o = {}) => `<div class="a" style="left:${o.l || 80}px;right:${o.r || 80}px;top:${top}px;text-align:${o.al || 'center'}">
      <div style="${CG};font-size:30px;letter-spacing:.3em;color:${AC}">ORBIS · 2026</div>
      <div style="${CG};font-weight:500;font-size:${sz}px;line-height:1.02;color:${TT};margin-top:14px;letter-spacing:.06em;white-space:nowrap">${o.one ? 'YEAR IN REVIEW' : 'YEAR IN<br>REVIEW'}</div>
      <div style="margin-top:26px;font-size:${o.k || 38}px;font-weight:300;color:${TT}">숫자로 돌아보는 <b style="font-weight:800">글로벌 시장</b></div>
      ${o.nosub ? '' : `<div style="margin-top:22px;font-size:${p.subSize || 28}px;font-weight:500;color:${S1}">${br(p.sub)}</div>`}</div>`;
    let g = '', t = '';
    if (v === 1) { g = `${orn(540, 480, 190, R)}<g stroke="${bg}" stroke-width="5" fill="none"><path d="M364,408 H716 M364,552 H716"/><path d="M${[...Array(9)].map((_, k) => `${372 + k * 42},${k % 2 ? 434 : 526}`).join(' L')}"/></g>`; t = tx(770, 112); }
    if (v === 2) { const pt = u => { const a = u * Math.PI * 2 * 3.5 + Math.PI, w = 14 + 200 * u; return [540 + w * Math.cos(a), 262 + 420 * u + w * .05 * Math.sin(a)]; };
      const Q = [...Array(1001)].map((_, k) => pt(k / 1000)), D = [0]; for (let k = 1; k < Q.length; k++) D.push(D[k - 1] + Math.hypot(Q[k][0] - Q[k - 1][0], Q[k][1] - Q[k - 1][1])); const AL = f => Q[D.findIndex(z => z >= f * D[1000] - 1e-6)];
      const C = [Y, W, R, Y, G]; g = `<polyline points="${[...Array(401)].map((_, k) => pt(k / 400).map(z => z.toFixed(1)).join()).join(' ')}" fill="none" stroke="${W}" stroke-width="2.5"/>${[...Array(24)].map((_, k) => { const [x, y] = AL((k + 1) / 24); return dot(x, y, C[k % 5], 11); }).join('')}${star(540, 224, 32, R)}`; t = tx(800, 112); }
    if (v === 3) { t = `<div class="a" style="left:0;right:0;top:400px;display:flex;justify-content:center;align-items:center;gap:14px;${CG};font-weight:500;font-size:390px;line-height:.9;color:${TT}"><span>2</span><svg width="270" height="290" viewBox="0 0 270 290" style="margin-top:26px">${wreath(135, 145, 104, 24, 48, 14)}${[18, 90, 162, 234, 306].map(a => dot(135 + 104 * Math.cos(a * Math.PI / 180), 145 + 104 * Math.sin(a * Math.PI / 180), R, 10)).join('')}</svg><span>2</span><span>6</span></div>
      <div class="a" style="left:0;right:0;top:810px;text-align:center"><div style="${CG};font-size:62px;letter-spacing:.24em;padding-left:.24em;color:${TT}">YEAR IN REVIEW</div><div style="margin-top:30px;font-size:38px;font-weight:300;color:${TT}">숫자로 돌아보는 <b style="font-weight:800">글로벌 시장</b></div><div style="margin-top:22px;font-size:28px;font-weight:500;color:${S1}">${br(p.sub)}</div></div>`; }
    if (v === 4) { g = wreath(540, 700, 385, 64, 74, 19) + [20, 62, 118, 160, 205, 248, 292, 335].map(a => { const z = a * Math.PI / 180, x = 540 + 385 * Math.cos(z), y = 700 + 385 * Math.sin(z); return dot(x, y, R, 13) + dot(x + 20, y + 12, R, 10); }).join('') + `<g transform="translate(540 1085)"><path d="M0,0 L-92,-46 L-92,46Z M0,0 L92,-46 L92,46Z M-8,8 L-56,112 L-26,100 L-8,118 L10,8Z M8,8 L56,112 L26,100 L8,118 L-10,8Z" fill="${R}"/><rect x="-20" y="-20" width="40" height="40" rx="6" fill="#A92C2C"/></g>`; t = tx(520, 104, { nosub: 1, k: 36 }); }
    if (v === 5) { const w = [92, 168, 244, 212, 320, 396, 364, 480]; g = star(540, 226, 34, R) + w.map((q, k) => `<rect x="${540 - q / 2}" y="${276 + k * 50}" width="${q}" height="30" rx="3" fill="${k % 2 ? G2 : G}"/>` + (k % 2 ? dot(540 + q / 2, 291 + k * 50, Y, 11) : dot(540 - q / 2, 291 + k * 50, k % 4 ? W : R, 11))).join('') + `<rect x="522" y="676" width="36" height="46" fill="${W}"/>`; t = tx(790, 112); }
    if (v === 6) { g = fir(1130, 40, 160, 560) + fir(1130, 250, 146, 470) + orn(760, 625, 48, R, 498); t = tx(765, 128, { al: 'left' }); }
    if (v === 7) { const P = [[-20, 560], [110, 470], [215, 520], [330, 400], [450, 470], [560, 600], [680, 520], [790, 380], [900, 440], [1100, 300]]; g = `<polyline points="${P.map(q => q.join()).join(' ')}" fill="none" stroke="${W}" stroke-width="2.5"/>` + P.slice(1, -1).map((q, k) => dot(q[0], q[1], [Y, W, R, Y, G, W, Y, R][k], 17)).join('') + P.slice(0, -1).map((q, k) => dot((q[0] + P[k + 1][0]) / 2, (q[1] + P[k + 1][1]) / 2, k % 2 ? Y : W, 8)).join(''); t = tx(770, 112); }
    if (v === 8) { g = [[380, 330, R], [500, 480, Y], [620, 400, G], [740, 610, R], [860, 520, W], [980, 700, Y]].map(q => orn(q[0], q[1], 42, q[2])).join(''); t = tx(775, 128, { al: 'left' }); }
    // 11~18 크리스마스 요소 없는 연말 (불꽃·자정·연도 넘김·마지막 날·건배·색종이·캔들·새해 해)
    const GD = p.gd || '#E6C680', PB = AC, WH = '#F5F6F8';
    const burst = (x, y, q, n, c, c2) => [...Array(n)].map((_, k) => { const a = k / n * Math.PI * 2 - Math.PI / 2, L = k % 2 ? q * .74 : q, u = Math.cos(a), z = Math.sin(a); return `<line x1="${(x + u * q * .24).toFixed(1)}" y1="${(y + z * q * .24).toFixed(1)}" x2="${(x + u * L).toFixed(1)}" y2="${(y + z * L).toFixed(1)}" stroke="${c}" stroke-width="${Math.max(3, q * .026).toFixed(1)}" stroke-linecap="round"/>` + dot((x + u * (L + q * .12)).toFixed(1), (y + z * (L + q * .12)).toFixed(1), k % 2 ? c2 : c, Math.max(3.5, q * .032).toFixed(1)); }).join('');
    if (v === 11) { g = burst(530, 450, 205, 24, GD, WH) + burst(892, 262, 92, 16, PB, WH) + burst(214, 610, 84, 16, WH, GD); t = tx(780, 112); }
    if (v === 12) { const c = [540, 460], q = 235; g = `<circle cx="${c[0]}" cy="${c[1]}" r="${q}" fill="none" stroke="${WH}" stroke-width="3"/>` + [...Array(60)].map((_, k) => { const a = k * 6 * Math.PI / 180, u = Math.sin(a), z = -Math.cos(a), b = k % 5 === 0; return ln(c[0] + u * (q - 16), c[1] + z * (q - 16), c[0] + u * (q - (b ? 44 : 26)), c[1] + z * (q - (b ? 44 : 26)), k === 0 ? GD : b ? WH : 'rgba(245,246,248,.4)', k === 0 ? 9 : b ? 4 : 2); }).join('')
        + [[357.5, 118, 9, WH], [330, 176, 5, GD]].map(([d, l, w, k]) => `<line x1="${c[0]}" y1="${c[1]}" x2="${c[0] + l * Math.sin(d * Math.PI / 180)}" y2="${c[1] - l * Math.cos(d * Math.PI / 180)}" stroke="${k}" stroke-width="${w}" stroke-linecap="round"/>`).join('') + dot(c[0], c[1], GD, 11); t = tx(780, 112); }
    if (v === 13) { const n = (y, s, c, o) => `<text x="782" y="${y}" fill="${c}" opacity="${o}">${s}</text>`; g = `<defs><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset=".22" stop-color="${bg}" stop-opacity="0"/><stop offset=".8" stop-color="${bg}" stop-opacity="0"/><stop offset="1" stop-color="${bg}"/></linearGradient><clipPath id="cp"><rect x="770" y="250" width="240" height="560"/></clipPath></defs><g style="${CG};font-weight:500;font-size:400px"><text x="776" y="610" fill="${WH}" text-anchor="end">202</text><g clip-path="url(#cp)">${n(480, '6', WH, .38)}${n(765, '7', GD, 1)}</g></g><rect x="770" y="250" width="240" height="560" fill="url(#fd)"/>`; t = tx(860, 84, { one: 1 }); }
    if (v === 14) { g = `<rect x="340" y="236" width="400" height="446" rx="14" fill="#1B2030"/><rect x="340" y="222" width="400" height="446" rx="14" fill="#2A3146"/><path d="M354,208 H726 Q740,208 740,222 V560 L648,654 H354 Q340,654 340,640 V222 Q340,208 354,208Z" fill="${WH}"/><path d="M740,560 L648,654 Q672,600 652,562 Q700,580 740,560Z" fill="#C9CED9"/><path d="M340,290 V222 Q340,208 354,208 H726 Q740,208 740,222 V290Z" fill="#164492"/>${dot(440, 208, bg, 13)}${dot(640, 208, bg, 13)}${ln(440, 186, 440, 216, GD, 8)}${ln(640, 186, 640, 216, GD, 8)}<text x="540" y="264" text-anchor="middle" fill="${WH}" style="${CG};font-size:38px;letter-spacing:.3em">DECEMBER</text><text x="530" y="540" text-anchor="middle" fill="#0B1220" style="${CG};font-weight:500;font-size:290px">31</text>`; t = tx(780, 112); }
    if (v === 15) { const gl = (x, y, a, f) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${f} 1)"><path d="M-46,60 L46,60 C46,170 34,226 0,244 C-34,226 -46,170 -46,60Z" fill="${GD}"/><path d="M-50,-60 L50,-60 C56,110 42,222 0,246 C-42,222 -56,110 -50,-60Z" fill="rgba(245,246,248,.07)" stroke="${WH}" stroke-width="4" stroke-linejoin="round"/>${ln(0, 246, 0, 400, WH, 4)}${ln(-52, 402, 52, 402, WH, 5)}${[[-18, 190, 5], [10, 160, 6], [-10, 128, 5], [20, 104, 5], [-24, 88, 4]].map(b => dot(b[0], b[1], WH, b[2])).join('')}</g>`;
      g = gl(474, 310, 16, 1) + gl(606, 310, -16, -1) + [[-90, 62], [-62, 78], [-118, 78], [-38, 58], [-142, 58]].map(([a, l]) => { const z = a * Math.PI / 180, x = 540, y = 246; return `<line x1="${x + 26 * Math.cos(z)}" y1="${y + 26 * Math.sin(z)}" x2="${x + l * Math.cos(z)}" y2="${y + l * Math.sin(z)}" stroke="${GD}" stroke-width="5" stroke-linecap="round"/>`; }).join(''); t = tx(780, 112); }
    if (v === 16) { let s = 7; const rn = () => (s = (s * 16807) % 2147483647) / 2147483647; const C = [GD, WH, PB, '#164492', GD]; const U = []; for (let k = 0; k < 150; k++) { const x = 20 + rn() * 1040, y = 10 + Math.pow(rn(), 1.5) * 660, a = rn() * 180, c = C[k % 5]; if ((x < 330 && y < 200) || y > 690 || U.some(q => Math.hypot(q[0] - x, q[1] - y) < 62)) continue; U.push([x, y]); g += k % 4 === 0 ? dot(x.toFixed(0), y.toFixed(0), c, 7) : k % 4 === 1 ? `<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})" d="M-24,0 q8,-14 16,0 t16,0 t16,0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` : `<rect transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})" x="-6" y="-14" width="12" height="28" rx="2" fill="${c}"/>`; } t = tx(770, 112); }
    if (v === 17) { const B = [[190, 470, 150, 0], [307, 400, 190, 1], [424, 440, 120, 0], [541, 350, 210, 1], [658, 430, 170, 0], [775, 390, 130, 1], [892, 330, 230, 1]]; g = B.map(([x, y, h, up]) => `${ln(x, y - 26, x, y + h + 34, up ? GD : PB, 4)}<rect x="${x - 27}" y="${y}" width="54" height="${h}" rx="4" fill="${up ? GD : '#2B64A6'}"/><path d="M${x},${y - 92} C${x + 30},${y - 54} ${x + 20},${y - 24} ${x},${y - 24} C${x - 20},${y - 24} ${x - 30},${y - 54} ${x},${y - 92}Z" fill="#F2A65A"/><path d="M${x},${y - 62} C${x + 13},${y - 44} ${x + 10},${y - 29} ${x},${y - 29} C${x - 10},${y - 29} ${x - 13},${y - 44} ${x},${y - 62}Z" fill="#FFF1C9"/>`).join(''); t = tx(780, 112); }
    if (v === 18) { g = `<defs><clipPath id="hz"><rect x="0" y="0" width="1080" height="640"/></clipPath></defs><g clip-path="url(#hz)">${[420, 350, 280].map((q, k) => `<circle cx="540" cy="640" r="${q}" fill="none" stroke="${GD}" stroke-opacity="${[.22, .42, .7][k]}" stroke-width="3"/>`).join('')}${dot(540, 640, GD, 205)}</g>${ln(80, 640, 1000, 640, WH, 3)}${[[300, 668, 780], [380, 692, 700], [455, 716, 625]].map(a => ln(a[0], a[1], a[2], a[1], GD, 3)).join('')}`; t = tx(790, 112); }
    // 21~24 불꽃 + 2026→2027
    const roll = (x, y, f, o = {}) => { const w = f * .56, y0 = y - f * .9, h = f * 1.4; return `<defs><linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".24" stop-color="#fff"/><stop offset=".84" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".15"/></linearGradient><mask id="rm"><rect x="${x}" y="${y0}" width="${w}" height="${h}" fill="url(#rf)"/></mask></defs><g style="${CG};font-weight:500;font-size:${f}px">${o.pre === false ? '' : `<text x="${x + f * .015}" y="${y}" fill="${WH}" text-anchor="end">202</text>`}<g mask="url(#rm)"><text x="${x + f * .03}" y="${y - f * .325}" fill="${WH}" opacity=".42">6</text><text x="${x + f * .03}" y="${y + f * .3875}" fill="${GD}">7</text></g></g>`; };
    const ring = (x, y, a, b, n) => [...Array(n)].map((_, k) => { const t = k / n * Math.PI * 2 - Math.PI / 2, u = Math.cos(t), z = Math.sin(t), L = k % 2 ? a + (b - a) * .6 : b; return `<line x1="${x + u * a}" y1="${y + z * a}" x2="${x + u * L}" y2="${y + z * L}" stroke="${GD}" stroke-width="5" stroke-linecap="round"/>` + dot(x + u * (L + 22), y + z * (L + 22), k % 2 ? WH : GD, 6); }).join('');
    if (v === 21) { g = burst(420, 322, 138, 24, GD, WH) + burst(668, 232, 70, 16, PB, WH) + burst(900, 268, 86, 16, WH, GD) + roll(706, 760, 380); t = tx(960, 80, { one: 1 }); }
    if (v === 22) { g = `<g style="${CG};font-weight:500;font-size:400px" fill="${WH}"><text x="330" y="610" text-anchor="end">2</text><text x="554" y="610">2</text></g>` + burst(442, 484, 92, 20, GD, WH) + roll(740, 610, 400, { pre: false }) + burst(214, 268, 50, 12, PB, WH) + burst(640, 236, 62, 12, WH, GD); t = tx(860, 84, { one: 1 }); }
    if (v === 23) { g = ring(540, 520, 268, 360, 48) + roll(632, 570, 230); t = tx(960, 80, { one: 1 }); }
    if (v === 24) { g = burst(530, 440, 190, 24, GD, WH) + burst(880, 262, 88, 16, PB, WH) + burst(214, 590, 80, 16, WH, GD); t = tx(738, 112).replace('letter-spacing:.06em;white-space','letter-spacing:.06em;padding-left:.09em;white-space').replace('font-size:30px;letter-spacing:.3em;color:' + AC + '">ORBIS · 2026', 'font-size:52px;letter-spacing:.08em;color:' + WH + '">2026 <span style="color:' + S2 + '">—</span> <span style="color:' + GD + '">2027</span>'); }
    return shell(`${GF}<div class="a" data-bleed style="inset:0;background:${SKY || bg}"></div><svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350" viewBox="0 0 1080 1350">${g}</svg><div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>${t}${v === 24 ? '<style>.risk{transform:translateY(-30px);left:0!important;right:0!important;width:1080px;text-align:center}</style>' : ''}${FOOT('')}`); },

  // ── 연말 특집 안쪽 장 개편 (2026-12-22): 이름·수치·막대를 한 덩어리로, 장마다 다른 화면
  // 상승: 1위는 초대형 숫자+막대 끝 불꽃, 2·3위는 한 줄
  'ye.n2': (r, i, p) => { const w = v => Math.round(920 * v / p.max), [a, ...z] = p.rows, tip = 80 + w(a[2]);
    return shell(`${TOP(r, i)}<div class="a ttl" style="left:80px;right:80px;top:216px;font-size:76px;font-weight:700;line-height:1.2">${br(p.title)}</div>
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${FXB(tip, 748, 92, 24, AC, TT)}</svg>
    <div class="a" style="left:80px;top:470px;font-size:52px;font-weight:700">${esc(a[0])}<span style="font-size:32px;font-weight:500;color:${S1};margin-left:16px">${esc(a[1])}</span></div>
    <div class="a num" style="left:72px;top:546px;font-size:178px;font-weight:700;line-height:1;letter-spacing:-.045em;color:${AC}">+${a[2].toFixed(1)}%</div>
    <div class="a" style="left:80px;top:734px;width:${w(a[2])}px;height:28px;border-radius:0 14px 14px 0;background:${AC}"></div>
    <div class="a" style="left:80px;top:782px;font-size:32px;font-weight:500;color:${S1}">${esc(a[3])}</div>
    ${z.map((q, k) => `<div class="a" style="left:80px;right:80px;top:${880 + k * 182}px;height:150px">
      <div class="a" style="left:0;top:8px;font-size:46px;font-weight:700">${esc(q[0])}<span style="font-size:30px;font-weight:500;color:${S1};margin-left:14px">${esc(q[1])}</span></div>
      <div class="a" style="left:0;top:70px;font-size:30px;font-weight:500;color:${S1}">${esc(q[3])}</div>
      <div class="a num" style="right:0;top:0;font-size:100px;font-weight:700;line-height:1;letter-spacing:-.04em">+${q[2].toFixed(1)}%</div>
      <div class="a" style="left:0;top:122px;width:${w(q[2])}px;height:20px;border-radius:0 10px 10px 0;background:${LB}"></div></div>`).join('')}
    ${FOOT(r.basis)}`); },
  // 하락: 위에서 내려오는 굵은 기둥 셋, 수치는 기둥 안 · 이름은 기둥 바로 아래
  'ye.n3': (r, i, p) => { const H = v => Math.round(610 * Math.abs(v) / p.max), C = [[AC, '#05070B'], [LB, TT], ['#1C3F70', TT]];
    return shell(`${TOP(r, i)}<div class="a ttl" style="left:80px;right:80px;top:216px;font-size:76px;font-weight:700;line-height:1.2">${br(p.title)}</div>
    ${p.rows.map((q, k) => { const h = H(q[2]), x = 80 + k * 312; return `<div class="a" style="left:${x}px;top:440px;width:296px;height:${h}px;background:${C[k][0]};border-radius:0 0 20px 20px"></div>
      <div class="a num" style="left:${x}px;width:296px;top:${440 + h - 98}px;text-align:center;font-size:72px;font-weight:700;line-height:1;letter-spacing:-.05em;color:${C[k][1]}">−${Math.abs(q[2]).toFixed(1)}%</div>
      <div class="a" style="left:${x}px;width:296px;top:${440 + h + 22}px;text-align:center"><div style="font-size:46px;font-weight:700">${esc(q[0])}</div><div style="font-size:30px;font-weight:500;color:${S1};margin-top:8px;line-height:1.35;white-space:nowrap">${br(q[3])}</div></div>`; }).join('')}
    ${FOOT(p.basis || r.basis)}`); },
  // 기록: 수치가 주인공, 날짜는 보조 · hero 줄은 파란 면
  'ye.n4': (r, i, p) => { let y = 420; return shell(`${TOP(r, i)}<div class="a ttl" style="left:80px;right:80px;top:216px;font-size:76px;font-weight:700;line-height:1.2">${br(p.title)}</div>
    ${p.rows.map(q => { const o = q.hero, h = o ? 224 : 142, t = y; y += h + (o ? 14 : 0); return `${o ? `<div class="a" style="left:0;right:0;top:${t}px;height:${h}px;background:#164492"></div><svg class="a" data-bleed style="left:0;top:${t}px;overflow:hidden" width="1080" height="${h}">${FXB(1000, 30, 170, 24, 'rgba(143,176,234,.26)', 'rgba(245,246,248,.3)')}</svg>` : ''}
      <div class="a num" style="left:80px;top:${t}px;height:${h}px;display:flex;align-items:center;font-size:${o ? 156 : 84}px;font-weight:700;letter-spacing:-.04em;white-space:nowrap">${esc(q.v)}<span style="font-size:${o ? 72 : 42}px;font-weight:600;letter-spacing:0;margin-left:8px;align-self:center;margin-top:${o ? 44 : 24}px">${esc(q.u || '')}</span></div>
      <div class="a" style="right:80px;top:${t}px;height:${h}px;display:flex;flex-direction:column;justify-content:center;text-align:right"><div style="font-size:${o ? 42 : 38}px;font-weight:700;white-space:nowrap">${esc(q.l)}</div><div style="font-size:30px;font-weight:500;color:${S1};margin-top:8px">${esc(q.d)}</div></div>
      ${!o && !q.last ? `<div class="a" style="left:80px;right:80px;top:${t + h}px;height:1px;background:${LN}"></div>` : ''}`; }).join('')}
    ${FOOT('')}`); },
  // 두 숫자: 실제 일별 종가 선 + 고점에서 불꽃
  'ye.n5': (r, i, p) => { const D = p.data, n = D.length - 1, X = k => 80 + 908 * k / n, mx = Math.max(...D), mn = D[0], Yv = v => 1090 - (v - mn) / (mx - mn) * 370, hi = D.indexOf(mx), pts = D.map((v, k) => `${X(k).toFixed(1)},${Yv(v).toFixed(1)}`).join(' ');
    const lab = (x, y, a, b, al) => `<div class="a" style="left:${x}px;top:${y}px;width:360px;text-align:${al}"><div style="font-size:30px;font-weight:500;color:${S1}">${esc(a)}</div><div class="num" style="font-size:42px;font-weight:700;margin-top:2px">${esc(b)}</div></div>`;
    return shell(`${TOP(r, i)}<div class="a ttl" style="left:80px;right:80px;top:216px;font-size:76px;font-weight:700;line-height:1.2">${br(p.title)}</div>
    ${p.pair.map((q, k) => `<div class="a" style="left:${k ? 560 : 80}px;top:436px"><div class="num" style="font-size:116px;font-weight:700;line-height:1;letter-spacing:-.05em;margin-left:-6px;color:${k ? TT : AC}">${esc(q[0])}</div><div style="font-size:34px;font-weight:600;color:${S1};margin-top:14px">${esc(q[1])}</div></div>`).join('')}
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${LB}" stop-opacity=".5"/><stop offset="1" stop-color="${LB}" stop-opacity="0"/></linearGradient></defs>
      <polygon points="80,1110 ${pts} 988,1110" fill="url(#ar)"/><line x1="80" y1="${Yv(mn)}" x2="1000" y2="${Yv(mn)}" stroke="${S2}" stroke-width="2" stroke-dasharray="10 10"/>
      <polyline points="${pts}" fill="none" stroke="${AC}" stroke-width="6" stroke-linejoin="round"/>${FXB(X(hi), Yv(mx), 58, 16, TT, AC)}<circle cx="${X(hi)}" cy="${Yv(mx)}" r="13" fill="${TT}"/><circle cx="${X(0)}" cy="${Yv(mn)}" r="11" fill="${TT}"/><circle cx="${X(n)}" cy="${Yv(D[n])}" r="13" fill="${TT}"/></svg>
    ${lab(80, 1112, p.lab[0][0], p.lab[0][1], 'left')}${lab(X(hi) + 84, Yv(mx) - 56, p.lab[1][0], p.lab[1][1], 'left')}${lab(640, 1112, p.lab[2][0], p.lab[2][1], 'right')}
    ${FOOT(p.basis)}`); },

  // ── 연말 특집 차분한 판 (2026-12-22): 2~4장 같은 틀(왼쪽 이름 · 오른쪽 수치), 장마다 강조 하나
  'ye.m': (r, i, p) => shell(`${HDM(r, i)}<div class="a ttl" style="left:80px;right:80px;top:230px;font-size:72px;font-weight:700;line-height:1.26">${br(p.title)}</div>
    ${p.rows.map((q, k) => { const t = 508 + k * 236, on = k === (p.on || 0); return `<div class="a" style="left:80px;top:${t}px"><div style="font-size:48px;font-weight:700;line-height:1.2">${esc(q[0])}</div><div style="font-size:32px;font-weight:500;color:${S1};margin-top:8px">${esc(q[1])}</div></div>
      <div class="a num" style="right:80px;top:${t + 4}px;font-size:92px;font-weight:600;line-height:1;letter-spacing:-.035em;color:${on ? AC : TT}">${esc(q[2])}${q[3] ? `<span style="font-size:44px;letter-spacing:0;margin-left:6px">${esc(q[3])}</span>` : ''}</div>
      ${p.max ? `<div class="a" style="left:80px;width:920px;top:${t + 134}px;height:10px;border-radius:5px;background:rgba(245,246,248,.1)"><div style="width:${(q[4] / p.max * 100).toFixed(1)}%;height:10px;border-radius:5px;background:${on ? AC : LB}"></div></div>` : k < p.rows.length - 1 ? `<div class="a" style="left:80px;right:80px;top:${t + 168}px;height:1px;background:rgba(245,246,248,.16)"></div>` : ''}`; }).join('')}
    ${FOOT(p.basis || '')}`),
  'ye.m5': (r, i, p) => { const D = p.data, n = D.length - 1, mx = Math.max(...D), mn = D[0], X = k => 92 + 896 * k / n, Yv = v => 1040 - (v - mn) / (mx - mn) * 260, hi = D.indexOf(mx);
    const lab = (x, y, a, b, al, w = 300) => `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;text-align:${al};font-size:28px;font-weight:500;color:${S2}">${esc(a)} <b class="num" style="color:${TT};font-weight:600;font-size:32px;margin-left:6px">${esc(b)}</b></div>`;
    return shell(`${HDM(r, i)}<div class="a ttl" style="left:80px;right:80px;top:230px;font-size:72px;font-weight:700;line-height:1.26">${br(p.title)}</div>
    ${p.pair.map((q, k) => `<div class="a" style="left:${k ? 560 : 80}px;top:492px"><div style="font-size:30px;font-weight:500;color:${S2}">${esc(q[1])}</div><div class="num" style="font-size:92px;font-weight:600;line-height:1;letter-spacing:-.035em;margin-top:14px;color:${k ? TT : AC}">${esc(q[0])}</div></div>`).join('')}
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><line x1="92" y1="${Yv(mn)}" x2="988" y2="${Yv(mn)}" stroke="rgba(245,246,248,.28)" stroke-width="2" stroke-dasharray="6 10"/><polyline points="${D.map((v, k) => `${X(k).toFixed(1)},${Yv(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${AC}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${[0, hi, n].map(k => `<circle cx="${X(k)}" cy="${Yv(D[k])}" r="10" fill="${TT}"/>`).join('')}</svg>
    ${lab(X(hi) + 28, Yv(mx) - 22, p.lab[1][0], p.lab[1][1], 'left', 420)}${lab(80, 1072, p.lab[0][0], p.lab[0][1], 'left')}${lab(660, 1072, p.lab[2][0], p.lab[2][1], 'right', 340)}
    ${FOOT(p.basis)}`); },
  'ye.m6': (r, i, p) => shell(`${HDM(r, i)}<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${p.fx.map(z => FXB(...z)).join('')}</svg>
    <div class="a" style="left:60px;right:60px;top:740px;text-align:center"><div class="ttl" style="font-size:66px;font-weight:700;line-height:1.36">${br(p.title)}</div><div style="margin-top:30px;font-size:32px;font-weight:500;color:${S1}">${br(p.sub)}</div>
      <div class="w" style="margin-top:84px;font-size:34px;font-weight:600;color:${AC}">@orbis_securities</div></div>${FOOT('')}`),

  // ── 연말 특집 프리미엄 판 (2026-12-22): 거래일 하나 = 불꽃 한 줄기 · 숫자는 표지와 같은 세리프 · 가는 선 그래프
  'ye.q1': (r, i, p) => QS(`<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${QB(540, 508, 108, 382, p.day)}</svg>
    <div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a" style="left:0;right:0;top:480px;text-align:center;${QF};font-size:56px;line-height:1;letter-spacing:.04em">2026</div>
    <div class="a" style="left:0;right:0;top:922px;text-align:center;${QF};font-size:112px;line-height:1;letter-spacing:.03em;white-space:nowrap">YEAR IN REVIEW</div>
    <div class="a" style="left:0;right:0;top:1076px;text-align:center;font-size:42px;font-weight:600">${br(p.title)}</div>
    <div class="a" style="left:0;right:0;top:1146px;text-align:center;font-size:32px;font-weight:500;color:${S1}">${br(p.sub)}</div>
    <div class="a basis" style="text-align:left">${esc(p.basis)}</div><div class="a risk">${RISK}</div>`, 50, 37),
  'ye.q2': (r, i, p) => { const [a, ...z] = p.rows; return QS(`${HDM(r, i)}${QT(p.title)}
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${QL(p.s[0], 80, 1000, 690, 890, { fill: 1, w: 5 })}${z.map((q, k) => QL(p.s[k + 1], 80 + k * 500, 500 + k * 500, 1152, 1206, { w: 3, c: LB, dot: 7 })).join('')}</svg>
    <div class="a" style="left:80px;top:462px;font-size:46px;font-weight:700">${esc(a[0])}</div><div class="a" style="left:80px;top:526px;font-size:32px;font-weight:500;color:${S1}">${esc(a[1])}</div>
    <div class="a" style="right:76px;top:436px;${QF};font-size:236px;line-height:.86;letter-spacing:-.03em;color:${AC}">${esc(a[2])}</div>
    ${z.map((q, k) => `<div class="a" style="left:${80 + k * 500}px;top:954px;width:420px"><div style="height:1px;background:${LN}"></div><div style="margin-top:22px;font-size:36px;font-weight:700">${esc(q[0])}<span style="font-size:28px;font-weight:500;color:${S1};margin-left:14px">${esc(q[1])}</span></div><div style="${QF};font-size:112px;line-height:1;letter-spacing:-.02em;margin-top:8px">${esc(q[2])}</div></div>`).join('')}
    ${FOOT(r.basis)}`, 78, 40); },
  'ye.q3': (r, i, p) => { const C = [AC, '#5E8FD0', '#C9D3E2'], mn = 40, mx = 170, Y = v => 850 - (v - mn) / (mx - mn) * 380; return QS(`${HDM(r, i)}${QT(p.title)}
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><line x1="80" y1="${Y(100)}" x2="1000" y2="${Y(100)}" stroke="rgba(245,246,248,.34)" stroke-width="2" stroke-dasharray="4 10"/>${[2, 1, 0].map(k => QL(p.s[k], 80, 1000, 470, 850, { mn, mx, w: k ? 3.5 : 5, c: C[k], dot: 9, dc: C[k] })).join('')}</svg>
    <div class="a" style="right:80px;top:${Y(100) - 44}px;font-size:26px;font-weight:500;color:${S1}">2025년 말 수준</div>
    ${p.rows.map((q, k) => `<div class="a" style="left:${80 + k * 314}px;top:910px;width:292px"><div style="height:4px;background:${C[k]}"></div><div style="margin-top:22px;font-size:40px;font-weight:700">${esc(q[0])}</div><div style="${QF};font-size:${k ? 104 : 116}px;line-height:116px;letter-spacing:-.035em;margin-top:4px;white-space:nowrap;color:${k ? TT : AC}">${esc(q[2])}</div><div style="font-size:28px;font-weight:500;line-height:1.4;color:${S1};margin-top:10px">${br(q[1])}</div></div>`).join('')}
    ${FOOT(r.basis)}`, 60, 48); },
  'ye.q4': (r, i, p) => QS(`${HDM(r, i)}${QT(p.title)}
    ${p.rows.map((q, k) => { const t = 456 + k * 262, x = 80 + 920 * q.d / 365; return `<div class="a" style="left:80px;top:${t + 4}px;font-size:44px;font-weight:700">${esc(q.n)}</div><div class="a" style="left:80px;top:${t + 66}px;font-size:30px;font-weight:500;color:${S1}">${esc(q.t)}</div>
      <div class="a" style="right:80px;top:${t - 16}px;${QF};font-size:172px;line-height:1;letter-spacing:-.025em;white-space:nowrap;color:${k === p.on ? AC : TT}">${esc(q.v)}${q.u ? `<span style="font-family:'Pretendard Variable',Pretendard,sans-serif;font-size:38px;font-weight:600;letter-spacing:0;margin-left:10px">${esc(q.u)}</span>` : ''}</div>
      <svg class="a" data-bleed style="left:0;top:${t + 150}px" width="1080" height="60">${Array.from({ length: 74 }, (_, j) => { const X = 80 + j * 920 / 73, m = Math.max(0, 1 - Math.abs(X - x) / 90); return `<line x1="${X.toFixed(1)}" x2="${X.toFixed(1)}" y1="${(44 - 12 - 26 * m * m).toFixed(1)}" y2="44" stroke="${m > .02 ? AC : 'rgba(245,246,248,.3)'}" stroke-opacity="${m > .02 ? (.4 + .6 * m).toFixed(2) : 1}" stroke-width="2"/>`; }).join('')}<circle cx="${x}" cy="4" r="0"/></svg>`; }).join('')}
    <div class="a" style="left:80px;top:1186px;font-size:26px;font-weight:500;color:${S1}">1월</div><div class="a" style="right:80px;top:1186px;font-size:26px;font-weight:500;color:${S1}">12월</div>
    ${FOOT(p.basis)}`, 82, 30),
  'ye.q5': (r, i, p) => { const D = p.s, mx = Math.max(...D.map(d => d[1])), y0 = 740, y1 = 1100, X = d => 80 + 920 * d, Y = v => y1 - (v - 100) / (mx - 100) * (y1 - y0), hi = D.find(d => d[1] === mx), e = D[D.length - 1];
    return QS(`${HDM(r, i)}${QT(p.title)}
    ${p.pair.map((q, k) => `<div class="a" style="left:${k ? 540 : 80}px;top:440px"><div style="font-size:32px;font-weight:600;color:${S1}">${esc(q[1])}</div><div style="${QF};font-size:${k ? 176 : 176}px;line-height:1;letter-spacing:-.035em;margin:2px 0 0 -6px;color:${k ? TT : AC}">${esc(q[0])}</div></div>`).join('')}
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${Array.from({ length: 78 }, (_, j) => { const t = j / 77, n = D.findIndex(d => d[0] >= t), b = D[n < 0 ? D.length - 1 : n], a = D[Math.max(0, n - 1)] || b, w = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 1; return [t, a[1] + (b[1] - a[1]) * w]; }).map(d => `<line x1="${X(d[0]).toFixed(1)}" x2="${X(d[0]).toFixed(1)}" y1="${Y(d[1]).toFixed(1)}" y2="${y1 + 10}" stroke="${AC}" stroke-opacity="${(.12 + .5 * (d[1] - 100) / (mx - 100)).toFixed(2)}" stroke-width="2"/>`).join('')}${QL(D, 80, 1000, y0, y1, { mn: 100, mx, w: 5, dot: 10 })}
      <line x1="${X(hi[0])}" x2="1000" y1="${Y(mx)}" y2="${Y(mx)}" stroke="rgba(245,246,248,.4)" stroke-width="2" stroke-dasharray="4 10"/><line x1="1000" x2="1000" y1="${Y(mx)}" y2="${Y(e[1]) - 18}" stroke="${TT}" stroke-width="2.5"/><path d="M991 ${Y(e[1]) - 30}L1000 ${Y(e[1]) - 16}L1009 ${Y(e[1]) - 30}" fill="none" stroke="${TT}" stroke-width="2.5"/><circle cx="${X(hi[0])}" cy="${Y(mx)}" r="10" fill="${TT}"/></svg>
    ${[[80, 0, y1 + 26, 'left'], [X(hi[0]) - 340, 1, Y(mx) - 24, 'right'], [680, 2, y1 + 26, 'right']].map(([x, k, y, al]) => `<div class="a" style="left:${x}px;top:${y}px;width:320px;text-align:${al};font-size:28px;font-weight:500;color:${S1};white-space:nowrap">${esc(p.lab[k][0])} <b style="font-size:34px;font-weight:700;color:${TT};margin-left:6px">${esc(p.lab[k][1])}</b></div>`).join('')}
    ${FOOT(p.basis)}`, 45, 62); },
  'ye.q6': (r, i, p) => QS(`<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${QB(850, 478, 122, 400, p.day)}</svg>${HDM(r, i)}
    <div class="a" style="left:80px;top:812px;${QF};font-size:60px;line-height:1;letter-spacing:.04em">2026 <span style="color:${S2}">—</span> <span style="color:${AC}">2027</span></div>
    <div class="a ttl" style="left:80px;right:80px;top:898px;font-size:78px;font-weight:700;line-height:1.28">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:1130px;display:flex;justify-content:space-between;font-size:32px;font-weight:500;color:${S1}"><span>${esc(p.sub)}</span><span class="w" style="font-weight:600;color:${AC}">@orbis_securities</span></div>${FOOT('')}`, 81, 35),

  // ── 연말 특집 담백한 판 (2026-12-22): 표지와 같은 검정 · 한 장에 큰 숫자 하나 · 그래프는 5장 선 하나뿐
  'ye.s2': (r, i, p) => { const [a, ...z] = p.rows; return SS(`${HDM(r, i)}${QT(p.title)}
    <div class="a" style="left:80px;top:492px;font-size:44px;font-weight:700">${esc(a[0])}<span style="font-size:32px;font-weight:500;color:${S1};margin-left:18px">${esc(a[1])}</span></div>
    <div class="a" style="left:70px;top:562px;${QF};font-size:248px;line-height:1;letter-spacing:-.035em;color:${AC};white-space:nowrap">${SG(a[2])}</div>
    <div class="a" style="left:80px;right:80px;top:884px;height:1px;background:rgba(245,246,248,.18)"></div>
    ${z.map((q, k) => `<div class="a" style="left:${80 + k * 480}px;top:932px;width:440px"><div style="font-size:36px;font-weight:700">${esc(q[0])}</div><div style="${QF};font-size:112px;line-height:1.08;letter-spacing:-.025em;margin:4px 0 0 -4px">${SG(q[2])}</div><div style="font-size:30px;font-weight:500;color:${S1};margin-top:10px">${esc(q[1])}</div></div>`).join('')}
    ${FOOT(p.basis || r.basis)}`); },
  'ye.s4': (r, i, p) => SS(`${HDM(r, i)}${QT(p.title)}
    ${p.rows.map((q, k) => { const t = 490 + k * 232; return `<div class="a" style="left:80px;top:${t + 14}px;font-size:44px;font-weight:700">${esc(q.n)}</div><div class="a" style="left:80px;top:${t + 76}px;font-size:30px;font-weight:500;color:${S1}">${esc(q.t)}</div>
      <div class="a" style="right:80px;top:${t}px;${QF};font-size:128px;line-height:1;letter-spacing:-.025em;white-space:nowrap;color:${k === p.on ? AC : TT}">${esc(q.v)}${q.u ? `<span style="font-family:'Pretendard Variable',Pretendard,sans-serif;font-size:36px;font-weight:600;letter-spacing:0;margin-left:16px">${esc(q.u)}</span>` : ''}</div>${k < p.rows.length - 1 ? `<div class="a" style="left:80px;right:80px;top:${t + 172}px;height:1px;background:rgba(245,246,248,.18)"></div>` : ''}`; }).join('')}
    ${FOOT(p.basis)}`),
  'ye.s5': (r, i, p) => { const mx = Math.max(...p.s.map(d => d[1])), hi = p.s.find(d => d[1] === mx), X = d => 80 + 912 * d; return SS(`${HDM(r, i)}${QT(p.title)}
    ${p.pair.map((q, k) => `<div class="a" style="left:${80 + k * 480}px;top:480px"><div style="font-size:32px;font-weight:500;color:${S1}">${esc(q[1])}</div><div style="${QF};font-size:156px;line-height:1.05;letter-spacing:-.035em;margin-left:-5px;color:${k ? TT : AC}">${SG(q[0])}</div></div>`).join('')}
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${QL(p.s, 80, 992, 800, 1080, { mn: 100, mx, w: 5, dot: 10 })}<circle cx="${X(hi[0])}" cy="800" r="10" fill="${TT}"/></svg>
    ${[[80, 0, 1112, 'left'], [X(hi[0]) + 30, 1, 768, 'left'], [600, 2, 1112, 'right']].map(([x, k, y, al]) => `<div class="a" style="left:${x}px;top:${y}px;width:400px;text-align:${al};font-size:28px;font-weight:500;color:${S1};white-space:nowrap">${esc(p.lab[k][0])} <b style="font-size:32px;font-weight:600;color:${TT};margin-left:6px">${esc(p.lab[k][1])}</b></div>`).join('')}
    ${FOOT(p.basis)}`); },

  // ── 연말 특집 시간순 판 (2026-12-22): 한 장 = 한 달의 돌파 기록 하나 + 올해 등락률
  'ye.t': (r, i, p) => SS(`${HDM(r, i)}<div class="a ttl" style="left:80px;right:80px;top:230px;font-size:76px;font-weight:700;line-height:1.26">${br(p.title)}</div>
    <div class="a" style="left:66px;top:400px;${QF};font-size:310px;line-height:1;letter-spacing:-.035em;color:${AC};white-space:nowrap">${esc(p.v)}${p.u ? `<span style="font-family:'Pretendard Variable',Pretendard,sans-serif;font-size:56px;font-weight:600;letter-spacing:0;margin-left:22px;color:${TT}">${esc(p.u)}</span>` : ''}</div>
    <div class="a" style="left:80px;right:80px;top:756px;font-size:46px;font-weight:700;line-height:1.35">${br(p.line)}</div>
    <div class="a" style="left:80px;right:80px;top:836px;font-size:34px;font-weight:500;line-height:1.5;color:${S1}">${br(p.desc)}</div>
    <div class="a" style="left:80px;right:80px;top:1010px;height:1px;background:rgba(245,246,248,.18)"></div>
    <div class="a" style="left:80px;top:1078px;font-size:36px;font-weight:600">올해 등락률</div>
    <div class="a" style="right:80px;top:1040px;${QF};font-size:120px;line-height:1;letter-spacing:-.025em;white-space:nowrap">${SG(p.yr)}</div>
    ${FOOT(p.basis || r.basis)}`),
  'ye.tb': (r, i, p) => SS(`${HDM(r, i)}${QT(p.title)}
    ${p.rows.map((q, k) => { const t = 452 + k * 104, up = q[1][0] === '+'; return `<div class="a" style="left:80px;top:${t + 26}px;font-size:42px;font-weight:700;line-height:1.2">${esc(q[0])}</div><div class="a" style="right:80px;top:${t + 10}px;${QF};font-size:82px;line-height:1;letter-spacing:-.02em;color:${up ? AC : TT}">${SG(q[1])}</div>${k < p.rows.length - 1 ? `<div class="a" style="left:80px;right:80px;top:${t + 103}px;height:1px;background:rgba(245,246,248,.18)"></div>` : ''}`; }).join('')}
    ${FOOT(p.basis || r.basis)}`),

  // ── 연말 특집 돌파 판 (2026-12-22): 실제 가격 선이 기준선을 넘는 날 불꽃 하나 · 넘길수록 불꽃이 오른쪽으로
  'ye.u': (r, i, p) => { const D = p.s, V = D.map(d => d[1]), mn = Math.min(...V), mx = Math.max(...V), y0 = 902, y1 = 1100, X = d => 1080 * d, Y = v => y1 - (v - mn) / (mx - mn) * (y1 - y0), P = A => A.map(d => `${X(d[0]).toFixed(1)},${Y(d[1]).toFixed(1)}`).join(' '), k = D.findIndex(d => d[0] >= p.at), hx = X(D[k][0]), hy = Y(p.lv), on = p.blue, A1 = on ? '#C6D8F8' : AC;
    return SS(`${on ? '<div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,#143A78 0%,#0A2048 100%)"></div>' : ''}${HDM(r, i)}<div class="a ttl" style="left:80px;right:80px;top:218px;font-size:72px;font-weight:700;line-height:1.26">${esc(p.m)} <span style="color:${A1}">${esc(p.n)}</span></div>
    <div class="a" style="left:68px;top:306px;${QF};font-size:276px;line-height:1;letter-spacing:-.035em;white-space:nowrap">${esc(p.v)}${p.u ? `<span style="font-family:'Pretendard Variable',Pretendard,sans-serif;font-size:52px;font-weight:600;letter-spacing:0;margin-left:20px">${esc(p.u)}</span>` : ''}</div>
    <div class="a" style="left:80px;right:80px;top:604px;font-size:44px;font-weight:700;line-height:1.35">${br(p.line)}</div>
    <div class="a" style="left:80px;right:80px;top:674px;font-size:32px;font-weight:500;line-height:1.45;color:${S1}">${br(p.desc)}</div>
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="ug" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A1}" stop-opacity=".26"/><stop offset="1" stop-color="${A1}" stop-opacity="0"/></linearGradient><radialGradient id="uh"><stop offset="0" stop-color="${on ? '#0E2A5A' : '#030409'}"/><stop offset=".72" stop-color="${on ? '#0E2A5A' : '#030409'}" stop-opacity=".92"/><stop offset="1" stop-color="${on ? '#0E2A5A' : '#030409'}" stop-opacity="0"/></radialGradient></defs>
      <polygon points="0,1140 ${P(D)} 1080,1140" fill="url(#ug)"/><line x1="0" x2="1080" y1="${hy}" y2="${hy}" stroke="${TT}" stroke-opacity=".38" stroke-width="2" stroke-dasharray="3 11"/>
      <polyline points="${P(D)}" fill="none" stroke="${A1}" stroke-width="5" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="92" fill="url(#uh)"/>${FXB(hx, hy, 74, 18, TT, A1)}<circle cx="${hx}" cy="${hy}" r="11" fill="${TT}"/></svg>
    <div class="a" style="left:80px;top:1164px;font-size:32px;font-weight:600">올해 등락률</div><div class="a" style="right:80px;top:1136px;${QF};font-size:88px;line-height:1;letter-spacing:-.025em;white-space:nowrap">${SG(p.yr)}</div>
    ${FOOT(p.basis || r.basis)}`); },
  // 등락률: 가운데 축에서 오른쪽 상승 · 왼쪽 하락
  // 금 장: 등락률 막대 장(ye.ub)과 같은 문법 · 가격 막대(0부터) · 5,000 이상만 골드
  'ye.gb': (r, i, p) => { const ax = 318, W = 400 / Math.max(...p.rows.map(q => q[2])); return SS(`${HDM(r, i)}${QT(p.title).replace('<em>', '<em style="color:#D9B878">')}
    <div class="a" style="left:${ax}px;top:480px;width:2px;height:488px;background:rgba(245,246,248,.3)"></div>
    ${p.rows.map((q, k) => { const t = 480 + k * 122, on = q[2] >= 5000, w = q[2] * W; return `<div class="a" style="top:${t + 28}px;height:66px;width:${w}px;left:${ax + 2}px;background:${on ? 'linear-gradient(90deg,#A98548,#E3C68C)' : '#46536F'};border-radius:0 8px 8px 0"></div>
      <div class="a" style="top:${t + 35}px;right:${1080 - ax + 26}px;font-size:38px;font-weight:700;line-height:1.35;white-space:nowrap">${esc(q[0])}</div>
      <div class="a" style="top:${t + 22}px;left:${ax + w + 24}px;${QF};font-size:80px;line-height:1;letter-spacing:-.02em;white-space:nowrap;color:${on ? '#E3C68C' : TT}">${esc(q[1])}</div>`; }).join('')}
    <div class="a" style="left:80px;right:80px;top:1034px;font-size:34px;font-weight:500;line-height:1.5;letter-spacing:-.01em;color:#E3E7EE">${br(p.desc)}</div>${FOOT(p.basis)}`); },
  // 올해 한눈에: 월 · 자산 · 큰 세리프 숫자 (상자 없이 선만)
  'ye.ix': (r, i, p) => SS(`${HDM(r, i)}${p.ec ? QT(p.title).replace('<em>', `<em style="color:${p.ec}">`) : QT(p.title)}
    ${p.rows.map((q, k) => { const t = 468 + k * (p.rh || 178); return `<div class="a" style="left:80px;right:80px;top:${t}px;height:2px;background:rgba(245,246,248,.18)"></div>
      <div class="a" style="left:80px;top:${t + 44}px;white-space:nowrap"><div style="font-size:42px;font-weight:700;line-height:1.25;letter-spacing:-.02em">${esc(q[0])}</div><div style="margin-top:8px;font-size:28px;font-weight:500;line-height:1.35;color:${S1}">${esc(q[1])}</div></div>
      <div class="a" style="right:80px;top:${t + 26}px;${QF};font-size:140px;line-height:.95;letter-spacing:-.04em;white-space:nowrap;color:${q[3] || TT}">${esc(q[2])}</div>`; }).join('')}
    ${p.desc ? `<div class="a" style="left:80px;right:80px;top:${468 + p.rows.length * (p.rh || 178)}px;border-top:2px solid rgba(245,246,248,.18);padding-top:36px;font-size:34px;font-weight:500;line-height:1.5;letter-spacing:-.01em;color:#E3E7EE">${br(p.desc)}</div>` : ''}${FOOT(p.basis)}`),
  // [특집: 네 곳] 전면 사진 + 달·자산 / 큰 숫자 / 두 줄
  'ye.pl': (r, i, p) => SS(`<img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;object-position:${p.pos || '50% 50%'};filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,.62) 0%,rgba(5,7,11,.12) 17%,rgba(5,7,11,0) 28%,rgba(5,7,11,0) 42%,rgba(5,7,11,.64) 57%,rgba(5,7,11,.9) 74%,rgba(5,7,11,.97) 100%)"></div>${HDM(r, i)}
    <div class="a" style="left:80px;top:764px;font-size:36px;font-weight:700;line-height:1.3;letter-spacing:-.01em;white-space:nowrap"><span style="color:#B7C1D1">${esc(p.m)}</span><span style="display:inline-block;width:2px;height:26px;background:rgba(245,246,248,.45);margin:0 18px;vertical-align:-3px"></span>${esc(p.n)}</div>
    <div class="a" style="left:${OL(p.v)}px;top:819px;white-space:nowrap;line-height:.95"><span style="${QF};font-size:224px;letter-spacing:-.038em">${esc(p.v)}</span>${p.u ? `<span style="font-size:44px;font-weight:700;letter-spacing:-.02em;margin-left:20px">${esc(p.u)}</span>` : ''}</div>
    <div class="a" style="left:80px;right:80px;top:1056px;font-size:40px;line-height:1.5;letter-spacing:-.02em">${p.desc.split('\n').map((q, k) => `<div style="color:${k ? '#B7C1D1' : '#F5F6F8'};font-weight:${k ? 500 : 700};font-size:${k ? 36 : 40}px">${br(q)}</div>`).join('')}</div>
    <style>.risk,.basis{transform:translateY(-30px)}</style>${FOOT('')}`),
  // [특집 마무리] 본문과 같은 자리에 2027
  'ye.pz': (r, i, p) => SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div><img class="a" data-bleed style="left:0;top:${p.dy || 0}px;width:1080px;height:1350px;object-fit:cover;filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,.5) 0%,rgba(5,7,11,0) 20%,rgba(5,7,11,0) 48%,rgba(5,7,11,.58) 64%,rgba(5,7,11,.95) 80%,rgba(5,7,11,1) 100%)"></div>${HDM(r, i)}
    <div class="a" style="left:80px;top:764px;font-size:36px;font-weight:700;line-height:1.3;color:#F5F6F8">@orbis_securities</div>
    <div class="a" style="left:${OL(p.v)}px;top:819px;white-space:nowrap;line-height:.95;${QF};font-size:224px;letter-spacing:-.038em;color:${AC}">${esc(p.v)}</div>
    <div class="a" style="left:80px;right:80px;top:1056px;font-size:40px;line-height:1.5;letter-spacing:-.02em">${p.desc.split('\n').map((q, k) => `<div style="color:${'#F5F6F8'};font-weight:${600}">${br(q)}</div>`).join('')}</div>
    <style>.risk,.basis{transform:translateY(-30px)}</style>${FOOT('')}`),
  'ye.pc': (r, i, p) => SS(`<img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;object-position:${p.pos || '50% 50%'};filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,.4) 0%,rgba(5,7,11,0) 20%,rgba(5,7,11,0) 50%,rgba(5,7,11,.7) 74%,rgba(5,7,11,.94) 100%)"></div><div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a" style="left:74px;top:762px;${QF};font-size:148px;line-height:.92;letter-spacing:-.02em;white-space:nowrap">Year in<br>Review</div><div class="a" style="right:80px;top:770px;${QF};font-size:64px;line-height:1">2026</div>
    <div class="a" style="left:80px;right:80px;top:1062px;font-size:46px;font-weight:700;line-height:1.35;letter-spacing:-.025em">${br(p.title)}</div><div class="a" style="left:80px;right:80px;top:1138px;font-size:32px;font-weight:500;line-height:1.5;color:#D5DAE3">${br(p.sub)}</div>${FOOT('')}`),
  'ye.pb': (r, i, p) => SS(`<img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="inset:0;background:rgba(5,7,11,.72)"></div>${HDM(r, i)}
    <div class="a" style="left:80px;right:80px;top:212px;font-size:66px;font-weight:700;line-height:1.26;letter-spacing:-.03em">${br(p.title)}</div>
    ${p.sub ? `<div class="a" style="left:80px;right:80px;top:398px;font-size:32px;font-weight:500;line-height:1.5;color:#D5DAE3">${br(p.sub)}</div>` : ''}
    <div class="a" style="left:80px;right:80px;top:430px">${p.rows.map(q => `<div style="display:grid;grid-template-columns:1fr 300px;align-items:center;height:108px;border-top:2px solid rgba(245,246,248,.2);white-space:nowrap"><span style="font-size:42px;font-weight:700">${esc(q[0])}</span><span style="${QF};font-size:74px;line-height:1;letter-spacing:-.02em;text-align:right;color:${q[1][0] === '+' ? AC : TT}">${esc(q[1])}</span></div>`).join('')}</div>${FOOT(p.basis)}`),
  // ── 연말 특집 v2: 장마다 다른 배치 (로고·색·글씨체·여백 80만 공통) ──
  // 표지: 2026 네 숫자 안에 네 장면
  'yz.cv': (r, i, p) => { const C = [[125, 216], [481, 216], [125, 638], [481, 638]]; return SS(`<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350" viewBox="0 0 1080 1350"><defs>${[...'2026'].map((c, k) => `<clipPath id="d${k}"><text x="${C[k][0] + 226}" y="${C[k][1] + 390}" text-anchor="middle" style="${WS};font-weight:900;font-size:548px">${c}</text></clipPath>`).join('')}</defs>${p.imgs.map((m, k) => `<g clip-path="url(#d${k})"><image x="${C[k][0] - 30 + (m[1] || 0)}" y="${C[k][1] - 40 + (m[2] || 0)}" width="${m[3] || 520}" height="${(m[3] || 520) * 1.25}" preserveAspectRatio="xMidYMid slice" style="filter:${m[4] || 'none'}" href="data:image/jpeg;base64,${zIMG(m[0])}"/></g>`).join('')}</svg>
    <div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a" style="left:0;right:0;text-align:center;top:1078px;${QF};font-size:76px;line-height:1;letter-spacing:.02em;white-space:nowrap">Year in Review</div>
    <div class="a" style="left:0;right:0;text-align:center;top:1162px;font-size:36px;font-weight:500;line-height:1.4;letter-spacing:-.02em;color:#C9D2E0">${br(p.sub)}</div>${zFT('', 1)}`); },
  // 금: 숫자 중심 (가운데 큰 숫자 + 아래 오브제)
  'yz.nm': (r, i, p) => SS(`${zPH(p)}<div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,#101C36,#14223F 55%,#0E182E);mix-blend-mode:lighten;-webkit-mask-image:linear-gradient(180deg,#000 40%,transparent 56%)"></div><div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(7,12,24,.35) 0%,rgba(7,12,24,0) 40%,rgba(7,12,24,0) 66%,rgba(9,16,32,.9) 86%,rgba(11,20,40,1) 95%)"></div>${HDM(r, i)}
    <div class="a" style="left:0;right:0;top:184px;text-align:center;${zLB}">${zLBT(p)}</div>
    <div class="a" style="left:0;right:0;top:232px;text-align:center;white-space:nowrap;line-height:.95;${QF};font-size:256px;letter-spacing:-.045em">${esc(p.v)}</div>
    <div class="a" style="left:0;right:0;top:490px;text-align:center;font-size:54px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.h)}</div>
    <div class="a" style="left:0;right:0;top:1110px;text-align:center;${zDS}">${br(p.desc)}</div>${zFT('', 1)}`),
  // WTI: 좌우 분할 (왼쪽 글, 오른쪽 사진, 숫자가 경계를 넘음)
  'yz.sp': (r, i, p) => SS(`<div class="a" data-bleed style="left:410px;top:0;width:670px;height:1350px;overflow:hidden"><img style="position:absolute;left:${p.dx || 0}px;top:${p.dy || 0}px;width:${p.iw || 1080}px;filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${zIMG(p.img)}"></div>${HDM(r, i)}
    <div class="a" style="left:80px;top:372px;${zLB}">${zLBT(p)}</div>
    <div class="a" style="left:${OL(p.v)}px;top:414px;white-space:nowrap;line-height:.95;${QF};font-size:330px;letter-spacing:-.045em;text-shadow:0 0 60px rgba(7,12,24,.55)">${esc(p.v)}</div>
    <div class="a" style="left:80px;top:760px;width:320px;font-size:50px;font-weight:700;line-height:1.32;letter-spacing:-.03em">${br(p.h)}</div>
    <div class="a" style="left:80px;top:934px;width:310px;${zDS}">${br(p.desc)}</div>${zFT('')}`),
  // 코스피: 실제 지수 그래프
  'yz.dt': (r, i, p) => { const D = p.data, n = D.length, X0 = 80, X1 = 1000, Y0 = 676, Y1 = 1080, lo = Math.min(...D), hi = Math.max(...D), x = k => X0 + (X1 - X0) * k / (n - 1), y = v => Y1 - (Y1 - Y0) * (v - lo) / (hi - lo), L = D.map((v, k) => `${x(k).toFixed(1)},${y(v).toFixed(1)}`).join(' '), m = p.mk;
    return SS(`${HDM(r, i)}<div class="a" style="left:80px;top:226px;${zLB}">${zLBT(p)}</div>
    <div class="a" style="left:${OL(p.v)}px;top:262px;white-space:nowrap;line-height:.95;${QF};font-size:270px;letter-spacing:-.04em;color:${AC}">${esc(p.v)}</div>
    <div class="a" style="left:80px;top:546px;font-size:54px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.h)}</div>
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AC}" stop-opacity=".3"/><stop offset="1" stop-color="${AC}" stop-opacity="0"/></linearGradient></defs>
      <line x1="80" x2="1000" y1="${y(9000)}" y2="${y(9000)}" stroke="#F5F6F8" stroke-opacity=".45" stroke-width="2" stroke-dasharray="3 9"/>
      <polygon points="${X0},${Y1 + 30} ${L} ${X1},${Y1 + 30}" fill="url(#ar)"/><polyline points="${L}" fill="none" stroke="${AC}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${x(m)}" cy="${y(D[m])}" r="22" fill="#F5F6F8" fill-opacity=".22"/><circle cx="${x(m)}" cy="${y(D[m])}" r="11" fill="#F5F6F8"/></svg>
    <div class="a" style="left:${x(m) + 36}px;top:${y(D[m]) - 4 + 18}px;font-size:28px;font-weight:700;white-space:nowrap">${esc(p.mt)}</div>
    <div class="a" style="left:80px;right:80px;top:1124px;${zDS}">${br(p.desc)}</div>${zFT('')}`); },
  // S&P 500: 잡지형 (위 사진, 경계에 걸친 숫자, 아래 글)
  'yz.ed': (r, i, p) => SS(`<div class="a" data-bleed style="left:0;top:0;width:1080px;height:800px;overflow:hidden"><img style="position:absolute;left:${p.dx || 0}px;top:${p.dy || 0}px;width:${p.iw || 1080}px;filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${zIMG(p.img)}"><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,12,24,.4) 0%,rgba(7,12,24,0) 24%,rgba(7,12,24,0) 60%,rgba(7,12,24,.6) 100%)"></div></div>${HDM(r, i)}
    <div class="a" style="right:72px;top:634px;white-space:nowrap;line-height:.95;${QF};font-size:320px;letter-spacing:-.045em">${esc(p.v)}</div>
    <div class="a" style="left:80px;top:1016px;${zLB};line-height:1.4">${esc(p.n)}<br><span style="color:#B4BAC5">${esc(p.m)}</span></div>
    <div class="a" style="left:330px;top:1002px;font-size:50px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.h)}</div>
    <div class="a" style="left:330px;right:80px;top:1096px;${zDS}">${br(p.desc)}</div>${zFT('')}`),
  // 성적표: 이름 왼쪽 · 막대 · 숫자 오른쪽, 오른 자산 / 내린 자산 두 묶음
  'yz.tb': (r, i, p) => { const row = (q, t, up) => `<div class="a" style="left:80px;top:${t + 8}px;font-size:36px;font-weight:700;line-height:1.3;letter-spacing:-.015em;white-space:nowrap">${esc(q[0])}</div><div class="a" style="left:300px;top:${t + 14}px;height:34px;width:${Math.abs(parseFloat(q[1].replace('−', '-'))) * 9}px;border-radius:0 6px 6px 0;background:${q[0] === p.hl ? '#F5F6F8' : up ? AC : '#646C7A'}"></div><div class="a" style="right:80px;top:${t - 4}px;${QF};font-size:70px;line-height:1;letter-spacing:-.02em;white-space:nowrap;color:${up ? AC : '#F5F6F8'}">${SG(q[1])}</div>`;
    const hd = (t, a, up) => `<div class="a" style="left:80px;right:80px;top:${t}px;border-top:2px solid rgba(245,246,248,.24);padding-top:16px;font-size:28px;font-weight:700;line-height:1.3;color:${up ? AC : '#AEB9CB'}">${up ? '▲' : '▼'} ${a}</div>`;
    const U = p.rows.filter(q => q[1][0] === '+'), N = p.rows.filter(q => q[1][0] !== '+');
    return SS(`${HDM(r, i)}<div class="a" style="left:80px;right:80px;top:214px;font-size:62px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.title)}</div>
    ${hd(416, '상승', 1)}${U.map((q, k) => row(q, 490 + k * 76, 1)).join('')}${hd(806, '하락', 0)}${N.map((q, k) => row(q, 880 + k * 76, 0)).join('')}
    <div class="a" style="left:80px;right:80px;top:1130px;font-size:32px;font-weight:600;line-height:1.45;letter-spacing:-.02em">${br(p.note)}</div>${zFT(p.basis)}`); },
  // 마무리: 브랜드 메시지 + 아래 계정
  'yz.en': (r, i, p) => SS(`${zPH(p)}<div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(7,12,24,.35) 0%,rgba(7,12,24,0) 22%,rgba(7,12,24,0) 52%,rgba(7,12,24,.6) 68%,rgba(7,12,24,.92) 86%)"></div>${HDM(r, i)}
    <div class="a" style="left:${OL(p.v)}px;top:742px;white-space:nowrap;line-height:.95;${QF};font-size:260px;letter-spacing:-.04em;color:${AC}">${esc(p.v)}</div>
    <div class="a" style="left:80px;right:80px;top:1000px;font-size:54px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.h)}</div>
    <div class="a" style="left:80px;right:80px;top:1084px;${zDS}">${br(p.desc)}</div>
    <div class="a" style="right:80px;top:1244px;font-size:28px;font-weight:700;line-height:1.2;color:${AC}">@orbis_securities</div>${zFT('')}`),
  // ── 연말 특집 v3: 왼쪽 정렬 글 묶음 하나, 위/아래 두 자리만 ──
  'yw.cv': (r, i, p) => { const b = (x, y, R, n, c, d, w) => [...Array(n)].map((_, k) => { const a = k * 2 * Math.PI / n, l = k % 2 ? .78 : 1, q = z => `${(x + R * z * Math.cos(a)).toFixed(1)}`, u = z => `${(y + R * z * Math.sin(a)).toFixed(1)}`; return `<line x1="${q(.24)}" y1="${u(.24)}" x2="${q(l * .88)}" y2="${u(l * .88)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><circle cx="${q(l)}" cy="${u(l)}" r="${w * 1.25}" fill="${k % 2 ? d : c}"/>`; }).join('');
    return SS(`<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${b(560, 440, 213, 24, AC, '#F5F6F8', 5)}${b(890, 262, 99, 16, AC, '#F5F6F8', 3)}${b(236, 590, 90, 16, '#F5F6F8', AC, 3)}</svg><div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a" style="left:80px;top:766px;${zLB}">${zLBT(p)}</div>
    <div class="a" style="left:76px;top:826px;white-space:nowrap;line-height:1;${QF};font-size:142px;letter-spacing:.02em;padding:0 12px 20px 0;color:transparent;-webkit-background-clip:text;background-clip:text;background-image:linear-gradient(180deg,#FFFFFF 30%,#C6D7F6 66%,#6F97E0 96%)">${esc(p.v).replace('\n', '<br>')}</div>
    <div class="a" style="left:80px;top:1136px;font-size:50px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.h)}</div>${zFT('')}`); },
  'yw.pg': (r, i, p) => { const up = p.at === 'top', y = up ? 0 : 494, D = p.data; let g = '';
    if (D) { const n = D.length, lo = Math.min(...D), hi = Math.max(...D), x = k => 80 + 920 * k / (n - 1), Y = v => 1096 - 356 * (v - lo) / (hi - lo), L = D.map((v, k) => `${x(k).toFixed(1)},${Y(v).toFixed(1)}`).join(' '), m = p.mk;
      g = `<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AC}" stop-opacity=".32"/><stop offset="1" stop-color="${AC}" stop-opacity="0"/></linearGradient></defs><polygon points="80,1130 ${L} 1000,1130" fill="url(#ar)"/><polyline points="${L}" fill="none" stroke="${AC}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(m)}" cy="${Y(D[m])}" r="22" fill="#F5F6F8" fill-opacity=".22"/><circle cx="${x(m)}" cy="${Y(D[m])}" r="11" fill="#F5F6F8"/></svg><div class="a" style="left:${x(m) + 40}px;top:${Y(D[m]) - 6}px;font-size:28px;font-weight:700;white-space:nowrap">${esc(p.mt)}</div><div class="a" style="left:80px;right:80px;top:1130px;border-top:2px solid rgba(245,246,248,.24);padding-top:12px;display:flex;justify-content:space-between;font-size:26px;font-weight:600;line-height:1.3;color:#C9CED7"><span>${p.d0}</span><span>${p.d1}</span></div>`; }
    const veil = !p.img ? '' : up ? `<div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,#07090D 0%,#07090D 40%,rgba(7,9,13,0) 54%)"></div><div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,0) 78%,rgba(5,7,11,.96) 92%)"></div>`
      : `<div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,.72) 0%,rgba(5,7,11,.12) 20%,rgba(5,7,11,0) 34%,rgba(5,7,11,.78) 50%,rgba(5,7,11,.97) 62%,#05070B 100%)"></div>`;
    return SS(`${p.img ? zPH(p) : ''}${veil}${g}${HDM(r, i)}
    ${p.n ? `<div class="a" style="left:80px;top:${206 + y}px;${zLB}">${zLBT(p)}</div>` : ''}
    <div class="a" style="left:${OL(p.v)}px;top:${260 + y}px;white-space:nowrap;line-height:.95;${QF};font-size:224px;letter-spacing:-.038em;padding:0 12px 60px 0;color:transparent;-webkit-background-clip:text;background-clip:text;background-image:${p.gold ? 'linear-gradient(180deg,#FFF8E6 14%,#EBC987 44%,#B9843A 74%)' : 'linear-gradient(180deg,#FFFFFF 22%,#C6D7F6 48%,#6F97E0 76%)'}">${esc(p.v)}${p.u ? `<span style="font-family:'Wanted Sans';font-weight:600;font-size:${p.u === 'pt' ? 60 : 56}px;letter-spacing:-.02em;margin-left:20px;color:#DCE6FA">${p.u}</span>` : ''}</div>
    <div class="a" style="left:80px;right:80px;top:${486 + y}px;font-size:50px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.h)}</div>
    <div class="a" style="left:80px;right:80px;top:${566 + y}px;${zDS}">${br(p.desc)}</div>
    ${p.id ? `<div class="a" style="right:80px;top:1246px;font-size:28px;font-weight:700;line-height:1.2;color:${AC}">@orbis_securities</div>` : ''}${zFT(p.basis || '')}`); },
  // 분석: 올해 시장을 움직인 흐름 (키워드 · 영향받은 자산 · 이유)
  'yw.an': (r, i, p) => SS(`${HDM(r, i)}<div class="a" style="left:80px;right:80px;top:214px;font-size:62px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.title)}</div>
    ${p.rows.map((q, k) => { const t = 416 + k * 260, up = q[1][0] === '▲'; return `<div class="a" style="left:80px;right:80px;top:${t}px;border-top:2px solid rgba(245,246,248,.24)"></div><div class="a" style="left:80px;top:${t + 32}px;font-size:46px;font-weight:700;line-height:1.3;letter-spacing:-.03em;white-space:nowrap">${esc(q[0])}</div><div class="a" style="right:80px;top:${t + 44}px;font-size:30px;font-weight:700;line-height:1.3;white-space:nowrap;color:${up ? AC : '#AEB9CB'}">${esc(q[1])}</div><div class="a" style="left:80px;right:80px;top:${t + 110}px;${zDS}">${br(q[2])}</div>`; }).join('')}${zFT('')}`),
  // 분석: 원인과 결과가 이어지는 흐름도
  'yw.fl': (r, i, p) => { const n = p.rows.length, y0 = 484, st = 134, mix = k => { const u = k / (n - 1), a = [245, 246, 248], b = [111, 151, 224]; return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * u)).join(',')})`; };
    return SS(`${HDM(r, i)}<div class="a" style="left:80px;right:80px;top:214px;font-size:62px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.title)}</div>
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="fl" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y0 + st * (n - 1)}"><stop offset="0" stop-color="#F5F6F8"/><stop offset="1" stop-color="#6F97E0"/></linearGradient></defs>
    <line x1="96" y1="${y0}" x2="96" y2="${y0 + st * (n - 1)}" stroke="url(#fl)" stroke-width="4"/>${p.rows.map((q, k) => { const y = y0 + st * k, e = k === n - 1; return `${e ? `<circle cx="96" cy="${y}" r="26" fill="#6F97E0" fill-opacity=".25"/>` : ''}<circle cx="96" cy="${y}" r="${e ? 14 : 12}" fill="${e ? '#6F97E0' : '#07090D'}" stroke="${mix(k)}" stroke-width="4"/>`; }).join('')}</svg>
    ${p.rows.map((q, k) => `<div class="a" style="left:160px;top:${y0 + st * k - 36}px;font-size:54px;font-weight:700;line-height:1.3;letter-spacing:-.03em;white-space:nowrap;color:${mix(k * .9)}">${esc(q[0])}</div><div class="a" style="left:480px;right:80px;top:${y0 + st * k - 24}px;${zDS};text-align:right;white-space:nowrap">${br(q[1])}</div>`).join('')}
    <div class="a" style="left:80px;right:80px;top:1130px;font-size:32px;font-weight:600;line-height:1.45;letter-spacing:-.02em">${br(p.note)}</div>${zFT('')}`); },
  // 분석: 두 자산이 갈라진 한 해 (같은 출발점 0% · 사이를 채운 면 · 사건 표시)
  'yw.gp': (r, i, p) => { const A = p.a, B = p.b, all = [...A, ...B], lo = Math.min(...all), hi = Math.max(...all), X = u => 80 + 660 * u, Y = v => 850 - 540 * (v - lo) / (hi - lo), P = D => D.map((v, k) => `${X(k / (D.length - 1)).toFixed(1)},${Y(v).toFixed(1)}`), a = P(A), b = P(B), ya = Y(A[A.length - 1]), yb = Y(B[B.length - 1]);
    const end = (y, n, v, c) => `<circle cx="${X(1)}" cy="${y}" r="20" fill="${c}" fill-opacity=".22"/><circle cx="${X(1)}" cy="${y}" r="10" fill="${c}"/>`;
    const lab = (y, n, v, c) => `<div class="a" style="right:80px;top:${y - 74}px;text-align:right;white-space:nowrap"><div style="font-size:32px;font-weight:700;line-height:1.3">${esc(n)}</div><div style="${QF};font-size:92px;line-height:1;letter-spacing:-.03em;color:${c}">${SG(v)}</div></div>`;
    return SS(`<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AC}" stop-opacity=".42"/><stop offset="1" stop-color="${AC}" stop-opacity=".04"/></linearGradient></defs>
      <polygon points="${a.join(' ')} ${[...b].reverse().join(' ')}" fill="url(#gp)"/>
      ${p.ev.map(e => `<line x1="${X(e[0])}" y1="300" x2="${X(e[0])}" y2="868" stroke="#F5F6F8" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 8"/>`).join('')}
      <polyline points="${b.join(' ')}" fill="none" stroke="#F5F6F8" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${a.join(' ')}" fill="none" stroke="${AC}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>${end(ya, 0, 0, AC)}${end(yb, 0, 0, '#F5F6F8')}</svg>${HDM(r, i)}
      <div class="a" style="left:80px;top:206px;${zLB}">${zLBT(p)}</div>${lab(ya, p.an, p.av, AC)}${lab(yb - 34, p.bn, p.bv, '#F5F6F8')}
      ${p.ev.map(e => `<div class="a" style="left:${X(e[0]) - 120}px;width:240px;top:890px;text-align:center;font-size:26px;font-weight:600;line-height:1.3;color:#C9D1DF;white-space:nowrap">${esc(e[1])}</div>`).join('')}
      <div class="a" style="left:80px;right:80px;top:980px;font-size:50px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.h)}</div><div class="a" style="left:80px;right:80px;top:1060px;${zDS}">${br(p.desc)}</div>${zFT(p.basis)}`); },
  // 분석: 오르비스 블루 장 (위 글자 · 숫자 변화 · 아래 사진)
  'yw.bl': (r, i, p) => SS(`<div class="a" data-bleed style="inset:0;background:#07090D"></div>${zPH(p)}<div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,#07090D 0%,#07090D 53%,rgba(7,9,13,0) 70%)"></div><div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,0) 74%,rgba(5,7,11,.96) 90%)"></div>${HDM(r, i)}
    <div class="a" style="left:80px;top:206px;${zLB}">${zLBT(p)}</div>
    <div class="a" style="left:${OL(p.v0)}px;top:262px;display:flex;align-items:baseline;white-space:nowrap;line-height:1;${QF};font-size:204px;letter-spacing:-.038em"><span style="color:#7C8494">${esc(p.v0)}</span><svg width="112" height="60" viewBox="0 0 112 60" style="margin:0 34px 0 40px;align-self:center"><path d="M2 30H106M82 6l25 24-25 24" fill="none" stroke="#7C8494" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><span style="color:${AC}">${esc(p.v)}</span><span style="font-family:'Wanted Sans';font-weight:600;font-size:60px;letter-spacing:0;margin-left:18px;color:${AC}">%</span></div>
    <div class="a" style="left:80px;right:80px;top:504px;font-size:50px;font-weight:700;line-height:1.3;letter-spacing:-.03em">${br(p.h)}</div><div class="a" style="left:80px;right:80px;top:584px;${zDS}">${br(p.desc)}</div>
    ${zFT(p.basis)}`),
  // 표지: 글자는 가운데 살짝 위, 불꽃은 그 둘레 (fw = [x, y, 반지름, 줄기 수, 흰색?, 굵기, 안쪽 비율])
  'yw.cc': (r, i, p) => { const b = ([x, y, R, n, wh, w, h = .24]) => { const c = typeof wh === 'string' ? wh : wh ? '#F5F6F8' : AC, d = wh === 1 ? AC : '#F5F6F8'; return [...Array(n)].map((_, k) => { const a = k * 2 * Math.PI / n - Math.PI / 2, l = k % 2 ? 1 - (1 - h) * .29 : 1, e = l - (1 - h) * .15, q = z => (x + R * z * Math.cos(a)).toFixed(1), u = z => (y + R * z * Math.sin(a)).toFixed(1); return `<line x1="${q(h)}" y1="${u(h)}" x2="${q(e)}" y2="${u(e)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><circle cx="${q(l)}" cy="${u(l)}" r="${w * 1.25}" fill="${k % 2 ? d : c}"/>`; }).join(''); }, y = p.ty || 372;
    return SS(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&display=swap"><script>document.fonts.load("700 100px 'Cormorant Garamond'","YEARINREVIEW")</script><svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AC}" stop-opacity=".75"/><stop offset="1" stop-color="${AC}" stop-opacity="0"/></linearGradient></defs>${(p.tr || []).map(t => `<rect x="${t[0] - 1.5}" y="${t[1]}" width="3" height="${t[2] - t[1]}" fill="url(#tr)"/>`).join('')}${p.fw.map(b).join('')}</svg><div class="a lg" style="left:80px;top:80px;width:190px">${LOGO_W}</div>
    <div class="a" style="left:0;width:1080px;top:${y}px;text-align:center;${zLB}">${zLBT(p)}</div>
    <div class="a" style="left:0;width:1080px;top:${y + 66}px;text-align:center;white-space:nowrap;line-height:1;${QF};font-weight:${p.fw7 ? 700 : 500};font-size:${p.fs || 146}px;letter-spacing:.02em;padding:0 0 20px;color:transparent;-webkit-background-clip:text;background-clip:text;background-image:linear-gradient(180deg,#FFFFFF 30%,#C6D7F6 66%,#6F97E0 96%)">${esc(p.v).replace('\n', '<br>')}</div>
    <div class="a" style="left:0;width:1080px;top:${y + 66 + (p.fs || 146) * 2 + 28}px;text-align:center;font-size:46px;font-weight:500;line-height:1.3;letter-spacing:-.03em;white-space:nowrap">${br(p.h)}</div>${zFT('', 1)}`); },
  'ye.ub': (r, i, p) => { const ax = 560, W = 5, G = 98, Y0 = 452; return SS(`${HDM(r, i)}<div class="a ttl" style="left:80px;right:80px;top:222px;font-size:66px;font-weight:700;line-height:1.32;letter-spacing:-.025em">${br(p.title)}</div>
    <div class="a" style="left:${ax}px;top:${Y0}px;width:2px;height:${G * 7}px;background:rgba(245,246,248,.3)"></div>
    ${p.rows.map((q, k) => { const t = Y0 + k * G, v = parseFloat(q[1].replace('−', '-')), up = v > 0, w = Math.abs(v) * W; return `<div class="a" style="top:${t + 21}px;height:56px;width:${w}px;left:${up ? ax + 2 : ax - w}px;background:${q[0] === p.hl ? '#F5F6F8' : up ? AC : '#46536F'};border-radius:${up ? '0 8px 8px 0' : '8px 0 0 8px'}"></div>
      <div class="a" style="top:${t + 24}px;${up ? `right:${1080 - ax + 26}px;text-align:right` : `left:${ax + 28}px`};font-size:38px;letter-spacing:-.015em;font-weight:700;line-height:1.3;white-space:nowrap">${esc(q[0])}</div>
      <div class="a" style="top:${t + 13}px;${up ? `left:${ax + w + 24}px` : `right:${1080 - ax + w + 20}px`};${QF};font-size:72px;line-height:1;letter-spacing:-.02em;white-space:nowrap;color:${up ? AC : TT}">${SG(q[1])}</div>`; }).join('')}
    <style>.risk,.basis{transform:translateY(-30px)}</style>${FOOT(p.basis || r.basis)}`); },

  // ── 연말 특집 장면판 (2026-12-22): 장마다 다른 화면 — 큰 불꽃 / 큰 그래프 / 계단 / 커지는 숫자
  'ye.v1': (r, i, p) => SS(`<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><g transform="translate(900 536) scale(2)">${FXB(0, 0, 156, 24, AC, TT)}</g></svg>${HDM(r, i)}
    ${VT(p, 700)}<div class="a" style="left:66px;top:790px;${QF};font-size:270px;line-height:1;letter-spacing:-.035em;white-space:nowrap">${esc(p.v)}${VU(p.u, 52)}</div>
    <div class="a" style="left:80px;top:1086px;font-size:42px;font-weight:700">${br(p.line)}</div><div class="a" style="left:80px;top:1150px;font-size:32px;font-weight:500;line-height:1.45;color:${S1}">${br(p.desc)}</div>${FOOT('')}`),
  'ye.v2': (r, i, p) => { const D = p.s, V = D.map(d => d[1]), mn = Math.min(...V), mx = Math.max(...V), y0 = 740, y1 = 1130, X = d => 1080 * d, Y = v => y1 - (v - mn) / (mx - mn) * (y1 - y0), P = D.map(d => `${X(d[0]).toFixed(1)},${Y(d[1]).toFixed(1)}`).join(' '), hx = X(D.find(d => d[0] >= p.at)[0]), hy = Y(p.lv);
    return SS(`${HDM(r, i)}${VT(p, 218)}${VL(p, 322)}
    <div class="a" style="right:80px;top:466px;${QF};font-size:270px;line-height:1;letter-spacing:-.035em;white-space:nowrap">${esc(p.v)}${VU(p.u, 52)}</div>
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AC}" stop-opacity=".34"/><stop offset="1" stop-color="${AC}" stop-opacity="0"/></linearGradient><radialGradient id="vh"><stop offset=".9" stop-color="#030409"/><stop offset="1" stop-color="#030409" stop-opacity="0"/></radialGradient></defs>
      <polygon points="0,1210 ${P} 1080,1210" fill="url(#vg)"/><line x1="0" x2="1080" y1="${hy}" y2="${hy}" stroke="${TT}" stroke-opacity=".45" stroke-width="2" stroke-dasharray="3 11"/><polyline points="${P}" fill="none" stroke="${AC}" stroke-width="4" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="24" fill="${TT}" fill-opacity=".22"/><circle cx="${hx}" cy="${hy}" r="12" fill="${TT}"/></svg><div class="a" style="left:${hx - 330}px;width:300px;top:${hy - 56}px;text-align:right;font-size:32px;font-weight:700">2026년 3월 30일</div>${p.yrs.map(q => `<div class="a" style="left:${1080 * q[0] - 60}px;width:120px;text-align:center;top:1166px;font-size:28px;font-weight:500;color:${S1}">${esc(q[1])}</div>`).join('')}${FOOT(p.basis)}`); },
  'ye.v3': (r, i, p) => { const n = p.st.length, x = k => 80 + k * 150, y = k => 1130 - k * 104, A1 = '#C6D8F8'; let path = `M0 ${y(0)}`; for (let k = 0; k < n; k++) path += `${k ? `L${x(k)} ${y(k)}` : ''}L${k < n - 1 ? x(k + 1) : 1080} ${y(k)}`;
    return SS(`<div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,#143A78 0%,#0A2048 100%)"></div>${HDM(r, i)}${VT(p, 218, A1)}${VL(p, 322)}
    <svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="vs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A1}" stop-opacity=".3"/><stop offset="1" stop-color="${A1}" stop-opacity="0"/></linearGradient></defs><path d="${path}L1080 1220L0 1220Z" fill="url(#vs)"/><path d="${path}" fill="none" stroke="${A1}" stroke-width="5" stroke-linejoin="round"/></svg>
    ${p.st.map((q, k) => k < n - 1 ? `<div class="a" style="left:${x(k) + 12}px;top:${y(k) - 62}px;${QF};font-size:56px;line-height:1">${esc(q[0])}</div><div class="a" style="left:${x(k) + 14}px;top:${y(k) + 16}px;font-size:28px;font-weight:500;color:${S1}">${esc(q[1])}</div>`
      : `<div class="a" style="left:${x(k) - 6}px;top:${y(k) - 178}px;${QF};font-size:166px;line-height:1;letter-spacing:-.03em">${esc(q[0])}</div><div class="a" style="left:${x(k) + 18}px;top:${y(k) + 20}px;font-size:34px;font-weight:700">${esc(q[1])}</div>`).join('')}${FOOT(p.basis)}`); },
  'ye.v4': (r, i, p) => { const X = d => 80 + 920 * d, y = 1062; return SS(`${HDM(r, i)}${VT(p, 218)}
    <div class="a" style="left:70px;top:350px;${QF};font-size:400px;line-height:1;letter-spacing:-.04em;color:${AC};white-space:nowrap">${esc(p.v)}</div>${VL(p, 776)}
    <div class="a" style="left:80px;width:920px;top:${y - 1}px;height:3px;background:rgba(245,246,248,.28)"></div>
    ${p.st.map((q, k) => { const L = k === p.st.length - 1, z = L ? 26 : 18; return `<div class="a" style="left:${X(q[2]) - z / 2}px;top:${y - z / 2}px;width:${z}px;height:${z}px;border-radius:50%;background:${L ? AC : TT}"></div><div class="a" style="left:${X(q[2]) - 110}px;width:220px;top:${q[3] ? y - 142 : y + 30}px;text-align:center"><div style="${QF};font-size:64px;line-height:1;color:${L ? AC : TT}">${esc(q[0])}</div><div style="margin-top:12px;font-size:28px;font-weight:500;color:${S1}">${esc(q[1])}</div></div>`; }).join('')}
    <div class="a" style="left:80px;top:${y - 56}px;font-size:28px;font-weight:500;color:${S1}">1월</div><div class="a" style="right:80px;top:${y - 56}px;font-size:28px;font-weight:500;color:${S1}">12월</div>${FOOT(p.basis)}`); },
  // 입체 계단 (블렌더 렌더 · 칸 높이 = 지수 1,000 동일) — 숫자는 각 칸 앞면에
  'ye.z4': (r, i, p) => { const X = [80, 262, 456, 650], Y = [1067, 946, 824, 702], n = p.st.length - 1, L = p.st[n];
    return SS(`<img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="left:0;right:0;bottom:0;height:420px;background:linear-gradient(180deg,rgba(3,4,9,0),rgba(3,4,9,.94) 72%)"></div>
    ${HDM(r, i)}${VT(p, 218)}${VL(p, 322)}
    ${p.st.slice(0, n).map((q, k) => `<div class="a" style="left:${X[k]}px;top:${Y[k] + 24}px;${QF};font-size:60px;line-height:1;white-space:nowrap">${esc(q[0])}</div><div class="a" style="left:${X[k] + 2}px;top:${Y[k] + 88}px;font-size:28px;font-weight:500;color:${S1};white-space:nowrap">${esc(q[1])}</div>`).join('')}
    <div class="a" style="left:848px;top:607px;${QF};font-size:84px;line-height:1;letter-spacing:-.02em;white-space:nowrap">${esc(L[0])}</div><div class="a" style="left:851px;top:697px;font-size:32px;font-weight:700;white-space:nowrap">${esc(L[1])}</div>${FOOT(p.basis)}`); },
  // 입체 계단 2: 9,000만 입체 숫자로 계단 위에 · 나머지는 앞면에 작게
  'ye.z5': (r, i, p) => { const n = p.st.length - 1; return SS(`<img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="left:0;right:0;bottom:0;height:560px;background:linear-gradient(180deg,rgba(3,4,9,0),rgba(3,4,9,.95) 78%)"></div>
    ${HDM(r, i)}${VT(p, 218)}${VL(p, 322)}
    ${p.st.map((q, k) => k < n ? `<div class="a" style="left:${k ? p.pos[k][0] + 12 : 80}px;top:${p.pos[k][1] + 20}px;${QF};font-size:43px;line-height:1;white-space:nowrap">${esc(q[0])}</div><div class="a" style="left:${k ? p.pos[k][0] + 13 : 81}px;top:${p.pos[k][1] + 67}px;font-size:24px;font-weight:500;color:${S1};white-space:nowrap">${esc(q[1])}</div>`
      : `<div class="a" style="left:${p.pos[k][0] + 24}px;top:${p.pos[k][1] + 24}px;font-size:38px;font-weight:700;white-space:nowrap">${esc(q[1])}</div>`).join('')}${FOOT(p.basis)}`); },
  // 입체 계단 3: 온보딩 1편 톤 — 브러시드 메탈 · 남색 림 · 안개 · Wanted Sans 숫자
  'ye.z6': (r, i, p) => { const n = p.st.length - 1; return SS(`<div class="a" data-bleed style="inset:0;background:radial-gradient(900px 620px at 74% 47%,rgba(34,66,128,.42),rgba(12,24,52,.2) 48%,rgba(5,7,11,0) 76%),#05070B"></div><img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px" src="data:image/png;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="left:0;right:0;bottom:0;height:560px;background:linear-gradient(180deg,rgba(5,7,11,0),rgba(5,7,11,.95) 78%)"></div>
    ${HDM(r, i)}${VT(p, 218)}${VL(p, 322)}
    ${p.st.map((q, k) => k < n ? `<div class="a" style="left:${k ? p.pos[k][0] + 12 : 80}px;top:${p.pos[k][1] + 22}px;font-size:34px;font-weight:600;letter-spacing:-.02em;line-height:1.1;white-space:nowrap">${esc(q[0])}</div><div class="a" style="left:${k ? p.pos[k][0] + 13 : 81}px;top:${p.pos[k][1] + 65}px;font-size:24px;font-weight:500;color:${S1};white-space:nowrap">${esc(q[1])}</div>`
      : `<div class="a" style="left:${p.pos[k][0] + 24}px;top:${p.pos[k][1] + 26}px;font-size:38px;font-weight:700;white-space:nowrap">${esc(q[1])}</div>`).join('')}${FOOT(p.basis)}`); },
  // 계단 배경 + 큰 숫자 (온보딩 1편 규칙: 글자가 주인공, 물체는 배경) — 숫자는 다크 팔레트 Silver 그라데이션
  'ye.z7': (r, i, p) => { const n = p.st.length - 1; return SS(`<div class="a" data-bleed style="inset:0;background:radial-gradient(820px 520px at 82% 56%,rgba(34,66,128,.36),rgba(12,24,52,.16) 50%,rgba(5,7,11,0) 78%),#05070B"></div><img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px" src="data:image/png;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="left:0;right:0;bottom:0;height:430px;background:linear-gradient(180deg,rgba(5,7,11,0),rgba(5,7,11,.96) 76%)"></div>
    ${HDM(r, i)}${VT(p, 218)}${VL(p, 322)}
    <div class="a" style="left:70px;top:506px;font-family:'Wanted Sans Variable','Wanted Sans',sans-serif;font-size:236px;font-weight:600;letter-spacing:-.045em;line-height:1.12;white-space:nowrap;background:linear-gradient(180deg,#FFFFFF 22%,#C3CFE0 58%,#7D91B0 88%);-webkit-background-clip:text;color:transparent">${esc(p.v)}</div>
    ${p.st.map((q, k) => { const x = k ? p.pos[k][0] + 24 : 80, y = p.pos[k][1] + 24, on = k === n; return `<div class="a" style="left:${x}px;top:${y}px;font-size:40px;font-weight:600;letter-spacing:-.02em;line-height:1.1;white-space:nowrap${on ? `;color:${AC}` : ''}">${esc(q[0])}</div><div class="a" style="left:${x}px;top:${y + 50}px;font-size:28px;font-weight:500;color:${on ? TT : S1};white-space:nowrap">${esc(q[1])}</div>`; }).join('')}${FOOT(p.basis)}`); },
  // 월별 큰 숫자 공통 머리: 제목 → 큰 숫자 → 한 줄 (같은 숫자를 두 번 쓰지 않음) + 배경 그림 한 장 + 짧은 표시(tags)
  'ye.h1': (r, i, p) => { const L = p.low, y = L ? [686, 762, 1036] : [218, 296, 572]; return SS(`${BGX(p.gx || 50, L ? 30 : 58, p.gc)}<img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px" src="data:image/png;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="left:0;right:0;bottom:0;height:${L ? 890 : p.fade || 430}px;background:linear-gradient(180deg,rgba(5,7,11,0),rgba(5,7,11,${L ? '.93) 30%,rgba(5,7,11,.98) 70%' : '.96) 76%'})"></div>
    ${HDM(r, i)}${VT(p, y[0])}
    <div class="a" style="left:70px;top:${y[1]}px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span>${p.u ? `<span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span>` : ''}</div>
    ${VL(p, y[2])}
    ${(p.yr || []).map(q => `<div class="a" style="left:${q[0] - 60}px;width:120px;text-align:center;top:${p.yy}px;font-size:26px;font-weight:500;color:${S1}">${q[1]}</div>`).join('')}
    ${(p.tags || []).map(q => `<div class="a" style="${q.r ? `right:${q.r}px;text-align:right` : `left:${q.x}px`};top:${q.y}px;white-space:nowrap"><div style="font-size:34px;font-weight:700;letter-spacing:-.01em;line-height:1.25;color:${q.on ? AC : TT}">${esc(q.a)}</div><div style="font-size:28px;font-weight:500;line-height:1.35;color:${S1}">${esc(q.b)}</div></div>`).join('')}
    ${(p.dots || []).map(d => `<div class="a" data-bleed style="left:${d[0] - 9}px;top:${d[1] - 9}px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 7px rgba(143,176,234,.28)"></div>`).join('')}${FOOT(p.basis)}`); },
  // 얇은 선 그래프 한 장 (입체 없음)
  'ye.h3': (r, i, p) => SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div><svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="ln" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7D91B0" stop-opacity=".35"/><stop offset=".78" stop-color="#C3CFE0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><line x1="0" x2="1080" y1="${p.y100}" y2="${p.y100}" stroke="#F5F6F8" stroke-opacity=".28" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round"/><polyline points="${p.pts.map(q => q.join(',')).join(' ')}" fill="none" stroke="url(#ln)" stroke-width="4" stroke-linejoin="round"/></svg>
    ${HDM(r, i)}${VT(p, 218)}<div class="a" style="left:70px;top:296px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span><span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span></div>${VL(p, 572)}
    <div class="a" style="right:${1080 - p.mk[0] + 28}px;top:${p.mk[1] - 62}px;text-align:right;font-size:32px;font-weight:700;white-space:nowrap">${esc(p.tag)}</div><div class="a" data-bleed style="left:${p.mk[0] - 9}px;top:${p.mk[1] - 9}px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 7px rgba(143,176,234,.28)"></div>
    ${p.yr.map(q => `<div class="a" style="left:${q[0] - 60}px;width:120px;text-align:center;top:1152px;font-size:26px;font-weight:500;color:${S1}">${q[1]}</div>`).join('')}${FOOT(p.basis)}`),
  // 숫자만 크게 + 첫 돌파일 세 줄
  'ye.h5': (r, i, p) => SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div>${HDM(r, i)}${VT(p, 218)}<div class="a" style="left:66px;top:300px;white-space:nowrap;line-height:1.12;${WS};font-size:352px;font-weight:600;letter-spacing:-.05em;${SV}">${esc(p.v)}</div>${VL(p, 716)}
    <div class="a" style="left:80px;right:80px;top:908px">${p.st.map((q, k) => { const on = k === p.st.length - 1; return `<div style="display:flex;justify-content:space-between;align-items:center;height:88px;border-top:2px solid rgba(245,246,248,.16)"><span style="${WS};font-size:44px;font-weight:600;letter-spacing:-.02em;color:${on ? AC : TT}">${esc(q[0])}</span><span style="font-size:32px;font-weight:500;color:${on ? TT : S1}">${esc(q[1])}</span></div>`; }).join('')}</div>${FOOT(p.basis)}`),
  // 금: 크게 잘린 불꽃 (표지와 같은 선)
  'ye.g1': (r, i, p) => SS(`${BGX(84, 40)}${FXS([[900, 536, 312, 24]])}${HDM(r, i)}${VT(p, 676)}<div class="a" style="left:70px;top:752px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span><span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span></div>${VL(p, 1026)}${FOOT(p.basis)}`),
  // WTI: 면을 채운 선 그래프
  'ye.g2': (r, i, p) => { const D = p.s, V = D.map(d => d[1]), mn = Math.min(...V), mx = Math.max(...V), y0 = 790, y1 = 1120, X = d => 1080 * d, Y = v => y1 - (v - mn) / (mx - mn) * (y1 - y0), P = D.map(d => `${X(d[0]).toFixed(1)},${Y(d[1]).toFixed(1)}`).join(' '), hx = X(D.find(d => d[0] >= p.at)[0]), hy = Y(p.lv);
    return SS(`${BGX(85, 62)}<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${AC}" stop-opacity=".36"/><stop offset="1" stop-color="${AC}" stop-opacity="0"/></linearGradient></defs><polygon points="0,1210 ${P} 1080,1210" fill="url(#vg)"/><line x1="0" x2="1080" y1="${hy}" y2="${hy}" stroke="${TT}" stroke-opacity=".45" stroke-width="2" stroke-dasharray="3 11"/><polyline points="${P}" fill="none" stroke="${AC}" stroke-width="4" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="24" fill="${TT}" fill-opacity=".22"/><circle cx="${hx}" cy="${hy}" r="12" fill="${TT}"/></svg>
    ${HDM(r, i)}${VT(p, 218)}<div class="a" style="left:70px;top:296px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span><span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span></div>${VL(p, 572)}
    <div class="a" style="right:${1080 - hx + 30}px;top:${hy - 56}px;font-size:32px;font-weight:700;white-space:nowrap">${esc(p.tag)}</div>${p.yrs.map(q => `<div class="a" style="left:${1080 * q[0] - 60}px;width:120px;text-align:center;top:1160px;font-size:26px;font-weight:500;color:${S1}">${esc(q[1])}</div>`).join('')}${FOOT(p.basis)}`); },
  // WTI: 불꽃과 같은 선으로 그린 기름방울
  'ye.g3': (r, i, p) => { const cx = 770, top = 772, H = 500, N = 48, R = H / 2, pt = t => [1.28 * R * Math.sin(t) * Math.pow(Math.sin(t / 2), 1.6), top + R - R * Math.cos(t)], cy = top + H * .66, C = [...Array(721)].map((_, k) => { const [x, y] = pt(k / 720 * Math.PI * 2), sx = k > 360 ? -Math.abs(x) : Math.abs(x); return [Math.atan2(y - cy, sx), Math.hypot(sx, y - cy)]; });
    const rad = a => C.reduce((b, c) => { const d = Math.abs(Math.atan2(Math.sin(c[0] - a), Math.cos(c[0] - a))); return d < b[0] ? [d, c[1]] : b; }, [9, 0])[1];
    const g = [...Array(N)].map((_, k) => { const a = -Math.PI / 2 + k / N * Math.PI * 2, q = rad(a), u = Math.cos(a), v = Math.sin(a), L = k % 2 ? .66 : .86, D = k % 2 ? .76 : 1, F = z => z.toFixed(1); return `<line x1="${F(cx + u * 52)}" y1="${F(cy + v * 52)}" x2="${F(cx + u * q * L)}" y2="${F(cy + v * q * L)}" stroke="url(#dr)" stroke-width="3" stroke-linecap="round"/><circle cx="${F(cx + u * q * D)}" cy="${F(cy + v * q * D)}" r="${k % 2 ? 2.6 : 3.8}" fill="${k % 2 ? '#8FB0EA' : '#F5F6F8'}"/>`; }).join('');
    return SS(`${BGX(71, 80)}<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="dr" gradientUnits="userSpaceOnUse" x1="640" y1="780" x2="900" y2="1270"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#B9C8E2"/><stop offset="1" stop-color="#4F73AE"/></linearGradient></defs>${g}</svg>
    ${HDM(r, i)}${VT(p, 218)}<div class="a" style="left:70px;top:296px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span><span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span></div>${VL(p, 572)}${FOOT(p.basis)}`); },
  // WTI: 물결처럼 겹친 기름방울 윤곽선
  'ye.g4': (r, i, p) => { const cx = 790, base = 1266, F = z => z.toFixed(1);
    // 아래는 원, 위는 뾰족한 끝으로 모이는 물방울 (R = 원 반지름)
    const drop = (R, cy) => { const a = .42, x = R * Math.cos(a), y = cy - R * Math.sin(a), tip = cy - R * 2.05; return `M${F(cx)} ${F(tip)}C${F(cx + R * .16)} ${F(tip + R * .42)} ${F(cx + x - R * .30)} ${F(y - R * .62)} ${F(cx + x)} ${F(y)}A${F(R)} ${F(R)} 0 1 1 ${F(cx - x)} ${F(y)}C${F(cx - x + R * .30)} ${F(y - R * .62)} ${F(cx - R * .16)} ${F(tip + R * .42)} ${F(cx)} ${F(tip)}Z`; };
    const g = [162, 132, 102, 72, 42].map((R, k) => `<path d="${drop(R, base - 162 + k * 4)}" fill="${k ? 'none' : 'url(#df)'}" stroke="url(#dr)" stroke-width="${k ? 3 : 4.5}" stroke-opacity="${(1 - k * .13).toFixed(2)}" stroke-linejoin="round"/>`).join('');
    return SS(`${BGX(70, 78)}<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><linearGradient id="dr" gradientUnits="userSpaceOnUse" x1="640" y1="770" x2="880" y2="1262"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#B9C8E2"/><stop offset="1" stop-color="#4F73AE"/></linearGradient><linearGradient id="df" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB0EA" stop-opacity=".02"/><stop offset="1" stop-color="#8FB0EA" stop-opacity=".16"/></linearGradient></defs>${g}</svg>
    ${HDM(r, i)}${VT(p, 218)}<div class="a" style="left:70px;top:296px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span><span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span></div>${VL(p, 572)}${FOOT(p.basis)}`); },
  // WTI 펌프잭·해상 시추선 (v: a 선 / b 실루엣 / c 시추선)
  'ye.g5': (r, i, p) => {
    // 펌프잭: 원점 = 지지대 바로 아래 땅, 위로 -y. beam = 기울기(도)
    const PJ = (beam, a) => { const P = [0, -300], rad = beam * Math.PI / 180, rot = (x, y) => [P[0] + x * Math.cos(rad) - y * Math.sin(rad), P[1] + x * Math.sin(rad) + y * Math.cos(rad)];
      const tail = rot(-205, 0), ck = [-178, -92], pin = [ck[0] - 34, ck[1] - 30], hx = 238;
      return `<g ${a}><path d="M-290 0H290V-14H-290Z"/><path d="M-62 -14L-9 -300H9L62 -14H46L0 -262L-46 -14Z"/><path d="M-41 -92H41M-29 -160H29M-41 -92L29 -160M41 -92L-29 -160" fill="none"/>
        <path d="M-236 -14V-66H-120V-14Z"/><path d="M${tail[0] - 5} ${tail[1]}L${pin[0] - 5} ${pin[1]}H${pin[0] + 7}L${tail[0] + 7} ${tail[1]}Z"/>
        <path d="M${ck[0] - 8} ${ck[1] + 12}L${pin[0] - 26} ${pin[1] - 6}A44 44 0 0 1 ${pin[0] + 22} ${pin[1] - 46}L${ck[0] + 16} ${ck[1] - 8}Z"/><circle cx="${ck[0]}" cy="${ck[1]}" r="15"/>
        <g transform="translate(${P[0]} ${P[1]}) rotate(${beam})"><path d="M-222 -13L0 -20L196 -13V13L0 20L-222 13Z"/><path d="M188 -62C214 -58 232 -36 238 0C240 30 236 62 226 92L206 88C204 50 198 22 188 13Z"/></g><circle cx="0" cy="-300" r="11"/>
        <path d="M${hx - 4} ${-300 + 238 * Math.sin(rad) + 60}V-70M${hx + 3} ${-300 + 238 * Math.sin(rad) + 60}V-70" fill="none"/><path d="M${hx - 13} -70H${hx + 12}V-14H${hx - 13}Z"/><path d="M${hx - 26} -48H${hx + 25}" fill="none"/></g>`; };
    const rig = () => { const L = [], X = (x0, x1, y0, y1, k) => { for (let j = 0; j < k; j++) { const a = y0 + (y1 - y0) * j / k, b = y0 + (y1 - y0) * (j + 1) / k; L.push(`M${x0} ${a}L${x1} ${b}M${x1} ${a}L${x0} ${b}M${x0} ${b}H${x1}`); } };
      [-190, 130].forEach(x => { L.push(`M${x} -150V20M${x + 60} -150V20`); X(x, x + 60, -150, 20, 3); }); L.push('M-130 -120L130 -30M130 -120L-130 -30');
      const T = (y) => 52 - 38 * (y / 250); for (let j = 0; j < 6; j++) { const a = j * 250 / 6, b = (j + 1) * 250 / 6, y = v => -222 - v; L.push(`M${-T(a)} ${y(a)}L${T(b)} ${y(b)}M${T(a)} ${y(a)}L${-T(b)} ${y(b)}M${-T(b)} ${y(b)}H${T(b)}`); }
      return `<g fill="rgba(143,176,234,.10)" stroke="url(#dr)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="${L.join('')}" fill="none" stroke-width="2.2" stroke-opacity=".75"/><path d="M-250 -150H250V-172H-250Z"/><path d="M-230 -172V-222H-80V-172M-80 -222H90V-172M90 -172V-206H225V-172"/><path d="M-206 -222V-262H-120V-222"/><path d="M-52 -222L-14 -472H14L52 -222" fill="none" stroke-width="3.4"/><path d="M-20 -472H20V-488H-20Z"/><path d="M168 -206V-262L286 -338M168 -262L150 -240M286 -338V-262" fill="none"/><path d="M-250 -160L-330 -236" fill="none"/></g><circle cx="-338" cy="-246" r="9" fill="#F5F6F8"/><circle cx="-338" cy="-246" r="26" fill="#8FB0EA" fill-opacity=".22"/><g stroke="url(#dr)" stroke-width="2.6" stroke-linecap="round">${[[-420, -250, 34], [-150, 92, 34], [170, 470, 34], [-330, -120, 58], [-40, 300, 58], [-460, -380, 58], [-200, 160, 82], [250, 400, 82]].map((q, k) => `<line x1="${q[0]}" x2="${q[1]}" y1="${q[2]}" y2="${q[2]}" stroke-opacity="${.75 - k * .07}"/>`).join('')}</g>`; };
    const defs = `<defs><linearGradient id="dr" gradientUnits="userSpaceOnUse" x1="0" y1="-480" x2="0" y2="60"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#B9C8E2"/><stop offset="1" stop-color="#4F73AE"/></linearGradient><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B64A6" stop-opacity="0"/><stop offset=".3" stop-color="#2B64A6" stop-opacity=".22"/><stop offset=".78" stop-color="#2B64A6" stop-opacity=".40"/><stop offset="1" stop-color="#8FB0EA" stop-opacity=".62"/></linearGradient><radialGradient id="sg" cx=".72" cy="1" r=".95"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="sm"><rect x="0" y="720" width="1080" height="470" fill="url(#sg)"/></mask><linearGradient id="rim" gradientUnits="userSpaceOnUse" x1="-200" y1="-380" x2="160" y2="0"><stop offset="0" stop-color="#E6EDF9"/><stop offset=".5" stop-color="#A9C2EE" stop-opacity=".85"/><stop offset="1" stop-color="#6E93CF" stop-opacity=".45"/></linearGradient></defs>`;
    const line = 'fill="#0B1424" stroke="#B4C5E2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', sil = 'fill="#04060A" stroke="url(#rim)" stroke-width="2" stroke-linejoin="round"';
    const art = p.a === 'b' ? `<rect x="0" y="720" width="1080" height="470" fill="url(#sk)" mask="url(#sm)"/><g transform="translate(118 1186) scale(.26)">${PJ(10, sil)}</g><g transform="translate(318 1188) scale(.40)">${PJ(-6, sil)}</g><path d="M0 1186Q540 1176 1080 1186V1350H0Z" fill="#04060A"/><g transform="translate(752 1194) scale(1.0)">${PJ(-11, sil)}</g><path d="M0 1192H1080V1350H0Z" fill="#04060A"/>`
      : p.a === 'c' ? `<g transform="translate(716 1160) scale(.77)">${rig()}</g>` : `<g transform="translate(716 1200) scale(1.02)">${PJ(-11, line)}</g><line x1="0" x2="1080" y1="1201" y2="1201" stroke="#8FB0EA" stroke-opacity=".45" stroke-width="2"/>`;
    return SS(`${BGX(68, 76)}<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${defs}${art}</svg>${HDM(r, i)}${VT(p, 218)}<div class="a" style="left:70px;top:296px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span><span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span></div>${VL(p, 572)}${FOOT(p.basis)}`); },
  // 금: 금빛을 등지고 쌓인 금괴 실루엣 (위 그림, 아래 글자)
  'ye.g6': (r, i, p) => { const W = 232, H = 70, IN = 24, D = 15, gy = 640, cx = 770; let g = '';
    for (let k = 0; k < 4; k++) { const n = 4 - k, y = gy - k * (H + D - 3); for (let j = 0; j < n; j++) { const x = cx - n * (W + 6) / 2 + j * (W + 6) + 3; g += `<path d="M${x} ${y}L${x + IN} ${y - H}H${x + W - IN}L${x + W} ${y}Z" fill="url(#gf)" stroke="url(#gr)" stroke-width="2.2" stroke-linejoin="round"/><path d="M${x + IN} ${y - H}L${x + IN + 14} ${y - H - D}H${x + W - IN - 14}L${x + W - IN} ${y - H}Z" fill="#8A6830" stroke="url(#gr)" stroke-width="2.2" stroke-linejoin="round"/>`; } }
    return SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div><svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><radialGradient id="gg" gradientUnits="userSpaceOnUse" cx="${cx}" cy="480" r="470"><stop offset="0" stop-color="#F3D594" stop-opacity=".95"/><stop offset=".32" stop-color="#C6974A" stop-opacity=".6"/><stop offset=".66" stop-color="#6B4C1C" stop-opacity=".22"/><stop offset="1" stop-color="#6B4C1C" stop-opacity="0"/></radialGradient><linearGradient id="gr" gradientUnits="userSpaceOnUse" x1="0" y1="300" x2="0" y2="${gy}"><stop offset="0" stop-color="#FFF0CF"/><stop offset=".5" stop-color="#DDB873"/><stop offset="1" stop-color="#A47C38"/></linearGradient><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2210"/><stop offset=".55" stop-color="#130F0A"/><stop offset="1" stop-color="#08080A"/></linearGradient></defs>
      <rect x="0" y="0" width="1080" height="${gy}" fill="url(#gg)"/>${g}<rect x="0" y="${gy}" width="1080" height="${1350 - gy}" fill="#05070B"/><line x1="0" x2="1080" y1="${gy}" y2="${gy}" stroke="#DDB873" stroke-opacity=".5" stroke-width="2"/></svg>
    ${HDM(r, i)}${VT(p, 694)}<div class="a" style="left:70px;top:766px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span><span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span></div>${VL(p, 1036)}${FOOT(p.basis)}`); },
  // 마무리: 수평선 위로 떠오르는 새해 첫 해
  'ye.g7': (r, i, p) => { const top = 900, Q = 1250, cy = top + Q, arc = `M${540 - Q} ${cy}A${Q} ${Q} 0 0 1 ${540 + Q} ${cy}`;
    return SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div><svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350"><defs><radialGradient id="s1" gradientUnits="userSpaceOnUse" cx="540" cy="${top}" r="1" gradientTransform="translate(540 ${top}) scale(720 400) translate(-540 ${-top})"><stop offset="0" stop-color="#A9C2EE" stop-opacity=".62"/><stop offset=".22" stop-color="#4A74B4" stop-opacity=".42"/><stop offset=".6" stop-color="#1C3C78" stop-opacity=".18"/><stop offset="1" stop-color="#1C3C78" stop-opacity="0"/></radialGradient>
      <linearGradient id="s3" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1080" y2="0"><stop offset="0" stop-color="#2B64A6" stop-opacity=".12"/><stop offset=".25" stop-color="#6E93CF" stop-opacity=".7"/><stop offset=".5" stop-color="#FFFFFF"/><stop offset=".75" stop-color="#6E93CF" stop-opacity=".7"/><stop offset="1" stop-color="#2B64A6" stop-opacity=".12"/></linearGradient>
      <radialGradient id="s5"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".16" stop-color="#F2F6FF" stop-opacity=".95"/><stop offset=".4" stop-color="#B4CAF0" stop-opacity=".38"/><stop offset="1" stop-color="#8FB0EA" stop-opacity="0"/></radialGradient><radialGradient id="s6" gradientUnits="userSpaceOnUse" cx="540" cy="${top}" r="420"><stop offset="0" stop-color="#2B4F86" stop-opacity=".5"/><stop offset="1" stop-color="#0B1424" stop-opacity="0"/></radialGradient><filter id="b1" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14"/></filter><filter id="b2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4"/></filter><clipPath id="gc"><circle cx="540" cy="${cy}" r="${Q}"/></clipPath></defs>
      <rect x="0" y="0" width="1080" height="1350" fill="url(#s1)"/><path d="${arc}" fill="none" stroke="url(#s3)" stroke-width="34" stroke-opacity=".6" filter="url(#b1)"/><circle cx="540" cy="${top}" r="150" fill="url(#s5)"/>
      <circle cx="540" cy="${cy}" r="${Q}" fill="#04060A"/><g clip-path="url(#gc)"><rect x="0" y="${top}" width="1080" height="450" fill="url(#s6)"/><path d="${arc}" fill="none" stroke="url(#s3)" stroke-width="16" stroke-opacity=".7" filter="url(#b2)"/></g><path d="${arc}" fill="none" stroke="url(#s3)" stroke-width="3"/></svg>
    ${HDM(r, i)}<div class="a" style="left:60px;right:60px;top:300px;text-align:center"><div style="font-size:68px;font-weight:700;line-height:1.36;letter-spacing:-.02em">${br(p.title)}</div><div style="margin-top:30px;font-size:34px;font-weight:500;color:${S1}">${br(p.sub)}</div><div style="margin-top:26px;font-size:34px;font-weight:600;color:${AC}">@orbis_securities</div></div>${FOOT('')}`); },
  // 사진 장: 화면을 채운 사진 + 아래 어두운 곳에 글자
  'ye.ph': (r, i, p) => SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div><img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;object-position:${p.pos || '50% 50%'};filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,${p.top || .62}) 0%,rgba(5,7,11,${p.top ? p.top * .82 : .3}) 11%,rgba(5,7,11,.1) 22%,rgba(5,7,11,0) 34%,rgba(5,7,11,.5) 52%,rgba(5,7,11,.88) 68%,#05070B 90%)"></div>
    ${HDM(r, i)}${VT(p, 694)}<div class="a" style="left:70px;top:766px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span>${p.u ? `<span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span>` : ''}</div>${VL(p, 1036)}${FOOT(p.basis)}`),
  // 마무리: 새해 첫 새벽 바다 사진 + 위쪽 글자
  'ye.pe': (r, i, p) => SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div><img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="left:0;right:0;bottom:0;height:300px;background:linear-gradient(180deg,rgba(5,7,11,0),rgba(5,7,11,.85))"></div>
    ${HDM(r, i)}<div class="a" style="left:60px;right:60px;top:${p.y || 380}px;text-align:center"><div style="font-size:68px;font-weight:700;line-height:1.36;letter-spacing:-.02em">${br(p.title)}</div><div style="margin-top:30px;font-size:34px;font-weight:500;color:${S1}">${br(p.sub)}</div><div style="margin-top:26px;font-size:34px;font-weight:600;color:${AC}">@orbis_securities</div></div>${FOOT('')}`),
  // 사진 장 (글자 위): 위쪽 빈 곳에 글자, 아래는 사진
  'ye.pt': (r, i, p) => SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div><img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"><div class="a" data-bleed style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,.75) 0%,rgba(5,7,11,.55) 45%,rgba(5,7,11,0) 60%,rgba(5,7,11,0) 74%,rgba(5,7,11,.86) 93%)"></div>
    ${HDM(r, i)}${VT(p, 218)}<div class="a" style="left:70px;top:296px;white-space:nowrap;line-height:1.12"><span style="${WS};font-size:236px;font-weight:600;letter-spacing:-.045em;${SV}">${esc(p.v)}</span>${p.u ? `<span style="font-size:52px;font-weight:700;margin-left:22px">${esc(p.u)}</span>` : ''}</div>${VL(p, 572)}${FOOT(p.basis)}`),
  // 한 해를 선 하나로: 왼쪽 달 · 세로선 · 오른쪽 큰 숫자 네 줄 (선은 아래 끝까지 이어짐)
  'ye.tl': (r, i, p) => { const X = 224, T = 456, G = 188; return SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div>${HDM(r, i)}${QT(p.title)}
    <div class="a" data-bleed style="left:${X}px;top:${T + 62}px;width:2px;height:${G * 3 + 150}px;background:linear-gradient(180deg,${AC},${AC} 78%,rgba(143,176,234,0))"></div>
    ${p.rows.map((q, k) => { const t = T + k * G; return `<div class="a" data-bleed style="left:${X - 8}px;top:${t + 54}px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 7px rgba(143,176,234,.28)"></div>
    <div class="a" style="left:80px;top:${t + 38}px;font-size:40px;font-weight:700;line-height:1.25;white-space:nowrap">${esc(q[0])}</div>
    <div class="a" style="left:286px;top:${t}px;white-space:nowrap;line-height:1.1"><span style="${WS};font-size:116px;font-weight:600;letter-spacing:-.04em;${SV}">${esc(q[2])}</span>${q[3] ? `<span style="font-size:38px;font-weight:700;margin-left:14px">${esc(q[3])}</span>` : ''}</div>
    <div class="a" style="left:290px;top:${t + 126}px;white-space:nowrap;font-size:31px;font-weight:500;line-height:1.3;color:${S1}">${esc(q[4])}</div>
    <div class="a" style="right:80px;top:${t + 33}px;text-align:right;white-space:nowrap;font-size:46px;font-weight:700;line-height:1.25;letter-spacing:-.02em;color:${AC}">${esc(q[1])}</div>`; }).join('')}${FOOT(p.basis)}`); },
  // 마무리: 2장의 선이 위에서 내려와 새해 점에서 끝남
  'ye.tz': (r, i, p) => SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div><div class="a" data-bleed style="left:539px;top:0;width:2px;height:500px;background:linear-gradient(180deg,rgba(143,176,234,0),${AC} 45%)"></div><div class="a" data-bleed style="left:531px;top:491px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 7px rgba(143,176,234,.28)"></div>
    ${HDM(r, i)}<div class="a" style="left:60px;right:60px;top:566px;text-align:center"><div style="${WS};font-size:44px;font-weight:600;letter-spacing:.06em;color:${AC}">2027</div><div style="margin-top:26px;font-size:68px;font-weight:700;line-height:1.36;letter-spacing:-.02em">${br(p.title)}</div><div style="margin-top:30px;font-size:34px;font-weight:500;color:${S1}">${br(p.sub)}</div><div style="margin-top:26px;font-size:34px;font-weight:600;color:${AC}">@orbis_securities</div></div>${FOOT('')}`),
  // 매거진형: 꽉 찬 사진 + 맨 아래 작은 글자 (mc 표지 · mb 본문)
  'ye.mc': (r, i, p) => SS(`${MAGP(p, 44)}${HDM(r, i).replace(/<div class="a num".*$/s, '')}
    <div class="a" style="left:80px;right:80px;top:896px"><div style="${WS};font-size:30px;font-weight:600;letter-spacing:.1em;color:${AC}">${esc(p.kick)}</div><div style="margin-top:20px;font-size:86px;font-weight:700;line-height:1.26;letter-spacing:-.03em">${br(p.title)}</div></div>${FOOT('')}`),
  'ye.mb': (r, i, p) => SS(`${p.img ? MAGP(p, 60) : `<div class="a" data-bleed style="inset:0;background:radial-gradient(ellipse 760px 520px at ${p.gl || '50% 32%'},${p.gc || '#15120C'},#05070B 100%)"></div>`}${p.svg ? `<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350" viewBox="0 0 1080 1350">${p.svg}</svg>` : ''}${p.html || ''}${HDM(r, i)}
    <div class="a" style="left:80px;right:80px;top:931px"><div style="font-size:64px;font-weight:700;line-height:1.25;letter-spacing:-.025em">${p.ec ? br(p.title).replace('<em>', `<em style="color:${p.ec}">`) : br(p.title)}</div><div style="margin-top:22px;font-size:34px;font-weight:500;line-height:1.5;letter-spacing:-.01em;color:#E3E7EE">${br(p.desc)}</div></div>${(p.tags || []).map(q => `<div class="a" style="${q.r ? `right:${q.r}px;text-align:right` : `left:${q.x}px`};top:${q.y}px;white-space:nowrap;font-size:32px;font-weight:700;line-height:1.25;color:${q.on ? AC : TT}">${esc(q.a)}<div style="font-size:28px;font-weight:500;color:${S1}">${esc(q.b)}</div></div>`).join('')}${(p.dots || []).map(d => `<div class="a" data-bleed style="left:${d[0] - 9}px;top:${d[1] - 9}px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 7px rgba(143,176,234,.28)"></div>`).join('')}${FOOT(p.basis)}`),
  // [양식 시안] 본문 틀 네 가지
  'ye.fm': (r, i, p) => { const d = p.d, im = (x, y, w, h, pos) => `<div class="a" data-bleed style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden"><img style="width:100%;height:100%;display:block;object-fit:cover;object-position:${pos || '50% 50%'};filter:${p.flt || 'none'}" src="data:image/jpeg;base64,${readFileSync(join(here, p.img)).toString('base64')}"></div>`;
    const num = (z, c) => `<span style="${QF};font-size:${z}px;line-height:.9;letter-spacing:-.035em;color:${c || TT}">${esc(d.v)}</span>${d.u ? `<span style="font-size:${Math.round(z * .2)}px;font-weight:600;margin-left:14px;color:${c || TT}">${esc(d.u)}</span>` : ''}`;
    const T1 = `font-size:34px;font-weight:500;line-height:1.5;color:#E3E7EE`, bg = `<div class="a" data-bleed style="inset:0;background:#05070B"></div>`;
    const rows = d.rows.map(q => `<div style="display:flex;justify-content:space-between;align-items:center;height:104px;border-top:2px solid ${LN};white-space:nowrap"><span style="font-size:32px;font-weight:500;color:${q[2] ? AC : S1}">${esc(q[0])}</span><span style="${QF};font-size:66px;line-height:1;letter-spacing:-.02em;color:${q[2] ? AC : TT}">${esc(q[1])}</span></div>`).join('');
    if (p.v === 'A') return SS(`${bg}${im(0, 0, 1080, 640, p.pa)}<div class="a" data-bleed style="left:0;top:0;width:1080px;height:240px;background:linear-gradient(180deg,rgba(5,7,11,.78),rgba(5,7,11,0))"></div>${HDM(r, i)}
      <div class="a" style="left:80px;right:80px;top:700px;font-size:40px;font-weight:700;line-height:1.2">${esc(d.m)}, ${esc(d.n)}</div><div class="a" style="left:72px;top:776px;white-space:nowrap">${num(230, AC)}</div>
      <div class="a" style="left:80px;right:80px;top:1034px;${T1}">${br(d.t2)}</div>${FOOT(p.basis)}`);
    if (p.v === 'B') return SS(`${bg}${HDM(r, i)}<div class="a" style="left:80px;right:80px;top:226px;font-size:88px;font-weight:700;line-height:1.2;letter-spacing:-.035em">${br(d.h)}</div>
      ${im(80, 490, 920, 510, p.pb)}<div class="a" style="left:80px;right:80px;top:1046px;${T1}">${br(d.t2)}</div>${FOOT(p.basis)}`);
    if (p.v === 'C') return SS(`${bg}${im(580, 0, 500, 1350, p.pc)}<div class="a" data-bleed style="left:580px;top:0;width:500px;height:220px;background:linear-gradient(180deg,rgba(5,7,11,.75),rgba(5,7,11,0))"></div>${HDM(r, i)}
      <div class="a" style="left:80px;top:330px;width:460px;font-size:40px;font-weight:700;line-height:1.2">${esc(d.m)}, ${esc(d.n)}</div><div class="a" style="left:74px;top:416px;white-space:nowrap">${num(188, AC)}</div>
      <div class="a" style="left:80px;top:670px;width:440px;${T1}">${br(d.t3)}</div><div class="a" style="left:80px;top:1060px;width:440px;font-size:24px;font-weight:500;line-height:1.5;color:${S1}">${br(d.b2)}</div>${FOOT('')}`);
    return SS(`${bg}${HDM(r, i)}<div class="a" style="left:80px;right:80px;top:226px;font-size:64px;font-weight:700;line-height:1.25;letter-spacing:-.025em">${br(p.title)}</div>${im(0, 352, 1080, 330, p.pd)}
      <div class="a" style="left:80px;right:80px;top:734px">${rows}</div><div class="a" style="left:80px;right:80px;top:1076px;${T1}">${br(d.t1)}</div>${FOOT(p.basis)}`); },
  // [양식 시안 끝]
  // 메탈 막대 등락률
  'ye.h6': (r, i, p) => { const ax = 560, W = 5.1; return SS(`<div class="a" data-bleed style="inset:0;background:#05070B"></div>${p.img ? `<img class="a" data-bleed style="left:0;top:0;width:1080px;height:1350px" src="data:image/png;base64,${readFileSync(join(here, p.img)).toString('base64')}">` : ''}${HDM(r, i)}${QT(p.title)}
    <div class="a" style="left:${ax}px;top:452px;width:2px;height:728px;background:rgba(245,246,248,.3)"></div>
    ${p.rows.map((q, k) => { const t = 452 + k * 104, v = parseFloat(q[1].replace('−', '-')), up = v > 0, w = Math.abs(v) * W; return `${p.img ? '' : `<div class="a" style="top:${t + 24}px;height:56px;width:${w}px;left:${up ? ax + 2 : ax - w}px;background:${up ? AC : '#3A4560'}"></div>`}<div class="a" style="top:${t + 26}px;${up ? `right:${1080 - ax + 26}px;text-align:right` : `left:${ax + 28}px`};font-size:40px;font-weight:700;line-height:1.3;white-space:nowrap">${esc(q[0])}</div>
      <div class="a" style="top:${t + 22}px;${up ? `left:${ax + w + 24}px` : `right:${1080 - ax + w + 20}px`};${WS};font-size:54px;font-weight:600;line-height:1.1;letter-spacing:-.03em;white-space:nowrap;color:${up ? AC : TT}">${esc(q[1].replace('−', '-'))}</div>`; }).join('')}${FOOT(p.basis)}`); },
  // 표지·마무리: 불꽃 세 개는 그대로, 선은 실버→블루, 글꼴은 Wanted Sans
  'ye.h0': (r, i, p) => SS(`${BGX(50, 33)}${FXS([[540, 440, 190, 24], [880, 262, 88, 16], [206, 590, 80, 16]])}${HDM(r, i).replace(/<div class="a num".*$/s, '')}
    <div class="a" style="left:60px;right:60px;top:752px;text-align:center;${WS}"><div style="font-size:44px;font-weight:600;letter-spacing:.06em">2026 <span style="color:${S2}">—</span> <span style="color:${AC}">2027</span></div><div style="margin-top:14px;font-size:118px;font-weight:700;letter-spacing:-.02em;line-height:1.06;${SV}">YEAR IN<br>REVIEW</div></div>
    <div class="a" style="left:60px;right:60px;top:1096px;text-align:center"><div style="font-size:38px;font-weight:700">${br(p.a)}</div><div style="margin-top:14px;font-size:34px;font-weight:500;color:${S1}">${br(p.sub)}</div></div>${FOOT('')}`),
  'ye.h7': (r, i, p) => SS(`${BGX(50, 35)}${FXS([[540, 470, 150, 24], [836, 360, 70, 16], [262, 580, 62, 16]])}${HDM(r, i)}
    <div class="a" style="left:60px;right:60px;top:740px;text-align:center"><div class="ttl" style="font-size:66px;font-weight:700;line-height:1.36">${br(p.title)}</div><div style="margin-top:30px;font-size:32px;font-weight:500;color:${S1}">${br(p.sub)}</div><div style="margin-top:84px;font-size:34px;font-weight:600;color:${AC}">@orbis_securities</div></div>${FOOT('')}`),
  // 2·3 상승/하락 (주 레퍼 1번 숫자 3줄): 라벨 · 제목 · 왼쪽 세로 막대 3개(두 장 같은 축척) · 오른쪽 큰 숫자 3줄 · 번호로 막대와 줄을 잇기
  'ye.bars': (r, i, p) => { const up = p.dir !== 'down', mx = p.max || 50, rows = p.rows || [], H = 620, BASE = up ? 1140 : 520, top0 = p.listTop || 440, gap = p.gap || 236;
    const col = k => up ? [AC, LB, LB][k] : ['#C3CFE0', '#6F7D99', '#6F7D99'][k], ncol = up ? AC : '#C3CFE0';
    return shell(`${TOP(r, i)}
    <div class="a" style="left:80px;right:80px;top:206px"><div class="kick"><i></i>${esc(p.kick)}</div></div>
    <div class="a ttl" style="left:80px;right:80px;top:250px;font-size:${p.size || 70}px">${br(p.title)}</div>
    ${p.sub ? `<div class="a" style="left:80px;right:80px;top:350px;font-size:26px;font-weight:500;color:${S1}">${br(p.sub)}</div>` : ''}
    <div class="a hl" style="left:80px;width:450px;top:${BASE}px;background:${S1}"></div>
    ${rows.map(([, , v], k) => { const h = Math.round(H * Math.min(Math.abs(v), mx) / mx), x = 96 + k * 148;
      return `<div class="a" style="left:${x}px;top:${up ? BASE - h : BASE + 1}px;width:118px;height:${h}px;background:${col(k)}"></div>
      <div class="a num" style="left:${x}px;width:118px;text-align:center;top:${up ? BASE + 16 : BASE - 46}px;font-size:26px;font-weight:700;color:${col(k)}">${String(k + 1).padStart(2, '0')}</div>`; }).join('')}
    ${rows.map(([name, desc, v, path], k) => { const y = top0 + k * gap;
      return `<div class="a" style="left:580px;right:80px;top:${y}px;display:flex;align-items:baseline;gap:12px"><b class="num" style="font-size:26px;color:${col(k)}">${String(k + 1).padStart(2, '0')}</b><span style="font-size:32px;font-weight:700">${esc(name)}</span><span style="font-size:24px;font-weight:500;color:${S2}">${esc(desc)}</span></div>
      <div class="a num" style="left:574px;right:80px;top:${y + 48}px;font-size:${p.nsize || 104}px;font-weight:500;line-height:1;color:${k === 0 ? ncol : TT}">${pct(v)}</div>
      <div class="a num" style="left:580px;right:80px;top:${y + 164}px;font-size:28px;font-weight:500;color:${S1}">${esc(path)}</div>`; }).join('')}
    ${FOOT(p.note || r.basis)}`); },

  // 4 다섯 장면: 날짜 왼쪽 · 세로선 · 사건과 설명 오른쪽 한 줄씩 (모바일 가독성)
  'ye.time': (r, i, p) => { const rows = p.rows || [], top0 = p.listTop || 452, gap = p.gap || 150, LX = 300;
    return shell(`${TOP(r, i)}
    <div class="a" style="left:80px;right:80px;top:206px"><div class="kick"><i></i>${esc(p.kick)}</div></div>
    <div class="a ttl" style="left:80px;right:80px;top:250px;font-size:${p.size || 64}px">${br(p.title)}</div>
    <div class="a" style="left:${LX - 1}px;top:${top0 + 24}px;width:2px;height:${(rows.length - 1) * gap}px;background:${LN}"></div>
    ${rows.map(([d, h, s], k) => { const y = top0 + k * gap, last = k === rows.length - 1, c = last ? AC : LB;
      return `<div class="a num" style="left:80px;width:190px;top:${y}px;font-size:52px;font-weight:600;line-height:1;color:${last ? AC : TT}">${esc(d)}</div>
      <div class="a" style="left:${LX - 13}px;top:${y + 11}px;width:26px;height:26px;border-radius:50%;background:${BG};border:2px solid ${c}"></div>
      <div class="a" style="left:${LX - 5}px;top:${y + 19}px;width:10px;height:10px;border-radius:50%;background:${c}"></div>
      <div class="a" style="left:${LX + 44}px;right:80px;top:${y - 2}px;font-size:36px;font-weight:700;letter-spacing:-.02em">${esc(h)}</div>
      <div class="a" style="left:${LX + 44}px;right:80px;top:${y + 52}px;font-size:27px;font-weight:500;color:${S1}">${esc(s)}</div>`; }).join('')}
    ${FOOT(p.note || r.basis)}`); },

  // 5 시장의 시각: 대표 자산(코스피) 두 숫자 크게 → 나머지 자산 표 → 한 줄 인사이트
  'ye.dual': (r, i, p) => { const [hn, ha, hb, hh] = p.hero || [], rows = p.rows || [], T0 = p.tableTop || 720, gap = p.gap || 82;
    return shell(`${TOP(r, i)}
    <div class="a" style="left:80px;right:80px;top:206px"><div class="kick"><i></i>${esc(p.kick)}</div></div>
    <div class="a ttl" style="left:80px;right:80px;top:250px;font-size:${p.size || 64}px">${br(p.title)}</div>
    <div class="a" style="left:80px;right:80px;top:440px;font-size:26px;font-weight:600;color:${S1}">${esc(hn)}의 두 가지 숫자</div>
    <div class="a" style="left:80px;width:440px;top:488px"><div style="font-size:24px;font-weight:600;color:${S2}">연간 등락</div><div class="num" style="margin-top:10px;font-size:108px;font-weight:600;line-height:1;color:${AC}">${pct(ha)}</div></div>
    <div class="a" style="left:560px;right:80px;top:488px"><div style="font-size:24px;font-weight:600;color:${S2}">올해 고점(${esc(hh)}) 대비</div><div class="num" style="margin-top:10px;font-size:108px;font-weight:600;line-height:1;color:${TT}">${pct(hb)}</div></div>
    <div class="a" style="left:540px;top:488px;width:1px;height:150px;background:${LN}"></div>
    <div class="a hl" style="left:80px;right:80px;top:${T0 - 30}px;background:${S2}"></div>
    <div class="a" style="left:80px;right:80px;top:${T0 - 6}px;display:flex;font-size:22px;font-weight:600;color:${S2}"><span style="flex:1">자산</span><span style="width:240px;text-align:right">연간 등락</span><span style="width:240px;text-align:right">고점 대비</span></div>
    ${rows.map(([name, a, b, hd], k) => { const y = T0 + 40 + k * gap;
      return `<div class="a" style="left:80px;right:80px;top:${y}px;display:flex;align-items:baseline;font-size:32px;font-weight:700"><span style="flex:1">${esc(name)} <small style="font-size:21px;font-weight:500;color:${S2};margin-left:8px">${esc(hd)} 고점</small></span><span class="num" style="width:240px;text-align:right;font-weight:600;color:${a >= 0 ? AC : TT}">${pct(a)}</span><span class="num" style="width:240px;text-align:right;font-weight:600">${pct(b)}</span></div>
      <div class="a hl" style="left:80px;right:80px;top:${y + 60}px"></div>`; }).join('')}
    <div class="a" data-max="130" data-min="24" style="left:80px;right:80px;top:${T0 + 40 + rows.length * gap + 34}px;font-size:${p.bsize || 31}px;line-height:1.55;font-weight:600">${br(p.body)}</div>
    ${FOOT(p.note || r.basis)}`); },

  // 6 마무리: 2026 — 2027 큰 숫자 · 한 줄 메시지 · 프로필 알약
  'ye.end': (r, i, p) => shell(`${TOP(r, i)}${p.fx ? `<svg class="a" data-bleed style="left:0;top:0" width="1080" height="1350">${p.fx.map(z => FXB(...z)).join('')}</svg>` : ''}
    <div class="a num" style="left:0;right:0;top:${p.yTop || 330}px;text-align:center;font-size:${p.ySize || 138}px;font-weight:600;line-height:1;letter-spacing:-.03em">2026<span style="color:${S2};font-weight:300;margin:0 30px">—</span><span style="color:${AC}">2027</span></div>
    <div class="a" style="left:60px;right:60px;top:${p.top || 560}px;text-align:center"><div class="ttl" style="font-size:${p.size || 56}px;line-height:1.36">${br(p.title)}</div>
      ${p.sub ? `<div style="margin-top:30px;font-size:30px;font-weight:500;color:${S1}">${br(p.sub)}</div>` : ''}</div>
    <div class="a" style="left:120px;right:120px;top:${p.cardTop || 860}px;height:166px;border-radius:999px;display:flex;align-items:center;gap:32px;padding:0 40px 0 26px;background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.28)">
      <div style="width:112px;height:112px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none;overflow:hidden"><div style="width:84px">${LOGO_C.replace('viewBox="0 0 552 201"', 'viewBox="0 0 201 201"').replace('<svg', '<svg style="width:84px;height:auto;display:block"')}</div></div>
      <div style="flex:1"><div class="w" style="font-size:36px;font-weight:700;letter-spacing:-.01em">@orbis_securities</div><div style="font-size:26px;margin-top:6px;color:${S1}">오르비스 시큐리티즈</div></div></div>
    ${FOOT('')}`),
};

export const yePages = r => (r.pages || []).map((p, i) => { SKY = p.sky || ''; const h = (T[p.t] || T['ye.bars'])(r, i, p); SKY = ''; return h; });
export const YE_TYPES = Object.keys(T);
