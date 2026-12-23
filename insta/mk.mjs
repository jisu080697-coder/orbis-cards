// 마켓 뉴스 → 카드 키트 (2026-11-30 사용자: 매일 마켓 뉴스는 새 틀 47종으로 완전히 교체 · 기획·검수에서 장마다 틀을 고름)
// r = v5 마켓 뉴스 데이터(title1·title2·sub·k·why·trio·peers·watch5·cover…) + { layout:'mk', mood:'dark'|'mid'|'light', tpl:{ 칸: 틀 } }
// 칸(장) 순서: cover → k(주가) → why(이유) → trio(세 종목) → watch5(분석·전망) → end(팔로우 카드 · 고정) = 6장
import { kitPages } from './kit.mjs';

// 칸마다 고를 수 있는 틀 (첫 번째가 기본값) · 스튜디오 화면도 이 목록을 씀 (backend Insta.gs MK_OPTS_와 같게 유지)
export const MK_OPTS = {
  cover: ['cover.2', 'cover.3', 'cover.1', 'cover.4', 'cover.5', 'cover.6', 'cover.7'],   // 2026-12-02: cover.4 위 제목형 · cover.5 분할형 (질문형 제목 날)
  k: ['line.1', 'num.1'],
  why: ['list.2', 'list.1', 'sum.1', 'step.3'],
  trio: ['perf.1', 'rank.1', 'move.1', 'list.1'],
  peers: ['bar.2', 'move.1'],
  watch5: ['date.1', 'list.1', 'rank.1', 'econ.1'],
  explain: ['ex.2', 'ex.1', 'ex.4'],   // 2026-12-01: 용어·행사 설명 + 사진 (카드마다 구성이 다를 때)
};

