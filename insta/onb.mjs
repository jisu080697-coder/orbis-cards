// 인스타 온보딩 카드 틀 (2026-11-26 사용자: GPT 시안 톤 · 그림은 이미지 자산, 글자는 HTML)
// 장 종류: cover · info · number · steps · compare · summary  (1080×1350)
// req = { layout:'onb', ep:'01', total:6, pages:[{ type, scene?, label?, title, sub?, rows?, num?, items?, cols? }], risk? }
//   scene = 글자 없는 장면 이미지 경로(렌더러 기준 상대 경로 · http · data) · 없으면 남흑색 바탕만 (CSS로 물체를 그리지 않음)
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const FONT = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
const INTER = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap';
const LOGO = readFileSync(join(here, '..', 'templates', 'orbis-logo-white.svg'), 'utf8').replace(/<\?xml[^>]*>/, '');
const LOGO_C = readFileSync(join(here, '..', 'templates', 'orbis-logo.svg'), 'utf8').replace(/<\?xml[^>]*>/, '');   // 라이트 테마용 컬러 로고
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const br = s => esc(s).replace(/\n/g, '<br>').replace(/\[\[(.+?)\]\]/g, '<span class="hl">$1</span>');   // [[글자]] = 브랜드 라이트 블루로 강조 (2026-11-30)
const src = p => !p ? '' : /^(https?|file|data):/.test(p) ? p : pathToFileURL(resolve(here, '..', p)).href;
const RISK = '*거래에는 손실 위험이 있습니다. 이용약관이 적용됩니다.';

const WANTED = 'https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css';
const CSS = `<link rel="stylesheet" href="${FONT}"><link rel="stylesheet" href="${INTER}"><link rel="stylesheet" href="${WANTED}"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;background:#05070b;color:#F5F6F8;font-family:'Pretendard Variable',Pretendard,'Noto Sans KR',sans-serif;-webkit-font-smoothing:antialiased;word-break:keep-all}
.a{position:absolute}.en{font-family:Inter,'Pretendard Variable',sans-serif}
.scene{position:absolute;inset:0;width:1080px;height:1350px;object-fit:cover}
.shade{position:absolute;left:0;right:0;top:0;height:720px;background:linear-gradient(180deg,rgba(5,7,11,.88) 0%,rgba(5,7,11,.55) 55%,rgba(5,7,11,0) 100%)}
.shadeL{position:absolute;left:0;top:0;bottom:0;width:980px;background:linear-gradient(90deg,rgba(5,7,11,.94) 0%,rgba(5,7,11,.82) 45%,rgba(5,7,11,.4) 75%,rgba(5,7,11,0) 100%)}
/* r.uniform = 한 편 안에서 제목 크기·굵기·행간·본문 명도 통일 (2026-11-30 사용자 기준: 제목 #F2F4F7 · 본문 저채도 그레이) */
.u .ttl{font-size:72px!important;font-weight:500!important;line-height:1.18!important;letter-spacing:-.03em!important;color:#F2F4F7}.u .sub{color:rgba(242,244,247,.74);font-size:29px}.u .rows span,.u .list span{color:rgba(242,244,247,.6)}.u .rule{background:#2B64A6}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:34px 28px}.tiles img{display:block;width:100%;height:230px;object-fit:cover;border-radius:18px}.tiles b{display:block;margin-top:18px;font-size:34px;font-weight:600;color:#F2F4F7}.tiles span{display:block;margin-top:6px;font-size:24px;color:rgba(242,244,247,.66)}
.chips2{display:grid;grid-template-columns:1fr 1fr;column-gap:56px}.chips2>div{display:flex;align-items:baseline;justify-content:space-between;padding:26px 0;border-top:1px solid rgba(242,244,247,.16)}.chips2 b{font:600 42px Inter,sans-serif;letter-spacing:-.02em;color:#F2F4F7}.chips2 span{font-size:23px;color:rgba(242,244,247,.62)}
.trio3{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}.trio3 img{display:block;width:100%;height:330px;object-fit:cover;border-radius:18px}.trio3 b{display:block;margin-top:20px;font-size:36px;font-weight:600;color:#F2F4F7}.trio3 b em{font-style:normal;color:#8FB0EA;margin-left:6px}.trio3 span{display:block;margin-top:8px;font-size:22px;line-height:1.45;color:rgba(242,244,247,.62)}
.split2{display:grid;grid-template-columns:1fr 1fr;gap:28px}.split2 img,.split2 .ph{display:block;width:100%;height:420px;object-fit:cover;border-radius:18px}.split2 .ph{display:grid;place-items:center;border:1.5px dashed rgba(242,244,247,.28);font:500 26px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:rgba(242,244,247,.45);font-style:normal}
.split2 em{display:block;margin-top:24px;font-style:normal;font-size:22px;font-weight:600;color:#8FB0EA}.split2 .soon em{color:rgba(242,244,247,.5)}.split2 b{display:block;margin-top:6px;font-size:40px;font-weight:600;color:#F2F4F7}.split2 span{display:block;margin-top:8px;font-size:24px;line-height:1.5;color:rgba(242,244,247,.66)}
.hic b{font-size:38px!important;color:#fff!important}.hic span{font-size:20px!important;color:rgba(242,244,247,.42)!important;margin-top:8px!important}.codes{display:grid;column-gap:30px}.codes>div{padding:22px 0 20px;border-top:1px solid rgba(245,246,248,.16)}.codes b{display:block;font:600 34px Inter,sans-serif;letter-spacing:-.01em;color:#F5F6F8}.codes span{display:block;margin-top:6px;font-size:21px;color:rgba(245,246,248,.6)}
.grp{margin-top:44px}.grp h5{font-size:28px;font-weight:600;color:#F2F4F7;margin:0 0 6px;padding-bottom:14px;border-bottom:1px solid rgba(43,100,166,.7)}.grp+.grp{margin-top:40px}
.nr .rule{display:none}.nr .rule+.sub{margin-top:26px!important}.hl{color:#8FB0EA}.lt .hl{color:#164492}
.specs{display:flex}.specs>div{flex:none;padding:0 46px;border-left:1px solid rgba(245,246,248,.2)}.specs>div:first-child{padding-left:0;border-left:0}
.specs b{display:block;font:600 66px/1 Inter,'Pretendard Variable',sans-serif;letter-spacing:-.035em;color:#F5F6F8;white-space:nowrap}.specs span{display:block;margin-top:16px;font-size:26px;color:rgba(245,246,248,.72);white-space:nowrap}
.shadeB{position:absolute;left:0;right:0;bottom:0;height:820px;background:linear-gradient(0deg,rgba(5,7,11,.95) 0%,rgba(5,7,11,.82) 45%,rgba(5,7,11,0) 100%)}
.hubl svg{width:100%;height:auto;display:block}.hubl svg *{fill:#fff!important}.lg{left:80px;top:80px;width:190px}.lg svg{width:100%;height:auto;display:block}body:not(.lt) .lg svg *{fill:#fff!important}
.pno{right:80px;top:92px;font:500 24px Inter,sans-serif;letter-spacing:.06em;color:rgba(245,246,248,.55)}
.lab{font:500 26px Inter,'Pretendard Variable',sans-serif;color:rgba(245,246,248,.72);letter-spacing:.01em}
.ttl{font-weight:500;letter-spacing:-.03em;line-height:1.16;color:#F5F6F8}
.sub{font-size:30px;line-height:1.55;color:rgba(245,246,248,.62)}
.rule{height:2px;width:56px;background:#2B64A6;margin-top:30px}
.rows{width:560px}.rows div{display:grid;grid-template-columns:var(--kw,220px) 1fr;padding:20px 0;border-bottom:1px solid rgba(245,246,248,.14);font-size:27px}.rows span{color:rgba(245,246,248,.55)}
.huge{font:600 300px/.86 Inter,sans-serif;letter-spacing:-.055em;background:linear-gradient(180deg,#FFFFFF 0%,#C3CFE0 55%,#7D91B0 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.list div{display:flex;justify-content:space-between;width:420px;padding:16px 0;border-bottom:1px solid rgba(245,246,248,.14);font-size:27px}.list span{font:500 21px Inter,sans-serif;color:rgba(245,246,248,.45);padding-top:5px}
.steps div{display:flex;align-items:center;gap:22px;width:430px;padding:20px 0;border-bottom:1px solid rgba(245,246,248,.12);font-size:30px}
.ck{width:34px;height:34px;border-radius:6px;background:#2B64A6;display:grid;place-items:center;flex:none}
.ck svg{width:20px;height:20px}
.cols{display:grid;grid-template-columns:1fr 1fr;width:920px}.cols>div{padding-right:40px}.cols>div+div{border-left:1px solid rgba(245,246,248,.18);padding:0 0 0 44px}
.cols h4{font:600 34px Inter,sans-serif;margin-bottom:22px;letter-spacing:-.01em}.cols p{display:flex;gap:16px;align-items:center;font-size:26px;padding:12px 0;color:rgba(245,246,248,.85)}
.sum>div{display:grid;grid-template-columns:150px 1fr;padding:34px 0;border-bottom:1px solid rgba(245,246,248,.12)}
.sum em{font:300 84px/1 Inter,sans-serif;color:#2B64A6;font-style:normal;letter-spacing:-.03em}.sum b{display:block;font-size:34px;font-weight:500;margin-top:6px}.sum span{display:block;font-size:24px;color:rgba(245,246,248,.55);margin-top:8px}
.nx{margin-top:60px;display:flex;align-items:center;gap:18px;font-size:27px;color:rgba(245,246,248,.78)}.nx i{display:block;width:60px;height:2px;background:#2B64A6}
.tb{width:920px}.th,.tr{display:grid;grid-template-columns:290px 1fr 1fr 1fr;align-items:baseline}
.th{padding-bottom:18px;border-bottom:1px solid rgba(245,246,248,.3);font-size:22px;color:rgba(245,246,248,.5)}
.tr{padding:30px 0;border-bottom:1px solid rgba(245,246,248,.12);font-size:28px}.tr b{font-size:40px;font-weight:600;letter-spacing:-.02em}.tr span{color:rgba(245,246,248,.88)}
.acs{display:grid;grid-template-columns:1fr 1fr;gap:20px;width:920px}
.ac{height:350px;padding:34px 36px;border-radius:26px;background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.025));border:1px solid rgba(255,255,255,.13);backdrop-filter:blur(14px)}
.ac>i{display:block;font:500 18px Inter,sans-serif;letter-spacing:.16em;color:#7f9cc6;font-style:normal}
.ac>b{display:block;font-size:38px;font-weight:600;letter-spacing:-.02em;margin-top:8px}
.ac .num{font-size:66px;font-weight:500;letter-spacing:-.04em;margin:18px 0 14px;line-height:1}.ac .num small{font-size:24px;font-weight:500;margin-left:8px;color:rgba(245,246,248,.6);letter-spacing:0}
.ac p{display:flex;gap:14px;align-items:center;font-size:24px;padding:7px 0;color:rgba(245,246,248,.82)}
.chip{display:flex;align-items:center;gap:20px;padding:20px 30px 20px 20px;border-radius:24px;background:linear-gradient(150deg,rgba(255,255,255,.12),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(18px);box-shadow:0 20px 50px rgba(0,0,0,.45);z-index:3}
.chip>i{width:64px;height:64px;border-radius:16px;background:linear-gradient(145deg,#1B4CA6,#0E2A5E);display:grid;place-items:center;font:600 18px Inter,sans-serif;font-style:normal;letter-spacing:.02em;color:#fff}
.chip b{display:block;font-size:28px;font-weight:600;letter-spacing:-.01em}.chip span{display:block;font-size:22px;color:rgba(245,246,248,.6);margin-top:4px}
.tag{display:flex;align-items:baseline;gap:16px;transform-origin:0 50%;text-shadow:0 2px 12px rgba(0,0,0,.6)}.tag b{font-size:36px;font-weight:500;letter-spacing:.01em;color:#E4E9F1}.tag span{font-size:24px;color:rgba(238,242,248,.62)}
.acs.tight .ac{height:328px;padding:28px 34px}.acs.tight .ac .num{font-size:58px;margin:12px 0 10px}
.dash{display:block;width:22px;height:2px;background:#2B64A6;flex:none}
.risk{left:80px;bottom:58px;font-size:20px;color:rgba(245,246,248,.42)}.rb{left:0;right:0;bottom:0;height:240px;background:linear-gradient(0deg,rgba(5,7,11,.92),rgba(5,7,11,0))}
/* 라이트 테마 '마켓 노트' (2026-11-26 · 브랜드 가이드 라이트 무드: Mist #F7FAFB · Ink #07181C · Slate #657B7E · Main #164492) */
body.lt{background:#F7FAFB;color:#07181C}
.lt .shade{background:linear-gradient(180deg,rgba(247,250,251,.95) 0%,rgba(247,250,251,.7) 55%,rgba(247,250,251,0) 100%)}
.lt .shadeL{background:linear-gradient(90deg,rgba(247,250,251,.96) 0%,rgba(247,250,251,.85) 45%,rgba(247,250,251,.4) 75%,rgba(247,250,251,0) 100%)}
.lt .rb{background:linear-gradient(0deg,rgba(247,250,251,.95),rgba(247,250,251,0))}
.lt .pno{color:#8A9B9E}
.lt .lab{display:inline-flex;align-items:center;gap:12px;padding:11px 22px 11px 18px;border-radius:100px;background:#fff;border:1px solid #DCE3F2;color:#164492;font-weight:600;font-size:22px;letter-spacing:.02em}
.lt .lab::before{content:'';width:9px;height:9px;border-radius:50%;background:#164492;box-shadow:0 0 0 4px rgba(22,68,146,.14)}
.lt .ttl{color:#07181C;font-weight:600}.lt .sub{color:#657B7E}.lt .rule{background:#164492}
.lt .rows div{border-bottom-color:rgba(7,24,28,.1)}.lt .rows span{color:#657B7E}.lt .rows b{color:#07181C}
.lt .huge{background:none;-webkit-background-clip:border-box;background-clip:border-box;color:#164492}
.lt .list div{border-bottom-color:rgba(7,24,28,.1)}.lt .list span{color:#657B7E}
.lt .sum>div{border-bottom-color:rgba(7,24,28,.1)}.lt .sum em{color:#164492;font-weight:400}.lt .sum span{color:#657B7E}
.lt .risk{color:#8A9B9E}
.mc{width:920px;height:150px;display:flex;align-items:center;gap:30px;padding:0 36px;border-radius:26px;background:#fff;border:1.5px solid #E6EAEE;box-shadow:0 10px 30px rgba(7,24,28,.05)}
.mchip{flex:none;min-width:150px;text-align:center;padding:12px 18px;border-radius:14px;background:#E8EBFB;color:#164492;font:600 25px 'Wanted Sans Variable',Inter,sans-serif}
.mc b{display:block;font-size:34px;font-weight:700;color:#07181C;letter-spacing:-.02em}.mc span{display:block;font-size:24px;color:#657B7E;margin-top:6px}
.mrow{display:flex;gap:22px;align-items:flex-start;padding:22px 0;border-top:1px solid rgba(7,24,28,.1)}.mrow i{flex:none;width:12px;height:12px;border-radius:50%;background:#164492;margin-top:14px}
.mrow b{display:block;font-size:32px;font-weight:700;color:#07181C}.mrow span{display:block;font-size:25px;color:#657B7E;margin-top:6px;white-space:pre-line}
body.lt{font-family:'Wanted Sans Variable','Wanted Sans','Pretendard Variable',Pretendard,sans-serif}.lt .nx{color:#657B7E}.lt .nx i{background:#164492}
</style>`;
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

