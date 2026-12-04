/* assets/feat/v10.js: the two scenes that are new on index-v10.html (the product-update homepage, second version). MADE by
   tools/v10/make_v10.py from tools/v10/v10.src.js (this text), one piece of assets/feat/v8.js (the app's own frame) and one of
   assets/feat/v5.js (a Time Block's view, set at the app's own 720): change the source and run the script, never
   assets/feat/v10.js itself. Loaded after assets/feat/v5.js (the kit) and assets/feat/v9.js (the first version's scenes, which
   this page still uses for Streams, the mark, Time Intelligence and Existence AI). Nothing of the app is drawn here that the
   kit does not already draw as the clone draws it.

   MATT 11/24, of the first version (index-v9.html): "ok let's make some serious changes. we will make a few different versions
   but let's start with this new version. For it, I want to start with our current headline and subtext copy, but I want the
   buttons animation, background, styling, etc. from s1a ... then, to the right of it, I want the full calendar view, but I
   like the styling (borders, glow, etc.) of how you made this one in s1e ... As the user scrolls, the time blocks appear
   sporadically and relatively quickly. Scroll-driven time block fill animation. it should be 90% full and lived time blocks
   with info / images / data prefilled). Then, in the next section, I like s2c animation, however, I want just the section
   ive screenshotted (no outter border or box). And, instead of the garmin, etc. on the left, this is a column of time
   blocks. Then, on the next animation, one of those time blocks (can be the one we did previously (trail run). Should expand
   out (how you currently have it doing) and then the section should be inversed to how you have it now (time block on the
   left animating, copy on the right)."
       FeatVisuals.v10hero(root)    -> { fill(m), dx(i) }               the app whole, its week filling as the page is scrolled; then the Data Explorer
       FeatVisuals.v10block(root)   -> { ready, scrub(f), step(i), shift(f) }   the column of Time Blocks, the mark and what it learned;
                                                                        then the trail run opens into its own view
   The persona is the other pages': Alex Mercer, the clone's world alex-orientation, the week of October 18 to 24, 2026 (all
   of it past: no date on the page is ahead of today). */