const S = v => String(v == null ? '' : v);
// 강조 낱말(hl)을 [[ ]]로 · 이미 [[ ]]가 있으면 그대로
const mark = (t, hl) => { t = S(t); if (/\[\[/.test(t)) return t; for (const h of [].concat(hl || [])) { const w = S(h).trim(); if (w && t.indexOf(w) >= 0) return t.replace(w, '[[' + w + ']]'); } const L = t.split('\n'); return L.length > 1 ? L.slice(0, -1).join('\n') + '\n[[' + L[L.length - 1] + ']]' : t; };
const pctS = v => { const n = Number(v); return isNaN(n) ? S(v) : (n > 0 ? '+' : n < 0 ? '-' : '') + Math.abs(n).toFixed(1) + '%'; };
// 설명 글 문단 나누기 (2026-12-01): 4문장 이상이면 첫 문장(개념) / 가운데(예시·원리) / 마지막 문장(이번 뉴스)
const paras = t => { const ss = (S(t).match(/[\s\S]*?[.!?](?=\s|$)/g) || []).map(x => x.trim()).filter(Boolean); return ss.length >= 4 ? [ss[0], ss.slice(1, -1).join(' '), ss[ss.length - 1]].join('\n\n') : S(t); };
const one = t => S(t).replace(/\s*\n\s*/g, ' ').trim();
const lastPct = t => (S(t).match(/[+\-−]?\d+(?:\.\d+)?%/g) || []).pop() || '';

function slots(r) {
  const k = r.k || {}, w = r.why || {}, t = r.trio || {}, pe = r.peers || {}, w5 = r.watch5 || {};
  const photo = r.cover || w.photo2 || w.photo || (r.end || {}).photo || '';
  const out = {
    cover: { topic: S(r.topic).trim() || S(k.idx).split(/\s*·\s*/)[0].trim() || S(r.tag || '').split(/\s*·\s*/).pop(),   /* 2026-12-02 사용자: 위 제목형·분할형 표지 오른쪽 위는 분류 말고 주제 이름 */ title1: S(r.title1), title2: S(r.title2), title: S(r.title1) + '\n[[' + S(r.title2) + ']]', sub: S(r.sub), tag: S(r.tag || '미국 증시'), date: S(r.date), photo },
    k: { label: S(k.tagB || k.tagA || '주가'), title: mark(k.title, k.hl), points: k.points || [], up: !!k.up, close: S(k.close), ext: S(k.ext), text: one(k.text), idx: S(k.idx) || S((k.quoteHl || [])[0]).replace(/\s*[+\-−]?\d+(?:\.\d+)?%\s*$/, '').trim(), pctFull: S(k.pctFull), csrc: S(k.src),   /* 2026-11-30 사용자: 예전 좁은 틀용 줄바꿈이 넓은 틀에서 어색 → 한 문단으로 */ quote: S(k.quote), pct: lastPct((k.quoteHl || [])[0]) || lastPct(k.title) || lastPct(r.sub) },
    why: { label: S(w.tagB || w.tagA || '이유'), title: mark(w.title, w.hl), items: (w.reasons || []).slice(0, 3).map(x => [S(x[0]), S(x[1])]) },
    trio: { label: S(t.tagB || t.tagA || '세 종목 흐름'), title: mark(t.title, t.hl), rows: (t.rows || []).slice(0, 3).map(x => [S(x[0]), S(x[1]), Number(x[2]), S(x[4])]) },
    explain: r.explain && S(r.explain.title) ? { label: S(r.explain.tagB || '알아두기'), title: mark(r.explain.title, r.explain.hl), text: one(r.explain.text), photo: S(r.explain.photo) || ([S(w.photo)].find(x => x && x !== S(photo) && x !== S(w.photo2)) || '') } : null,   /* 2026-12-01 사용자: 사진 중복 사용 싫어 → 표지 사진은 설명 장에 다시 안 씀 */
    watch5: { label: S(w5.tagB || w5.tagA || '다음에 볼 것'), title: mark(w5.title, w5.hl), rows: (w5.rows || []).slice(0, 3).map(x => [S(x[0]), S(x[1]), S(x[2]), S(x[3])]), note: S(w5.note) },
  };
  if ((pe.rows || []).length) out.peers = { label: S(pe.tagB || pe.tagA || '같은 업종'), title: mark(pe.title || '같은 업종\n하루 흐름', pe.hl), rows: (pe.rows || []).slice(0, 5).map(x => [S(x[0]), Number(x[1]), S(x[3])]), cmp: S(pe.cmp) };
  return out;
}

// 칸 데이터 → 고른 틀의 칸
const CONV = {
  cover: {
    'cover.1': d => ({ obj: d.photo, pos: '75% 50%', pills: [d.tag, d.date].filter(Boolean), title: d.title, sub: d.sub, cta: '오늘 시장 살펴보기' }),
    'cover.2': d => ({ photo: d.photo, pos: '50% 35%', topic: d.tag, title: d.title, sub: d.sub }),
    'cover.3': d => ({ photo: d.photo, pos: '50% 35%', meta: [d.tag, d.date].filter(Boolean).join(' · '), title1: d.title1, title2: d.title2, sub: d.sub }),
    'cover.4': d => ({ photo: d.photo, pos: '50% 60%', topic: d.topic, title1: d.title1, title2: d.title2, sub: d.sub }),
    'cover.5': d => ({ photo: d.photo, pos: '50% 40%', topic: d.topic, title1: d.title1, title2: d.title2, sub: d.sub }),
    'cover.6': d => ({ photo: d.photo, pos: '50% 40%', topic: d.topic, title1: d.title1, title2: d.title2, sub: d.sub }),   // cover.5 단색 제목 (2026-12-22)
    'cover.7': d => ({ photo: d.photo, pos: '50% 50%', topic: d.topic, title1: d.title1, title2: d.title2, sub: d.sub }),   // 사진 위 · 아래 왼쪽 제목 (2026-12-23)
  },
  k: {
    'line.1': d => ({ label: d.label, title: d.title, points: d.points, up: d.up, close: d.close, ext: d.ext, text: d.text, idx: d.idx, pct: d.pctFull || d.pct, csrc: d.csrc }),
    'num.1': d => ({ label: d.label, value: d.pct || d.close.replace(/^\D+/, ''), title: d.title, src: one(d.quote) }),
    'num.2': d => ({ label: d.label, title: d.title, pair: [[d.ext.replace(/\s*[\d,.]+$/, '') || '장중', (d.ext.match(/[\d,.]+$/) || [''])[0]], [d.close.replace(/\s*[\d,.]+$/, '') || '종가', (d.close.match(/[\d,.]+$/) || [''])[0]]], note: one(d.quote) }),
  },
  why: {
    'list.2': d => ({ label: d.label, title: d.title, items: d.items.map(x => [x[0], one(x[1])]) }),
    'list.1': d => ({ label: d.label, title: d.title, items: d.items.map(x => [x[0], one(x[1])]) }),
    'sum.1': d => ({ label: d.label, title: d.title, items: d.items.map(x => '**' + x[0] + '** · ' + one(x[1])) }),
    'step.3': d => ({ label: d.label, title: d.title, items: d.items.map(x => [x[0], S(x[1]).split('\n')[0]]) }),
  },
  trio: {
    'perf.1': d => ({ label: d.label, title: d.title, items: d.rows.map(x => [x[0], /[=^]/.test(S(x[3])) ? '' : x[3], x[2]]) }),   // 2026-11-30 피드백: 순위 숫자 대신 등락률 막대
    'rank.1': d => ({ label: d.label, title: d.title, items: d.rows.map(x => [x[0], one(x[1]), pctS(x[2])]) }),
    'move.1': d => ({ label: d.label, title: d.title, rows: d.rows.map(x => [x[0], S(x[1]).split('\n')[0], pctS(x[2])]) }),
    'list.1': d => ({ label: d.label, title: d.title, items: d.rows.map(x => [x[0] + '  ' + pctS(x[2]), one(x[1])]) }),
  },
  peers: {
    'bar.2': d => ({ label: d.label, title: d.title, bars: d.rows.map(x => [x[0], Math.abs(x[1]), pctS(x[1])]), hi: [0], src: d.cmp }),
    'move.1': d => ({ label: d.label, title: d.title, rows: d.rows.map(x => [x[0], x[2], pctS(x[1])]), src: d.cmp }),
  },
  explain: {
    'ex.2': d => ({ label: d.label, title: d.title, body: paras(d.text), photo: d.photo, pos: '50% 12%' }),   // 2026-12-01 사용자: 3장 국기 위가 잘림 → 사진 위쪽을 보이게
    'ex.1': d => ({ label: d.label, title: d.title, body: d.text, photo: d.photo }),
    'ex.4': d => ({ label: d.label, title: d.title, body: d.text, photo: d.photo }),
    'tip.1': d => { const ss = d.text.match(/[\s\S]*?[.!?](?=\s|$)/g) || [d.text]; return { label: d.label, title: d.title, body: ss.length > 1 ? ss[0].trim() : '', tip: (ss.length > 1 ? ss.slice(1).join(' ') : d.text).trim(), tipLabel: '핵심 정리' }; },   // 사진 없을 때 (표지 사진 다시 안 씀)
  },
  watch5: {
    'date.1': d => ({ label: d.label, title: d.title, rows: d.rows.map(x => { const m = S(x[0]).match(/^(.*?)\s*\((.)\)\s*$/); return [m ? m[1] : S(x[0]), m ? m[2] + '요일' : '', x[2], x[3]]; }), src: d.note }),   // 2026-11-30 피드백: 체크 대신 날짜 강조
    'list.1': d => ({ label: d.label, title: d.title, items: d.rows.map(x => [x[2], x[3], x[0]]), src: d.note }),   // 2026-12-01 피드백: 체크 대신 분류 라벨(POLICY · 정책 변수 등)을 제목 위에
    'rank.1': d => ({ label: d.label, title: d.title, items: d.rows.map(x => [x[2], x[3], x[0]]), src: d.note }),
    'econ.1': d => ({ label: d.label, title: d.title, noStar: true, rows: d.rows.map(x => [x[0], '', x[1], x[2]]), src: d.note }),
  },
};

export function mkReq(r) {
  const D = slots(r), tpl = r.tpl || {}, pages = [];
  const PLAN = ['explain', 'k', 'why', 'trio', 'watch5'], plan = [].concat(r.plan || []).filter((x, i, a) => PLAN.includes(x) && a.indexOf(x) === i);   // 2026-12-01: AI가 고른 구성 순서 · 없으면 예전 기본
  for (const k of ['cover'].concat(plan.length >= 2 ? plan : ['k', 'why', 'trio', 'watch5'])) {   // 같은 업종(peers)은 v6부터 안 씀 · 스튜디오 장 수(6장)와 맞춤
    if (!D[k]) continue;
    let t = MK_OPTS[k].includes(tpl[k]) ? tpl[k] : MK_OPTS[k][0];
    // 2026-12-01: 틀이 내용에 안 맞으면 다음 틀로 (5장 날짜형인데 날짜가 아닌 줄 · 4장 등락률 막대인데 3종목 미만이거나 움직임이 0%대)
    if (t === 'date.1' && !(D[k].rows || []).every(x => /^\s*(\d{1,2}\.\d{1,2}|\d{1,2}월)/.test(S(x[0])))) t = 'list.1';
    if (k === 'explain' && !D[k].photo) t = 'tip.1';   // 설명 장 사진이 아직 없으면 글만 (표지 사진 다시 쓰지 않기)
    if (t === 'perf.1' && ((D[k].rows || []).length < 3 || Math.max(...(D[k].rows || []).map(x => Math.abs(+x[2] || 0))) < .3)) t = 'move.1';
    pages.push(Object.assign({ t, slot: k }, CONV[k][t](D[k])));
  }
  pages.push({ t: 'end.1', slot: 'end', title: '글로벌 시장의 흐름을\n[[Orbis와 함께]]', sub: '주요 시장 이슈부터\n경제지표와 시장 분석까지.' });
  return { layout: 'kit', theme: ['dark', 'mid', 'light'].includes(r.mood) ? r.mood : 'dark', id: r.id, date: r.date, series: 'MARKET NOTE', pages };
}
export const mkPages = r => kitPages(mkReq(r));