const shell = (r, i, p, inner, shadeKind) => `<!doctype html><html lang="ko"><head><meta charset="utf-8">${CSS}</head><body class="${r.theme === 'light' ? 'lt' : ''}${r.uniform ? ' u' : ''}${r.noRule ? ' nr' : ''}">
  ${p.scene ? `<img class="scene" src="${esc(src(p.scene))}" alt=""${p.shift || p.filter ? ` style="${p.shift ? `transform-origin:100% 100%;transform:${esc(p.shift)}` : ''}${p.fade ? ';-webkit-mask-image:radial-gradient(ellipse 37% 34% at 63% 62%,#000 35%,rgba(0,0,0,.6) 65%,transparent 100%)' : ''}${p.filter ? `;filter:${esc(p.filter)}` : ''}${p.mask ? `;-webkit-mask-image:${esc(p.mask)}${p.maskC ? ';-webkit-mask-composite:source-in;mask-composite:intersect' : ''}` : ''}"` : ''}>` : ''}
  ${shadeKind === 'none' ? '' : `<div class="${shadeKind === 'left' ? 'shadeL' : shadeKind === 'bottom' ? 'shadeB' : 'shade'}"></div>`}
  <div class="a lg">${r.theme === 'light' ? LOGO_C : LOGO}</div><div class="a pno">${String(i + 1).padStart(2, '0')} / ${String(r.pages.length).padStart(2, '0')}</div>
  ${inner}
  ${p.risk || i === 0 || i === r.pages.length - 1 ? `<div class="a rb"></div><div class="a risk"${r.riskfs ? ` style="right:80px;font-size:${r.riskfs}px;line-height:1.45;color:rgba(245,246,248,${r.riska || .6})"` : ''}>${r.riskfs ? br(r.risk || RISK) : esc(r.risk || RISK)}</div>` : ''}
  <script>window.addEventListener('load',()=>document.fonts.ready.then(()=>{document.body.dataset.ready='1'}))</script></body></html>`;