(() => {
  const FV = (window.FeatVisuals = window.FeatVisuals || {}), KIT = FV.__kit;
  if (!KIT) return;
  const { BASE, reduce, CARD, clamp01, mix, cubic, OUT, INOUT, GLIDE, prog, PILLAR, SWEEP, GREY, GREY2, IC, rgb, U, esc, add, show, icon, stage, player, whileSeen, landing, land, landed, field,
    typed, press, clockOf, rangeLabel, appBlock, skia, widthOf, pic, reading } = KIT;
  const A9 = new URL('../v9/', BASE).href;   // assets/v9/: the photos and the film (the first version's own, used again here)
  const D = '\u2014', Q = '\u2019', HOUR = 80;
  const SOFT = cubic(0.22, 1, 0.36, 1);
  const film = (src, poster, loop) => { const v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.loop = !!loop; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.setAttribute('disableremoteplayback', '');
    v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.preload = 'auto'; if (poster) v.poster = poster; if (src) v.src = src; return v; };
  const go = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  // a seeded run of numbers (the same picture every time the page is opened)
  const rand = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

  /* THE APP'S OWN FRAME as live v1.83 lays it out (the rail with the mark and its five places, the top bar: the month, the two
     arrows, TODAY, WEEK, layers, the Assistant's pill, search, the bell, the face; the week's small buttons). The lines are
     assets/feat/v8.js's own, put here by tools/v10/make_v10.py. It stands in a stage AWT of the app's px across. */
  function appFrame(lay, AWT) {
    const app = add(lay, 'v5-a v5-app', `inset:0;--u:calc(100cqw / ${AWT.toFixed(3)});border-radius:${U(18)};overflow:hidden;background:#000;will-change:opacity`);
    const TILE = 'rgba(255,255,255,.1)', lab = `font-size:${U(14)};letter-spacing:${U(0.94)};line-height:${U(14)};color:#fff;white-space:nowrap`;
    // the rail
    const rail = add(app, 'v5-a', `left:0;top:0;width:${U(72)};height:100%;border-right:1px solid rgba(255,255,255,.1)`);
    rail.insertAdjacentHTML('beforeend', `<img alt="" src="${BASE}app-logo-ring.png" style="position:absolute;left:${U(7.09)};top:${U(11.52)};width:${U(59)};height:${U(54.08)}">`);
    [['BLOCKS', '\ue899', 1], ['CATCH-UP', '\ue825'], ['GRID', '\ue84f'], ['STREAMS', '\ue8b6'], ['INSIGHTS', '\ue820']].forEach(([name, cp, on], i) => {
      const it = add(rail, 'v5-a', `left:0;top:${U(80 + i * 70)};width:${U(72)};display:flex;flex-direction:column;align-items:center`);
      const tile = add(it, '', `position:relative;width:${U(40)};height:${U(40)};display:grid;place-items:center;background:${on ? 'rgba(255,255,255,.15)' : 'transparent'}${on ? ';box-shadow:inset 0 .5px 0 rgba(255,255,255,.1)' : ''}`);
      icon(tile, cp, 24, on ? '#fff' : GREY, on ? '' : 'transform:scale(.9167)');
      add(it, 'v5-m', `margin-top:${U(3.8)};padding-left:${U(0.8)};font-size:${U(9)};letter-spacing:${U(0.8)};line-height:${U(13.5)};color:${GREY};white-space:nowrap`, name);
    });
    icon(add(rail, 'v5-a', `left:${U(16)};bottom:${U(16)};width:${U(40)};height:${U(40)};border-radius:50%;background:${TILE};box-shadow:inset 0 0 0 1px rgba(255,255,255,.3);display:grid;place-items:center`), '\ue802', 20);
    // the top bar
    const btn = (x, w, css = '') => add(app, 'v5-a', `left:${U(x)};top:${U(16)};width:${U(w)};height:${U(40)};background:${TILE};display:flex;align-items:center;justify-content:center;${css}`);
    const month = add(app, 'v5-a v5-m', `left:${U(88)};top:${U(16)};width:${U(134)};height:${U(40)};display:flex;align-items:center;padding-left:${U(16)};${lab}`);
    add(month, '', `transform:translateY(${U(-1.2)})`, 'OCT 2026'); icon(month, '\ue809', 20, '#fff', `margin-left:${U(8)};transform:translateY(${U(-1.5)})`);
    icon(btn(230, 40), '\ue80b', 20); icon(btn(271, 40), '\ue80d', 20);
    const today = btn(319, 92.8, `justify-content:flex-start;padding-left:${U(10.9)}`);
    add(today, 'v5-m', `${lab};transform:translateY(${U(-1.2)})`, 'TODAY');
    add(today, 'v5-m', `margin-left:${U(8)};width:${U(16)};height:${U(16)};border-radius:${U(4)};border:1px solid rgba(255,255,255,.15);display:grid;place-items:center;padding-left:${U(0.8)};font-size:${U(10)};letter-spacing:${U(0.8)};line-height:${U(14)};color:${GREY}`, 'T');
    const tf = btn(427.8, 104, `justify-content:space-between;padding:0 ${U(10)} 0 ${U(13.2)}`);
    add(tf, 'v5-m', `${lab};transform:translateY(${U(-1.2)})`, 'WEEK'); icon(tf, '\ue809', 20, '#fff', `transform:translateY(${U(-1.5)})`);
    icon(btn(539.8, 40), '\ue85b', 20);
    const pillRing = add(app, 'v5-a', `left:${U(AWT - 308.8)};top:${U(16)};width:${U(124.7)};height:${U(40)};border-radius:${U(99)};padding:1px;background:${SWEEP}`);
    const pillIn = add(pillRing, '', `width:100%;height:100%;border-radius:${U(99)};background:linear-gradient(rgba(255,255,255,.1),rgba(255,255,255,.1)),#000;display:flex;align-items:center;padding-left:${U(12.6)}`);
    icon(pillIn, IC.sparkle, 20, '#fff', `transform:translateY(${U(-0.5)})`);
    add(pillIn, '', `margin-left:${U(8.4)};font-size:${U(14)};letter-spacing:${U(0.94)};line-height:${U(21)};color:${GREY};white-space:nowrap;transform:translateY(${U(0.5)})`, 'Assistant');
    const round = (x, cp) => icon(add(app, 'v5-a', `left:${U(x)};top:${U(16)};width:${U(40)};height:${U(40)};display:grid;place-items:center`), cp, 20);
    round(AWT - 168.1, '\ue887'); round(AWT - 112.1, '\ue86f');
    app.insertAdjacentHTML('beforeend', `<img alt="" src="${BASE}app-avatar.jpg" style="position:absolute;left:${U(AWT - 56.1)};top:${U(16)};width:${U(40)};height:${U(40)};object-fit:cover;border-radius:${U(4)}">`);
    // the week's own small buttons (components/Chrome): Design Tools over the hours, Calendars at the foot, the Data Explorer in the gutter at the right
    const side = (css, cp, col) => icon(add(app, 'v5-a', `${css};display:grid;place-items:center`), cp, 20, col);
    side(`left:${U(88)};top:${U(88)};width:${U(48)};height:${U(48)}`, '\ue8c2');
    side(`left:${U(92)};bottom:${U(16)};width:${U(40)};height:${U(40)}`, '\ue818', GREY);
    const dx = add(app, 'v5-a', `top:${U(88)};width:${U(48)};height:${U(48)};display:grid;place-items:center`); icon(dx, '\ue8ae', 20);
    return { app, dx, pillRing };
  }

  /* A TIME BLOCK'S VIEW at the app's own size: the kit's blockView (assets/feat/v5.js, put here by tools/v10/make_v10.py) with
     its panel 720 by 720 of the app's px, as the app opens it in a window tall enough. Every measure in it is the app's (the
     clone's EventDetail and ViewMode2). */
  const PV9 = 720, PS = CARD / PV9, DAY = 'Wednesday, Oct 21';
  const eLabel = (v) => (v <= 0 ? '0' : v >= 10 ? '10' : (Math.round(v * 10) / 10).toFixed(1));
  const reflSize = (len) => 40 + (24 - 40) * clamp01(len / 250);   // a reflection's type by its length (the app's A.dzr)
  function blockView9(lay, b, o = {}) {
    const W = PV9, H = PV9, X = 40, CW = W - 2 * X, cx = W / 2, col = PILLAR[b.p], c3 = rgb(col);
    const hair = (n = 1) => `max(.75px,${U(n)})`;
    const panel = add(lay, 'v5-a v5-app', `inset:0;--u:calc(100cqw / ${PV9});overflow:hidden;will-change:clip-path,opacity`);
    const view = add(panel, 'v5-a', 'inset:0');   // all that the rater blurs
    // the panel's ground (A.am9): the pillar, the block's photo, an inner shade and three falls of black ending in the pillar
    const bg = add(view, 'v5-a', `inset:0;overflow:hidden;background:${col}`);
    if (b.cover) pic(bg, b.cover, 'left:0;top:0;width:100%;height:100%;object-fit:cover');
    add(bg, 'v5-a', `inset:0;box-shadow:inset 0 0 ${U(24)} ${U(16)} #000`);
    add(bg, 'v5-a', `inset:0;background:linear-gradient(180deg,${skia([[[0, 0, 0, 1], 0], [[0, 0, 0, 0.5], 0.5]])})`);
    add(bg, 'v5-a', `inset:0;background:linear-gradient(180deg,${skia([[[0, 0, 0, 0.35], 0.3], [[...c3, 1], 1]])})`);
    add(bg, 'v5-a', `inset:0;background:linear-gradient(180deg,${skia([[[0, 0, 0, 0.3], 0.75], [[0, 0, 0, 0], 1]])})`);
    const front = add(view, 'v5-a', 'inset:0');   // everything over the ground
    // the content column: it moves under the top row, and its edges fade by how far it has moved (A.RJ)
    const rows = { title: 200, date: 258, chip: 298, place: 334, divider: 390, refl: 423, text: 457 };
    const win = add(front, 'v5-a', 'inset:0;overflow:hidden'), content = add(win, 'v5-a', 'left:0;top:0;width:100%;will-change:transform');
    add(content, 'v5-a v5-m', `left:0;width:100%;top:${U(rows.title)};text-align:center;font-size:${U(32)};line-height:${U(41.6)};white-space:pre;color:#fff`, esc(b.title));
    add(content, 'v5-a', `left:0;width:100%;top:${U(rows.date)};text-align:center;font-size:${U(16)};line-height:${U(24)};white-space:pre;color:#fff`, `${b.day || DAY}  ${rangeLabel(b.s, b.e)}`);
    const chips = add(content, 'v5-a', `left:0;width:100%;top:${U(rows.chip)};height:${U(28)};display:flex;justify-content:center`);
    add(chips, 'v5-m', `padding:0 ${U(8)};background:${col};font-size:${U(12)};line-height:${U(28)};color:#fff;white-space:pre`, b.p.toUpperCase());
    (b.acts || []).forEach((a, i) => add(chips, 'v5-m', `margin-left:${U(i ? 8 : 16)};padding:0 ${U(8)};font-size:${U(12)};line-height:${U(28)};color:#fff;white-space:pre`, esc(a.toUpperCase())));
    const place = add(content, 'v5-a', `left:0;width:100%;top:${U(rows.place)};height:${U(40)};display:flex;justify-content:center;align-items:center`);
    icon(place, IC.place, 20, '#fff');
    add(place, 'v5-m', `margin-left:${U(10)};font-size:${U(14)};letter-spacing:${U(0.93)};line-height:${U(14)};white-space:pre;color:#fff;transform:translateY(${U(-1)})`, esc((b.place || 'Add a place').toUpperCase()));
    add(content, 'v5-a', `left:${U(X)};top:${U(rows.divider)};width:${U(CW)};height:${hair()};background:rgba(255,255,255,.3)`);
    // the three buttons, pinned 32 over the foot (A.aIP): Add Media, the energy knob, Reflect
    const rowY = H - 64, foot = add(front, 'v5-a', 'inset:0;will-change:transform');
    const round = (parent, x, y, size, cp, isz, fill, ink) => { const e = add(parent, 'v5-a', `left:${U(x)};top:${U(y)};width:${U(size)};height:${U(size)};border-radius:50%;background:${fill};display:flex;align-items:center;justify-content:center`); icon(e, cp, isz, ink); return e; };
    round(foot, cx - 32 - 24 - 56, rowY - 28, 56, IC.camera, 32, 'transparent', 'rgba(255,255,255,.5)');
    round(foot, cx + 32 + 24, rowY - 28, 56, IC.reflection, 32, 'transparent', 'rgba(255,255,255,.5)');
    // the knob (A.bby): a frosted 64px circle, white 12% in a 1px line of #a4a7ae over the glass's own shade; rated, the
    // reading and the bolt in a 2px ring that is white for as much of the way round as the reading; not yet rated, the open bolt alone
    const knob = add(foot, 'v5-a', `left:${U(cx - 32)};top:${U(rowY - 32)};width:${U(64)};height:${U(64)}`);
    const face = add(knob, 'v5-a', `inset:${U(0.5)};border-radius:50%;overflow:hidden;-webkit-backdrop-filter:blur(${U(48)});backdrop-filter:blur(${U(48)})`);
    add(face, 'v5-a', `left:${U(-24)};top:${U(-20)};width:${U(112)};height:${U(112)};border-radius:50%;background:rgba(0,0,0,.25);filter:blur(${U(14.36)})`);
    add(knob, 'v5-a', 'inset:0', '<svg viewBox="-32 -32 64 64" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><circle r="32" fill="rgba(255,255,255,.12)"/><circle r="31.5" fill="none" stroke="#a4a7ae" stroke-width="1"/></svg>');
    const LEN = 2 * Math.PI * 30;
    const kring = add(knob, 'v5-a', 'inset:0', `<svg viewBox="-32 -32 64 64" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><circle r="30" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="2"/><circle data-arc r="30" fill="none" stroke="#fff" stroke-width="2" transform="rotate(-90)"/></svg>`);
    const karc = kring.querySelector('[data-arc]');
    const kval = add(knob, 'v5-a', `left:${U(-28)};top:${U(20)};width:${U(120)};height:${U(24)};display:flex;align-items:center;justify-content:center;padding-left:${U(4)}`);
    const knum = add(kval, '', `font-size:${U(16)};line-height:${U(24)};color:#fff;white-space:pre`);
    icon(kval, IC.bolt, 20, '#fff', `margin-left:${U(1)};transform:translateY(${U(0.5)})`);
    const kopen = add(knob, 'v5-a', 'inset:0;display:flex;align-items:center;justify-content:center');
    icon(kopen, IC.energy, 20, '#fff');
    let kshown;
    const setKnob = (v) => {   // v: 0 to 10, or null before the block is rated
      if (v === kshown) return; kshown = v;
      show(kopen, v == null ? 1 : 0); show(kring, v == null ? 0 : 1); show(kval, v == null ? 0 : 1);
      if (v != null) { knum.textContent = eLabel(v); karc.setAttribute('stroke-dasharray', `${((LEN * v) / 10).toFixed(2)} ${LEN.toFixed(2)}`); }
    };
    setKnob(null);
    // the top row (EventDetail's TopRow): CLOSE, the hours lived at the block's start, more, EDIT
    const top = add(front, 'v5-a', 'inset:0');
    const word = (x, text) => add(top, 'v5-a v5-m', `left:${U(x)};top:${U(25.6)};font-size:${U(14)};letter-spacing:${U(0.93)};line-height:${U(17.7)};color:#fff;white-space:pre`, text);
    word(32.5, 'CLOSE');
    add(top, 'v5-a v5-m', `left:0;width:100%;top:${U(25.5)};text-align:center;font-size:${U(14)};letter-spacing:${U(1.12)};line-height:${U(21)};color:rgba(255,255,255,.5);white-space:pre`, esc(b.hours || ''));
    icon(add(top, 'v5-a', `left:${U(W - 124.87)};top:${U(16)};width:${U(40)};height:${U(40)};background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center`), IC.more, 20, '#fff');
    word(W - 84.87 + 16.4, 'EDIT');

    const api = { panel, view, front, setKnob, rows, el: { panel, view, win, content, foot, top, knob, knum, kopen, kval } };
    // drawn in to a tile's band (in the card's px), its parts going first and then the whole of it
    api.draw = (k, row, parts, all) => {
      panel.style.clipPath = k <= 0 ? 'none' : `inset(${U((row.y * k) / PS)} 0 ${U(((CARD - row.y - row.h) * k) / PS)} 0)`;
      show(front, parts); show(panel, all);
    };

    /* THE QUICK RATER (QuickRater: the app's A.d__ over the past block's view, its dial A.RN). A press on the knob opens
       it over the whole panel at once: the view behind blurs (to sigma 6 over 300ms), black comes down over it (clear
       at the top, whole from 65% down), the light stands at the value, and the dial: a 56px ring holding the reading
       and the bolt, a 2 by 32 needle under it, and a ruler of 1 by 12 ticks 71 apart that slides under the needle so
       the value is always at the middle (the tick under the needle at a fifth). Dragged from the knob the value follows
       the finger, right is up; let go, it is saved, the rater fades and the knob holds the reading */
    if (o.rater) {
      const FOOT = H - 58, RY = FOOT - 68, TOPO = 104, ocy = TOPO + (H - TOPO) / 3;
      const rater = add(panel, 'v5-a', 'inset:0;overflow:hidden');
      add(rater, 'v5-a', 'inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,#000 65%)');
      // the light (the app's Orb, its top at 104): two fills, the blurred light added, the glow dodged a hundred higher,
      // the spectrum screened from its lower right, and a blue grey dodged over all of it
      add(rater, 'v5-a', 'inset:0;background:rgba(10,10,10,.667)');
      add(rater, 'v5-a', 'inset:0;background:linear-gradient(180deg,rgba(0,0,0,0),#000)');
      const obg = pic(rater, 'orb-bg.jpg', 'mix-blend-mode:plus-lighter'), ofg = pic(rater, 'orb-fg.jpg', 'mix-blend-mode:color-dodge');
      const turn = add(rater, 'v5-a', `inset:0;transform:rotate(-9deg);transform-origin:${U(cx)} ${U(TOPO + (H - TOPO) / 2)};mix-blend-mode:screen`);
      const odf = pic(turn, 'orb-diff.jpg', `left:${U(cx + 100 - 275)};top:${U(ocy + 100 - 275)};width:${U(550)};height:${U(550)};object-fit:fill;filter:blur(${U(20)})`);
      add(rater, 'v5-a', 'inset:0;background:#5a6a7d;mix-blend-mode:color-dodge');
      const ticks = [];
      for (let k = 0; k <= 10; k++) ticks.push(add(rater, 'v5-a', `top:${U(FOOT - 12)};width:${hair()};height:${U(12)};background:rgba(164,167,174,.5)`));
      add(rater, 'v5-a', `left:${U(cx - 1)};top:${U(FOOT - 32)};width:${U(2)};height:${U(32)};background:#fff`);
      const RR = 25.75, RLEN = 2 * Math.PI * RR;
      const ring = add(rater, 'v5-a', `left:${U(cx - 30)};top:${U(RY - 30)};width:${U(60)};height:${U(60)}`,
        `<svg viewBox="-30 -30 60 60" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><circle data-full r="28" fill="rgba(255,255,255,.3)"/><circle r="${RR}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="2"/><circle data-arc r="${RR}" fill="none" stroke="#fff" stroke-width="2" transform="rotate(-90)"/></svg>`);
      const rarc = ring.querySelector('[data-arc]'), rfull = ring.querySelector('[data-full]');
      const rval = add(ring, 'v5-a', `left:${U(30 - 40 + 1.5)};top:${U(30 - 12.5)};width:${U(80)};height:${U(24)};display:flex;align-items:center;justify-content:center`);
      const rnum = add(rval, '', `font-size:${U(14)};line-height:${U(24)};color:#fff;white-space:pre`);
      icon(rval, IC.bolt, 15, '#fff', `margin-left:${U(1)}`);
      const box = (im, x, y, s) => { im.style.left = U(x - s / 2); im.style.top = U(y - s / 2); im.style.width = U(s); im.style.height = U(s); };
      // e: the value, 0 to 1. alpha: how much of the rater is there. sigma: the view's blur
      api.rate = (e, alpha, sigma) => {
        view.style.filter = sigma > 0.02 ? `blur(${U(sigma)})` : 'none';
        if (!show(rater, alpha)) return;
        box(obg, cx, ocy, mix(400, 800, e)); obg.style.opacity = (0.2 + e * 0.5).toFixed(3);
        box(ofg, cx, ocy - 100, mix(100, 400, e)); ofg.style.opacity = (e * 0.5).toFixed(3);
        odf.style.opacity = (clamp01(e - 0.5) * 0.25 + (e > 0.9 ? e - 0.9 : 0)).toFixed(3);
        const mark = Math.round(e * 10);
        ticks.forEach((tk, k) => { tk.style.left = U(cx + 71 * k - e * 711); tk.style.opacity = k === mark ? '0.2' : '1'; });
        rarc.setAttribute('stroke-dasharray', `${(RLEN * e).toFixed(2)} ${RLEN.toFixed(2)}`);
        rfull.style.display = e >= 1 ? '' : 'none';
        const text = eLabel(e * 10);
        if (rnum.textContent !== text) rnum.textContent = text;
      };
      api.rate(0.5, 0, 0);
      Object.assign(api.el, { rater, ticks, rnum, ring });
    }

    /* THE REFLECTION, WRITTEN IN THE VIEW (ViewMode2's InlineEditor and EditorToolbar; the app's A.Rb). Under the line:
       REFLECTION, then the field. Empty, it reads "Start typing or" at 24 beside a USE VOICE pill. As words go in they
       stand in Season Mix at the size their number gives (40 for a few, down to 24 at 250 letters), on lines 1.4 high,
       wrapped inside the column's 12px insets, with a 2px caret the line's height. Under the field, held 24 over the
       panel's foot: a small USE VOICE pill once there are words, and the row of Cancel, the seven tools and Done, which
       is white once there is something to save. The content moves up just far enough to keep the caret's line clear of
       them, fading as it goes under the top. Two small departures, both for a panel this short: the app keeps 88 under
       the caret and so lets the line being written run 24 under the pill, here 120 are kept once there are words, so
       the line stands clear of it; and the app's fade (clear at the panel's top, whole 200 down) would leave the
       title showing faintly through the top row, so here nothing of the content shows in the top row's own 56px */
    if (o.editor) {
      const EW = CW - 24, EX = X + 12, PH_SIZE = 24, PH_LH = PH_SIZE * 1.4, SHADOW = `0 ${U(2)} ${U(5.62)} rgba(0,0,0,.05),0 ${U(4)} ${U(7.93)} rgba(0,0,0,.1)`;
      show(foot, 0);
      add(content, 'v5-a v5-m', `left:0;width:100%;top:${U(rows.refl)};text-align:center;font-size:${U(12)};letter-spacing:${U(1)};line-height:${U(18)};color:rgba(255,255,255,.5);white-space:pre`, 'REFLECTION');
      const field = add(content, 'v5-a v5-s', `left:${U(EX)};top:${U(rows.text)};width:${U(EW)};color:#fff;white-space:pre;text-shadow:${SHADOW};-webkit-text-stroke:0`);
      const empty = add(field, 'v5-a', `left:0;top:0;height:${U(PH_LH)};display:flex;align-items:center;font-size:${U(PH_SIZE)};line-height:${U(PH_LH)}`);
      add(empty, '', '', 'Start typing or');
      const pill = (parent, small, css) => {   // USE VOICE (A.aKA): white 10%, the waveform and the words
        const e = add(parent, '', `height:${U(small ? 32 : 40)};border-radius:${U(40)};background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;white-space:pre;text-shadow:none;${css || ''}`);
        icon(e, IC.voice, small ? 16 : 20, '#fff');
        add(e, 'v5-m', `margin-left:${U(8)};font-size:${U(small ? 12 : 14)};letter-spacing:${U(small ? 0 : 1)};line-height:1;color:#fff`, 'USE VOICE');
        return e;
      };
      pill(empty, false, `flex:none;margin-left:${U(8)};width:${U(240)}`);
      const lines = add(field, 'v5-a', 'left:0;top:0'), caret = add(field, 'v5-a', `width:${U(2)};background:#fff`);
      const bar = add(front, 'v5-a', 'inset:0');
      const small = add(bar, 'v5-a', `left:0;width:100%;height:${U(32)};display:flex;justify-content:center`);
      pill(small, true, `padding:0 ${U(16)}`);
      const row = add(bar, 'v5-a', `left:0;width:100%;height:${U(40)}`);
      round(row, X, 0, 40, IC.cancel, 20, 'rgba(255,255,255,.1)', '#fff');
      [IC.bold, IC.italic, IC.underline, IC.bulleted, IC.numbered, IC.link, IC.clear].forEach((cp, i) => round(row, cx - 164 + i * 48, 0, 40, cp, 20, 'transparent', '#fff'));
      const done = round(row, X + CW - 40, 0, 40, IC.check, 20, 'rgba(255,255,255,.1)', '#fff'), tick = done.firstChild;
      // the field's lines (the app's wrap: on the spaces, each line keeping the spaces that end it)
      const wrap = (text, size) => {
        const out = []; let pos = 0;
        text.split('\n').forEach((para) => {
          let line = '', start = pos;
          para.split(/(?<= )/).forEach((w) => { if (line && widthOf((line + w).trimEnd(), size, "'Season Mix'") > EW) { out.push({ start, text: line }); start += line.length; line = ''; } line += w; });
          out.push({ start, text: line }); pos += para.length + 1;
        });
        return out;
      };
      const state = (text) => {   // the field with these words in it
        const size = reflSize(text.trim().length), lh = size * 1.4, ls = text ? wrap(text, size) : [];
        const fieldH = ls.length ? ls.length * lh : PH_LH, actionsH = text ? 32 + 16 + 40 : 40, edRow = rows.text + fieldH + 24 + 16;
        const max = Math.max(0, edRow + actionsH + 60 - H), last = ls[ls.length - 1];
        return { size, lh, ls, fieldH, actionsH, edRow, max, caretX: last ? widthOf(last.text, size, "'Season Mix'") : 0, caretY: ls.length ? (ls.length - 1) * lh : 0,
          sc: Math.min(max, Math.max(0, rows.text + fieldH + (text ? 120 : 88) - H)) };
      };
      /* the content's place at every moment of the writing: each change of the field moves it, eased over 260ms.
         at(n): the moment the nth letter goes in */
      api.plan = (text, at) => {
        const st = []; for (let n = 0; n <= text.length; n++) st.push(state(text.slice(0, n)));
        const moves = []; for (let n = 1; n <= text.length; n++) if (Math.abs(st[n].sc - st[n - 1].sc) > 0.01) moves.push([at(n), st[n].sc - st[n - 1].sc]);
        return { st, scroll: (t) => moves.reduce((s, [t0, d]) => s + d * INOUT(prog(t, t0, 0.26)), st[0].sc) };
      };
      Object.assign(api.el, { field, empty, lines, caret, small, row, done });
      let shown = -1, shownPlan = null, mask = '';
      // n letters of the text are in, at time t; press: Done going down (0 to 1)
      api.write = (text, n, t, plan, press) => {
        const s = plan.st[n], sc = plan.scroll(t);
        if (n !== shown || plan !== shownPlan) {
          shown = n; shownPlan = plan;
          show(empty, n ? 0 : 1);
          lines.innerHTML = s.ls.map((l, i) => `<div style="position:absolute;left:0;top:${U(i * s.lh)};font-size:${U(s.size)};line-height:${U(s.lh)};white-space:pre">${esc(l.text)}</div>`).join('');
          caret.style.left = U(s.caretX); caret.style.top = U(s.caretY); caret.style.height = U(n ? s.lh : PH_LH);
          show(small, n ? 1 : 0);
          done.style.background = n ? '#fff' : 'rgba(255,255,255,.1)'; tick.style.color = n ? '#000' : '#fff';
        }
        show(caret, n < text.length && n > 0 ? 1 : (t * 1000) % 1000 < 500 ? 1 : 0);   // steady while the letters go in, else half a second on, half off
        content.style.transform = `translateY(${U(-sc)})`;
        const m = `linear-gradient(180deg,rgba(0,0,0,${(1 - clamp01(sc / 48)).toFixed(3)}) 0,#000 ${U(200)},#000 calc(100% - ${U(100)}),rgba(0,0,0,${(1 - clamp01((s.max - sc) / 48)).toFixed(3)}) 100%)` +
          (sc > 0.5 ? `,linear-gradient(180deg,transparent ${U(56)},#000 ${U(96)})` : '');
        if (m !== mask) { mask = m; win.style.webkitMaskImage = m; win.style.maskImage = m; win.style.webkitMaskComposite = 'source-in'; win.style.maskComposite = 'intersect'; }
        const topY = Math.min(s.edRow - sc, H - 24 - s.actionsH);
        small.style.top = U(topY); row.style.top = U(topY + s.actionsH - 40);
        done.style.transform = `scale(${(1 - 0.1 * press).toFixed(3)})`;
      };
    }
    return api;
  }


  /* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 THE WEEK, AS LIVED: the clone's own, block for block. The persona's Time Blocks for October 18 to 24
     in the clone's world (alex-orientation) exactly as the clone shows them on that Saturday night in a window 1280 by 800:
     the same 54 blocks in the same places, with their names, readings, marks and photos. It has to be: when the week has
     filled, the page hands over to films recorded from the clone (the Data Explorer), and the two are one picture at the
     hand-over. The list is tools/v10/week.json, made from the clone by tools/v10/week_from_clone.py and put here by
     tools/v10/make_v10.py; the photos are assets/v10/c-NN.webp.
     (The first build of this page had a week of its own making, with the trail run on Wednesday as a planned block, for the
     part that then opened it. That part now has a column of its own, so the hero's week is simply the world's.)
     [day, from, to (minutes of the day, as drawn), pillar, name, the energy reading (null: not rated, the app shows a dash),
     its marks (r a reflection, p people, l a place), its photo, the hours it names where they are not the hours drawn] */
  const MARK = { r: IC.reflection, p: IC.people, l: IC.place };
  const A10 = new URL('../v10/', BASE).href;   // assets/v10/: the week's photos and the Data Explorer's films
  // Use the original capture on small screens and the higher-density take
  // when the rendered window needs more detail or sits on a Retina display.
  FV.timeFilm = (root, video) => {
    const pixels = root.getBoundingClientRect().width * (window.devicePixelRatio || 1);
    return pixels > 1280 && !navigator.connection?.saveData && video?.canPlayType('video/mp4; codecs="avc1.640034"')
      ? 'dx-time-hd' : 'dx-time';
  };
  const WEEK = [[0,0,450,"sleep","Sleep",7.1,"l",null,[1380,450]],[0,450,480,"life","Slow Morning",5.4,"l",null,null],[0,480,585,"health","Long Run with Dana \u2014 Crissy to Bridge",8.2,"rpl","c-01.webp",null],[0,585,630,"health","Recovery \u2014 Sauna & Plunge",8.5,"rl","c-02.webp",null],[0,630,720,"life","Returns + Pharmacy",5.9,"",null,null],[0,720,900,"life","Picnic with the Wilsons \u2014 Dolores Park",8.8,"rpl","c-03.webp",null],[0,900,990,"work","Catch-up \u2014 Week Ahead Prep",5.9,"l",null,null],[1,420,450,"life","Eggs & Toast with the Kids",6.3,"l",null,null],[1,450,480,"life","Dropoff \u2014 Mia & Theo (Sarah had early call)",6.8,"pl",null,null],[1,480,510,"life","Commute \u2014 Tim Ferriss Episode",5.9,"",null,null],[1,510,690,"work","Deep Work \u2014 Board Deck",8.8,"rl","c-04.webp",null],[1,690,720,"work","Focus Block \u2014 Exec Memo",8.5,"rl","c-05.webp",null],[1,720,765,"health","Trace SF \u2014 Push Day",7.5,"rl","c-06.webp",null],[1,765,795,"life","Working Lunch \u2014 Pricing Discussion",6.8,"l",null,null],[1,795,840,"work","Client Sync \u2014 Northwind Renewal",6.2,"l",null,null],[1,840,870,"work","1:1 with Jordan",6.9,"rpl",null,null],[1,870,930,"work","All Hands \u2014 Lumen",6.1,"l",null,null],[2,420,450,"life","Breakfast \u2014 Cereal Morning",7.1,"rl","c-07.webp",null],[2,450,480,"life","Dropoff \u2014 Theo to Kindergarten",6.9,"pl",null,null],[2,480,540,"work","1:1 with Erik (Coach)",7.1,"rpl",null,null],[2,540,600,"work","Deep Work \u2014 Forecast Launch Plan",8.5,"rl","c-08.webp",null],[2,600,720,"work","Project Work \u2014 Q3 Planning",7.8,"l",null,null],[2,720,765,"health","Equinox \u2014 Compound Lifts",7.8,"rl","c-09.webp",null],[2,765,795,"life","Quick Lunch \u2014 Sweetgreen",6.9,"rl","c-10.webp",null],[2,795,825,"work","1:1 with Naomi",7.1,"rpl","c-11.webp",null],[2,825,870,"work","UX Review \u2014 Enterprise Console",6.7,"l",null,null],[2,870,930,"work","Sprint Demos \u2014 Eng",5.9,"l",null,null],[3,420,450,"life","Family Breakfast \u2014 Pancakes",6.4,"l","c-12.webp",null],[3,450,480,"life","School Run",5.9,"pl",null,null],[3,480,510,"life","Walk + BART to Office",6.0,"",null,null],[3,510,600,"work","Deep Work \u2014 Enterprise Motion",7.6,"rl","c-13.webp",null],[3,600,720,"work","Project Work \u2014 Pricing Model",6.0,"l",null,null],[3,720,780,"life","Lunch at Marufuku",6.4,"l",null,null],[3,780,825,"work","1:1 with Rachel (CEO)",5.8,"pl",null,null],[3,825,870,"work","Design Review \u2014 Component Library",6.0,"l",null,null],[3,870,930,"work","Sprint Review & Demos",5.3,"l",null,null],[4,420,450,"life","Family Breakfast",6.1,"l",null,null],[4,450,540,"life","Drive to Sonoma \u2014 Podcast",7.0,"",null,null],[4,540,1020,"work","Leadership Offsite \u2014 Sonoma",8.6,"rpl",null,null],[5,420,450,"life","Offsite Breakfast \u2014 Leadership Team",7.3,"rpl",null,null],[5,450,480,"life","FaceTime with the Kids Before School",6.1,"rpl",null,null],[5,480,540,"work","Coffee + Email Triage",5.8,"l",null,null],[5,540,720,"work","Offsite \u2014 2027 Bets Readout",8.0,"pl",null,null],[5,720,780,"life","Offsite Lunch \u2014 Last Session",7.3,"l",null,null],[5,780,870,"life","Drive Home from Sonoma",6.4,"r",null,null],[5,870,930,"work","Wrap Up \u2014 Weekly Update",6.4,"l",null,null],[6,0,450,"sleep","Sleep",7.6,"l",null,[1380,450]],[6,450,510,"life","Slow Coffee + Newsletter Catchup",7.3,"l",null,null],[6,510,540,"health","Trail Run \u2014 Lands End",8.9,"rl","c-15.webp",null],[6,540,630,"life","Mia's Soccer Game \u2014 Crissy Field",8.6,"rpl",null,null],[6,630,690,"life","Family Breakfast \u2014 Pancakes",null,"l","c-16.webp",null],[6,690,780,"life","Theo's Playdate",8.1,"rpl",null,null],[6,780,840,"life","Lunch with Priya",7.8,"pl","c-17.webp",null],[6,840,930,"life","Costume Shopping with the Kids",7.8,"rp",null,null]];
  const DAYS7 = [['SUN', '18'], ['MON', '19'], ['TUE', '20'], ['WED', '21'], ['THU', '22'], ['FRI', '23'], ['SAT', '24']];
  /* THE BLOCK THAT OPENS: the trail run at Lands End (8.9 in the app; "an 8.9 trail run at Lands End" is the first thing its own
     Insights write-up names). Wednesday's, at 10:45. The centered calendars show the completed run; the standalone column starts with the planned block. The reflection is the block's own in the clone's world; the hours
     lived are the app's count for that Wednesday. */
  const RUN_PHOTO = '../v9/p-01.webp';
  const RUN = { title: `Trail Run ${D} Lands End`, s: 645, e: 735, p: 'health', place: 'Lands End', acts: ['Workout'], hours: 'H///375081', day: 'Wednesday, Oct 21', energy: 8.9, say: 'Trail run at Lands End. Foggy and cold. Magic.' };

  /* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 THE HERO'S APP: whole, as the clone draws live v1.83 in a window 1280 by 800 (the rail, the top bar,
     the days' names 73 down, the hours from 125 down, an hour 80px, the days from 199 across with 9px between them and 72
     kept at the right for the Data Explorer's button, each block 1px inside its slot). It is Saturday night: the week is over.
     IT FILLS: fill(m), m from 0 (the week empty) to 1 (every block in it), either way. The blocks land one
     here, one there, in an order drawn once (the same every time the page is opened), each as a block lands in the app (from
     94%, 8px low, its pillar's light opening round it and going). The page had the scroll fill it at first; now it plays by
     itself, once (run(), under the Data Explorer's note). */
  FV.v10hero = (root, { trailRun = false } = {}) => {
    const AWT = 1280, AHT = 800, GRIDX = 199, HEADY = 73, GRIDY = 125, T0 = 420, PITCH = (AWT - GRIDX - 72) / 7, COLW = PITCH - 9, NOW = 6;
    const colX = (i) => GRIDX + i * PITCH, yOf = (min) => ((min - T0) / 60) * HOUR;
    const lay = stage(root, AWT, AHT, 'v10cal');
    const { app, dx } = appFrame(lay, AWT);
    const columnWidth = `var(--hero-column-width,${U(COLW)})`;
    const columnLeft = (day) => `calc(${U(GRIDX)} + ${day} * var(--hero-pitch,${U(PITCH)}))`;
    app.style.borderRadius = '0';   // (the window it stands in has the corners)
    dx.style.left = U(GRIDX + 7 * PITCH + 12);
    const HOURS = [8, 9, 10, 11, 12, 13, 14, 15];
    HOURS.forEach((hr) => { const c = clockOf(hr * 60); add(app, 'v5-a v5-m', `left:${U(GRIDX - 47)};width:${U(39)};top:${U(GRIDY + yOf(hr * 60) - 6.75)};height:${U(13.5)};text-align:right;font-size:${U(9)};letter-spacing:${U(0.8)};line-height:${U(13.5)};color:${GREY2};white-space:pre`, `${c.t} ${c.ap}`); });
    add(app, 'v5-a', `left:${U(GRIDX)};top:${U(GRIDY)};width:calc(7 * var(--hero-pitch,${U(PITCH)}) - ${U(9)});height:1px;margin-top:-1px;background:#464646`);
    DAYS7.forEach(([name, num], i) => {
      const h = add(app, 'v5-a v5-m', `left:${columnLeft(i)};top:${U(HEADY)};width:${columnWidth};height:${U(52)};text-align:center;color:${GREY}`);
      add(h, '', `margin-top:${U(3.5)};font-size:${U(10)};letter-spacing:${U(0.8)};line-height:${U(15)}`, name);
      const dn = add(h, '', `margin:${U(6.5)} auto 0;width:${U(i === NOW ? 26 : 40)};font-size:${U(14)};letter-spacing:${U(1.12)};line-height:${U(21)}`, num);
      if (i === NOW) { dn.style.background = '#fff'; dn.style.color = '#000'; dn.style.paddingLeft = U(1.1); }   // today, as the app marks it: the date in a white box
      HOURS.forEach((hr) => add(app, 'v5-a', `left:${columnLeft(i)};top:${U(GRIDY + yOf(hr * 60))};width:${columnWidth};height:1px;background-image:linear-gradient(90deg,rgba(113,118,128,.5) 50%,transparent 50%);background-size:${U(8)} 1px`));
    });
    const grid = add(app, 'v5-a', `left:0;top:${U(GRIDY)};width:100%;bottom:0;overflow:hidden`);
    const DASH = { toFixed: () => '-' };   // (a lived block with no reading: the app shows a dash before the bolt)
    // The centered hero previews the same Wednesday trail run used by the detail scene.
    const week = trailRun ? WEEK.flatMap((row) => {
      if (row[0] !== 3) return [row];
      if (row[1] === 600) return [
        [3, 600, RUN.s, ...row.slice(3)],
        [3, RUN.s, RUN.e, RUN.p, RUN.title, RUN.energy, 'rl', RUN_PHOTO, null],
      ];
      return [row[1] === 720 ? [3, RUN.e, ...row.slice(2)] : row];
    }) : WEEK;
    const blocks = week.map(([d, s, e, p, title, energy, marks, photo, named], i) => ({ d, s, p, title,
      ...appBlock(grid, { x: colX(d), y: yOf(s), w: COLW, h: ((e - s) / 60) * HOUR, p, title, s, e, range: named, energy: energy == null ? DASH : energy, badges: (marks || '').split('').map((m) => MARK[m]), cover: photo ? `${A10}${photo}` : null, turn: 0.9 + i * 1.7 }) }));
    if (trailRun) blocks.forEach(({ d, e, p }) => {
      e.dataset.heroPillar = p;
      e.style.left = columnLeft(d);
      e.style.width = columnWidth;
    });
    /* a name that has one line to itself is cut where it runs out of room, letter by letter, as the clone cuts it ("1:1 with Erik
       (Coac..."); the kit's own cut is at the last whole word ("1:1 with Erik..."), which is right for its cards but is not
       what the film this week hands over to shows */
    blocks.forEach((b) => b.e.querySelectorAll('[style*="-webkit-line-clamp:1;"], [style*="-webkit-line-clamp: 1;"]').forEach((t) => { t.style.display = 'block'; t.style.whiteSpace = 'nowrap'; t.style.textOverflow = 'ellipsis'; }));
    // the order they land in, and when (on the fill's own clock: SPAN of the landing's seconds from empty to full)
    const N = blocks.length, r = rand(20261024), order = blocks.map((_, i) => i);
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const k = order[i]; order[i] = order[j]; order[j] = k; }
    /* (SPAN was 4.4, the last block beginning 2.98s in. MATT 11/25: "In the hero section, can you populate the time blocks faster".
       Now the last of the 54 begins 1.68s in, and run() plays this clock at one and a half times: on the page the blocks
       begin over 1.1s where it was 2.4, and the last is in its place at 1.5s where it was 2.8.) */
    const SPAN = 3.1, LAST = SPAN - 0.52 - 0.9;
    order.forEach((bi, k) => { blocks[bi].at = (k / (N - 1)) * LAST; });
    let mNow = -1;
    function fill(m) {
      m = clamp01(m);
      if (m === mNow) return;
      mNow = m;
      const t = m * SPAN;
      blocks.forEach((b) => { land(b.e, landing(t, b.at), b.p); if (t >= b.at + 1.42) b.e.style.transform = 'none'; });
    }
    fill(reduce.matches ? 1 : 0);

    /* \u2500\u2500 THE DATA EXPLORER, once the week is full. MATT 11/24: "when we get to the end of the calendar populating, I think we need
       to have the right data explorer drawer pull out and show some time pillar patterns (the highlighting of certain time
       blocks), switch to the energy view, then time alignement. You've done all this before. Just add to the end of the
       sequence." Three films of the clone as live v1.83 draws it, recorded frame by frame in one take at this stage's own
       size (review/product-update-v10-1124/source/dxrec.mjs), each beginning exactly where the one before it ended, and the
       first on the week just filled, the drawer shut:
         0  TIME        the Data Explorer's button is pressed and the drawer pulls out (the days narrow to make room, as the app
                        makes it); the pillars' wheel, 91.4% of the week accounted for; the pointer goes over Work, then
                        Life, then Health, and the app lights that pillar's Time Blocks in the week
         1  ENERGY      its tab pressed: the week turns to its Energy layer, the orb opens on 7.1
         2  ALIGNMENT   its tab pressed: the two circles come together as the score counts up to 85, Intentional
       dx(i) brings one up and plays it from its start (dx(-1): none, the week itself). Going back up the page, a part is
       shown as it ended (its last frame, a picture). Each film lies over the ones before it, which stay as they ended, so a
       film that is still loading shows the picture it begins on.
       NOW IT IS ONE FILM, AND IT PLAYS BY ITSELF. MATT 11/24, late: "one last change on the hero -- instead of the hero calendar
       animation being scroll driven, I think the blocks auto populate, then the only section that drawers out is the time
       allotment -- that scrolls through (as it currently does), then it closes that drawer and leaves the calendar
       populated." So dx-time is a new take (review/product-update-v10-1124/source/dxtime.mjs): the drawer out on Time, the
       pointer over Work, Life and Health in turn as before, then the drawer's own button pressed and the drawer shut, the
       film ending on the week it began on. Energy and Alignment are not shown here any more (they have their own step
       each under "This is Time Intelligence."). run() plays the whole of it once: the week fills on its own clock,
       quicker than a block lands in the app; the film, as soon as the last block is in its place; and the week is left as
       it is, full. */
    const layers = ['dx-time'].map((name, k) => {
      const e = add(root, '', `position:absolute;inset:0;z-index:${2 + k};opacity:0;visibility:hidden;pointer-events:none`);
      const im = Object.assign(document.createElement('img'), { alt: '' }); im.decoding = 'async'; im.dataset.src = `${A10}${name}.webp`; im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none';
      e.appendChild(im);
      let v = null;
      if (!reduce.matches) { v = film('', '', false); v.preload = 'none'; v.dataset.src = `${A10}${name}.mp4`; v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:fill'; e.appendChild(v); v.addEventListener('error', () => { v.style.display = 'none'; im.style.display = 'block'; });
        v.addEventListener('playing', () => { e.style.background = '#000'; }); }   // (see snap(), under here)
      im.style.objectFit = 'fill';
      return { e, im, v };
    });
    /* THE FILM ON WHOLE PIXELS. MATT 11/25, with a picture of the app's foot while the drawer was out: "There's artifacting going
       on the bottom. There's single pixel horizontal lines that aren't a part of the clone or the product." The app's box
       is seldom a whole number of the screen's pixels in the page, and a browser puts a film on whole pixels in its own
       way, which is not the way it paints what is drawn (the film: its top rounded, then its height rounded; what is
       drawn: its foot rounded). At about one window width in four the film stopped a pixel short of the app's foot, and
       the week drawn under it, its days at their full width, showed there as a line under the film's narrowed days and its
       drawer. So the film's layer is put on whole pixels here: out to the first whole pixel at or past the app's box on
       each side (the window the app stands in cuts it there), the film filling it (less than a pixel of stretch over the
       whole app). And once the film is playing the layer is black behind it, the app's own ground, so that nothing drawn
       under it can show whatever a browser does with a film's edge.
       (Measured on a double-density screen at 41 window widths, 1280 to 1920: the line at 11 of them before, 1728 among
       them, and at none after; the film's foot where the drawn week's is at all 41. review/product-update-v10-1124/source/
       sweepreal.mjs and sweep.py.) */
    const snap = () => { const d = window.devicePixelRatio || 1, b = root.getBoundingClientRect(); if (!(b.width > 0)) return;
      const lo = (x) => Math.floor(x * d) / d - x, hi = (x) => x - Math.ceil(x * d) / d;
      const box = `${lo(b.top)}px ${hi(b.right)}px ${hi(b.bottom)}px ${lo(b.left)}px`;
      layers.forEach((l) => { l.e.style.inset = box; }); };
    let cur = -1, loaded = false;
    // The centered version uses the film only for the drawer. The calendar
    // stays live, so the Wednesday block keeps its identity as the days widen.
    const drawer = layers[0];
    const drawerWidth = 480, calendarCompression = 417;
    const recordedOpenness = (time) => {
      // dxtime.mjs records the open click at frame 8 and the close at 296.
      const opening = OUT(prog(time, 8 / 60, 0.30));
      const closing = OUT(prog(time, 296 / 60, 0.30));
      return opening * (1 - closing);
    };
    let grabbedDrawer = null;
    function sizeWeek(open) {
      const pitch = PITCH - calendarCompression * open / 7;
      app.style.setProperty('--hero-pitch', U(pitch));
      app.style.setProperty('--hero-column-width', U(pitch - 9));
    }
    function drawDrawer(open, recorded = open) {
      sizeWeek(open);
      const time = drawer.v?.currentTime || 0;
      // The recording's pointer visits Work, Life and Health before leaving the wheel.
      const focused = open === 0 || time < 92 / 60 || time >= 254 / 60 ? ''
        : time < 146 / 60 ? 'work' : time < 200 / 60 ? 'life' : 'health';
      if (app.dataset.heroFocus !== focused) app.dataset.heroFocus = focused;
      app.style.setProperty('--hero-unfocused', (1 - 0.26 * open).toFixed(3));
      drawer.e.style.clipPath = `inset(10.5% 0 0 ${100 * (1 - drawerWidth * recorded / AWT)}%)`;
      drawer.e.style.transform = `translateX(${100 * drawerWidth * (recorded - open) / AWT}%)`;
    }
    if (trailRun) drawDrawer(0);
    function closeDrawer(progress) {
      if (grabbedDrawer !== null) drawDrawer(grabbedDrawer * (1 - progress), grabbedDrawer);
    }

    window.addEventListener('resize', () => { if (cur >= 0) snap(); });
    function load() {
      if (loaded) return;
      loaded = true;
      layers.forEach((l) => {
        l.im.src = l.im.dataset.src;
        if (!l.v) return;
        l.v.preload = 'auto';
        l.v.src = trailRun ? `${A10}${FV.timeFilm(root, l.v)}.mp4` : l.v.dataset.src;
        l.v.load();
      });
    }
    function explore(i, fade = 0.22) {
      i = Math.max(-1, Math.min(layers.length - 1, i));
      if (i === cur) return;
      const back = i < cur; cur = i;
      if (i >= 0) { load(); snap(); }
      layers.forEach((l, k) => {
        if (k > i) { l.e.style.transition = `opacity ${fade}s linear,visibility 0s ${fade}s`; l.e.style.opacity = '0'; l.e.style.visibility = 'hidden'; if (l.v) l.v.pause(); return; }
        l.e.style.transition = 'opacity .22s linear,visibility 0s'; l.e.style.visibility = 'visible'; l.e.style.opacity = '1';
        if (k < i) { if (l.v) l.v.pause(); return; }   // (under the one showing: left as it is)
        const still = back || !l.v;                    // going back up the page: that part as it ended
        l.im.style.display = still ? 'block' : 'none';
        if (l.v) { l.v.style.display = still ? 'none' : 'block'; if (still) l.v.pause(); else { try { l.v.currentTime = 0; } catch (err) { /* not ready: it plays from its start anyway */ } go(l.v); } }
      });
    }
    /* RATE: how fast the fill's clock runs here. DX: where on that clock the film begins: 0.3 after the last block is in its
       place (0.2s on the page), its light still going out as the film comes over it. (It was the whole of the fill, the
       last block's light gone, and then 0.45s of rest: 1.3s between the last block landing and the drawer moving. MATT
       11/25: "there's a delay between when you open the Data Explorer drawer on the right, reduce that delay." Now a
       third of a second. The fill goes on to its end under the film.) */
    const RATE = 1.5, DX = LAST + 0.52 + 0.3;
    let ran = false, over = reduce.matches, settling = false;
    function run() {
      if (ran) return; ran = true;
      if (reduce.matches) { fill(1); return; }
      load();
      const v = layers[0].v; let t0 = 0;
      const end = () => { if (over || settling) return; over = true; if (trailRun) drawDrawer(0); explore(-1); };   // (the film ends on the week, the drawer shut: the week itself is under it)
      if (v) { v.addEventListener('ended', end); v.addEventListener('error', end); } else over = true;
      let begun = false;
      const step = (now) => { if (settling) return; if (!t0) t0 = now; const t = ((now - t0) / 1000) * RATE; if (mNow < 1) fill(t / SPAN);
        if (v && !begun && t >= DX) { begun = true; if (!over) explore(0); }
        if (trailRun && cur >= 0 && v) drawDrawer(recordedOpenness(v.currentTime));
        if (t < SPAN || (trailRun && !over && cur >= 0)) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }
    // Take over the moving drawer at its current position. Early scrolls
    // during the calendar fill still finish the blocks on a shorter clock.
    function finish() {
      if (over || settling) return;
      ran = true;
      settling = true;
      const showingDrawer = cur >= 0;
      if (trailRun && showingDrawer && drawer.v?.readyState >= 2) {
        drawer.v.pause();
        grabbedDrawer = recordedOpenness(drawer.v.currentTime);
        fill(1);
        drawDrawer(grabbedDrawer);
        over = true;
        return;
      }
      const duration = showingDrawer ? 380 : 300;
      const from = Math.max(0, mNow);
      const started = performance.now();
      explore(-1, duration / 1000);
      if (showingDrawer) fill(1);
      const settle = (now) => {
        const p = clamp01((now - started) / duration);
        if (!showingDrawer) fill(mix(from, 1, OUT(p)));
        if (p < 1) requestAnimationFrame(settle);
        else { fill(1); over = true; }
      };
      requestAnimationFrame(settle);
    }
    const origin = trailRun ? blocks.find((b) => b.d === 3 && b.title === RUN.title).e : null;
    const out = { fill, dx: explore, load, run, finish, closeDrawer, sizeWeek, origin, blocks, layers, get scrollDrawer() { return grabbedDrawer ?? 0; }, get filled() { return mNow; }, get part() { return cur; }, get ran() { return ran; }, get over() { return over; } };
    root.__v10 = out;   // (for the checks)
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', `The Existence app on the week of Sunday October 18 to Saturday October 24. The week fills with Time Blocks as it was lived, in the colours of Work, Life, Health and Sleep, each with its name and hours and most with an energy rating; some carry a photo: a long run with Dana, deep work on the board deck, a picnic with the Wilsons, the leadership offsite in Sonoma. Then the Data Explorer opens at the right of the week: where the time went, by pillar, with 91.4% of the week accounted for, and each pillar${Q}s Time Blocks lit in the week in turn. It closes again, and the week stays, full.`);
    return out;
  };

  /* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 TIME BLOCKS INTO THE MARK, AND WHAT IT LEARNED; THEN ONE OF THEM OPENS.
     THE PICTURE began as the first site's section 2 C (index-v3.html ?s2=c; index.html's "It learns you") without its box: at the
     left a column, wires from each of its parts into the mark with light running along them, the mark pulsing as it takes
     each in (its ring goes out every two seconds), and from the mark wires on to what it makes of them. That was one
     card of written findings at first. MATT 11/24: "this section needs to have some well organized but overlapping UI boxes
     that show (in an abstracted way: time alignment, energy, time allocation and AI summary ... I'm trying to show the
     analytics / data as multiple modules." After nine rounds of pictures (review/product-update-v10-1124/module-options) it
     is FOUR MODULES in a neat stack, a wire from the mark to each: Time Alignment, Energy, Time Allocation, AI Summary.
     They are the page's markup (index-v10.html, .mods); their ring, orb and wheel are the app's own, taken from the clone
     without their small words (assets/v10/dx-ring, dx-orb, dx-wheel). They come in once, one after another, when the
     picture is reached, and stay; the light on the wires goes on.
     One round of ten seconds: seven of the column's blocks take a turn at being chosen, 1.2s each.
     MATT 11/24: "instead of the garmin, etc. on the left, this is a column of time blocks." Nine of Wednesday's (see the
     note over COL), as the app draws a Time Block (the kit's appBlock), 400 of the app's px wide. The one whose turn it
     is carries the app's own mark for a block that is chosen (a hairline and a bracket at each corner).
     The mark and the modules are the page's own markup (index-v10.html); the column, the wires and everything that moves are here.

     THEN (scrub(f), f from 0 to 1 by the scroll): the trail run comes out of the column and opens into its view, at the page's
     left, while the rest of the picture goes. step(i) then takes the view through its four dimensions. This is the first
     version's hero, from where the block leaves the week on (tools/v9/v9.src.js: its notes on the flyer, the frame, the four
     dimensions and the reflection as written are over the same lines here). */
  FV.v10block = (root, { origin = null, center = null, docking = false, linearTravel = docking, completedFlight = false, manageOrigin = true } = {}) => {
    const lg = root.querySelector('[data-box="learn"]'), colBox = root.querySelector('[data-box="col"]'), panBox = root.querySelector('[data-box="panel"]'), group = root.querySelector('[data-box="group"]');
    const svg = lg?.querySelector('.wires'), core = lg?.querySelector('.core'), you = lg?.querySelector('.mods'), mods = you ? [...you.children] : [];

    /* \u2500\u2500 the column. MATT 11/24, of the first build (four blocks): "we need to have blocks on top and bottom that are gradient
       faded out to imply that they keep going. do the same for the tentactle coming for them or whatever looks best. also
       you should add more in the visible area. I want a total of like 8-9 blocks on the left". So it is nine of
       Wednesday's, in the day's own order, the heights of a short, a middling and a longer block as the app draws each
       (a row; a name over its marks; its hours, its name and its marks): last night's sleep, going out upward; the
       sunlight walk, breakfast, deep work, THE TRAIL RUN (the fifth of the nine, level with the mark), lunch, a one to
       one, dinner; and tonight's sleep, going out downward. The deep work carries its photo (a block this wide and this
       short shows only a strip of one, so the short ones are left plain). The two at the ends fade to nothing at
       their outer edge, and so do their wires and the light on them (see layout() and loop()). */
    const CW = 400, GAP = 6;
    const COL = [
      { p: 'sleep', title: 'Sleep', s: 1350, e: 370, h: 56, energy: 8.1, marks: 'l', fade: 'up' },
      { p: 'health', title: `Sunlight Walk ${D} Presidio`, s: 370, e: 390, h: 40, energy: 4.3, marks: 'rl' },
      { p: 'life', title: `Family Breakfast ${D} Pancakes`, s: 420, e: 450, h: 40, energy: 6.4, marks: 'l' },
      { p: 'work', title: `Deep Work ${D} Enterprise Motion`, s: 510, e: 600, h: 80, energy: 7.6, marks: 'rl', photo: 'p-26.webp' },
      { p: RUN.p, title: RUN.title, s: RUN.s, e: RUN.e, h: 66, energy: null, marks: '', run: true },
      { p: 'life', title: 'Lunch at Marufuku', s: 735, e: 795, h: 40, energy: 6.4, marks: 'l' },
      { p: 'work', title: '1:1 with Rachel (CEO)', s: 795, e: 825, h: 40, energy: 5.8, marks: 'pl' },
      { p: 'life', title: `Family Dinner ${D} Stir-Fry Night`, s: 1095, e: 1155, h: 68, energy: 7.2, marks: 'l' },
      { p: 'sleep', title: 'Sleep', s: 1350, e: 370, h: 56, energy: 6.8, marks: 'l', fade: 'down' },
    ];
    { let y = 0; COL.forEach((b) => { b.y = y; y += b.h + GAP; }); }
    const CH = COL[COL.length - 1].y + COL[COL.length - 1].h;
    const col = origin ? null : add(stage(colBox, CW, CH, 'v10col'), 'v5-a v5-app', 'inset:0');
    const chosen = (e) => { const k = (css) => `<div class="v5-a" style="width:${U(8)};height:${U(8)};border:0 solid #fff;${css}"></div>`;
      return add(e, 'v5-a', 'inset:0;opacity:0;transition:opacity .5s cubic-bezier(.16,1,.3,1);pointer-events:none', `<div class="v5-a" style="inset:0;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.3)"></div>` +
        k('left:0;top:0;border-left-width:1px;border-top-width:1px') + k('right:0;top:0;border-right-width:1px;border-top-width:1px') + k('left:0;bottom:0;border-left-width:1px;border-bottom-width:1px') + k('right:0;bottom:0;border-right-width:1px;border-bottom-width:1px')); };
    const face = (parent, b, y) => appBlock(parent, { x: 0, y: y - 1, w: CW, h: b.h + 2, p: b.p, title: b.title, s: b.s, e: b.e, energy: b.energy, badges: (b.marks || '').split('').map((m) => MARK[m]), cover: b.photo ? `${A9}${b.photo}` : null, turn: 0.9 + COL.indexOf(b) * 1.7 });
    const blocks = origin ? [] : COL.map((b) => { const f = face(col, b, b.y);
      if (b.fade) { const m = `linear-gradient(${b.fade === 'up' ? '180deg' : '0deg'},transparent 6%,#000 100%)`; f.e.style.webkitMaskImage = m; f.e.style.maskImage = m; }
      return { ...b, e: f.e, mark: chosen(f.e), on: false }; });
    const LIT = blocks.map((b, i) => i).filter((i) => !blocks[i].fade);   // (the ones that take their turn at being chosen: not the two going out)
    const SI = COL.findIndex((b) => b.run), S0 = blocks[SI], RB = COL[SI];

    // \u2500\u2500 what flies: the block's own face over a window on its view (the view stands whole at its last size, in the middle of the window, which grows to it)
    const fly = add(root, '', 'position:absolute;left:0;top:0;overflow:hidden;display:none;z-index:3;will-change:transform,width,height');
    const pv = add(fly, '', 'position:absolute');
    const mk = (b, opt) => {
      const w = add(pv, 'v5', 'position:absolute;inset:var(--detail-inset,0px);container-type:inline-size');
      const V = blockView9(w, b, opt);
      const ground = V.view.firstElementChild;
      // At the perimeter the inset shadow is black under the three colour washes.
      // Paint that same composite on the backing, so a rounded video or overlay
      // edge can never reveal the unshaded pillar colour during a fractional scale.
      const washes = Array.from(ground.children, el => el.style.backgroundImage).filter(Boolean).reverse();
      const fill = PILLAR[b.p];
      ground.style.background = [
        `linear-gradient(${fill},${fill}) center / calc(100% - 8px) calc(100% - 8px) no-repeat`,
        ...washes, '#000',
      ].join(',');
      return { w, V };
    };
    const VA = mk(RUN, { rater: true }), VB = mk(RUN, { editor: true }), VC = mk({ ...RUN, cover: RUN_PHOTO }, {});
    const cbg = VC.V.view.firstChild, cimg = cbg.querySelector('img'), cvid = film(`${A9}hero.mp4`, '', true);
    cvid.preload = 'none'; cvid.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:0';
    const mediaSurface = document.createElement('div');
    mediaSurface.className = 'v5-a run-media-surface';
    mediaSurface.style.inset = 'var(--run-media-inset, 0px)';
    cimg.before(mediaSurface);
    mediaSurface.append(cimg, cvid);
    const flat = add(fly, '', `position:absolute;inset:0;background:${PILLAR[RUN.p]}`);
    // the block's own face, in two: its ground, which grows with the window for the first part of the way and fades as it goes; and its words, which stay their size and go first
    const clone = add(fly, 'v5-a v5-app', 'left:0;top:0;transform-origin:0 0;will-change:transform,opacity');
    const cface = origin ? { e: clone.appendChild(origin.cloneNode(true)) } : face(clone, RB, 0);
    if (origin) Object.assign(cface.e.style, { left: '0', top: '0', transform: 'none', opacity: '1', boxShadow: 'none' });
    const cwords = add(fly, 'v5-a v5-app', 'left:0;top:0;will-change:opacity');
    const words = add(cwords, 'v5-a', origin ? 'inset:0' : `left:0;top:0;width:${U(CW)};height:${U(RB.h)}`);
    words.appendChild(cface.e.lastElementChild);
    /* THE VIEW'S FRAME, the app's own (EventDetail's Edge and Corners): the panel's corners are square; a 1px line of white at 8%
       stands centred on its edge, and at each corner a bracket, two 16px arms 1px wide, in white at 50%. It is drawn over
       the window, not in it (half the line is outside the panel), and comes in as the view opens. */
    const frame = add(root, '', 'position:absolute;left:0;top:0;display:none;pointer-events:none;z-index:4;will-change:transform,width,height,opacity');
    /* A SOFT WHITE LIGHT ROUND THE VIEW once it is whole (MATT 11/24, with a picture of the view open on the near-black page: "after
       this expands to full state, we need an outer white glow, soft and elegant to give it some contrast with the
       background."). It is the light he asked for round the whole product on the first site, with that light's own
       measures (index-v3.html, .s4app, MATT 11/13: "a white blurred soft outer glow": white at 8% over 28px and at 16% over
       110px). It lies under the view, at the view's own place, and comes up over the last of the view's way to its size. */
    /* (a light round the opened view was here: white at first, the first site's light round its whole product, and then for an hour the
       mark's coloured one. MATT 11/24, of the white: "I don't like this white outer glow. Can you use the same one you use for
       this, but move it behind the time block", and of the coloured: "wrong gradient behind the time block. I'm talking about
       the soft white one you have on the back of this section, repeat it". So the view has no light of its own: the part's
       soft wash stands behind it, in the page (.tb__wash). halo is kept as a place only.) */
    const halo = add(root, '', 'position:absolute;left:0;top:0;display:none;pointer-events:none;z-index:2;will-change:transform,width,height,opacity');
    { const line = (css) => add(frame, '', `position:absolute;background:rgba(255,255,255,.08);${css}`), arm = (css) => add(frame, '', `position:absolute;background:rgba(255,255,255,.5);${css}`);
      line('left:-.5px;right:-.5px;top:-.5px;height:1px'); line('left:-.5px;right:-.5px;bottom:-.5px;height:1px'); line('left:-.5px;top:.5px;bottom:.5px;width:1px'); line('right:-.5px;top:.5px;bottom:.5px;width:1px');
      ['left:0;top:0', 'right:0;top:0', 'left:0;bottom:0', 'right:0;bottom:0'].forEach((at) => { const [h, v] = at.split(';'), side = v.split(':')[0];
        arm(`${at};width:var(--arm);height:1px`); arm(`${h};${side}:1px;width:1px;height:calc(var(--arm) - 1px)`); }); }

    // \u2500\u2500 where everything stands (px of the stage), read from the page's boxes; and the wires, in the picture's own px
    const NS = 'http://www.w3.org/2000/svg';
    let G = null, wires = [], curF = 0, seen = 0, settled = false;
    const rect = (el) => { const a = el.getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };
    function layout() {
      const keep = blocks.map((b) => b.e.style.transform), gkeep = group.style.transform; blocks.forEach((b) => { b.e.style.transform = 'none'; }); group.style.transform = 'none';
      mods.forEach((m) => { m.style.transition = 'none'; m.style.transform = 'none'; });   // (they are measured where they rest, not where they wait to come in from)
      const C = rect(colBox), B = lg.getBoundingClientRect();
      if (!(C.w > 20) || !(B.width > 20)) { blocks.forEach((b, i) => { b.e.style.transform = keep[i]; }); group.style.transform = gkeep; mods.forEach((m) => { m.style.transform = ''; m.style.transition = ''; }); return false; }
      const pr = rect(panBox), ps = Math.round(pr.w);   // (the view's place on whole px: its picture, its shades and its frame are then cut alike at its edges)
      G = { unit: C.w / CW, src: rect(S0.e), panel: { x: Math.round(pr.x), y: Math.round(pr.y), w: ps, h: ps } };
      clone.style.setProperty('--u', `${G.unit}px`); cwords.style.setProperty('--u', `${G.unit}px`);
      frame.style.setProperty('--arm', `${((16 * G.panel.w) / PV9).toFixed(2)}px`);
      // the wires: from the middle of each block's right side into the mark's left, and from the mark's right to the card (a narrow window stacks the three: then from the column's foot down into the mark, and on down)
      const K = B.width / lg.offsetWidth || 1, r = (el) => { const q = el.getBoundingClientRect(); return { x: (q.left - B.left) / K, y: (q.top - B.top) / K, w: q.width / K, h: q.height / K }; };
      svg.setAttribute('viewBox', `0 0 ${lg.offsetWidth} ${lg.offsetHeight}`); svg.textContent = '';
      const c = r(core), y = r(you), cc = r(colBox), cx = c.x + c.w / 2, cy = c.y + c.h / 2, cr = c.w * 0.4, stacked = y.y > c.y + c.h - 1, paths = [], mid = (blocks.length - 1) / 2;
      const rim = (d) => Math.sqrt(Math.max(0, cr * cr - d * d));   // (each wire ends on the mark's own rim, wherever up or down it comes in)
      blocks.forEach((b, i) => {
        const q = r(b.e);
        if (!stacked) { const x0 = q.x + q.w, y0 = q.y + q.h / 2, dy = (i - mid) * 8, x1 = cx - rim(dy), y1 = cy + dy; paths.push({ d: `M${x0},${y0} C${x0 + (x1 - x0) * 0.55},${y0} ${x1 - (x1 - x0) * 0.45},${y1} ${x1},${y1}`, color: PILLAR[b.p], n: 2, fade: !!b.fade, ends: [x0, y0, x1, y1] }); }
        else { const x0 = cc.x + cc.w / 2 + (i - mid) * 8, y0 = cc.y + cc.h, dx = (i - mid) * 6, x1 = cx + dx, y1 = cy - rim(dx); paths.push({ d: `M${x0},${y0} C${x0},${y0 + (y1 - y0) * 0.6} ${x1},${y1 - (y1 - y0) * 0.5} ${x1},${y1}`, color: PILLAR[b.p], n: 2, fade: !!b.fade, ends: [x0, y0, x1, y1] }); }
      });
      // out of the mark: a wire to each module's left side (four out, as nine came in)
      if (!stacked) mods.forEach((m, i) => { const q = r(m), dy = (i - (mods.length - 1) / 2) * 8, x0 = cx + rim(dy), y0 = cy + dy, x1 = q.x, y1 = q.y + q.h / 2; paths.push({ d: `M${x0},${y0} C${x0 + (x1 - x0) * 0.45},${y0} ${x1 - (x1 - x0) * 0.55},${y1} ${x1},${y1}`, color: '#fff', out: true, n: 2 }); });
      else { const y0 = cy + cr, y1 = y.y; paths.push({ d: `M${cx},${y0} C${cx},${y0 + (y1 - y0) * 0.5} ${cx},${y1 - (y1 - y0) * 0.5} ${cx},${y1}`, color: '#fff', out: true, n: 3 }); }
      const defs = document.createElementNS(NS, 'defs'); svg.appendChild(defs);
      wires = paths.map((p, wi) => {
        const path = document.createElementNS(NS, 'path'); path.setAttribute('d', p.d); svg.appendChild(path);
        if (p.fade) {   // a wire from a block that is going out: nothing at the block's end, the others' strength by three fifths of the way to the mark
          const g = document.createElementNS(NS, 'linearGradient'), id = `v10w${wi}`; g.id = id; g.setAttribute('gradientUnits', 'userSpaceOnUse');
          ['x1', 'y1', 'x2', 'y2'].forEach((k, j) => g.setAttribute(k, p.ends[j].toFixed(1)));
          [[0, 0], [0.6, 0.1], [1, 0.1]].forEach(([o, a]) => { const st = document.createElementNS(NS, 'stop'); st.setAttribute('offset', o); st.setAttribute('stop-color', '#fff'); st.setAttribute('stop-opacity', a); g.appendChild(st); });
          defs.appendChild(g); path.style.stroke = `url(#${id})`;
        }
        const dots = Array.from({ length: p.n }, () => { const dot = document.createElementNS(NS, 'circle'); dot.setAttribute('r', p.out ? 2.6 : 2.2); dot.setAttribute('fill', p.color); dot.setAttribute('opacity', 0); dot.style.color = p.color; svg.appendChild(dot); return dot; });
        return { ...p, path, len: path.getTotalLength(), dots };
      });
      blocks.forEach((b, i) => { b.e.style.transform = keep[i]; }); group.style.transform = gkeep;
      mods.forEach((m) => { m.style.transform = ''; }); void lg.offsetWidth; mods.forEach((m) => { m.style.transition = ''; });
      if (JM) paintJ(performance.now());
      return true;
    }

    // \u2500\u2500 the picture's round (it goes while it shows and has not gone to make room for the view)
    const CYCLE = 10000, TURN = 1200, FIRST = 0.15, EACH = 0.09;
    let t0 = 0, rafId = 0, running = false, visible = false, lastPulse = -1;
    /* THE JOURNEY, BY THE SCROLL (MATT 11/24: "when you get here, the scroll should move you through the journey. the time blocks should
       auto populate as they do now, the logo should populate as it does now, but the scroll should move the dots through the
       tentacles on the right of the time blocks (they should load as they do now). but the scroll should animate the dot flow.
       As the dots get to the logo, the mixed color gradient should expand / appear and the ring animation pulsing (as is) should
       start, and the right side tentacles should appear and build the right side modules top to bottom in an elegant and modern
       way."). The page says it wants this by the class is-journey on the picture, and then gives the journey's place, J, 0 to 1:
         - the lights on the nine wires in are where the scroll has them: a wire's length is gone along in about a third of the
           journey, each wire a little after the last, and they keep coming as long as it is scrolled (FLOW lengths in all);
         - as the first of them reach the mark (a length gone) its light of the pillars' colours comes up and out from behind
           it (GLOW), and with that the mark's ring begins to pulse as it did;
         - then, from the top one down, each wire out is drawn from the mark to its module and the module is put together: its
           ground rises in, then its instrument, its name, the line under it and its figure, each a step after the last (OUTS).
       Going back up the page undoes it in the same order. Without the class (a narrow window, or reduced motion) the picture
       comes in and runs by itself as it did. */
    const JM = lg?.classList.contains('is-journey') && !reduce.matches, FLOW = 3.2, GLOW = [0.98, 0.5], OUTS = [0.42, 0.5];
    const glow = core?.querySelector('.core__glow'); let J = 0, JF = 0, gNow = JM ? 0 : 1;
    const modParts = mods.map((m) => ({ m, viz: m.querySelector('.mod__viz') || m.querySelector('.mod__spark'), sweep: m.querySelector('.mod__sweep'), nm: m.querySelector('.mod__nm'), st: m.querySelector('.mod__st') || m.querySelector('.mod__say'), val: m.querySelector('.mod__val') }));
    const rise = (e, c, a, d, em) => { if (!e) return; const q = prog(c, a, d); e.style.opacity = q.toFixed(3); e.style.transform = q >= 1 ? 'none' : `translateY(${((1 - OUT(q)) * em).toFixed(3)}em)`; };
    function paintJ(now) {
      const Uf = JF * FLOW, ts = seen ? (now - seen) / 1000 : 0;   // (JF: the journey's place not stopped at its end, so the lights go on at their pace while the Time Block opens. MATT 11/24: "as the time block in this section expands and scales, can you keep the tentacle dots moving at their same rate?")
      gNow = INOUT(prog(Uf, GLOW[0], GLOW[1]));
      if (glow) { glow.style.opacity = (0.42 * gNow).toFixed(3); glow.style.scale = (0.45 + 0.55 * gNow).toFixed(3); }
      const v = prog(J, OUTS[0], OUTS[1]), nIn = blocks.length;
      wires.forEach((w, wi) => {
        if (!w.out) {   // a wire in: its lights where the scroll has them (none before its block has landed)
          const up = settled ? 1 : prog(ts, FIRST + wi * EACH + 0.3, 0.4), s0 = ((wi * 5) % nIn) / nIn * 0.16;
          w.dots.forEach((dot, k) => { const raw = Uf - s0 - k / w.n, ph = raw < 0 ? -1 : raw % 1;
            if (ph < 0) { dot.setAttribute('opacity', 0); return; }
            const q = w.path.getPointAtLength(ph * w.len); dot.setAttribute('cx', q.x.toFixed(2)); dot.setAttribute('cy', q.y.toFixed(2));
            dot.setAttribute('opacity', (Math.sin(Math.PI * ph) * 0.95 * up * (w.fade ? Math.min(1, ph / 0.6) : 1)).toFixed(3)); });
          return; }
        const i = wi - nIn, c = prog(v, i * 0.19, 0.43), d = INOUT(prog(c, 0, 0.5));   // a wire out and its module, the top one first
        w.path.style.strokeDasharray = `${w.len.toFixed(1)}`; w.path.style.strokeDashoffset = (w.len * (1 - d)).toFixed(1);
        w.dots.forEach((dot, k) => { const lead = k === 0 && d < 1, ph = lead ? d : (Uf * 0.8 + k / w.n + i * 0.23) % 1, q = w.path.getPointAtLength(ph * w.len), o = lead ? Math.min(1, d * 6) * 0.95 : Math.sin(Math.PI * ph) * 0.95 * prog(c, 0.55, 0.25);
          dot.setAttribute('cx', q.x.toFixed(2)); dot.setAttribute('cy', q.y.toFixed(2)); dot.setAttribute('opacity', (d <= 0 ? 0 : o).toFixed(3)); });
        const P = modParts[i]; if (!P) return;
        const b = prog(c, 0.34, 0.66), g0 = prog(b, 0, 0.5);   // the module: its ground first, then what is on it
        P.m.style.transition = 'none'; P.m.style.opacity = g0.toFixed(3); P.m.style.transform = b >= 1 ? 'none' : `translateY(${((1 - OUT(prog(b, 0, 0.8))) * 1.6).toFixed(3)}em) scale(${(0.972 + 0.028 * OUT(prog(b, 0, 0.8))).toFixed(4)})`;
        if (P.viz) { const q = prog(b, 0.16, 0.5); P.viz.style.opacity = q.toFixed(3); P.viz.style.transform = q >= 1 ? 'none' : `scale(${(1.1 - 0.1 * OUT(q)).toFixed(4)})`; }
        if (P.sweep) P.sweep.style.opacity = (0.3 * prog(b, 0.1, 0.5)).toFixed(3);
        rise(P.nm, b, 0.3, 0.36, 0.5); rise(P.st, b, 0.42, 0.36, 0.5); rise(P.val, b, 0.56, 0.44, 0.24);
      });
    }
    function loop(now) {
      rafId = 0;
      if (!running) return;
      // the column's blocks land as the picture arrives, one after another (once)
      if (!settled) { const ts = (now - seen) / 1000; blocks.forEach((b, i) => { if (b === S0 && curF > 0.001) return; land(b.e, landing(ts, FIRST + i * EACH), b.p); if (b.fade) b.e.style.boxShadow = 'none'; });
        if (ts > FIRST + blocks.length * EACH + 1.5) { settled = true; blocks.forEach((b) => { b.e.style.transform = 'none'; b.e.style.boxShadow = 'none'; }); } }
      const el = now - t0, t = el % CYCLE;
      if (JM) paintJ(now);
      else wires.forEach((w, wi) => { const speed = w.out ? 2100 : 2500;   // (the wires are long: the light takes its time along them)
        w.dots.forEach((dot, k) => { const ph = ((el + k * (speed / w.n) + wi * 230) % speed) / speed, p = w.path.getPointAtLength(ph * w.len);
          dot.setAttribute('cx', p.x.toFixed(2)); dot.setAttribute('cy', p.y.toFixed(2)); dot.setAttribute('opacity', (Math.sin(Math.PI * ph) * 0.95 * (w.fade ? Math.min(1, ph / 0.6) : 1)).toFixed(3)); }); });
      const live = t < LIT.length * TURN ? LIT[Math.floor(t / TURN)] : -1;
      blocks.forEach((b, i) => { const on = i === live; if (b.on !== on) { b.on = on; b.mark.style.opacity = on ? '1' : '0'; } });
      const pulse = gNow < 0.5 ? -2 : Math.floor(t / 2000);   // (on the journey the ring waits for the mark's light)
      if (pulse !== lastPulse) { lastPulse = pulse; core.classList.remove('is-pulse'); if (pulse !== -2) { void core.offsetWidth; core.classList.add('is-pulse'); } }
      rafId = requestAnimationFrame(loop);
    }
    function run() {
      const want = visible && curF < 0.4 && !reduce.matches;
      if (want && !running) { running = true; const now = performance.now(); if (!seen) seen = now; t0 = now; lastPulse = -1; rafId = requestAnimationFrame(loop); }
      else if (!want && running) { running = false; if (rafId) cancelAnimationFrame(rafId); rafId = 0; }
    }
    blocks.forEach((b) => show(b.e, reduce.matches ? 1 : 0));
    if (reduce.matches) { settled = true; lg?.classList.add('is-in'); }

    /* \u2500\u2500 the trail run comes out of the column and its view opens (f: 0 in its place in the column, 1 its view whole, where the page holds it).
       MATT 11/24, of the first build, where the picture stood still and faded while the block opened: "when the Time Block
       scales out, I loved how you did it before (the transition) in the hero where it went down into the next section and
       brought you there. Reference how you did that before." That was the first version's way from its hero to the Time
       Block (tools/v9/v9.src.js, scrub): everything the block leaves goes UP the stage by four fifths of its height, as a page
       scrolled on does, fading late, while the block keeps the place it left and travels from there to its view, so it is
       the block that carries the eye down into the next part. The same here, with the same measures: the headline and the
       picture (the page's [data-box="group"]) go up; the page brings the new lines up from below. */
    const shift = (f) => root.clientHeight * 0.82 * INOUT(prog(f, 0.1, 0.9));
    function scrub(f, slide = 0, flight = null) {
      if (flight && origin !== flight.origin) {
        origin.style.visibility = 'visible';
        origin = flight.origin;
      }
      if (origin) {
        const src = rect(origin);
        const localScale = flight?.coordinateScale || 1;
        for (const axis of ['x','y','w','h']) src[axis] /= localScale;
        let panel, midY;
        if (flight) {
          const stage = root.getBoundingClientRect();
          if (flight.midY != null) midY = (flight.midY-stage.top)/localScale;
          panel = { x:(flight.x-stage.left)/localScale, y:(flight.y-stage.top)/localScale, w:flight.size/localScale, h:flight.size/localScale };
        } else if (!slide) {
          panel = rect(center);
        } else {
          const p = rect(panBox), c = rect(center);
          panel = { x:mix(c.x,p.x,slide), y:mix(c.y,p.y,slide), w:mix(c.w,p.w,slide), h:mix(c.h,p.h,slide) };
        }
        G = { src, panel, midY };
        const calendar = origin.closest('.v5-lay');
        const unit = `${calendar.clientWidth / Number(calendar.style.getPropertyValue('--w')) / localScale}px`;
        clone.style.setProperty('--u', unit);
        cwords.style.setProperty('--u', unit);
        cface.e.style.width = `${src.w}px`;
        cwords.style.width = `${src.w}px`;
        cwords.style.height = `${src.h}px`;
        frame.style.setProperty('--arm', `${16 * panel.w / PV9}px`);
      }
      curF = f; run();
      if (!G) return;
      const lift = SOFT(prog(f, 0, 0.12)), g = linearTravel ? f : GLIDE(prog(f, 0.08, 0.92)), sh = origin ? 0 : shift(f), on = f > 0.001;
      if (group) group.style.transform = sh ? `translateY(${(-sh).toFixed(2)}px)` : 'none';
      if (group) group.style.opacity = (1 - prog(f, 0.4, 0.4)).toFixed(3);
      fly.style.display = on ? 'block' : 'none';
      if (manageOrigin) (origin || S0.e).style.visibility = on ? 'hidden' : 'visible';
      const fr = on ? prog(g, 0.5, 0.5) : 0;
      frame.style.display = fr > 0.001 ? 'block' : 'none'; frame.style.opacity = fr.toFixed(3);
      const hl = on ? INOUT(prog(g, 0.86, 0.14)) : 0;
      halo.style.display = hl > 0.001 ? 'block' : 'none'; halo.style.opacity = hl.toFixed(3);
      if (!on) return;
      if (!origin && !settled) { settled = true; blocks.forEach((b) => { show(b.e, 1); b.e.style.transform = 'none'; b.e.style.boxShadow = 'none'; }); S0.e.style.visibility = 'hidden'; if (!lg.classList.contains('is-in')) lg.classList.add('is-in'); }
      const a = G.src, b = G.panel, fs = fly.style;
      const growth = completedFlight ? g * g * (3 - 2 * g) : g;
      const w = mix(a.w, b.w, growth), h = mix(a.h, b.h, growth);
      const x = mix(a.x + a.w / 2, b.x + b.w / 2, g) - w / 2;
      const y = (G.midY ?? mix(a.y - sh + a.h / 2, b.y + b.h / 2, g)) - h / 2;
      const depth = linearTravel ? 0 : 0.07;
      const boxW = completedFlight ? b.w : w, boxH = completedFlight ? b.h : h;
      fs.width = `${boxW.toFixed(2)}px`; fs.height = `${boxH.toFixed(2)}px`;
      if (completedFlight) {
        fs.transformOrigin = frame.style.transformOrigin = halo.style.transformOrigin = '0 0';
        fs.transform = `translate3d(${x}px,${y}px,0) scale(${w/boxW},${h/boxH})`;
        cwords.style.transformOrigin = '0 0';
        cwords.style.transform = `scale(${boxW/w},${boxH/h})`;
      } else fs.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${(1 + depth * lift * (1 - g)).toFixed(4)})`;
      fs.boxShadow = `var(--block-shadow, 0 ${(20 * lift).toFixed(1)}px ${(60 * lift).toFixed(1)}px rgba(0,0,0,${(0.6 * lift).toFixed(3)}))`;
      frame.style.width = fs.width; frame.style.height = fs.height; frame.style.transform = fs.transform;
      halo.style.width = fs.width; halo.style.height = fs.height; halo.style.transform = fs.transform;
      if (completedFlight) {
        // Keep glyph layout at product resolution while the outer frame changes size.
        const scale = boxW / PV9;
        Object.assign(pv.style, {left:'0', top:'0', width:PV9+'px', height:boxH/scale+'px',
          transformOrigin:'0 0', transform:'scale('+scale+')'});
        VC.V.front.style.opacity = SOFT(prog(g, 0.18, 0.55)).toFixed(3);
      } else {
        pv.style.left = `${((w - b.w) / 2).toFixed(2)}px`; pv.style.top = `${((h - b.h) / 2).toFixed(2)}px`; pv.style.width = `${b.w.toFixed(2)}px`; pv.style.height = `${b.h.toFixed(2)}px`;
      }
      clone.style.width = `${a.w.toFixed(2)}px`; clone.style.height = `${a.h.toFixed(2)}px`;
      clone.style.transform = `scale(${(boxW / a.w).toFixed(4)},${(boxH / a.h).toFixed(4)})`;   // its ground grows with the window
      clone.style.opacity = (1 - prog(g, 0.1, 0.42)).toFixed(3);                            // and is gone before half way
      cwords.style.opacity = (1 - prog(g, 0.02, 0.12)).toFixed(3);
      flat.style.opacity = completedFlight ? 0 : (1 - prog(g, 0.2, 0.55)).toFixed(3);
      VA.V.front.style.opacity = prog(g, 0.6, 0.38).toFixed(3);
    }

    /* \u2500\u2500 THE FOUR DIMENSIONS, each shown in the block's own view as the app has it (the kit's blockView at the app's 720: EventDetail,
       its quick rater, its reflection editor), each with motion of the app's own:
         0  the view as it arrived: the block as planned (its name, when, its pillar and activity, where; not yet rated)
         1  STRUCTURE   what, when, which pillar and activity, where: each in turn at full strength with the rest set back
         2  ENERGY      the knob is pressed, the rater opens over the view, the reading is drawn up to 8.9, let go: the knob holds it
         3  REFLECT     the editor: the block's own reflection written, Done pressed
         4  RECORD      the view again with the reflection in it as the app then shows it; Add Media is pressed and the block's photo
                        comes in as the app lands one, then its film plays in the photo's place */
    const rowsOf = () => [...VA.V.el.content.children].slice(0, 4), cam = VC.V.el.foot.children[0];
    const R = { type: 0.7, every: 0.03 }; R.typed = +(R.type + RUN.say.length * R.every).toFixed(2); R.done = +(R.typed + 0.45).toFixed(2);
    const when = (n) => R.type + (n - 1) * R.every;
    let plan = VB.V.plan(RUN.say, when), stepNow = -2, raf = 0, saidIn = null, mtile = null;
    function said() {
      if (saidIn) saidIn.remove();
      const c = VC.V.el.content, st = plan.st[RUN.say.length], X = 40, CW9 = PV9 - 2 * X;
      saidIn = add(c, 'v5-a', 'left:0;top:0;width:100%');
      add(saidIn, 'v5-a v5-m', `left:0;width:100%;top:${U(VC.V.rows.refl)};text-align:center;font-size:${U(12)};letter-spacing:${U(1)};line-height:${U(18)};color:rgba(255,255,255,.5);white-space:pre`, 'REFLECTION');
      st.ls.forEach((l, i) => add(saidIn, 'v5-a v5-s', `left:${U(X + 12)};top:${U(VC.V.rows.text + i * st.lh)};font-size:${U(st.size)};line-height:${U(st.lh)};color:#fff;white-space:pre;-webkit-text-stroke:0;text-shadow:0 ${U(2)} ${U(5.62)} rgba(0,0,0,.05),0 ${U(4)} ${U(7.93)} rgba(0,0,0,.1)`, esc(l.text)));
      const cell = (CW9 - 24) / 3;
      mtile = add(saidIn, 'v5-a', `left:${U(X)};top:${U(VC.V.rows.text + Math.ceil(st.ls.length * st.lh + 0.5) + 32)};width:${U(CW9)};height:${U(2 * cell + 12)};background:rgba(255,255,255,.1);opacity:0`);
      mtile.insertAdjacentHTML('beforeend', `<img alt="" src="${BASE}${RUN_PHOTO}" style="position:absolute;left:1px;top:1px;width:calc(100% - 2px);height:calc(100% - 2px);object-fit:cover">`);
      add(mtile, 'v5-a', 'inset:1px;background:linear-gradient(180deg,rgba(0,0,0,.62),rgba(0,0,0,0))');
      const m = `linear-gradient(180deg,#000 0,#000 calc(100% - ${U(100)}),transparent 100%)`;
      VC.V.el.win.style.webkitMaskImage = m; VC.V.el.win.style.maskImage = m;
    }
    const STEP = [
      { dur: 0, render() {} },
      { dur: 4.1, render(t) {
        const k = t < 0.35 ? -1 : Math.floor((t - 0.35) / 0.85), all = k < 0 || k >= 4;
        rowsOf().forEach((r, j) => { r.style.transition = 'opacity .25s linear'; r.style.opacity = all || j === k ? '1' : '0.22'; });
        VA.V.el.foot.style.transition = 'opacity .25s linear'; VA.V.el.foot.style.opacity = all ? '1' : '0.22';
      } },
      { dur: 3.0, render(t) {
        const P = { press: 0.5, drag: 0.7, rated: 1.9, release: 2.15 }, open = t >= P.press, away = prog(t, P.release, 0.3), v = open ? mix(5, RUN.energy, INOUT(prog(t, P.drag, P.rated - P.drag))) : 5;
        VA.V.setKnob(t >= P.release ? RUN.energy : null);
        VA.V.rate(v / 10, open ? 1 - away : 0, open ? 6 * prog(t, P.press, 0.3) * (1 - away) : 0);
      } },
      { dur: R.done + 0.9, render(t) {
        // The editor fades over the opaque detail view. Fading both exposes the page beneath.
        const x = prog(t, 0, 0.3); show(VA.w, x < 1 ? 1 : 0); show(VB.w, x);
        VB.V.write(RUN.say, typed(RUN.say, t, R.type, R.every), t, plan, press(t, R.done));
      } },
      { dur: 4.2, render(t) {
        const x = completedFlight ? 1 : prog(t, 0, 0.35); show(VB.w, 1 - x); show(VC.w, x);
        cam.style.transform = `scale(${(1 - 0.14 * press(t, 0.75)).toFixed(3)})`;
        const k = OUT(prog(t, 0.9, 0.9)); const poster = completedFlight ? 1 : k; cimg.style.opacity = poster.toFixed(3); cimg.style.transform = `scale(${(1.08 - 0.08 * poster).toFixed(4)})`;
        if (mtile) mtile.style.opacity = completedFlight ? `calc(var(--media-reveal, 1) * ${k})` : k.toFixed(3);
        const f2 = reduce.matches ? 0 : prog(t, 2.0, 0.6); cvid.style.opacity = completedFlight ? `calc(var(--media-reveal, 1) * ${f2})` : f2.toFixed(3);
        if (t >= 1.7 && cvid.paused && !reduce.matches) { cvid.preload = 'auto'; go(cvid); }
      } },
    ];
    function base(i) {   // what the parts before it left
      show(VA.w, !completedFlight && i <= 2 ? 1 : 0); show(VB.w, !completedFlight && (i === 3 || i === 4) ? 1 : 0); show(VC.w, completedFlight ? 1 : 0);
      rowsOf().forEach((r) => { r.style.opacity = '1'; }); VA.V.el.foot.style.opacity = '1';
      VA.V.setKnob(i >= 3 ? RUN.energy : null); VA.V.rate(0.5, 0, 0);
      VC.V.setKnob(RUN.energy);
      if (i === 4) VB.V.write(RUN.say, RUN.say.length, 9.3, plan, 0); else VB.V.write(RUN.say, 0, 0, plan, 0);
      cimg.style.opacity = completedFlight ? '1' : '0'; cvid.style.opacity = '0'; if (!cvid.paused) cvid.pause(); cam.style.transform = 'none';
      if (mtile) mtile.style.opacity = '0';
    }
    let stepStart = 0, heldTime = null;
    function holdMedia() {
      if (stepNow === 4) holdStep();
    }
    function holdStep() {
      if (stepNow <= 0 || heldTime !== null) return;
      heldTime = Math.min(STEP[stepNow].dur * 1000, performance.now() - stepStart);
      cancelAnimationFrame(raf);
      cvid.pause();
    }
    function previewStep(i, seconds) {
      cancelAnimationFrame(raf);
      base(i);
      stepNow = i;
      heldTime = seconds * 1000;
      STEP[i].render(seconds);
    }
    function step(i, onComplete) {
      i = Math.max(0, Math.min(STEP.length - 1, i));
      const resume = i === stepNow && heldTime !== null;
      if (i === stepNow && !resume) return;
      stepStart = performance.now() - (resume ? heldTime : 0);
      heldTime = null;
      cancelAnimationFrame(raf);
      if (!resume) base(i);
      stepNow = i;
      const S = STEP[i];
      if (!S.dur) return;
      if (reduce.matches) { S.render(S.dur); onComplete?.(); return; }
      const tick = (now) => { const t = Math.min(S.dur, Math.max(0, (now - stepStart) / 1000)); S.render(t); if (t < S.dur) raf = requestAnimationFrame(tick); else onComplete?.(); };
      tick(performance.now());
    }

    const journey = (j) => { if (!JM) return; const jf = Math.max(0, j); j = clamp01(j); if (j === J && jf === JF) return; J = j; JF = jf; if (!running && wires.length) paintJ(performance.now()); };
    const out = { scrub, step, previewStep, holdMedia, holdStep, shift, journey, get J() { return J; }, get glowing() { return gNow; }, parts: { lg, group, blocks, fly, frame, halo, VA, VB, VC, G: () => G, wires: () => wires }, get seen() { return !!seen; } };
    out.ready = (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => new Promise((res) => {
      const start = () => {
        if (!origin && !layout()) { requestAnimationFrame(start); return; }
        plan = VB.V.plan(RUN.say, when); said();
        base(0); stepNow = 0;
        if (origin) { res(out); return; }
        if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => { if (!layout()) return; scrub(curF); }); ro.observe(root); ro.observe(lg.parentElement); }   // (the stage, and the room the picture takes: the page makes the picture smaller where the stage is short)
        // the picture comes in, and its round begins, when enough of it is in the window
        if ('IntersectionObserver' in window) new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; if (visible) lg.classList.add('is-in'); run(); }), { threshold: 0.3 }).observe(lg);
        else { visible = true; lg.classList.add('is-in'); run(); }
        res(out);
      };
      start();
    }));
    root.__v10 = out;   // (for the checks)
    lg?.setAttribute('role', 'img');
    lg?.setAttribute('aria-label', `A column of Wednesday${Q}s Time Blocks in the colours of Work, Life, Health and Sleep, going on out of sight above and below: sleep, a sunlight walk, a family breakfast, deep work on the enterprise motion, a trail run at Lands End, lunch, a one to one, a family dinner, and sleep again. A line runs from each into the Existence mark, with light moving along it, and from the mark a line runs to each of four modules: Time Alignment, 85, Intentional; Energy, 7.1, with 99% of Time Blocks rated; Time Allocation, 91.4% of the week accounted for; and an AI summary: Work ran a little over goal with the offsite. Energy held at 7.1 through the travel.`);
    panBox.setAttribute('role', 'img');
    panBox.setAttribute('aria-label', `Scrolling on, the trail run at Lands End comes out of ${origin ? 'the calendar' : 'the column'} and opens into its own view, where it is given its structure, an energy rating of ${RUN.energy}, a reflection (${RUN.say}) and its photo and film.`);
    return out;
  };

  /* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 TIME INTELLIGENCE: the Data Explorer PULLED OUT of the app, and the Grid (FV.v10ti).
     MATT 11/24, of the part as it was (one film of the app, cut close on the Data Explorer), with a mock in flat colour (the whole
     calendar as a wide box, a taller box over its right side and past its edge): "I want to change how the left side (the
     calendar and features look). I want it to be more composed like this where the data explorer is PULLED OUT. For those three
     animations / features, pull it out with these edges, drop shadow, etc. (the same way you did on this example of the AI
     here [the desktop site's hero]) and i want the full calendar behind it (like in the simple color mock) and kind of how you
     did it here but the explorer module / panel is taller obviously. Then, when we get to proposition / feature 4, I need you
     to find an elegant animation solve for how we show Explore your entire existence."
     WHAT STANDS:
       - behind, the app whole on its week as lived: the hero's own (FV.v10hero, its week full), so it is the app drawn, not a
         picture of it;
       - in front, over its right side and past its edge, the app's own Data Explorer by itself: FILMS OF THE CLONE's panel
         (assets/v10/tix-alignment, tix-energy, tix-time; recorded in a taller window, review/.../source/tixrec.mjs), in a card
         with the edge and the shadow the desktop hero's pulled-out Assistant has (a 1px edge of white going from 17% to 8%,
         0 24px 70px of black at 60%), a little larger than the app behind it. It comes OUT of the app as the part arrives
         (pull: from the panel's own place in the app, at the app's size, to its place in front);
       - one film to a step: Alignment, Energy, Time. Each begins where the one before ended, so going on down the page is the
         app's own change of tab; going back up shows a step as it ended. While the Time film's pointer is on a pillar of the
         wheel, the week behind shows that pillar's Time Blocks and darkens the rest, as the app does.
     THE FOURTH STEP, the Grid ("Revisit your experiences, reflections and memories across days, weeks, months and years"): the
     panel goes back into the app, and the app behind, no longer darkened, draws back from its week to the Grid: a film of the
     clone's Grid in weeks and then in months, the change the app's own crossfade (tix-grid; the world whose Grid is full at
     every scale, placed so only the past shows). Nothing is pulled out on this step. (The first build of it went through
     days, weeks, months and years with one tile of the scale showing pulled out in front; MATT, of that: "the explore your
     entire existence section should not have the pop up square ... the calendar should show the grid view as you're doing
     but it should move through three grid views (as exactly shown in the clone / product). Just do Week, then month.") */
  FV.v10ti = (root) => {
    root.classList.add('tix');
    const mk = (parent, cls, css) => { const e = document.createElement('div'); if (cls) e.className = cls; if (css) e.style.cssText = css; parent.appendChild(e); return e; };
    const layer = (parent, name, withFilm) => { const e = mk(parent, 'tix__l');
      const im = Object.assign(document.createElement('img'), { alt: '' }); im.decoding = 'async'; im.dataset.src = `${A10}${name}.webp`; e.appendChild(im);
      let v = null;
      if (withFilm && !reduce.matches) { v = film('', '', false); v.preload = 'none'; v.dataset.src = `${A10}${name}.mp4`; e.appendChild(v); v.addEventListener('error', () => { v.style.display = 'none'; im.style.display = 'block'; }); }
      return { e, im, v }; };
    // behind: the app, its week full; over it, the Grid
    const cal = mk(root, 'tix__cal'), wkBox = mk(cal, 'tix__week'), week = FV.v10hero(mk(wkBox, '', 'position:absolute;inset:0'));
    week.fill(1); wkBox.setAttribute('aria-hidden', 'true'); wkBox.firstChild.removeAttribute('role'); wkBox.firstChild.removeAttribute('aria-label');
    week.blocks.forEach((b) => { if (b.e) b.e.style.transition = 'opacity .35s cubic-bezier(.4,0,.2,1)'; });
    const grid = layer(cal, 'tix-grid', true); grid.e.classList.add('tix__grid');
    const grid0 = Object.assign(document.createElement('img'), { alt: '' }); grid0.dataset.src = `${A10}tix-grid-0.webp`; grid0.className = 'tix__grid0'; grid.e.insertBefore(grid0, grid.e.firstChild);
    // in front: the panel, and the tile
    const pan = mk(root, 'tix__panel'), panIn = mk(mk(pan, 'tix__card'), 'tix__in');
    const NAMES = [['tix-alignment', 'The Data Explorer pulled out of the app, on its Alignment tab: a Time Alignment Score of 85, Intentional, over intent against creation for Sleep, Work, Health and Life. Behind it, the whole week in the app.'],
      ['tix-energy', 'The Data Explorer on its Energy tab: the week\u2019s energy, 7.1, and what gave energy and what took it. Behind it, the whole week in the app.'],
      ['tix-time', 'The Data Explorer on its Time tab: the week\u2019s time by pillar as a wheel; as the pointer rests on Work, Life and Health in turn, the week behind shows that pillar\u2019s Time Blocks and darkens the rest.']];
    const L = NAMES.map(([name]) => layer(panIn, name, true));
    const GRID_LABEL = 'The app\u2019s Grid: the weeks of a life, each a tile with its photo, its energy, its reflections and its photos; then its months.';
    let cur = -1, loaded = false, raf = 0, lit = '';
    function load() { if (loaded) return; loaded = true; [...L, grid].forEach((l) => { l.im.src = l.im.dataset.src; if (l.v) { l.v.preload = 'auto'; l.v.src = l.v.dataset.src; l.v.load(); } }); grid0.src = grid0.dataset.src; }
    const light = (p) => { if (p === lit) return; lit = p; week.blocks.forEach((b) => { if (b.e) b.e.style.opacity = !p || b.p === p ? '1' : '0.22'; }); };
    // where the films stand, in seconds (the takes' own marks: tixrec.mjs and gridrec.mjs)
    const PILLARS = [[1.4, 'work'], [2.3, 'life'], [3.2, 'health'], [4.1, '']];
    function tick() { raf = 0;
      if (cur === 2) { const v = L[2].v, t = v && v.style.display !== 'none' ? v.currentTime : 99; let p = ''; PILLARS.forEach(([at, name]) => { if (t >= at) p = name; }); light(p); }
      else light('');
      if (cur === 2 && L[2].v && !L[2].v.paused) raf = requestAnimationFrame(tick); }
    const play = (l, still) => { l.im.style.display = still || !l.v ? 'block' : 'none'; if (l.v) { l.v.style.display = still ? 'none' : 'block'; if (still) l.v.pause(); else { try { l.v.currentTime = 0; } catch (err) { /* not ready: it plays from its start anyway */ } go(l.v); } } };
    const api = { get now() { return cur; }, load, week, parts: { cal, pan, L, grid },
      pull(m) { root.style.setProperty('--m', clamp01(m).toFixed(4)); },
      // the panel as it comes out of the app, before its first film is begun: that film's first frame
      prime() { if (cur !== -1 || L[0].e.classList.contains('is-on')) return; load(); L[0].e.classList.add('is-on'); if (L[0].v) { L[0].im.style.display = 'none'; L[0].v.style.display = 'block'; } },
      goto(i) {
        i = Math.max(0, Math.min(3, i));
        if (i === cur) return;
        const back = i < cur; cur = i; load();
        root.classList.toggle('is-grid', i === 3);
        /* going on down the page a tab's film is CUT to, as the app cuts to a tab: the app's own way in is quick (the orb comes up, the wheel's
           wedges grow, in a third of a second), and a fade over it hid it (MATT 11/24: "they should animate like they do in the product
           / clone. The Time alignment score is good but not the energy load or the pillars."). Going back up, a step is faded to. */
        if (i < 3) { L.forEach((l, k) => { l.e.style.transition = back ? '' : 'none'; l.e.classList.toggle('is-on', k <= i); if (k !== i && l.v) l.v.pause(); }); play(L[i], back); if (grid.v) grid.v.pause(); root.setAttribute('aria-label', NAMES[i][1]); }
        else { L.forEach((l) => { if (l.v) l.v.pause(); }); grid0.style.display = grid.v ? 'block' : 'none'; play(grid, false); root.setAttribute('aria-label', GRID_LABEL); }
        if (!raf) raf = requestAnimationFrame(tick);
      } };
    if (L[2].v) ['play', 'seeked', 'ended'].forEach((ev) => L[2].v.addEventListener(ev, () => { if (!raf) raf = requestAnimationFrame(tick); }));
    if (grid.v) grid.v.addEventListener('playing', () => { grid0.style.display = 'none'; });
    root.setAttribute('role', 'img'); root.style.setProperty('--m', reduce.matches ? '1' : '0');
    root.__v10 = api;
    return api;
  };
  /* THE SOFT WASH, DITHERED. The parts' soft white wash was CSS gradients of a few hundredths' strength each; a browser paints
     those in 8 bits with no dither, so over black they came out in steps one level apart and twenty-odd px wide, which showed
     as bands (MATT 11/24, with a picture of the Grid's step: "on this section, I'm getting some weird banding with the white
     gradient -- can you fix?"). So the same wash is painted here on a canvas, a value worked out for every px, and each px is
     rounded up or down by chance in proportion to what it is short of (a dither of one level). The bands are gone and nothing
     else of the wash is changed. What it paints is what the CSS had (which stays, as what shows until this has painted):
       a soft light:  radial-gradient(34% 60% at cx cy, white at a, none at 70%);
       a band:        linear-gradient(90deg, none 4%, white .045 at 24%, .055 at 50%, .045 at 76%, none 96%);
       over half black; the whole fading out over its top 18% and its bottom 18%.
     THE SHADOWS OF WHAT STANDS ON IT are painted in it too (shade: () => [{ el, y, blur, spread, a, r }], each as its CSS
     box-shadow has it), for the same reason: a CSS shadow over the wash darkens it in whole levels, in rings round the
     thing. Where the wash has painted, the page takes that element's CSS shadow off.
     FeatVisuals.v10wash(host, { cx, cy, a, shade }) -> { draw() }   draw() paints at the host's size (and again only if that or
     a shadow's place has changed); the canvas is the host's first child, one px to the CSS px, shown unsmoothed so the dither is kept as painted. */
  FV.v10wash = (host, o = {}) => {
    const cv = document.createElement('canvas'); cv.className = 'washcv'; cv.setAttribute('aria-hidden', 'true');
    host.insertBefore(cv, host.firstChild);
    const cx = o.cx == null ? 0.5 : o.cx, cy = o.cy == null ? 0.32 : o.cy, peak = o.a == null ? 0.045 : o.a;
    const BAND = [[0.04, 0], [0.24, 0.045], [0.5, 0.055], [0.76, 0.045], [0.96, 0]];
    const erf = (v) => { const sg = v < 0 ? -1 : 1, x = Math.abs(v), t = 1 / (1 + 0.3275911 * x); return sg * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); };
    let was = '';
    function draw() {
      const W = Math.min(2600, host.clientWidth), H = Math.min(1800, host.clientHeight);
      if (!W || !H) return false;
      // the shadows of what stands on the wash: each element's place in the host, its shadow as CSS has it (y, blur, spread, a)
      const hb = host.getBoundingClientRect();
      const SH = (o.shade ? o.shade() : []).filter((q) => q && q.el).map((q) => { const b = q.el.getBoundingClientRect(); return { x0: b.left - hb.left, y0: b.top - hb.top, x1: b.right - hb.left, y1: b.bottom - hb.top, r: q.r || 0, sp: q.spread || 0, dy: q.y || 0, sg: Math.max(0.5, (q.blur || 0) / 2) * Math.SQRT2, a: q.a }; }).filter((q) => q.x1 > q.x0 && q.y1 > q.y0);
      const key = [W, H].concat(SH.map((q) => [q.x0, q.y0, q.x1, q.y1].map((v) => v.toFixed(1)).join())).join('|');
      if (key === was) return true;
      const g = cv.getContext('2d'); if (!g) return false;
      cv.width = W; cv.height = H;
      const img = g.createImageData(W, H), d = img.data, band = new Float32Array(W), mask = new Float32Array(H);
      for (let x = 0; x < W; x++) { const u = (x + 0.5) / W; let v = 0;
        for (let k = 1; k < BAND.length; k++) if (u >= BAND[k - 1][0] && u <= BAND[k][0]) { v = mix(BAND[k - 1][1], BAND[k][1], (u - BAND[k - 1][0]) / (BAND[k][0] - BAND[k - 1][0])); break; }
        band[x] = v; }
      for (let y = 0; y < H; y++) { const v = (y + 0.5) / H; mask[y] = v < 0.18 ? v / 0.18 : v > 0.82 ? (1 - v) / 0.18 : 1; }
      // a shadow is a blurred box: how much of it is over a px is what its columns give by what its rows give
      SH.forEach((q) => { q.fx = new Float32Array(W); q.fy = new Float32Array(H);
        for (let x = 0; x < W; x++) q.fx[x] = 0.5 * (erf((x + 0.5 - (q.x0 - q.sp)) / q.sg) - erf((x + 0.5 - (q.x1 + q.sp)) / q.sg));
        for (let y = 0; y < H; y++) q.fy[y] = q.a * 0.5 * (erf((y + 0.5 - (q.y0 - q.sp + q.dy)) / q.sg) - erf((y + 0.5 - (q.y1 + q.sp + q.dy)) / q.sg)); });
      const rx = 0.34 * W, ry = 0.6 * H, ox = cx * W, oy = cy * H, NS = SH.length;
      let s = 0x2545f491, i = 0;
      for (let y = 0; y < H; y++) {
        const m = mask[y], py = y + 0.5, dy = (py - oy) / ry, dy2 = dy * dy;
        for (let x = 0; x < W; x++, i += 4) {
          const px = x + 0.5, dx = (px - ox) / rx, t = Math.sqrt(dx * dx + dy2) / 0.7;
          const ar = t < 1 ? peak * (1 - t) : 0, aw = ar + (1 - ar) * band[x];   // (the light over the band: how much white)
          let lit = 1;                                                              // (how much of the wash the shadows leave)
          for (let k = 0; k < NS; k++) { const q = SH[k];
            if (px > q.x0 && px < q.x1 && py > q.y0 && py < q.y1) { const ax = Math.min(px - q.x0, q.x1 - px), ay = Math.min(py - q.y0, q.y1 - py); if (ax >= q.r || ay >= q.r || (q.r - ax) * (q.r - ax) + (q.r - ay) * (q.r - ay) <= q.r * q.r) continue; }   // (nothing of a shadow under the thing itself, as CSS has it)
            lit *= 1 - q.fx[x] * q.fy[y]; }
          s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
          const P = Math.floor(255 * aw * m * lit + (s >>> 0) / 4294967296);        // (the white, in levels, rounded by chance)
          s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
          let A = Math.round(255 * (1 - (1 - (0.5 + 0.5 * aw) * m) * lit) + ((s >>> 0) / 4294967296 - 0.5) * 45); if (A < P) A = P; else if (A > 255) A = 255;   // (and how much of what is behind it is covered, by the white, the half black and the shadows. What is behind is the page's near black, 5 or 6 of 255: covering it by a 45th more or less moves it half a level, so this chance of 45 either way is that layer's dither of one level, and the wash's fade to the page at its top and bottom has no steps either)
          const c = A ? Math.min(255, Math.round((255 * P) / A)) : 0;
          d[i] = c; d[i + 1] = c; d[i + 2] = c; d[i + 3] = A;
        }
      }
      g.putImageData(img, 0, 0); was = key; host.classList.add('is-drawn');
      return true;
    }
    return { draw, cv };
  };
})();
