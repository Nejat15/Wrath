// The morning paper as a page, and as a picture to share. The words come from paper.js
export function makePaper(x) {
  const { P, el, button, sheet, snd, wake, townPic, calm, save, opt, site, money } = x; let shot = null, SER = "Georgia,'Noto Serif','Times New Roman',serif";
  const row = (c, ...n) => { const w = el('div', c); w.append(...n); return w; };
  // big words get smaller type
  const fit = t => t.length > 46 ? 'l3' : t.length > 30 ? 'l2' : 'l1', edition = S => S.day ? 'Daily edition' : `Island ${x.number(S)}`;
  function photoOf(S) { const f = el('figure', 'shot'), i = shot || townPic(S.city); f.append(i); return f; }
  function page(S, then) {
    if (opt().paper === 0 || !S.dia) { S.dia = null; shot = null; return then(); }
    const seen = opt().seen || [], a = P.front(S, seen); opt().seen = [...seen, ...a.used].slice(-420);
    const go = () => { S.dia = null; shot = null; save(); then(); };
    sheet(c => {
      c.className = 'paper'; const q = el('p', 'lead', a.lead + ' '); q.append(el('q', '', a.quote), ` says ${a.who}.`); const f = photoOf(S); f.append(el('figcaption', '', a.cap));
      const two = row('col', el('h3', '', a.two[0]), el('p', '', a.two[1])), facts = row('col facts', el('h3', '', 'The numbers'), row('nums', el('b', '', a.n), el('span', '', a.n == 1 ? 'building' : 'buildings'), el('b', '', '×' + a.x), el('span', '', 'chain'), el('b', '', money(S.score)), el('span', '', 'damage'))), ad = row('col ad', el('small', '', a.adh), el('p', '', a.ad));
      const acts = el('div', 'acts stick'), sh = button('Share', () => share(S, a, sh)); acts.append(button('Go on', go, 'go'), sh);
      const off = button('Cancel my subscription', () => { opt().paper = 0; save(); x.say('No more papers. The switch is next to the sound sliders.', 4); go(); }, 'quietb');
      c.append(el('div', 'mast', a.name), row('dates', el('span', '', edition(S)), el('span', '', a.weather), el('span', '', a.price)), el('h2', fit(a.head), a.head), el('p', 'sub', a.sub), f, q, row('cols', two, facts, ad), acts, off);
      if (!calm()) { snd('gust'); c.animate([{ transform: 'rotate(-540deg) scale(.05)', opacity: .4 }, { transform: 'rotate(14deg) scale(1.05)', opacity: 1, offset: .82 }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.3,.1,.3,1)' }); setTimeout(() => snd('thud'), 640); }
    });
  }
  // the same page as a picture, 1080 wide
  function draw(S, a) {
    const W = 1080, M = 54, k = document.createElement('canvas'), g = k.getContext('2d'); k.width = W; k.height = 2000; const INK = '#2a211c';
    const lines = (t, w, font) => { g.font = font; const o = []; let l = ''; for (const s of t.split(' ')) { const n = l ? l + ' ' + s : s; if (g.measureText(n).width > w && l) { o.push(l); l = s; } else l = n; } o.push(l); return o; };
    const text = (t, x0, y, w, font, h, al = 'left', col = INK) => { const L = lines(t, w, font); g.font = font; g.textAlign = al; g.fillStyle = col; for (const l of L) { g.fillText(l, al == 'center' ? x0 + w / 2 : x0, y + h * .78); y += h; } return y; };
    const rule = (y, t = 3) => { g.fillStyle = INK; g.fillRect(M, y, W - 2 * M, t); };
    g.fillStyle = '#f4ecd9'; g.fillRect(0, 0, W, 2000); let y = 44; let s = 92; do { s -= 4; g.font = `900 ${s}px ${SER}`; } while (g.measureText(a.name).width > W - 2 * M && s > 40); y = text(a.name, M, y, W - 2 * M, `900 ${s}px ${SER}`, s * 1.12, 'center') + 8; rule(y); y += 12;
    g.font = `italic 27px ${SER}`; g.fillStyle = INK; g.textAlign = 'left'; g.fillText(edition(S), M, y + 26); g.textAlign = 'center'; g.fillText(a.weather, W / 2, y + 26); g.textAlign = 'right'; g.fillText(a.price, W - M, y + 26); y += 42; rule(y); y += 26;
    for (s = 104; s > 82; s -= 2) { g.font = `900 ${s}px ${SER}`; if (g.measureText(a.head).width < W - 2 * M) break; } if (s <= 82) s = a.head.length > 46 ? 74 : 88; y = text(a.head, M, y, W - 2 * M, `900 ${s}px ${SER}`, s * 1.06, 'center') + 8; y = text(a.sub, M, y, W - 2 * M, `italic 38px ${SER}`, 52, 'center') + 16;
    const pw = W - 2 * M, ph = Math.round(pw / 1.6); g.fillStyle = INK; g.fillRect(M - 4, y - 4, pw + 8, ph + 8); if (shot) { g.save(); try { g.filter = 'sepia(.2) saturate(.85) contrast(1.06)'; } catch { } g.drawImage(shot, M, y, pw, ph); g.restore(); } g.globalAlpha = .13; g.fillStyle = INK; for (let v = 0; v < ph; v += 6) for (let u = v / 6 % 2 ? 3 : 0; u < pw; u += 6) g.fillRect(M + u, y + v, 2, 2); g.globalAlpha = 1; y += ph + 12; y = text(a.cap, M, y, pw, `italic 26px ${SER}`, 36) + 16;
    y = text(`${a.lead} “${a.quote}” says ${a.who}.`, M, y, pw, `34px ${SER}`, 46) + 18; rule(y, 2); y += 20; const cw = (pw - 40) / 2, y0 = y; let y1 = text(a.two[0], M, y, cw, `900 38px ${SER}`, 46); y1 = text(a.two[1], M, y1 + 4, cw, `30px ${SER}`, 41); let y2 = text(`${a.n} buildings`, M + cw + 40, y, cw, `900 38px ${SER}`, 46); y2 = text(`${a.x > 1 ? `Best chain ×${a.x}. ` : ''}${money(S.score)} of damage. ${a.adh}: ${a.ad}`, M + cw + 40, y2 + 4, cw, `30px ${SER}`, 41); y = Math.max(y1, y2) + 22; g.fillStyle = INK; g.fillRect(M + cw + 19, y0, 2, y - y0 - 20); rule(y); y += 16;
    y = text(`Wrath${site() ? '   ' + site() : ''}`, M, y, pw, '400 40px Lilita', 52, 'center', '#c8382a') + 26; const o = document.createElement('canvas'); o.width = W; o.height = Math.round(y); o.getContext('2d').drawImage(k, 0, 0); return o;
  }
  async function share(S, a, b) {
    b.disabled = true; let blob; try { await document.fonts?.load('400 40px Lilita'); const k = draw(S, a); blob = await new Promise(r => k.toBlob(r, 'image/jpeg', .9)); } catch { } b.disabled = false; if (!blob) return x.say('The picture didn’t work this time.', 3);
    const f = new File([blob], 'wrath-morning-paper.jpg', { type: 'image/jpeg' }); if (navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], title: a.head }); return; } catch (e) { if (e.name == 'AbortError') return; } }
    // where a page isn't allowed to share, it shows the picture instead
    const w = el('div', 'bigpic'), i = el('img'), u = URL.createObjectURL(blob), l = el('a', 'go', 'Save the picture'), z = button('Back', () => { w.remove(); URL.revokeObjectURL(u); b.focus({ preventScroll: true }); }); i.src = u; i.alt = a.head; l.href = u; l.download = f.name; w.append(i, el('p', '', 'Or hold your finger on the picture to save it.'), row('acts', l, z)); w.onkeydown = e => { if (e.key == 'Escape') { e.stopPropagation(); z.click(); } }; document.body.append(w); l.focus();
  }
  return { page, note: (S, r, k, huge) => P.note(S, r, k, huge), taken: c => { shot = c; }, forget: () => { shot = null; }, draw, front: P.front };
}