// 공통 머리 (라벨 · 제목 · 소개) · 새 배치들이 같이 씀 (2026-11-30)
const hdr = p => `<div class="a" style="left:80px;top:220px;width:920px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}<div class="ttl" style="font-size:${p.tsize || 72}px;margin-top:22px">${br(p.title)}</div>${p.sub ? `<div class="sub" style="margin-top:22px">${br(p.sub)}</div>` : ''}</div>`;
const T = {
  // 1 표지: 위쪽 제목 · 아래쪽은 장면 주인공
  // p.pos='bottom' → 제목을 왼쪽 아래로 · p.chips=[[큰 글자, 작은 글자]] → 왼쪽 위에 떠 있는 유리 카드 (가격 숫자 넣지 않기)
  cover: p => `${(p.chips || []).slice(0, 3).map((c, k) => `<div class="a chip" style="left:${p.pos === 'bottom' ? 240 + k * 110 : 200 + k * 110}px;top:${p.pos === 'bottom' ? 250 + k * 140 : 760 + k * 140}px"><i class="en">${esc(c[2] || c[0].slice(0, 3))}</i><div><b class="en">${esc(c[0])}</b><span>${esc(c[1] || '')}</span></div></div>`).join('')}
  <div class="a" style="left:80px;${p.pos === 'bottom' ? 'bottom:150px' : `top:${p.ttop || 250}px`};width:${p.tw || (p.pos === 'bottom' ? 600 : 920)}px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    <div class="ttl" style="font-size:${p.tsize || (p.pos === 'bottom' || p.chips ? 70 : 84)}px;margin-top:22px${p.tbold ? ';font-weight:600;line-height:1.1' : ''}">${br(p.title)}</div><div class="rule"></div>
    ${p.sub ? `<div class="sub" style="margin-top:30px${p.subHi ? ';color:rgba(245,246,248,.86)' : ''}">${br(p.sub)}</div>` : ''}${p.next ? `<div class="nx">${esc(p.next)}<i></i></div>` : ''}</div>
  ${p.cgrid ? `<div class="a" style="left:0;right:0;bottom:0;height:${p.cgH || 640}px;background:linear-gradient(0deg,rgba(5,7,11,.97) 0%,rgba(5,7,11,.88) 55%,rgba(5,7,11,0) 100%)"></div>
  ${p.cgTitle ? `<div class="a" style="left:80px;bottom:${(p.cgBottom || 130) + (p.cgTitleGap || Math.ceil(p.cgrid.length / 3) * 124 + 26)}px;font-size:24px;font-weight:600;color:#8DC0DD">${esc(p.cgTitle)}</div>` : ''}
  ${p.cstyle === 'list2' ? `<div class="a" style="left:80px;bottom:${p.cgBottom || 130}px;width:920px;display:grid;grid-template-columns:1fr 1fr;column-gap:60px">${p.cgrid.map((c, k) => `<div style="display:flex;align-items:baseline;justify-content:space-between;padding:15px 0;border-top:1px solid rgba(242,244,247,.14)"><span style="display:flex;align-items:baseline;gap:16px"><em class="en" style="font-style:normal;font-size:18px;color:#8DC0DD">${String(k + 1).padStart(2, '0')}</em><b class="en" style="font-size:27px;font-weight:600">${esc(c[0])}</b></span><span style="font-size:21px;color:rgba(242,244,247,.55)">${esc(c[1] || '')}</span></div>`).join('')}</div>`
  : p.cstyle === 'tape' ? `<div class="a" style="left:80px;bottom:${p.cgBottom || 130}px;width:1000px;overflow:hidden">${[0, 1, 2].map(r => `<div class="en" style="white-space:nowrap;font-size:56px;font-weight:600;letter-spacing:-.02em;line-height:1.3;color:rgba(242,244,247,${[1, .55, .28][r]})">${p.cgrid.slice(r * 3, r * 3 + 3).map(c => esc(c[0].replace('USD', ''))).join('<span style="color:#2B64A6;margin:0 22px">/</span>')}</div>`).join('')}</div>`
  : p.cstyle === 'panel' ? `<div class="a" style="left:80px;bottom:${p.cgBottom || 130}px;width:920px;padding:34px 40px;border-radius:28px;background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(16px);display:grid;grid-template-columns:repeat(3,1fr);row-gap:26px">${p.cgrid.map(c => `<div><b class="en" style="display:block;font-size:30px;font-weight:600">${esc(c[0])}</b><span style="display:block;margin-top:4px;font-size:20px;color:rgba(242,244,247,.55)">${esc(c[1] || '')}</span></div>`).join('')}</div>`
  : p.cstyle === 'count' ? `<div class="a" style="left:80px;bottom:${p.cgBottom || 130}px;width:920px;display:flex;align-items:flex-end;gap:56px"><div style="flex:none"><div class="huge" style="font-size:240px">9</div><div style="margin-top:14px;font-size:24px;color:rgba(242,244,247,.7)">거래 가능 암호화폐</div></div>
    <div class="en" style="flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:18px 10px;padding-bottom:6px">${p.cgrid.map(c => `<b style="font-size:26px;font-weight:600;color:#F2F4F7">${esc(c[0].replace('USD', ''))}</b>`).join('')}</div></div>`
  : p.chips2 ? `<div class="a" style="left:80px;bottom:${p.cgBottom || 130}px;width:920px;display:flex;flex-wrap:wrap;gap:16px 14px">${p.cgrid.map(c => `<div style="display:flex;align-items:baseline;gap:12px;padding:18px 26px;border-radius:100px;background:rgba(255,255,255,.06);border:1px solid rgba(242,244,247,.2)"><b class="en" style="font-size:28px;font-weight:600;color:#fff">${esc(c[0])}</b><span style="font-size:21px;color:rgba(242,244,247,.55)">${esc(c[1] || '')}</span></div>`).join('')}</div>`
  : `<div class="a codes hic" style="left:80px;bottom:${p.cgBottom || 130}px;width:920px;grid-template-columns:repeat(3,minmax(0,1fr))">${p.cgrid.map(c => `<div><b>${esc(c[0])}</b><span>${esc(c[1] || '')}</span></div>`).join('')}</div>`}` : ''}
  ${p.mrows ? `${p.mTop ? '' : `<div class="a" style="left:0;right:0;bottom:0;height:620px;background:linear-gradient(0deg,rgba(5,7,11,.96) 0%,rgba(5,7,11,.85) 50%,rgba(5,7,11,0) 100%)"></div>`}
  <div class="a" style="left:80px;${p.mTop ? `top:${p.mTop}px` : `bottom:${p.mBottom || 130}px`};width:${p.mW || 600}px">${p.mrows.map(m => `<div style="display:flex;align-items:center;gap:22px;padding:22px 0;border-top:1px solid rgba(242,244,247,.16)"><i style="flex:none;width:14px;height:14px;border-radius:50%;background:${esc(m[3] || '#8DC0DD')}"></i><b style="font-size:32px;font-weight:600">${esc(m[0])}</b><span class="en" style="font-size:20px;letter-spacing:.1em;text-transform:uppercase;color:rgba(242,244,247,.45)">${esc(m[1])}</span><span style="margin-left:auto;font-size:24px;color:rgba(242,244,247,.7)">${esc(m[2])}</span></div>`).join('')}</div>` : ''}
  ${p.specs ? `<div class="a" style="left:0;right:0;bottom:0;height:${p.specsShadeH || 460}px;background:linear-gradient(0deg,rgba(5,7,11,${p.specsShadeA || .92}) 0%,rgba(5,7,11,${p.specsShadeA ? .85 : .7}) 50%,rgba(5,7,11,0) 100%)"></div>
  <div class="a specs" style="left:80px;right:80px;bottom:${p.specsBottom || 140}px">${p.specs.slice(0, 3).map(s => `<div${p.specsW ? ` style="width:${p.specsW}px;flex:none"` : ''}><b>${esc(s[0])}</b><span>${esc(s[1] || '')}</span></div>`).join('')}</div>` : ''}`,
  // specs = 테두리 없는 숫자 줄 [[큰 값, 설명]] 3개 (2026-11-30 사용자: 넘버링·계단식 카드 대신 수치 중심) · subHi = 소개 문장 밝게
  // 2 정보 표: 라벨 · 제목 · 얇은 정보 줄
  // p.pos='bottom' → 글자 덩어리를 아래로 (장면이 위쪽 · 2026-11-30 사용자: 장마다 같은 구성은 별로)
  info: p => `<div class="a" style="left:80px;${p.pos === 'bottom' ? 'bottom:130px' : `top:${p.ttop || 250}px`}${p.kw ? `;--kw:${p.kw}px` : ''}">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    <div class="ttl" style="font-size:${p.tsize || 76}px;margin-top:22px">${br(p.title)}</div>
    ${p.groups ? p.groups.map(g => `<div class="grp"><h5>${esc(g.h)}</h5><div class="rows">${(g.rows || []).map(x => `<div><span>${esc(x[0])}</span><b style="font-weight:500">${br(x[1])}</b></div>`).join('')}</div></div>`).join('')
      : `<div class="rows" style="margin-top:56px">${(p.rows || []).map(x => `<div><span>${esc(x[0])}</span><b style="font-weight:500">${br(x[1])}</b></div>`).join('')}</div>`}
    ${p.ctaQ ? `<div style="margin-top:70px;font-size:38px;font-weight:600;line-height:1.35;letter-spacing:-.02em;color:#F2F4F7">${br(p.ctaQ)}</div>` : ''}
    ${p.next ? `<div class="nx"${p.ctaQ ? ' style="margin-top:26px"' : ''}>${esc(p.next)}<i></i></div>` : ''}
    ${p.cta ? `<div style="display:inline-flex;align-items:center;gap:18px;margin-top:64px;padding:22px 34px 22px 38px;border-radius:100px;background:#F2F4F7;color:#05070B;font-size:28px;font-weight:600;letter-spacing:-.01em">${esc(p.cta)}<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#164492" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>${p.ctaSub ? `<div style="margin-top:20px;font-size:23px;color:rgba(242,244,247,.6)">${esc(p.ctaSub)}</div>` : ''}` : ''}</div>`,
  // groups =소제목으로 나눈 정보 묶음 [{ h:'암호화폐', rows:[[항목, 값]] }] (2026-11-30)
  // 3 큰 숫자: 은빛 숫자 · 제목 · 목록 (장면은 오른쪽)
  number: p => `${p.label ? `<div class="a lab" style="left:80px;top:200px">${esc(p.label)}</div>` : ''}<div class="a" style="left:66px;top:${p.label ? 250 : 220}px"><div class="huge"${p.numSize ? ` style="font-size:${p.numSize}px"` : ''}>${esc(p.num)}</div></div>
    <div class="a" style="left:80px;top:${p.ttop || (p.label ? 545 : 500)}px"><div class="ttl" style="font-size:72px">${br(p.title)}</div>${p.sub ? `<div class="sub" style="margin-top:22px">${br(p.sub)}</div>` : ''}</div>
    ${p.tags ? p.tags.map(t => `<div class="a tag" style="left:${t.x}px;top:${t.y}px;transform:${esc(t.tf || '')}"><b class="en">${esc(t.t)}</b><span>${esc(t.k || '')}</span></div>`).join('')
      : `<div class="a list" style="left:80px;top:${(p.sub ? 830 : 740) + (p.label ? 45 : 0)}px">${(p.items || []).map(x => `<div>${esc(x[0])}<span>${esc(x[1] || '')}</span></div>`).join('')}</div>`}`,
  // tags = 장면 속 판 위에 얹는 이름표 [{ t:'Currencies', k:'외환', x, y, tf:'rotate(-14deg) skewX(10deg)' }]
  // 4 단계: 체크 목록 (장면 = 오른쪽 휴대폰)
  steps: p => `<div class="a" style="left:80px;top:250px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    <div class="ttl" style="font-size:76px;margin-top:22px">${br(p.title)}</div>
    <div class="steps" style="margin-top:56px">${(p.items || []).map(x => `<div><span class="ck">${CHECK}</span>${esc(x)}</div>`).join('')}</div></div>`,
  // 5 비교: 큰 영문 두 단어 · 두 칸 비교 (장면 = 아래쪽)
  compare: p => `<div class="a" style="left:80px;top:${p.ttop || 250}px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    ${p.title ? `<div class="ttl" style="font-size:76px;margin-top:22px">${br(p.title)}</div>` : `<div class="ttl en" style="font-size:${(p.cols || []).map(c => c.name).join('').length > 12 ? 92 : 118}px;font-weight:600;letter-spacing:-.04em;margin-top:18px">${(p.cols || []).map(c => esc(c.name)).join('<span style="font-weight:300;color:rgba(245,246,248,.4);margin:0 28px">/</span>')}</div>`}
    ${p.sub ? `<div class="sub" style="margin-top:18px">${br(p.sub)}</div>` : ''}
    <div class="cols" style="margin-top:64px">${(p.cols || []).map(c => `<div><h4>${esc(c.name)}</h4>${(c.items || []).map(x => `<p><i class="dash"></i>${esc(x)}</p>`).join('')}</div>`).join('')}</div></div>`,
  // 7 표: 계좌 4종처럼 이름 + 값 3칸 (head = 칸 이름 4개 · rows = [이름, 값, 값, 값] · note = 아래 작은 공통 조건)
  table: p => `<div class="a" style="left:80px;top:250px;width:920px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    <div class="ttl" style="font-size:76px;margin-top:22px">${br(p.title)}</div>
    <div class="tb" style="margin-top:56px">${p.head ? `<div class="th">${p.head.map(h => `<span>${esc(h)}</span>`).join('')}</div>` : ''}
    ${(p.rows || []).map(x => `<div class="tr"><b class="en">${esc(x[0])}</b>${x.slice(1, 4).map(v => `<span>${esc(v)}</span>`).join('')}</div>`).join('')}</div>
    ${p.note ? `<div class="sub" style="font-size:23px;margin-top:28px">${br(p.note)}</div>` : ''}</div>`,
  // 8 계좌 카드: 2×2 카드 (cards = [{ tier, name, num, unit, feats:[2~3] }] · note = 아래 공통 조건)
  accounts: p => `<div class="a" style="left:80px;top:222px;width:920px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    <div class="ttl" style="font-size:64px;margin-top:16px">${br(p.title)}</div></div>
    <div class="a acs${p.title && p.title.includes(String.fromCharCode(10)) ? ' tight' : ''}" style="left:80px;top:${p.title && p.title.includes(String.fromCharCode(10)) ? 470 : 420}px">${(p.cards || []).slice(0, 4).map(c => `<div class="ac">
      <i class="en">${esc(c.tier || '')}</i><b class="en">${esc(c.name)}</b>
      <div class="num en">${esc(c.num || '')}<small>${esc(c.unit || '')}</small></div>
      ${(c.feats || []).slice(0, 3).map(f => `<p><i class="dash"></i>${esc(f)}</p>`).join('')}</div>`).join('')}</div>
    ${p.note ? `<div class="a sub" style="left:80px;bottom:110px;font-size:21px">${esc(p.note)}</div>` : ''}`,
  // ── 시장 카드 (라이트 · 브랜드 가이드 레이아웃: 여백 80 · 로고 190 · 제목 84 · 본문 32 · 왼쪽 정렬 · 2026-11-26) ──
  // mcover: 칩 · 제목(둘째 줄 남색) · 소개 · 아래 둥근 사진 (p.photo)
  mcover: p => `<div class="a" style="left:80px;top:220px;width:920px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    <div class="ttl" style="font-size:84px;margin-top:26px;line-height:1.14">${esc(p.title || '').split('\n').map((l, k, A) => k === A.length - 1 && A.length > 1 ? `<span style="color:#164492">${l}</span>` : l).join('<br>')}</div>
    ${p.sub ? `<div class="sub" style="margin-top:24px;font-size:32px">${br(p.sub)}</div>` : ''}</div>
    ${p.photo ? `<div class="a" style="left:80px;top:${p.sub ? 650 : 560}px;width:920px;bottom:150px;border-radius:32px;overflow:hidden;box-shadow:0 24px 60px rgba(7,24,28,.14)"><img src="${esc(src(p.photo))}" style="width:100%;height:100%;object-fit:cover"></div>` : ''}`,
  // mcards: 흰 정보 카드 (날짜 칩 · 제목 · 설명) · rows=[[칩, 제목, 설명]]
  mcards: p => `<div class="a" style="left:80px;top:220px;width:920px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    <div class="ttl" style="font-size:76px;margin-top:26px">${br(p.title)}</div></div>
    ${(p.rows || []).slice(0, 4).map((x, k) => `<div class="a mc" style="left:80px;top:${540 + k * 176}px"><span class="mchip">${esc(x[0])}</span><div><b>${esc(x[1] || '')}</b>${x[2] ? `<span>${esc(x[2])}</span>` : ''}</div></div>`).join('')}
    ${p.note ? `<div class="a sub" style="left:80px;top:${540 + Math.min((p.rows || []).length, 4) * 176 + 20}px;font-size:24px">${esc(p.note)}</div>` : ''}`,
  // mstat: 큰 남색 숫자 · 설명 · 이유 줄 (사진은 오른쪽 아래 둥근 창)
  mstat: p => `<div class="a" style="left:80px;top:220px;width:920px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    <div class="ttl" style="font-size:64px;margin-top:26px">${br(p.title)}</div></div>
    <div class="a" style="left:70px;top:430px;font:600 230px/1 'Wanted Sans Variable',Inter,sans-serif;letter-spacing:-.05em;color:#164492">${esc(p.num || '')}</div>
    ${p.sub ? `<div class="a sub" style="left:80px;top:680px;width:920px;font-size:30px">${br(p.sub)}</div>` : ''}
    <div class="a" style="left:80px;top:${p.sub ? 830 : 760}px;width:920px">${(p.items || []).slice(0, 3).map(x => `<div class="mrow"><i></i><div><b>${esc(x[0])}</b><span>${esc(x[1] || '')}</span></div></div>`).join('')}</div>`,
  // mintro: 마지막 장 Orbis 소개 (라이트 · 회사 사실 기준 · 숫자 4칸 + 이유 4줄)
  mintro: p => `<div class="a" style="left:80px;top:230px;width:920px"><div class="lab">${esc(p.label || 'About Orbis')}</div>
    <div class="ttl" style="font-size:64px;margin-top:26px">${br(p.title || '다양한 해외 자산을\n하나의 플랫폼에서')}</div></div>
    <div class="a" style="left:80px;top:500px;width:920px;display:grid;grid-template-columns:repeat(4,1fr);border-top:1.5px solid rgba(7,24,28,.12);border-bottom:1.5px solid rgba(7,24,28,.12)">${(p.nums || [['80+', '거래 가능 상품'], ['MT4 · MT5', '거래 프로그램'], ['0.0', '스프레드부터'], ['24시간', '연중무휴 상담']]).map((c, k) => `<div style="padding:34px 0;text-align:center;${k ? 'border-left:1.5px solid rgba(7,24,28,.1)' : ''}"><b style="display:block;font:600 ${c[0].length > 5 ? 36 : 48}px 'Wanted Sans Variable',Inter,sans-serif;color:#164492;letter-spacing:-.02em">${esc(c[0])}</b><span style="display:block;margin-top:10px;font-size:22px;color:#657B7E">${esc(c[1])}</span></div>`).join('')}</div>
    <div class="a" style="left:80px;top:740px;width:920px">${(p.rows || [['거래 자산', '외환부터 금 · 지수 · 암호화폐까지 한 계좌로'], ['소액 거래', '적은 금액으로도 가볍게 시작'], ['수수료', '거래 수수료 없는 계좌 선택 가능'], ['입출금', '원화 계좌이체 · 암호화폐로 간편하게']]).map(c => `<div class="mc" style="height:96px;margin-bottom:14px"><span class="mchip" style="min-width:140px">${esc(c[0])}</span><div><b style="font-size:28px;font-weight:600">${esc(c[1])}</b></div></div>`).join('')}</div>`,
  // ── 2026-11-30 사용자 "7장이 같은 틀 반복 · 스펙표 같다" → 장마다 다른 배치 ──
  // tiles: 2×2 타일 (그림 + 이름 + 한 줄) · tiles=[[이름, 설명, 그림]]
  tiles: p => `${hdr(p)}<div class="a tiles" style="left:80px;top:${p.sub ? 600 : 520}px;width:920px">${(p.tiles || []).slice(0, 4).map(t => `<div><img src="${esc(src(t[2]))}" alt=""><b>${esc(t[0])}</b><span>${esc(t[1] || '')}</span></div>`).join('')}</div>`,
  // chips: 통화쌍처럼 짧은 이름 여러 개 (2열 · 선만) · chips=[[큰 글자, 작은 글자]]
  chips: p => `${hdr(p)}<div class="a chips2" style="left:80px;top:${p.sub ? 610 : 530}px;width:920px">${(p.chips || []).slice(0, 8).map(c => `<div><b>${esc(c[0])}</b><span>${esc(c[1] || '')}</span></div>`).join('')}</div>`,
  // trio: 큰 숫자 + 세 칸 (그림 · 이름 · 개수 · 설명) · cols=[[이름, 개수, 설명, 그림]]
  trio: p => `${p.label ? `<div class="a lab" style="left:80px;top:200px">${esc(p.label)}</div>` : ''}<div class="a" style="left:66px;top:245px"><div class="huge" style="font-size:240px">${esc(p.num || '')}</div></div>
    <div class="a" style="left:330px;top:300px;width:670px"><div class="ttl" style="font-size:72px">${br(p.title)}</div>${p.sub ? `<div class="sub" style="margin-top:18px">${br(p.sub)}</div>` : ''}</div>
    <div class="a trio3" style="left:80px;top:610px;width:920px">${(p.cols || []).slice(0, 3).map(c => `<div><img src="${esc(src(c[3]))}" alt=""><b>${esc(c[0])} <em>${esc(c[1] || '')}</em></b><span>${esc(c[2] || '')}</span></div>`).join('')}</div>`,
  // basket: 지수 = 여러 종목을 담은 바구니 (평면 도식 · 장식 없이 선과 원만)
  basket: p => `${hdr(p)}<svg class="a" style="left:80px;top:${p.sub ? 620 : 560}px" width="920" height="400" viewBox="0 0 920 400">
      ${Array.from({ length: 9 }, (_, i) => { const x = (i % 3) * 96, y = 40 + Math.floor(i / 3) * 96; return `<rect x="${x}" y="${y}" width="76" height="76" rx="14" fill="rgba(242,244,247,.06)" stroke="rgba(242,244,247,.32)"/><path d="M${x + 76} ${y + 38} C 450 ${y + 38}, 470 200, 600 200" fill="none" stroke="rgba(43,100,166,.55)" stroke-width="2"/>`; }).join('')}
      <circle cx="740" cy="200" r="150" fill="rgba(43,100,166,.14)" stroke="#2B64A6" stroke-width="3"/>
      <text x="740" y="218" text-anchor="middle" font-size="56" font-weight="600" fill="#F2F4F7" font-family="Pretendard Variable, sans-serif">${esc(p.big || '지수')}</text>
      <text x="134" y="372" text-anchor="middle" font-size="26" fill="rgba(242,244,247,.6)" font-family="Pretendard Variable, sans-serif">${esc(p.left || '개별 종목')}</text>
      <text x="740" y="392" text-anchor="middle" font-size="26" fill="rgba(242,244,247,.6)" font-family="Pretendard Variable, sans-serif">${esc(p.right || '시장 전체의 흐름')}</text></svg>
    ${(p.rows || []).length ? `<div class="a rows" style="left:80px;top:${p.sub ? 1060 : 1000}px;width:920px">${p.rows.map(x => `<div><span>${esc(x[0])}</span><b style="font-weight:500">${br(x[1])}</b></div>`).join('')}</div>` : ''}`,
  // split: 좌우 2단 (지금 가능 / 출시 예정) · cols=[{ tag, name, desc, img, soon }]
  split: p => `${hdr(p)}<div class="a split2" style="left:80px;top:${p.sub ? 600 : 520}px;width:920px">${(p.cols || []).slice(0, 2).map(c => `<div class="${c.soon ? 'soon' : ''}">${c.img ? `<img src="${esc(src(c.img))}" alt="">` : `<i class="ph">${esc(c.ph || 'Coming soon')}</i>`}<em>${esc(c.tag || '')}</em><b>${esc(c.name || '')}</b><span>${esc(c.desc || '')}</span></div>`).join('')}</div>
    ${p.next ? `<div class="a nx" style="left:80px;bottom:150px;margin:0">${esc(p.next)}<i></i></div>` : ''}`,
  // codes: 종목 코드 격자 (랜딩 페이지 상품 목록 · 2026-11-30) · codes=[[코드, 한글 이름]] · cols(기본 3) · w(기본 920) · 그림은 scene(오른쪽) 또는 art(아래 띠)
  codes: p => `${hdr(p)}<div class="a codes" style="left:80px;top:${p.top || (p.sub ? 600 : 520)}px;width:${p.w || 920}px;grid-template-columns:repeat(${p.cols || 3},minmax(0,1fr))">${(p.codes || []).map(c => `<div><b>${esc(c[0])}</b><span>${esc(c[1] || '')}</span></div>`).join('')}</div>
    ${p.note ? `<div class="a sub" style="left:80px;top:${(p.top || (p.sub ? 600 : 520)) + Math.ceil((p.codes || []).length / (p.cols || 3)) * 104 + 26}px;font-size:22px">${esc(p.note)}</div>` : ''}
    ${p.art ? `<div class="a" style="left:0;right:0;bottom:0;height:${p.artH || 420}px;z-index:-1"><img src="${esc(src(p.art))}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:${p.artPos || '50% 50%'};-webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 50%)"></div>` : ''}`,
  // 6 요약: 큰 번호 세 줄
  summary: p => `${p.art ? `<div class="a" style="left:0;right:0;bottom:0;height:${p.artH || 520}px"><img src="${esc(src(p.art))}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:${p.artPos || '50% 40%'};-webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 45%)"></div>` : ''}<div class="a" style="left:80px;top:250px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
    <div class="ttl" style="font-size:76px;margin-top:22px">${br(p.title)}</div>${p.sub ? `<div class="sub" style="margin-top:22px">${br(p.sub)}</div>` : ''}
    <div class="sum" style="margin-top:${p.sub ? 44 : 50}px;width:${p.sw || 660}px">${(p.items || []).map((x, k) => `<div><em>${String(k + 1).padStart(2, '0')}</em><div><b>${esc(x[0])}</b><span>${esc(x[1] || '')}</span></div></div>`).join('')}</div>
    ${p.next ? `<div class="nx">${esc(p.next)}<i></i></div>` : ''}</div>`,
};
// 3편 계좌 한 장 (2026-12-03): 큰 계좌 이름 · 한 줄 설명 · 숫자 3줄 (왼쪽) · 카드 이미지는 scene(오른쪽)
// p.name · p.tag(한 줄) · p.stats=[[값, 단위, 이름]] · p.note(아래 작은 줄)
T.acct = p => `<div class="a" style="left:80px;top:${p.ttop || 220}px;width:${p.w || 600}px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
  <div class="huge en" style="font-size:${p.nameSize || 128}px;margin-top:18px;line-height:1">${esc(p.name)}</div>
  ${p.tag ? `<div class="ttl" style="font-size:${p.tsize || 44}px;margin-top:30px;line-height:1.3">${br(p.tag)}</div>` : ''}
  <div style="margin-top:${p.gap || 64}px">${(p.stats || []).map(s => `<div style="padding:22px 0 20px;border-top:1px solid rgba(245,246,248,.16)"><span style="display:block;font-size:22px;color:rgba(245,246,248,.55)">${esc(s[2] || '')}</span><b class="en" style="display:block;margin-top:6px;font-size:56px;font-weight:600;letter-spacing:-.02em;line-height:1.05">${esc(s[0])}<small style="font-size:26px;font-weight:500;margin-left:10px;color:rgba(245,246,248,.7)">${esc(s[1] || '')}</small></b></div>`).join('')}</div>
  ${p.note ? `<div class="sub" style="margin-top:20px;font-size:23px">${br(p.note)}</div>` : ''}</div>`;
