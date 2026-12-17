// 2026-12-17 사용자 "전체적으로 사진 위치 적절하게 배치" → 사진이 칸보다 커서 잘릴 때, 사진에서 디테일이 몰린 곳(주인공)을 찾아 칸의 또렷한 부분에 오게 object-position을 정함
// kit.mjs IMG가 붙인 data-af(또렷이 보이는 비율, 위에서부터) 기준 · 로컬 파일 그림만 (data URL로 넘겨 캔버스에서 계산)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const GRID = `async (d) => {   // 사진 → 작게 줄인 사진의 줄·열별 디테일(밝기 변화량) 표
  const im = new Image(); im.src = d; await im.decode();
  const W = 96, H = Math.round(96 * im.naturalHeight / im.naturalWidth), c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(im, 0, 0, W, H); const px = x.getImageData(0, 0, W, H).data, L = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) L[i] = .299 * px[i * 4] + .587 * px[i * 4 + 1] + .114 * px[i * 4 + 2];
  const rows = new Array(H).fill(0), cols = new Array(W).fill(0);
  for (let y = 1; y < H - 1; y++) for (let k = 1; k < W - 1; k++) { const i = y * W + k, g = Math.min(60, Math.abs(L[i + 1] - L[i - 1]) + Math.abs(L[i + W] - L[i - W])), e = g * (1 - Math.abs(k / W - .5)); rows[y] += e; cols[k] += e; }   // 강한 빛 번짐이 이기지 않게 칸당 상한 · 가운데 쪽 가중
  return { W, H, rows, cols };
}`;

function best(e, n, win, pref) {   // e: 줄(열)별 디테일 · n: 전체 칸 수 · win: 또렷한 창 크기 → 디테일이 몰린 덩어리의 한가운데를 창 가운데에 둠 · pref: 원래 지정 위치(0~1)
  const span = n - win; if (span < 1) return null;
  const mx = Math.max(...e) || 1, w = e.map(v => v > mx * 0.25 ? v : 0), tot = w.reduce((a, v) => a + v, 0); if (!tot) return null;
  const c = w.reduce((a, v, i) => a + v * (i + .5), 0) / tot, o = Math.max(0, Math.min(span, c - win / 2));
  return o / span;
}

export async function autoFocus(pg) {
  const L = await pg.evaluate(() => [...document.querySelectorAll('img[data-af]')].map((im, k) => { im.dataset.afk = k; const r = im.getBoundingClientRect(), p = (getComputedStyle(im).objectPosition || '50% 50%').split(' ').map(v => parseFloat(v) / 100); return { k, src: im.currentSrc || im.src, w: r.width, h: r.height, nw: im.naturalWidth, nh: im.naturalHeight, vis: +im.dataset.af || 1, px: isNaN(p[0]) ? .5 : p[0], py: isNaN(p[1]) ? .5 : p[1] }; }));
  const out = [];
  for (const m of L) {
    if (!m.nw || !m.nh || !/^file:/.test(m.src)) continue;
    const sc = Math.max(m.w / m.nw, m.h / m.nh), dw = m.nw * sc, dh = m.nh * sc, oy = dh - m.h, ox = dw - m.w;
    if (oy < m.h * 0.06 && ox < m.w * 0.06) continue;   // 거의 안 잘리면 그대로
    let g; try { const b = readFileSync(fileURLToPath(m.src)); g = await pg.evaluate(([f, d]) => (0, eval)('(' + f + ')')(d), [GRID, 'data:image/' + (/\.png$/i.test(m.src) ? 'png' : 'jpeg') + ';base64,' + b.toString('base64')]); } catch (e) { continue; }
    let x = m.px, y = m.py;
    if (oy >= m.h * 0.06) { const r = best(g.rows, g.H, g.H * (m.h * m.vis) / dh, m.py); if (r != null) y = r; }
    if (ox >= m.w * 0.06) { const r = best(g.cols, g.W, g.W * m.w / dw, m.px); if (r != null) x = r; }
    out.push([m.k, Math.round(x * 100) + '% ' + Math.round(y * 100) + '%']);
  }
  if (out.length) await pg.evaluate(o => o.forEach(([k, p]) => { const im = document.querySelector('img[data-afk="' + k + '"]'); if (im) im.style.objectPosition = p; }), out);
  return out;
}