// 3편 계좌 한 장 v2 (2026-12-03 사용자: "제일 강조할 것만 강조"): 이름·한 줄 → 주인공 숫자 하나 크게 → 나머지 조건은 아래 가로 줄
// p.hero=[값, 단위, 설명] · p.minor=[[이름, 값]]
T.acct2 = p => `<div class="a" style="left:${p.tx || 80}px;top:${p.ttop || 220}px;width:640px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}
  <div class="ttl en" style="font-size:${p.nameSize || 96}px;font-weight:600;letter-spacing:-.03em;margin-top:16px;line-height:1">${esc(p.name)}</div>
  ${p.tag ? `<div class="sub" style="margin-top:${p.tg || 22}px;font-size:${p.ts || 30}px;line-height:1.45;color:rgba(245,246,248,.78)">${br(p.tag)}</div>` : ''}</div>
  ${p.spec ? `<div class="a" style="left:${p.tx || 80}px;top:${p.htop || 520}px;width:${p.sw || 620}px;box-sizing:border-box;display:grid;grid-template-columns:repeat(${p.spec.length},1fr);border-radius:26px;background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.025));border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(14px)">${p.spec.map((x, k) => `<div style="padding:${p.sp || '30px 26px'};${k ? 'border-left:1px solid rgba(255,255,255,.1)' : ''}"><span style="display:block;font-size:${p.sl || 21}px;color:${x[3] ? '#8DC0DD' : 'rgba(245,246,248,.5)'}">${esc(x[0])}</span><b class="en" style="display:block;margin-top:12px;font-size:${x[3] ? (p.svHi || 46) : (p.sv || 36)}px;font-weight:600;letter-spacing:-.02em;line-height:1.05;color:${x[3] ? '#FFFFFF' : 'rgba(245,246,248,.78)'}">${esc(x[1])}</b>${x[2] ? `<small style="display:block;margin-top:8px;font-size:19px;color:rgba(245,246,248,.5)">${esc(x[2])}</small>` : ''}</div>`).join('')}</div>` : ''}
  ${p.hero ? `<div class="a" style="left:${(p.tx || 80) - 14}px;top:${p.htop || 600}px;width:760px"><div class="huge" style="font-size:${p.heroSize || 260}px;line-height:.9">${esc(p.hero[0])}<span style="font-size:${p.heroUnit || 60}px;letter-spacing:-.01em;margin-left:14px">${esc(p.hero[1] || '')}</span></div>
  <div style="margin:22px 0 0 14px;font-size:30px;font-weight:600;color:#F2F4F7">${esc(p.hero[2] || '')}</div></div>` : ''}
  ${p.fits ? `<div class="a" style="left:${p.tx || 80}px;top:${p.ftop || 860}px;width:620px">${p.fitsTitle ? `<div style="font-size:${p.ft || 22}px;color:#8DC0DD;margin-bottom:${p.fg || 14}px">${esc(p.fitsTitle)}</div>` : ''}${p.fits.map(f => `<div style="display:flex;align-items:center;gap:16px;padding:${p.fp || 9}px 0;font-size:${p.ff || 27}px;color:#F2F4F7"><i style="flex:none;width:30px;height:30px;border-radius:50%;background:rgba(141,192,221,.18);border:1px solid rgba(141,192,221,.55);display:grid;place-items:center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CFE3F2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>${esc(f)}</div>`).join('')}</div>` : ''}
  ${(p.minor || []).length ? `<div class="a" style="left:${p.tx || 80}px;width:${p.mw || 600}px;bottom:150px;display:grid;grid-template-columns:repeat(${(p.minor || []).length},1fr);border-top:1px solid rgba(245,246,248,.2)">${(p.minor || []).map(m => `<div style="padding-top:22px"><span style="display:block;font-size:22px;color:rgba(245,246,248,.55)">${esc(m[0])}</span><b class="en" style="display:block;margin-top:8px;font-size:34px;font-weight:600">${esc(m[1])}</b></div>`).join('')}</div>` : ''}`;
// 3편 2장 유형 설명 (2026-12-03): blocks=[{ en:'01 — SPREAD BASED', name, desc, accts }] · foot(아래 공통 줄)
T.types = p => `${hdr(p)}<div class="a" style="left:80px;top:${p.top || 560}px;width:920px">${(p.blocks || []).map(b => `<div style="padding:34px 0 32px;border-top:1px solid rgba(245,246,248,.16)">
    <div class="en" style="font-size:19px;letter-spacing:.16em;color:#8DC0DD">${esc(b.en || '')}</div>
    <div style="margin-top:12px;font-size:46px;font-weight:600;letter-spacing:-.02em">${esc(b.name)}</div>
    <div style="margin-top:14px;font-size:27px;line-height:1.5;color:rgba(245,246,248,.72)">${br(b.desc || '')}</div>
    <div class="en" style="margin-top:16px;font-size:25px;font-weight:600;color:#F2F4F7">${esc(b.accts || '')}</div></div>`).join('')}
  ${p.foot ? `<div style="padding-top:26px;border-top:1px solid rgba(245,246,248,.16);font-size:23px;color:rgba(245,246,248,.55)">${esc(p.foot)}</div>` : ''}</div>`;
// 3편 2장 선택 가이드 (2026-12-03 · 다른 브로커 '어떤 계좌가 맞을까' 흐름도 참고): q(맨 위 질문) · paths=[{ when, desc, acct, sub }] · foot
T.guide = p => { const n = (p.paths || []).length, W = 920, cw = (W - (n - 1) * 20) / n, top = p.top || 560, qy = top, py = top + 190;
  return `${hdr(p)}<div class="a" style="left:${80 + W / 2 - 210}px;top:${qy}px;width:420px;padding:22px 0;text-align:center;border-radius:100px;background:rgba(255,255,255,.07);border:1px solid rgba(157,184,232,.45);font-size:30px;font-weight:600">${esc(p.q || '')}</div>
  <svg class="a" style="left:80px;top:${qy + 78}px" width="${W}" height="${py - qy - 78}"><path d="${(p.paths || []).map((_, k) => `M${W / 2} 0 V${(py - qy - 78) / 2} H${k * (cw + 20) + cw / 2} V${py - qy - 78}`).join(' ')}" fill="none" stroke="rgba(157,184,232,.45)" stroke-width="2"/></svg>
  ${(p.paths || []).map((x, k) => `<div class="a" style="left:${80 + k * (cw + 20)}px;top:${py}px;width:${cw}px;height:${p.ph || 380}px;box-sizing:border-box;padding:30px 26px;border-radius:26px;background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.025));border:1px solid rgba(255,255,255,.14);display:flex;flex-direction:column">
    <b style="font-size:${p.wf || 30}px;font-weight:600;line-height:1.3;letter-spacing:-.02em">${br(x.when)}</b>
    <span style="margin-top:16px;font-size:${p.df || 22}px;line-height:1.5;color:rgba(245,246,248,.62)">${br(x.desc || '')}</span>
    <div style="margin-top:auto"><span class="en" style="display:inline-block;padding:12px 20px;border-radius:100px;background:#F2F4F7;color:#05070B;font-size:24px;font-weight:600">${esc(x.acct)}</span>${x.sub ? `<div style="margin-top:12px;font-size:20px;color:rgba(245,246,248,.55)">${esc(x.sub)}</div>` : ''}</div></div>`).join('')}
  ${p.foot ? `<div class="a" style="left:80px;top:${py + (p.ph || 380) + 40}px;width:${W}px;font-size:24px;color:rgba(245,246,248,.7)">${esc(p.foot)}</div>` : ''}`; };
// 3편 7장 비교표 (2026-12-03): cols=[계좌 이름 4] · rows=[[항목, 값1..4, 단위?]] · foot · next · panel=1 → 반투명 유리 판 안에
T.cmp = p => `${hdr(p)}<div class="a" style="left:${p.panel ? 60 : 80}px;top:${p.top || 560}px;width:${p.panel ? 960 : 920}px${p.panel ? ';box-sizing:border-box;padding:30px 20px 26px;border-radius:30px;background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(14px)' : ''}">
  ${p.groups ? `<div style="display:grid;grid-template-columns:200px repeat(${(p.cols || []).length},1fr);column-gap:0;padding-bottom:22px"><span></span>${p.groups.map(g => `<div style="grid-column:span ${g[1]};margin:0 14px;padding-bottom:12px;border-bottom:2px solid rgba(143,176,234,.55);text-align:center;font-size:21px;font-weight:600;color:#8FB0EA;letter-spacing:.02em">${esc(g[0])}${g[2] ? `<span style="font-weight:400;color:rgba(245,246,248,.5);margin-left:10px">${esc(g[2])}</span>` : ''}</div>`).join('')}</div>` : ''}
  <div style="display:grid;grid-template-columns:200px repeat(${(p.cols || []).length},1fr);align-items:end;padding-bottom:18px"><span></span>${(p.cols || []).map((c, k) => `<b class="en" style="font-size:${p.hfs || 27}px;font-weight:600;text-align:center">${p.csub ? `<small style="display:block;margin-bottom:10px;font-size:18px;font-weight:500;letter-spacing:.02em;color:#8DC0DD">${esc(p.csub[k] || '')}</small>` : ''}${esc(c)}</b>`).join('')}</div>
  ${(p.rows || []).map(r => `<div style="display:grid;grid-template-columns:200px repeat(${(p.cols || []).length},1fr);align-items:stretch;border-top:1px solid rgba(245,246,248,.16)"><span style="align-self:center;font-size:${p.lfs || 23}px;color:rgba(245,246,248,.6)">${esc(r[0])}</span>${r.slice(1, 1 + (p.cols || []).length).map((v, k) => `<b class="en" style="display:grid;place-items:center;padding:${p.rp || 26}px 0;font-size:${String(v).length > 6 ? (p.vfsL || 30) : (p.vfs || 38)}px;font-weight:600;letter-spacing:-.02em${p.split && k === p.split ? ';border-left:1px solid rgba(143,176,234,.28)' : ''}">${esc(v)}</b>`).join('')}</div>`).join('')}
  ${p.note ? `<div style="padding-top:18px;border-top:1px solid rgba(245,246,248,.16);font-size:21px;color:rgba(245,246,248,.5)">${esc(p.note)}</div>` : ''}
  ${p.foot ? `<div style="margin-top:44px;font-size:24px;color:rgba(245,246,248,.7)">${esc(p.foot)}</div>` : ''}
  ${p.next ? `<div class="nx" style="margin-top:18px">${esc(p.next)}<i></i></div>` : ''}</div>`;
// 온보딩 마지막 팔로우 장 (2026-12-07 사용자 레퍼: 마켓 카드 end.1 다크와 같은 구성) · 가운데 제목([[강조]]) · sub · 프로필 알약 · 지구 · 아래 로고 · 위 로고·쪽 번호 숨김
T.follow = p => `<style>.flc svg *{fill:#164492!important}.lg,.pno{display:none}.risk{left:0!important;right:0;text-align:center;bottom:150px!important}.rb{display:none}</style>
  <img class="a" src="${esc(src(p.img || 'insta/assets/onb/b6_sup.jpg'))}" alt="" style="left:0;top:0;width:1080px;height:1350px;object-fit:cover;object-position:50% 100%">
  <div class="a" style="inset:0;background:linear-gradient(180deg,rgba(5,7,11,.96) 0%,rgba(5,7,11,.9) 38%,rgba(5,7,11,.35) 62%,rgba(5,7,11,0) 80%)"></div>
  <div class="a" style="left:60px;right:60px;top:${p.top || 330}px;text-align:center"><div class="ttl" style="font-size:${p.size || 84}px;line-height:1.3">${br(p.title)}</div>${p.sub ? `<div class="sub" style="margin-top:40px;font-size:30px;line-height:1.6;color:rgba(245,246,248,.8)">${br(p.sub)}</div>` : ''}</div>
  <div class="a" style="left:120px;right:120px;top:${p.cardTop || 740}px;height:166px;box-sizing:border-box;border-radius:999px;display:flex;align-items:center;gap:32px;padding:0 26px;background:rgba(255,255,255,.08);border:1.5px solid rgba(255,255,255,.3);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)">
    <div style="width:112px;height:112px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none"><div class="flc" style="width:82px">${LOGO_C.replace('<svg', '<svg style="width:82px;height:auto;display:block"')}</div></div>
    <div style="flex:1"><div class="en" style="font-size:36px;font-weight:700;letter-spacing:-.01em;color:#F2F4F7">@orbis_securities</div><div style="font-size:26px;margin-top:6px;color:rgba(242,244,247,.75)">오르비스 시큐리티즈</div></div>
    <div style="width:84px;height:84px;margin-right:12px;border-radius:50%;border:1.5px solid rgba(255,255,255,.4);color:#fff;display:grid;place-items:center;flex:none"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></div></div>
  <div class="a" style="left:0;right:0;bottom:64px;display:flex;justify-content:center"><div style="width:150px">${LOGO.replace('<svg', '<svg style="width:150px;height:auto;display:block"').replace(/fill="[^"]*"/g, 'fill="#fff"')}</div></div>`;
// 3편 2장 v2 (2026-12-07 사용자: 여백·양식 개선): 갈래 그림 대신 가로 줄 4개 · rows=[{ when, desc, acct, sub }] · 왼쪽 상황 → 오른쪽 계좌
T.guide2 = p => `${hdr(p)}<div class="a" style="left:80px;top:${p.top || 540}px;width:920px">${(p.paths || []).map((x, k) => `<div style="display:flex;align-items:center;gap:24px;height:${p.rh || 138}px;box-sizing:border-box;padding:0 36px;margin-top:${k ? (p.rg || 16) : 0}px;border-radius:24px;background:linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.13)">
    <em class="en" style="flex:none;width:46px;font-style:normal;font-size:22px;font-weight:600;color:#8FB0EA">${String(k + 1).padStart(2, '0')}</em>
    <div style="flex:1;min-width:0"><b style="display:block;font-size:${p.wf || 32}px;font-weight:600;letter-spacing:-.02em">${esc(x.when)}</b><span style="display:block;margin-top:8px;font-size:${p.df || 23}px;color:rgba(245,246,248,.6)">${esc(x.desc || '')}</span></div>
    <svg style="flex:none" width="40" height="14" viewBox="0 0 40 14" fill="none" stroke="#8FB0EA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h36M31 1.5L37.5 7 31 12.5"/></svg>
    <div style="flex:none;width:${p.aw || 210}px;text-align:right"><b class="en" style="display:block;font-size:${p.af || 36}px;font-weight:600;letter-spacing:-.02em">${esc(x.acct)}</b>${x.sub ? `<span style="display:block;margin-top:6px;font-size:20px;color:rgba(245,246,248,.55)">${esc(x.sub)}</span>` : ''}</div></div>`).join('')}
  ${p.foot ? `<div style="margin-top:34px;font-size:24px;color:rgba(245,246,248,.7)">${esc(p.foot)}</div>` : ''}</div>`;
// 온보딩 마무리 CTA (2026-12-07 · 마켓 팔로우 장은 방향만 참고, 온보딩 틀 유지): 제목([[강조]]) · sub · 칩 줄 chips=[[이름, 작은 글]] · 팔로우 줄(@계정 + 문구 + 가는 선) · next · 바탕은 scene(지구 수평선)
T.endcta = p => `${hdr(p)}
  ${(p.chips || []).length ? `<div class="a" style="left:80px;top:${p.ctop || 600}px;width:920px;display:grid;grid-template-columns:repeat(${p.chips.length},1fr);gap:14px">${p.chips.map(c => `<div style="padding:22px 22px 20px;border-radius:22px;background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.025));border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(12px)"><b class="en" style="display:block;font-size:27px;font-weight:600;letter-spacing:-.01em">${esc(c[0])}</b><span style="display:block;margin-top:8px;font-size:20px;color:rgba(245,246,248,.55)">${esc(c[1] || '')}</span></div>`).join('')}</div>` : ''}
  <div class="a" style="left:80px;top:${p.ftop || 770}px;width:${p.fw || 560}px">${p.nlabel ? `<div style="font-size:22px;font-weight:600;color:#8FB0EA">${esc(p.nlabel)}</div>` : ''}
    ${p.q ? `<div style="display:flex;align-items:center;gap:22px;margin-top:14px"><b style="flex:none;font-size:${p.qf || 32}px;font-weight:600;letter-spacing:-.02em">${esc(p.q)}</b><i style="flex:1;height:1.5px;background:linear-gradient(90deg,#8FB0EA,rgba(143,176,234,0))"></i></div>` : ''}
    <div class="en" style="margin-top:${p.q ? 26 : 0}px;font-size:${p.hf || 24}px;color:rgba(245,246,248,.6)">@orbis_securities</div></div>`;
// 3편 7장 v4 (2026-12-07): 항목 이름은 왼쪽에 한 번만 · 계좌는 세로 카드 열 · 같은 항목은 같은 높이로 줄 맞춤 (요금제 비교표 꼴)
T.cmp3 = p => { const L = p.lw || 150, n = (p.accts || []).length, H = p.rh || 150, HH = p.hh || 110;
  return `${hdr(p)}${p.glow ? `<div class="a" style="left:-100px;right:-100px;top:${(p.top || 520) - 120}px;height:${HH + H * (p.labels || []).length + 240}px;background:radial-gradient(50% 45% at 62% 45%,rgba(160,178,210,.13),rgba(160,178,210,0) 100%)"></div>` : ''}<div class="a" style="left:80px;top:${p.top || 520}px;width:920px;display:grid;grid-template-columns:${L}px repeat(${n},1fr);column-gap:${p.gap || 12}px">
  <div style="padding-top:${HH}px">${(p.labels || []).map((l, k) => `<div style="height:${H}px;display:flex;align-items:center;font-size:${p.lfs || 22}px;line-height:1.35;color:rgba(245,246,248,${p.la || .6})${p.lr ? `;justify-content:flex-end;text-align:right;padding-right:6px;${k ? 'border-top:1px solid rgba(245,246,248,.08)' : ''}` : ''}">${br(l)}</div>`).join('')}</div>
  ${(p.accts || []).map((a, ai) => `<div style="position:relative;border-radius:24px;background:${p.hi === ai ? (p.hiSoft ? 'linear-gradient(180deg,rgba(22,68,146,.24),rgba(22,68,146,.09) 40%,rgba(22,68,146,.045))' : 'linear-gradient(180deg,rgba(22,68,146,.42),rgba(22,68,146,.16) 40%,rgba(22,68,146,.08))') : 'linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.03) 35%,rgba(255,255,255,.015))'};border:1px solid ${p.hi === ai ? 'rgba(127,151,196,.45)' : 'rgba(255,255,255,.12)'};overflow:hidden${p.glow ? ';box-shadow:0 30px 70px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.28)' : ''}">
    ${p.glow ? '<i style="position:absolute;left:18%;right:18%;top:0;height:1px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.75),rgba(255,255,255,0))"></i>' : ''}
    <div style="height:${HH}px;display:flex;align-items:center;justify-content:center;border-bottom:1px solid rgba(245,246,248,.14)"><b class="en" style="font-size:${p.nf || 28}px;font-weight:600;letter-spacing:-.02em">${esc(a.name)}</b></div>
    ${(a.vals || []).map((v, k) => `<div style="height:${H}px;display:flex;flex-direction:column;align-items:center;justify-content:center;${k ? 'border-top:1px solid rgba(245,246,248,.08)' : ''}"><b class="en" style="font-size:${(p.rowfit ? Math.max(...p.accts.map(x => String((x.vals[k] || [''])[0]).length)) : String(v[0]).length) > 5 ? (p.vfsL || 34) : (p.vfs || 46)}px;font-weight:600;letter-spacing:-.02em;line-height:1">${esc(v[0])}</b>${v[1] ? `<small style="margin-top:10px;font-size:18px;color:rgba(245,246,248,.5)">${esc(v[1])}</small>` : ''}</div>`).join('')}</div>`).join('')}</div>
  ${p.note ? `<div class="a" style="left:80px;top:${(p.top || 520) + HH + H * (p.labels || []).length + 40}px;width:920px;font-size:21px;color:rgba(245,246,248,.5);line-height:1.5">${br(p.note)}</div>` : ''}`; };
// lr=1: 줄 이름을 표 쪽으로 붙이고 옅은 줄 (2026-12-09 4편 검수) · r.riskfs/riska: 위험 고지 크기·밝기
// lfs·la: 줄 이름 글자 크기·밝기 · hi=열 번호: 그 열만 남색 강조 (2026-12-14 4편)
// rowfit=1: 같은 줄은 계좌끼리 같은 글자 크기 (2026-12-08 4편)
// 3편 7장 안 B (2026-12-07): 계좌마다 가로 줄 한 장 · 항목 이름은 맨 위에 한 번 · labels · accts=[{ name, vals:[[값, 단위]] }]
const GL = 'background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.03) 45%,rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.12);box-shadow:0 24px 60px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.25)';
T.cmpRows = p => { const NW = p.nw || 250;
  return `${hdr(p)}<div class="a" style="left:80px;top:${p.top || 520}px;width:920px">
  <div style="display:grid;grid-template-columns:${NW}px repeat(${(p.labels || []).length},1fr);padding:0 30px 16px;font-size:20px;color:rgba(245,246,248,.5)"><span></span>${(p.labels || []).map(l => `<span style="text-align:center">${esc(String(l).replace(/\n/g, ' '))}</span>`).join('')}</div>
  ${(p.accts || []).map((a, k) => `<div style="display:grid;grid-template-columns:${NW}px repeat(${(a.vals || []).length},1fr);align-items:center;height:${p.rh || 132}px;padding:0 30px;margin-top:${k ? 14 : 0}px;border-radius:24px;${GL}">
    <b class="en" style="font-size:34px;font-weight:600;letter-spacing:-.02em">${esc(a.name)}</b>
    ${(a.vals || []).map(v => `<div style="text-align:center"><b class="en" style="display:block;font-size:${String(v[0]).length > 5 ? 32 : 40}px;font-weight:600;letter-spacing:-.02em;line-height:1">${esc(v[0])}</b>${v[1] ? `<small style="display:block;margin-top:8px;font-size:17px;color:rgba(245,246,248,.5)">${esc(v[1])}</small>` : ''}</div>`).join('')}</div>`).join('')}
  ${p.note ? `<div style="margin-top:34px;font-size:21px;color:rgba(245,246,248,.5)">${esc(p.note)}</div>` : ''}</div>`; };
// 3편 7장 안 C (2026-12-07): 2×2 큰 계좌 카드 · 카드 안은 항목 이름 왼쪽 · 값 오른쪽 (스펙 시트)
T.cmpGrid = p => `${hdr(p)}<div class="a" style="left:80px;top:${p.top || 520}px;width:920px;display:grid;grid-template-columns:1fr 1fr;gap:18px">${(p.accts || []).map(a => `<div style="box-sizing:border-box;padding:32px 34px 24px;border-radius:26px;${GL}">
    <b class="en" style="display:block;font-size:38px;font-weight:600;letter-spacing:-.02em">${esc(a.name)}</b>
    <div style="margin-top:18px">${(a.vals || []).map((v, k) => `<div style="display:flex;align-items:baseline;justify-content:space-between;padding:16px 0;border-top:1px solid rgba(245,246,248,${k ? .08 : .16})"><span style="font-size:21px;color:rgba(245,246,248,.55)">${esc(String((p.labels || [])[k] || '').replace(/\n/g, ' '))}</span><b class="en" style="font-size:34px;font-weight:600;letter-spacing:-.02em">${esc(v[0])}${v[1] ? `<small style="margin-left:8px;font-size:18px;font-weight:500;color:rgba(245,246,248,.5)">${esc(v[1])}</small>` : ''}</b></div>`).join('')}</div></div>`).join('')}</div>
  ${p.note ? `<div class="a" style="left:80px;top:${p.ntop || 1150}px;width:920px;font-size:21px;color:rgba(245,246,248,.5)">${esc(p.note)}</div>` : ''}`;
// 마무리 팔로우 줄 (2026-12-07 사용자: 팔로우할 수 있는 CTA): 로고 원 + 계정 + 팔로우 알약
const FOLLOW = p => `<div class="a" style="left:80px;top:${p.ftop || 600}px;width:${p.fw || 640}px;box-sizing:border-box;display:flex;align-items:center;gap:22px;padding:18px 18px 18px 18px;border-radius:999px;background:rgba(${p.fstrong ? '18,21,27,.72' : '255,255,255,.07'});border:1px solid rgba(255,255,255,${p.fstrong ? '.32' : '.18'});backdrop-filter:blur(${p.fstrong ? 18 : 12}px)${p.fstrong ? ';box-shadow:0 24px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.14)' : ''}">
  <div style="width:84px;height:84px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none"><div class="flc" style="width:62px">${LOGO_C.replace('<svg', '<svg style="width:62px;height:auto;display:block"')}</div></div>
  <div style="flex:1"><b class="en" style="display:block;font-size:30px;font-weight:700;letter-spacing:-.01em">@orbis_securities</b><span style="display:block;margin-top:4px;font-size:21px;color:rgba(245,246,248,.6)">오르비스 시큐리티즈</span></div>
  <span style="flex:none;padding:16px 30px;border-radius:999px;background:#F2F4F7;color:#05070B;font-size:24px;font-weight:600">팔로우</span></div>
  <style>.flc svg *{fill:#164492!important}</style>`;
T.endfollow = p => `${hdr(p)}${FOLLOW(p)}`;
// 자유 배치 (2026-12-08 4편): 머리(hdr) + 요청에 적은 HTML 조각 · fol=1이면 팔로우 알약도
T.raw = p => `${p.bg ? `<div class="a" style="inset:0;z-index:-1;background:${esc(p.bg)}"></div>` : ""}${p.title ? hdr(p) : ""}${(p.html || "").replace(/\{\{src:([^}]+)\}\}/g, (m, x) => esc(src(x.trim())))}${p.fol ? FOLLOW(p) : ""}`;   // html 안 {{src:insta/assets/...}} = 렌더러 기준 그림 경로 (4편 실제 화면 · 2026-12-14)
// 3편 7장 v3 (2026-12-07 사용자: 표 디자인 개선): 계좌별 세로 카드 4장 · labels=[항목 이름] · accts=[{ name, vals:[[값, 단위]] }] · note
T.cmp2 = p => `${hdr(p)}<div class="a" style="left:80px;top:${p.top || 520}px;width:920px;display:grid;grid-template-columns:repeat(${(p.accts || []).length},1fr);gap:${p.gap || 16}px">${(p.accts || []).map(a => `<div style="box-sizing:border-box;padding:34px 24px 30px;border-radius:24px;background:linear-gradient(170deg,rgba(255,255,255,.085),rgba(255,255,255,.02) 60%);border:1px solid rgba(255,255,255,.13)">
    <b class="en" style="display:block;font-size:${p.nf || 30}px;font-weight:600;letter-spacing:-.02em">${esc(a.name)}</b>
    <i style="display:block;height:1px;margin:24px 0 4px;background:rgba(245,246,248,.16)"></i>
    ${(a.vals || []).map((v, k) => `<div style="padding-top:26px"><span style="display:block;font-size:19px;color:rgba(245,246,248,.5)">${esc((p.labels || [])[k] || '')}</span><b class="en" style="display:block;margin-top:10px;font-size:${String(v[0]).length > 5 ? (p.vfsL || 36) : (p.vfs || 46)}px;font-weight:600;letter-spacing:-.02em;line-height:1">${esc(v[0])}</b><small style="display:block;margin-top:8px;font-size:18px;color:rgba(245,246,248,.5);min-height:22px">${esc(v[1] || '')}</small></div>`).join('')}</div>`).join('')}</div>
  ${p.note ? `<div class="a" style="left:80px;top:${p.ntop || 1150}px;width:920px;font-size:21px;color:rgba(245,246,248,.5)">${esc(p.note)}</div>` : ''}`;
// 글자 중심 시안 (2026-12-01): hero = 대표 코드 하나를 아주 크게 + 나머지 2열 · stack = 코드 여러 줄을 크게 쌓아 글자 자체가 그래픽
T.hero = p => `${p.label ? `<div class="a lab" style="left:80px;top:200px">${esc(p.label)}</div>` : ''}
  <div class="a" style="left:72px;top:250px"><div class="huge" style="font-size:${p.numSize || 200}px">${esc(p.num)}</div>${p.cap ? `<div class="sub" style="margin:26px 0 0 8px">${br(p.cap)}</div>` : ''}</div>
  <div class="a" style="left:80px;top:${p.ttop || 560}px"><div class="ttl" style="font-size:72px">${br(p.title)}</div></div>
  <div class="a" style="left:80px;top:${p.ltop || 790}px;width:920px;display:grid;grid-template-columns:1fr 1fr;column-gap:40px">${(p.rows || []).map(x => `<div style="padding:20px 0 18px;border-top:1px solid rgba(245,246,248,.16)"><b style="display:block;font:600 34px Inter,sans-serif;letter-spacing:-.01em">${esc(x[0])}</b><span style="display:block;margin-top:6px;font-size:22px;color:rgba(245,246,248,.55)">${esc(x[1] || '')}</span></div>`).join('')}</div>`;
T.stack = p => `${hdr(p)}<div class="a" style="left:80px;top:${p.top || 470}px;width:920px">${(p.rows || []).map((x, i) => `<div style="display:flex;align-items:baseline;justify-content:space-between;padding:${p.pad || 10}px 0;border-bottom:1px solid rgba(245,246,248,${i === (p.rows.length - 1) ? 0 : .1})"><b class="huge" style="font-size:${p.size || 96}px;line-height:1;letter-spacing:-.03em;opacity:${1 - i * (p.fall || 0)}">${esc(x[0])}</b><span style="font-size:24px;color:rgba(245,246,248,.55);text-align:right">${br(x[1] || '')}</span></div>`).join('')}</div>`;
// 2편 새 구성 (2026-12-01 · 사용자가 준 ChatGPT 구성안: 장마다 이미지·인포그래픽·글자·데이터를 섞음)
// flow = 네 시장이 하나의 계좌로 모이는 선 그림 · nodes=[[한글, 영문]] · core=가운데 이름
T.flow = p => {
  const n = p.nodes || [], W = 920, y0 = p.ny || 700, y1 = p.cy || 1000, cx = 540;
  const xs = n.map((_, k) => 80 + (W / n.length) * (k + .5));
  const S = p.symS || 200, ys = p.pills ? y0 + 6 : y0 + 24;
  const path = x => `M${x} ${ys} C ${x} ${(ys + y1) / 2 + 10}, ${cx} ${(ys + y1) / 2 - 50}, ${cx} ${y1 - 74}`;
  return `${hdr(p)}<svg class="a" style="left:0;top:0" width="1080" height="1350" viewBox="0 0 1080 1350" fill="none">
    <defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8DC0DD" stop-opacity=".15"/><stop offset="1" stop-color="#8DC0DD" stop-opacity=".75"/></linearGradient></defs>
    ${xs.map(x => `<path d="${path(x)}" stroke="url(#fl)" stroke-width="${p.pills ? 2.5 : 2}"/>${p.pills ? `<circle cx="${x}" cy="${ys}" r="4" fill="#8DC0DD"/>` : `<circle cx="${x}" cy="${y0}" r="9" fill="#05070b" stroke="#8DC0DD" stroke-width="2"/>`}`).join('')}
    ${p.pills ? `<circle cx="${cx}" cy="${y1 - 74}" r="5" fill="#8DC0DD"/>` : ''}
    ${p.hub === 'logo' ? `<rect x="${cx - 230}" y="${y1 - 74}" width="460" height="170" rx="34" fill="rgba(255,255,255,.04)" stroke="rgba(242,244,247,.22)" stroke-width="1.5"/>` : p.hub ? '' : `<rect x="${cx - 70}" y="${y1 - 70}" width="140" height="140" rx="40" stroke="#F2F4F7" stroke-opacity=".9" stroke-width="18"/>`}</svg>
    ${n.map((x, k) => p.pills ? `<div class="a" style="left:${xs[k] - 102}px;width:204px;top:${y0 - 112}px;padding:20px 0 18px;text-align:center;border-radius:22px;background:transparent;border:1px solid rgba(242,244,247,.1)"><b style="display:block;font-size:30px;font-weight:600">${esc(x[0])}</b><span class="en" style="display:block;margin-top:4px;font-size:17px;letter-spacing:.1em;text-transform:uppercase;color:rgba(242,244,247,.5)">${esc(x[1] || '')}</span></div>` : `<div class="a" style="left:${xs[k] - 115}px;width:230px;top:${y0 - 92}px;text-align:center"><b style="display:block;font-size:30px;font-weight:600">${esc(x[0])}</b><span class="en" style="display:block;margin-top:4px;font-size:19px;letter-spacing:.08em;text-transform:uppercase;color:rgba(242,244,247,.5)">${esc(x[1] || '')}</span></div>`).join('')}
    ${p.hub === 'sym' ? `<svg class="a" style="left:${cx - S / 2}px;top:${y1 - 74}px" width="${S}" height="${S}" viewBox="0 0 200 200"><path fill-rule="evenodd" fill="#24447A" d="M46 0H154A46 46 0 0 1 200 46V154A46 46 0 0 1 154 200H46A46 46 0 0 1 0 154V46A46 46 0 0 1 46 0ZM100 27A73 73 0 1 0 100.01 27Z"/></svg>` : ''}
    ${p.hub === 'logo' ? `<div class="a hubl" style="left:${cx - 150}px;top:${y1 - 32}px;width:300px">${LOGO}</div>` : ''}
    ${p.coreEn ? `<div class="a en" style="left:0;right:0;top:${(p.coreTop || y1 + 96) - 44}px;text-align:center;font-size:20px;font-weight:600;letter-spacing:.22em;color:#8DC0DD">${esc(p.coreEn)}</div>` : ''}
    <div class="a" style="left:0;right:0;top:${p.coreTop || y1 + 96}px;text-align:center;font-size:${p.hub ? 38 : 28}px;font-weight:600;letter-spacing:-.02em;line-height:1.4;color:#F2F4F7">${br(p.core || '')}</div>
    ${p.coreSub ? `<div class="a" style="left:0;right:0;top:${(p.coreTop || y1 + 96) + 64}px;text-align:center;font-size:25px;color:rgba(242,244,247,.6)">${br(p.coreSub)}</div>` : ''}`;
};
// 원형 국기 (2026-12-01 사용자: 두 나라 국기를 겹친 원형 아이콘 · 이모지 대신 SVG로 직접 그림) · 60×60 기준
const star = (cx, cy, r, f = '#fff') => { let d = ''; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .42 : r; d += `${k ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`; } return `<path d="${d}Z" fill="${f}"/>`; };
const UJ = `<rect width="60" height="60" fill="#012169"/><path d="M0 0L60 60M60 0L0 60" stroke="#fff" stroke-width="12"/><path d="M0 0L60 60M60 0L0 60" stroke="#C8102E" stroke-width="4"/><path d="M30 0V60M0 30H60" stroke="#fff" stroke-width="18"/><path d="M30 0V60M0 30H60" stroke="#C8102E" stroke-width="10"/>`;
const FLAG = {
  eu: `<rect width="60" height="60" fill="#003399"/>${Array.from({ length: 12 }, (_, k) => star(30 + 17 * Math.cos(k * Math.PI / 6), 30 + 17 * Math.sin(k * Math.PI / 6), 3.4, '#FFCC00')).join('')}`,
  us: `<rect width="60" height="60" fill="#fff"/>${Array.from({ length: 7 }, (_, k) => `<rect y="${k * 8.6}" width="60" height="4.3" fill="#B22234"/>`).join('')}<rect width="30" height="30" fill="#3C3B6E"/>${Array.from({ length: 9 }, (_, k) => `<circle cx="${6 + (k % 3) * 9}" cy="${6 + Math.floor(k / 3) * 9}" r="1.6" fill="#fff"/>`).join('')}`,
  gb: UJ,
  jp: `<rect width="60" height="60" fill="#fff"/><circle cx="30" cy="30" r="13" fill="#BC002D"/>`,
  ch: `<rect width="60" height="60" fill="#DA291C"/><path d="M25 14h10v11h11v10H35v11H25V35H14V25h11z" fill="#fff"/>`,
  ca: `<rect width="60" height="60" fill="#fff"/><rect width="16" height="60" fill="#D80621"/><rect x="44" width="16" height="60" fill="#D80621"/><path d="M30 15l3 6 4-2-1 9 5-4 1 3 5-1-3 6 2 1-8 6 1 4-8-1v8h-2v-8l-8 1 1-4-8-6 2-1-3-6 5 1 1-3 5 4-1-9 4 2z" fill="#D80621"/>`,
  de: `<rect width="60" height="20" fill="#000"/><rect y="20" width="60" height="20" fill="#DD0000"/><rect y="40" width="60" height="20" fill="#FFCE00"/>`,
  fr: `<rect width="20" height="60" fill="#002395"/><rect x="20" width="20" height="60" fill="#fff"/><rect x="40" width="20" height="60" fill="#ED2939"/>`,
  cn: `<rect width="60" height="60" fill="#DE2910"/>${star(17, 18, 8, '#FFDE00')}${star(30, 8, 2.6, '#FFDE00')}${star(36, 15, 2.6, '#FFDE00')}${star(36, 24, 2.6, '#FFDE00')}${star(30, 30, 2.6, '#FFDE00')}`,
  au: `<rect width="60" height="60" fill="#012169"/><g transform="scale(.5)">${UJ}</g>${star(15, 46, 5)}${star(46, 14, 2.6)}${star(38, 28, 2.6)}${star(52, 26, 2.6)}${star(46, 46, 2.6)}`,
};
const flag = (c, k) => `<svg viewBox="0 0 60 60" width="62" height="62" style="display:block;flex:none;border-radius:50%;${k ? 'margin-left:-16px;' : ''}box-shadow:0 0 0 3px #05070b"><defs><clipPath id="fc${c}${k}"><circle cx="30" cy="30" r="30"/></clipPath></defs><g clip-path="url(#fc${c}${k})">${FLAG[c] || ''}</g></svg>`;
// pairs = 통화 기호 두 개 + 통화쌍 + 한글 이름 · rows=[[코드, 이름, 기호1, 기호2]]
T.pairs = p => `${hdr(p)}<div class="a" style="left:80px;top:${p.top || 560}px;width:920px">${(p.rows || []).map(x => `<div style="display:flex;align-items:center;gap:30px;padding:${p.pad || 20}px 0;border-top:1px solid rgba(245,246,248,.14)">
    <div style="display:flex;flex:none;width:112px">${[x[2], x[3]].map((s, k) => FLAG[s] ? flag(s, k) : `<i class="en" style="display:grid;place-items:center;width:58px;height:58px;border-radius:50%;${k ? 'margin-left:-12px;' : ''}background:${k ? '#0d1626' : '#141d2c'};border:1.5px solid rgba(242,244,247,${k ? .28 : .5});font:600 ${String(s).length > 1 ? 19 : 26}px Inter,sans-serif;font-style:normal;color:#E4E9F1">${esc(s)}</i>`).join('')}</div>
    <b class="en" style="flex:1;font-size:40px;font-weight:600;letter-spacing:-.01em">${esc(x[0])}</b><span style="font-size:25px;color:rgba(242,244,247,.82)">${esc(x[1])}</span></div>`).join('')}</div>`;
// regions = 지역별 지수 묶음 · rows=[[지역, 개수, 'US500 · …', 'S&P 500 · …', [국기…]]] (2026-12-01 사용자: 차트형이 애매함)
T.regions = p => p.map ? `${hdr(p)}<img class="a" src="${esc(src(p.map))}" alt="" style="left:${p.mapX || 80}px;top:${p.mapTop || 540}px;width:${p.mapW || 920}px;height:${p.mapH || 400}px;object-fit:cover;object-position:${p.mapPos || '50% 50%'};-webkit-mask-image:radial-gradient(ellipse 60% 62% at 50% 50%,#000 70%,transparent 100%)">
  ${(p.mapLabels || []).map(l => `<div class="a" style="left:${l[1]}px;top:${l[2]}px;font-size:21px;font-weight:600;color:#8DC0DD;text-shadow:0 2px 8px #05070b">${esc(l[0])}</div>`).join('')}
  <div class="a" style="left:80px;top:${p.top || 960}px;width:920px">${(p.rows || []).map((x, k) => `<div style="display:grid;grid-template-columns:300px 1fr;align-items:center;padding:22px 0;border-top:1px solid rgba(245,246,248,.14)">
    <div style="display:flex;align-items:center;gap:18px"><i style="width:16px;height:16px;border-radius:50%;background:${esc((p.dotC || [])[k] || '#8DC0DD')};box-shadow:0 0 0 5px rgba(255,255,255,.07)"></i><b style="font-size:30px;font-weight:600">${esc(x[0])}</b><span style="font-size:21px;color:#8DC0DD">${esc(x[1])}</span></div>
    <div><div class="en" style="font-size:26px;font-weight:600;color:#F2F4F7">${esc(x[2])}</div>${p.noKo ? '' : `<div style="margin-top:4px;font-size:20px;color:rgba(242,244,247,.5)">${esc(x[3])}</div>`}</div></div>`).join('')}</div>`
  : `${hdr(p)}<div class="a" style="left:80px;top:${p.top || 600}px;width:920px">${(p.rows || []).map(x => `<div style="display:flex;gap:30px;padding:30px 0;border-top:1px solid rgba(245,246,248,.14)">
    ${x[5] ? `<div class="en" style="flex:none;width:120px;height:120px;display:grid;place-items:center;border-radius:28px;background:linear-gradient(150deg,rgba(43,100,166,.38),rgba(22,68,146,.12));border:1px solid rgba(141,192,221,.35);font-size:${x[5].length > 2 ? 26 : 34}px;font-weight:600;letter-spacing:.04em;color:#F2F4F7">${esc(x[5])}</div>`
      : `<div style="display:flex;flex:none;width:150px;padding-top:4px">${(x[4] || []).map((c, k) => flag(c, k)).join('')}</div>`}
    <div style="flex:1"><div style="display:flex;align-items:baseline;gap:14px"><b style="font-size:34px;font-weight:600">${esc(x[0])}</b><span style="font-size:22px;color:#8DC0DD">${esc(x[1])}</span></div>
    <div class="en" style="margin-top:12px;font-size:28px;font-weight:600;letter-spacing:-.01em;color:#F2F4F7">${esc(x[2])}</div>
    <div style="margin-top:6px;font-size:22px;color:rgba(242,244,247,.5)">${esc(x[3])}</div></div></div>`).join('')}</div>`;
// chart = 축·숫자 없는 흐름 선 (실제 시세·수익률 아님) + 아래 종목 코드
T.chart = p => {
  const pts = p.wave ? [[0, 210], [60, 170], [120, 200], [190, 120], [250, 165], [320, 230], [390, 190], [450, 245], [520, 150], [590, 110], [650, 175], [720, 140], [790, 200], [850, 150], [920, 120]]
    : [[0, 300], [90, 270], [170, 285], [260, 220], [340, 240], [430, 170], [520, 190], [600, 120], [690, 140], [780, 80], [860, 96], [920, 40]];
  const last = pts[pts.length - 1];
  const d = pts.map((q, k) => `${k ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
  const top = p.ctop || 620;
  return `${hdr(p)}<svg class="a" style="left:80px;top:${top}px" width="920" height="340" viewBox="0 0 920 340" fill="none">
    <defs><linearGradient id="cf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B64A6" stop-opacity=".35"/><stop offset="1" stop-color="#2B64A6" stop-opacity="0"/></linearGradient>
    <linearGradient id="cl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8DC0DD" stop-opacity=".35"/><stop offset="1" stop-color="#F2F4F7"/></linearGradient></defs>
    ${[80, 160, 240].map(y => `<line x1="0" x2="920" y1="${y}" y2="${y}" stroke="rgba(242,244,247,.08)"/>`).join('')}
    <path d="${d} L920 340 L0 340 Z" fill="url(#cf)"/><path d="${d}" stroke="url(#cl)" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="8" fill="#F2F4F7"/></svg>
    <div class="a codes${p.hiC ? ' hic' : ''}" style="left:80px;top:${top + 380}px;width:920px;grid-template-columns:repeat(${p.cols || 4},minmax(0,1fr))">${(p.codes || []).map(c => `<div><b>${esc(c[0])}</b><span>${esc(c[1] || '')}</span></div>`).join('')}</div>`;
};
// closing = 마무리: 제목 · 큰 숫자 · 설명 · 다음 행동
T.closing = p => `<div class="a" style="left:80px;top:250px;width:620px">${p.label ? `<div class="lab">${esc(p.label)}</div>` : ''}<div class="ttl" style="font-size:72px;margin-top:22px">${br(p.title)}</div>
  <div class="huge" style="font-size:${p.numSize || 230}px;margin-top:70px">${esc(p.num)}</div><div style="margin-top:26px;font-size:34px;font-weight:600">${esc(p.cap || '')}</div>
  ${p.sub ? `<div class="sub" style="margin-top:14px">${br(p.sub)}</div>` : ''}${p.next ? `<div class="nx">${esc(p.next)}<i></i></div>` : ''}</div>`;
const SHADE = { number: 'left', steps: 'left', info: 'left', summary: 'left' };

export const onbPages = r => (r.pages || []).map((p, i) => shell(r, i, p, (T[p.type] || T.info)(p), p.shade || (p.pos === 'bottom' ? 'bottom' : SHADE[p.type])));
