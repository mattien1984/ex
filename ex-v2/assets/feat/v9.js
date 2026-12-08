/* assets/feat/v9.js: the scenes of THE PRODUCT-UPDATE HOMEPAGE (index-v9.html). MADE by tools/v9/make_v9.py from tools/v9/v9.src.js
   (this text), two pieces of assets/feat/v8.js (the app's own frame and the morning's wearable readings) and one of
   assets/feat/v5.js (a Time Block's view, set at the app's own 720): change the source and run the script, never
   assets/feat/v9.js itself. Loaded after assets/feat/v5.js, the phone pages' kit, whose parts these are made of
   (FeatVisuals.__kit: the app's Time Block, Streams, the Assistant's field). Nothing of the app is drawn here that the kit
   does not already draw as the clone draws it.

   MATT 11/23 (with his seventeen Illustrator frames and the page's narrative document), part by part:
   - the hero: "Slide 1 is a video, made up of a bunch of different squares ... The concept here is that your life is made up
     of time blocks. Then, the collapse down into the REAL, pixel for pixel interface. Some have images in the time blocks
     but not all need to transfer or contract into and image in the block, some just the standard blocks. Most of the
     calendar should be filled. Then, on scroll, one of the time blocks comes out of the calendar and Tavels down to the next
     section where the copy changes. and the time block locks on that section. Then we go through the cycle of the
     attributes of the time block, showing these as you have in the past and know how."
     MATT 11/24, of the first build: "I don't like the original video as the squares. Instead, I want the squares to appear in
     a very elegant way but they should not have margins between them. then, they should actually turn into time blocks
     (you've done this before but this time you're doing like a fade into the calendar). Make each one actually turn into a
     time block and have the cleanest path (not overlapping, etc.). Also, the calendar should be the full, accurate UI. Not
     this abstraction. Then, I want the time block that expands out to come closer from the center of the calendar (visually
     looks better on the transition to the next section). Move the content of the time blocks around accordingly and use
     your Trail run example still. Then, the time block you're using is close but it has like rounded corners not the brands
     proper hashed frame language, etc. Check that's pixel perfect and make."
     MATT 11/24, later: "I think the image blocks into the calendar should be scroll driven. I think when the calendar forms,
     the mixed gradient glow behind it (like you used in the other homepage heroes) should fade in. When I expand the time
     block for the transition there's a gradient overlay that's looking off. It needs to expand with the block part of the
     way and fade out (since I don't think it follows to the next stage)."
       FeatVisuals.v9hero(root)   -> { ready, play(), form(m), scrub(f), shift(f), step(i), T }
   - "This is Time intelligence ... under is an auto animation of small time blocks being pulled into a circle with the logo.
     pulsing on time block entrance. You did this before and use that latest style (although those were orbiting.)"
       FeatVisuals.v9mark(root)
   - Streams: real wearable readings over the day's Time Blocks:
       FeatVisuals.v9streams(root)
   - Time Intelligence: the app's own screens with what they found (the alignment score, energy by activity, where the time
     went, the Grid), as films recorded from the clone.
       FeatVisuals.v9ti(root)     -> { goto(i) }
   - Existence AI: "the AI module is centered and visible above a faded out calendar. It types: Help me design my day. Then, it
     contracts into its proper position perfectly according to the product and the day it is Sunday, populates intelligently.
     Then, with it locked in place, put in another smart prompt (you pick). Then execute on the calendar. then for the next one
     (Ask questions about your time.) Write: "Which activities gave me the most energy this month?""
       FeatVisuals.v9ai(root)     -> { goto(i), ENDS }
   The persona is the other pages': Alex Mercer, the clone's world alex-orientation, the week of December 6 to 12, 2026 (all
   of it past: no date on the page is ahead of today). */
(() => {
  const FV = (window.FeatVisuals = window.FeatVisuals || {}), KIT = FV.__kit;
  if (!KIT) return;
  const { BASE, reduce, CARD, clamp01, mix, cubic, OUT, INOUT, GLIDE, prog, PILLAR, SWEEP, GREY, GREY2, IC, rgb, U, esc, add, show, icon, stage, player, whileSeen, landing, land, landed, field,
    typed, press, clockOf, rangeLabel, appBlock, skia, widthOf, pic, reading } = KIT;
  const A9 = new URL('../v9/', BASE).href;   // assets/v9/: this page's own films and photos
  const D = '\u2014', Q = '\u2019', HOUR = 80;
  const BACK = cubic(0.3, 1.4, 0.4, 1), SOFT = cubic(0.22, 1, 0.36, 1), E_IN = cubic(0.42, 0, 1, 1), E_LOADER = cubic(0.215, 0.61, 0.355, 1);
  const film = (src, poster, loop) => { const v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.loop = !!loop; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.setAttribute('disableremoteplayback', '');
    v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.preload = 'auto'; if (poster) v.poster = poster; if (src) v.src = src; return v; };
  const go = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  // a seeded run of numbers (the same picture every time the page is opened)
  const rand = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

  /* THE APP'S OWN FRAME as live v1.83 lays it out (the rail with the mark and its five places, the top bar: the month, the two
     arrows, TODAY, WEEK, layers, the Assistant's pill, search, the bell, the face; the week's small buttons). The lines are
     assets/feat/v8.js's own, put here by tools/v9/make_v9.py. It stands in a stage AWT of the app's px across. */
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
    add(month, '', `transform:translateY(${U(-1.2)})`, 'DEC 2026'); icon(month, '\ue809', 20, '#fff', `margin-left:${U(8)};transform:translateY(${U(-1.5)})`);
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

  /* A TIME BLOCK'S VIEW at the app's own size: the kit's blockView (assets/feat/v5.js, put here by tools/v9/make_v9.py) with
     its panel 720 by 720 of the app's px, as the app opens it in a window tall enough, where the phone pages' card has the
     panel of a short window (520). Every measure in it is the app's (the clone's EventDetail and ViewMode2). */
  const PV9 = 720, PS = CARD / PV9, DAY = 'Wednesday, Dec 9';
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


  /* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 THE HERO: squares of a life, side by side with nothing between them; each becomes a Time Block of the week.
     THE WEEK is the app whole, as the clone draws live v1.83 in a window 1280 by 800 (the rail, the top bar, the days' names
     73 down, the hours from 125 down, an hour 80px, the days from 199 across with 9px between them and 72 kept at the
     right for the Data Explorer's button, each block 1px inside its slot). Seven days from seven in the morning, AS LIVED:
     the persona's own blocks for that week (their names, pillars, energy readings, which have a reflection, people or a
     place), each day's hours set back to back, FIVE TO A DAY, so that the squares, seven across and five down, are the
     days and their blocks: a square's column is its day, its row its turn in that day, and no square's way to its block
     crosses another's. Eleven blocks keep their square's photo, as the app shows a block's photo.
     [day, from, to, pillar, name, the energy reading, its marks (r a reflection, p people, l a place), what its square
     shows (p-NN a photo, v-NN or hero a film), 1 where the block keeps the photo] */
  const MARK = { r: IC.reflection, p: IC.people, l: IC.place };
  const WEEK = [
    [0, 420, 495, 'life', 'Slow Morning', 5.4, '', 'v-05'], [0, 495, 600, 'health', `Long Run with Dana ${D} Crissy to Bridge`, 8.2, 'rp', 'p-02', 1], [0, 600, 675, 'health', `Recovery ${D} Sauna & Plunge`, 8.5, 'r', 'v-08'], [0, 675, 750, 'life', 'Returns + Pharmacy', 5.9, '', 'p-10'], [0, 750, 930, 'life', `Picnic with the Wilsons ${D} Dolores Park`, 8.8, 'rp', 'p-04', 1],
    [1, 420, 495, 'life', 'Eggs & Toast with the Kids', 6.3, '', 'p-11'], [1, 495, 570, 'life', `Commute ${D} Tim Ferriss Episode`, 5.9, '', 'p-16'], [1, 570, 735, 'work', `Deep Work ${D} Board Deck`, 8.8, 'r', 'p-06', 1], [1, 735, 825, 'health', `Trace SF ${D} Push Day`, 7.5, 'r', 'p-20', 1], [1, 825, 930, 'work', '1:1 with Jordan', 6.9, 'p', 'p-25'],
    [2, 420, 495, 'health', `Morning Loop ${D} Pier 7`, 4.1, 'r', 'v-02'], [2, 495, 570, 'life', `Breakfast ${D} Cereal Morning`, 7.1, 'r', 'v-07'], [2, 570, 705, 'work', `Deep Work ${D} Forecast Launch Plan`, 8.5, 'r', 'v-03'], [2, 705, 795, 'work', `Sprint Demos ${D} Eng`, 5.9, '', 'p-27'], [2, 795, 900, 'health', `Equinox ${D} Compound Lifts`, 7.8, 'r', 'p-23', 1],
    [3, 420, 510, 'life', `Family Breakfast ${D} Pancakes`, 6.4, '', 'p-05', 1], [3, 510, 645, 'work', `Deep Work ${D} Enterprise Motion`, 7.6, 'r', 'p-26'], [3, 645, 735, 'health', `Trail Run ${D} Lands End`, null, '', 'hero'], [3, 735, 825, 'life', 'Lunch at Marufuku', 6.4, 'l', 'p-17', 1], [3, 825, 930, 'work', `Design Review ${D} Component Library`, 6.0, '', 'p-29'],
    [4, 420, 495, 'health', 'Morning Walk + Coffee', 4.6, 'r', 'v-04'], [4, 495, 570, 'life', 'Family Breakfast', 6.1, '', 'p-15'], [4, 570, 660, 'life', `Drive to Sonoma ${D} Podcast`, 7.0, '', 'p-35'], [4, 660, 855, 'work', `Leadership Offsite ${D} Sonoma`, 8.6, 'rp', 'p-28', 1], [4, 855, 945, 'work', `Wrap Up ${D} PR Reviews & Memos`, 5.6, '', 'p-31'],
    [5, 420, 495, 'health', `Sunrise Walk ${D} Vineyard Loop`, 5.3, 'r', 'p-07', 1], [5, 495, 585, 'life', 'FaceTime with the Kids Before School', 6.1, 'r', 'p-12'], [5, 585, 675, 'work', `Offsite Breakfast ${D} Leadership Team`, 7.3, 'p', 'p-13'], [5, 675, 810, 'work', `Offsite ${D} 2027 Bets Readout`, 8.0, 'p', 'p-30'], [5, 810, 915, 'life', 'Drive Home from Sonoma', 6.4, 'r', 'p-36'],
    [6, 420, 510, 'life', 'Slow Coffee + Newsletter Catchup', 7.3, '', 'p-33'], [6, 510, 615, 'life', `Mia${Q}s Soccer Game ${D} Crissy Field`, 8.6, 'rp', 'p-08', 1], [6, 615, 690, 'life', `Theo${Q}s Playdate`, 8.1, 'p', 'p-18'], [6, 690, 780, 'life', 'Lunch with Priya', 7.8, 'p', 'p-14', 1], [6, 780, 900, 'life', 'Mission Bay Park with the Kids', 8.4, '', 'p-03'],
  ];
  const DAYS7 = [['SUN', '6'], ['MON', '7'], ['TUE', '8'], ['WED', '9'], ['THU', '10'], ['FRI', '11'], ['SAT', '12']];
  const COLS = 7, ROWS = 5;
  /* THE BLOCK THAT COMES OUT of the week: the trail run at Lands End, the week's best hour (8.9 in the app; "an 8.9 trail run at
     Lands End" is the first thing its own Insights write-up names). MATT 11/24: "I want the time block that expands out to come
     closer from the center of the calendar ... Move the content of the time blocks around accordingly and use your Trail run
     example still." So it is Wednesday's, the middle day, at the middle of the hours shown (in the clone's world it is
     Saturday's). In the week it stands as planned: no reading, no marks, no photo yet. Its view then takes each of the four in
     turn. The reflection is the block's own in the clone's world; the hours lived are the app's count for that Wednesday. */
  const RUN = { title: `Trail Run ${D} Lands End`, s: 645, e: 735, p: 'health', place: 'Lands End', acts: ['Workout'], hours: 'H///375081', day: 'Wednesday, Dec 9', energy: 8.9, say: 'Trail run at Lands End. Foggy and cold. Magic.' };

  // EventDetail.Edge and Corners, shared by the hero and the trail-run walkthrough.
  function drawDetailFrame(frame) {
    const line = (css) => add(frame, '', `position:absolute;background:rgba(255,255,255,.08);${css}`);
    const arm = (css) => add(frame, '', `position:absolute;background:rgba(255,255,255,.5);${css}`);
    line('left:-.5px;right:-.5px;top:-.5px;height:1px');
    line('left:-.5px;right:-.5px;bottom:-.5px;height:1px');
    line('left:-.5px;top:.5px;bottom:.5px;width:1px');
    line('right:-.5px;top:.5px;bottom:.5px;width:1px');
    for (const x of ['left', 'right']) {
      for (const y of ['top', 'bottom']) {
        arm(`${x}:0;${y}:0;width:var(--arm);height:1px`);
        arm(`${x}:0;${y}:1px;width:1px;height:calc(var(--arm) - 1px)`);
      }
    }
  }

  FV.v9hero = (root, o = {}) => {
    const mosBox = root.querySelector('[data-box="mos"]'), calBox = root.querySelector('[data-box="cal"]'), panBox = root.querySelector('[data-box="panel"]');
    // \u2500\u2500 the app, whole, and the week in it
    const AWT = 1280, AHT = 800, GRIDX = 199, HEADY = 73, GRIDY = 125, T0 = 420, PITCH = (AWT - GRIDX - 72) / 7, COLW = PITCH - 9, NOW = 6;
    const colX = (i) => GRIDX + i * PITCH, yOf = (min) => ((min - T0) / 60) * HOUR;
    /* the four pillars' light behind the app, as the other homepages' heroes have it (the simple version's .stage__glow, the
       strength he settled on 11/12: the sweep from 54deg, blurred 110px, at 30%), coming in as the week forms */
    const glow = add(calBox, '', `position:absolute;z-index:-1;inset:-6% 6% 10%;border-radius:40%;background:${SWEEP};filter:blur(110px);opacity:0;pointer-events:none;will-change:opacity`);
    const inner = add(calBox, '', 'position:relative;width:100%'), lay = stage(inner, AWT, AHT, 'v9cal');
    calBox.style.visibility = 'hidden';   // (until the clock has drawn its first frame: the week is not shown ahead of the squares while the fonts load)
    const { app, dx } = appFrame(lay, AWT);
    dx.style.left = U(GRIDX + 7 * PITCH + 12);
    const HOURS = [8, 9, 10, 11, 12, 13, 14, 15];
    HOURS.forEach((hr) => { const c = clockOf(hr * 60); add(app, 'v5-a v5-m', `left:${U(GRIDX - 47)};width:${U(39)};top:${U(GRIDY + yOf(hr * 60) - 6.75)};height:${U(13.5)};text-align:right;font-size:${U(9)};letter-spacing:${U(0.8)};line-height:${U(13.5)};color:${GREY2};white-space:pre`, `${c.t} ${c.ap}`); });
    add(app, 'v5-a', `left:${U(GRIDX)};top:${U(GRIDY)};width:${U(7 * PITCH - 9)};height:1px;margin-top:-1px;background:#464646`);
    DAYS7.forEach(([name, num], i) => {
      const h = add(app, 'v5-a v5-m', `left:${U(colX(i))};top:${U(HEADY)};width:${U(COLW)};height:${U(52)};text-align:center;color:${GREY}`);
      add(h, '', `margin-top:${U(3.5)};font-size:${U(10)};letter-spacing:${U(0.8)};line-height:${U(15)}`, name);
      const dn = add(h, '', `margin:${U(6.5)} auto 0;width:${U(i === NOW ? 26 : 40)};font-size:${U(14)};letter-spacing:${U(1.12)};line-height:${U(21)}`, num);
      if (i === NOW) { dn.style.background = '#fff'; dn.style.color = '#000'; dn.style.paddingLeft = U(1.1); }   // today, as the app marks it: the date in a white box (the week is over: it is its Saturday night)
      HOURS.forEach((hr) => add(app, 'v5-a', `left:${U(colX(i))};top:${U(GRIDY + yOf(hr * 60))};width:${U(COLW)};height:1px;background-image:linear-gradient(90deg,rgba(113,118,128,.5) 50%,transparent 50%);background-size:${U(8)} 1px`));
    });
    const ring = add(lay, 'v5-a', `inset:0;border-radius:${U(18)};box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);pointer-events:none`);
    // the blocks stand over the app in a sheet of their own, so that they are whole while the app round them is still coming in
    const sheet = add(lay, 'v5-a v5-app', `inset:0;--u:calc(100cqw / ${AWT.toFixed(3)});border-radius:${U(18)};overflow:hidden;pointer-events:none`);
    const grid = add(sheet, 'v5-a', `left:0;top:${U(GRIDY)};width:100%;bottom:0;overflow:hidden`);
    const blocks = WEEK.map(([d, s, e, p, title, energy, marks, media, keep], i) => ({ d, s, p, title, media, keep: !!keep,
      ...appBlock(grid, { x: colX(d), y: yOf(s), w: COLW, h: ((e - s) / 60) * HOUR, p, title, s, e, energy, badges: (marks || '').split('').map((m) => MARK[m]), cover: keep ? `${A9}${media}.webp` : null, turn: 0.9 + i * 1.7 }) }));
    blocks.forEach((b) => { b.e.style.transformOrigin = '0 0'; });
    const SRC = blocks.findIndex((b) => b.title === RUN.title), S0 = blocks[SRC];
    // a square's block: the squares down each column, in step with the blocks down each day
    const byDay = DAYS7.map((_, d) => blocks.map((b, i) => i).filter((i) => blocks[i].d === d).sort((a, b) => blocks[a].s - blocks[b].s));

    // \u2500\u2500 the squares
    const tilesL = add(root, '', 'position:absolute;inset:0;pointer-events:none;z-index:2');

    // \u2500\u2500 what flies: the block's own tile over a window on its view (the view stands whole at its last size, in the middle of the window, which grows to it)
    /* (it is taken out of the page, not only hidden, while the block is in the week. MATT 11/24, scrolling back up from the view: "this
       square artifact gets stuck": the views inside it are each shown or hidden by themselves, and a part that says it is
       to be seen is seen even inside a hidden one, so a piece of the view stayed over the week and then over the squares) */
    const fly = add(root, '', 'position:absolute;left:0;top:0;overflow:hidden;display:none;z-index:3;will-change:transform,width,height');
    const pv = add(fly, '', 'position:absolute');
    const mk = (b, opt) => { const w = add(pv, 'v5', 'position:absolute;inset:0;container-type:inline-size'); return { w, V: blockView9(w, b, opt) }; };
    const VA = mk(RUN, { rater: true }), VB = mk(RUN, { editor: true }), VC = mk({ ...RUN, cover: '../v9/p-01.webp' }, {});
    const cbg = VC.V.view.firstChild, cimg = cbg.querySelector('img'), cvid = film(`${A9}hero.mp4`, '', true);
    cvid.preload = 'none'; cvid.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:0';
    cimg.after(cvid);
    const flat = add(fly, '', `position:absolute;inset:0;background:${PILLAR[RUN.p]}`);
    /* the block's own face, in two: its ground (the pillar going a little darker down it, the ripple, the grain), which grows with
       the window for the first part of the way and fades as it goes (MATT 11/24: "there's a gradient overlay that's looking
       off. It needs to expand with the block part of the way and fade out": it had stayed the block's size at the window's
       top left while the window grew past it); and its words, which stay their size and go first */
    const clone = add(fly, 'v5-a v5-app', 'left:0;top:0;transform-origin:0 0;will-change:transform,opacity');
    const RH = ((RUN.e - RUN.s) / 60) * HOUR, cface = appBlock(clone, { x: 0, y: -1, w: COLW, h: RH, p: RUN.p, title: RUN.title, s: RUN.s, e: RUN.e, energy: null, badges: [], turn: 0.9 + SRC * 1.7 });
    const cwords = add(fly, 'v5-a v5-app', 'left:0;top:0;will-change:opacity');
    add(cwords, 'v5-a', `left:0;top:0;width:${U(COLW)};height:${U(RH - 2)}`).appendChild(cface.e.lastElementChild);
    /* THE VIEW'S FRAME, the app's own (EventDetail's Edge and Corners): the panel's corners are square; a 1px line of white at 8%
       stands centred on its edge, and at each corner a bracket, two 16px arms 1px wide, in white at 50%. It is drawn over
       the window, not in it (half the line is outside the panel), and comes in as the view opens. */
    const frame = add(root, '', 'position:absolute;left:0;top:0;display:none;pointer-events:none;z-index:4;will-change:transform,width,height,opacity');
    drawDetailFrame(frame);

    // \u2500\u2500 where everything stands (px of the stage), read from the page's boxes
    let G = null, tiles = [], tNow = 0, mNow = 0, entered = false, tilesOn = true, curF = 0, api = null;
    /* THE SQUARES ARRIVE ON A CLOCK (seconds): along a slant from the top left, each fading up in its own place while its picture
       settles back from a little large (the squares themselves do not move: there is never a gap or an overlap between two).
       There they stand, their films running.
       THEY BECOME THE WEEK BY THE SCROLL (MATT 11/24: "I think the image blocks into the calendar should be scroll driven"):
       form(m), m from 0 (the squares) to 1 (the week), either way. Every square goes to its block, the middle day first
       and the days either side after it, a day's five together: its edges go from the square's to the block's, its picture
       gives way to the block's own colour (or stays, where the block keeps the photo), and over the last of the way the
       block itself, which has been under it in step with it, shows through with its name and its hours, as the app round
       them and the light behind it come in. (The change keeps its own measures, T.lag and T.move, as shares of T.span.) */
    const T = { in: 0.3, cw: 0.07, rw: 0.09, fade: 0.9, settle: 1.7, lag: 0.055, move: 1.3, shown: 0, end: 0, span: 0 };
    T.shown = +(T.in + (COLS - 1) * T.cw + (ROWS - 1) * T.rw + T.fade).toFixed(2);
    T.end = +(T.in + (COLS - 1) * T.cw + (ROWS - 1) * T.rw + T.settle).toFixed(2);
    T.span = 3 * T.lag + T.move;
    const rect = (el) => { const a = el.getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };
    function layout() {
      const keep = calBox.style.transform; calBox.style.transform = 'none';
      blocks.forEach((b) => { b.e.style.transform = 'none'; });
      const M = rect(mosBox), C = rect(calBox);
      if (!(M.w > 20) || !(C.w > 20)) { calBox.style.transform = keep; return false; }
      // the squares: as large as their room allows, over the middle of the week's days
      const unit = C.w / AWT, s = Math.min(M.w / COLS, M.h / ROWS), w = s * COLS, h = s * ROWS, mid = C.x + unit * (GRIDX + (7 * PITCH - 9) / 2);
      const x0 = Math.max(M.x, Math.min(M.x + M.w - w, mid - w / 2)), y0 = M.y + (M.h - h) / 2, ex = [], ey = [];
      for (let c = 0; c <= COLS; c++) ex.push(Math.round(x0 + c * s));   // (their edges on whole px: no line of the page shows between two squares)
      for (let r = 0; r <= ROWS; r++) ey.push(Math.round(y0 + r * s));
      /* the view's place, ON WHOLE PX (MATT 11/24: "there's some weird stuff happening at the edges of the time block (one pixel
         show throughs)": the panel's box stood on parts of a px, so its picture, its shades and its frame were each cut a
         little differently at its edges and a line of the picture showed outside the frame) */
      const pr = rect(panBox), ps = Math.round(pr.w);
      G = { M, C, unit, s, ex, ey, blockRects: blocks.map((b) => rect(b.e)), panel: { x: Math.round(pr.x), y: Math.round(pr.y), w: ps, h: ps } };
      G.src = G.blockRects[SRC];
      calBox.style.transform = keep;
      clone.style.setProperty('--u', `${G.unit}px`); cwords.style.setProperty('--u', `${G.unit}px`);
      frame.style.setProperty('--arm', `${((16 * G.panel.w) / PV9).toFixed(2)}px`);
      return true;
    }
    function build() {   // one square for each block of the week
      tilesL.textContent = ''; tiles = [];
      byDay.forEach((day, c) => day.slice(0, ROWS).forEach((bi, r) => {
        const b = blocks[bi], vid = !/^p-/.test(b.media);
        const e = add(tilesL, '', 'position:absolute;left:0;top:0;overflow:hidden;opacity:0;visibility:hidden;background:#0c0d0e;will-change:transform,opacity');
        const m = vid ? film(`${A9}${b.media}.mp4`, `${A9}${b.media}.jpg`, true) : Object.assign(document.createElement('img'), { alt: '', src: `${A9}${b.media}.webp` });
        m.setAttribute('aria-hidden', 'true'); m.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;will-change:transform';
        e.appendChild(m);
        const wash = b.keep ? null : add(e, '', `position:absolute;inset:0;background:${PILLAR[b.p]};opacity:0`);
        tiles.push({ e, m, wash, vid, c, r, to: bi, at: T.in + c * T.cw + r * T.rw, lag: Math.abs(c - (COLS - 1) / 2) * T.lag, on: false });
      }));
    }
    function place() { tiles.forEach((tl) => { tl.x = G.ex[tl.c]; tl.y = G.ey[tl.r]; tl.w = G.ex[tl.c + 1] - tl.x; tl.h = G.ey[tl.r + 1] - tl.y; }); }

    // \u2500\u2500 the squares as they stand at this moment of their arrival (tNow) and this much of the way to the week (mNow)
    function render() {
      if (!G) return;
      const t = tNow, tm = mNow * T.span, live = mNow < 1;
      const ch = OUT(prog(mNow, 0.42, 0.5)); show(app, ch); show(ring, ch);   // (the app round them comes in once the squares are well on their way: none is over its top bar by then)
      glow.style.opacity = (0.3 * INOUT(prog(mNow, 0.45, 0.55))).toFixed(3);
      if (live !== tilesOn) { tilesOn = live; tilesL.style.display = live ? '' : 'none'; }
      tiles.forEach((tl) => {
        const a = OUT(prog(t, tl.at, T.fade)), z = SOFT(prog(t, tl.at, T.settle)), c = INOUT(prog(tm, tl.lag, T.move)), B = G.blockRects[tl.to], be = blocks[tl.to].e;
        const x = mix(tl.x, B.x, c), y = mix(tl.y, B.y, c), w = mix(tl.w, B.w, c), h = mix(tl.h, B.h, c);
        const oo = live ? a * (1 - prog(c, 0.72, 0.28)) : 0, st = tl.e.style;
        st.visibility = oo > 0.001 ? 'visible' : 'hidden'; st.opacity = oo.toFixed(3);
        if (oo > 0.001) {
          st.width = `${w.toFixed(2)}px`; st.height = `${h.toFixed(2)}px`; st.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`;
          tl.m.style.transform = z < 1 ? `scale(${(1.16 - 0.16 * z).toFixed(4)})` : 'none';
          if (tl.wash) tl.wash.style.opacity = INOUT(prog(c, 0.1, 0.55)).toFixed(3);
        }
        if (tl.vid) { const want = live && a > 0 && c < 0.55; if (want !== tl.on) { tl.on = want; if (want) go(tl.m); else tl.m.pause(); } }
        // its block, under it and in step with it from two thirds of the way
        if (c >= 0.66) { show(be, 1); be.style.transform = c >= 1 ? 'none' : `translate(${(x - B.x).toFixed(2)}px,${(y - B.y).toFixed(2)}px) scale(${(w / B.w).toFixed(4)},${(h / B.h).toFixed(4)})`; }
        else show(be, 0);
      });
    }
    function intro(t) {
      tNow = t; render();
      if (t >= T.shown && !entered) { entered = true; if (o.onShown) o.onShown(); }
    }
    function form(m) {
      m = clamp01(m);
      if (m > 0.0005 && tNow < T.end && api) api.seek(T.end);   // scrolled before they had all arrived: they are all there at once
      if (m === mNow) return;
      mNow = m; render();
    }

    // \u2500\u2500 the block comes out of the week and its view opens (f: 0 in its place in the week, 1 its view whole, where the next part holds it)
    const shift = (f) => root.clientHeight * 0.82 * INOUT(prog(f, 0.1, 0.9));
    function scrub(f) {
      curF = f;
      if (!G) return;
      if (f > 0.001 && mNow < 1) form(1);
      const lift = SOFT(prog(f, 0, 0.12)), g = GLIDE(prog(f, 0.08, 0.92)), sh = shift(f), on = f > 0.001;
      calBox.style.transform = sh ? `translateY(${(-sh).toFixed(2)}px)` : 'none';
      calBox.style.opacity = (1 - prog(f, 0.45, 0.4)).toFixed(3);
      fly.style.display = on ? 'block' : 'none';
      S0.e.style.visibility = on ? 'hidden' : 'visible';
      const fr = on ? prog(g, 0.5, 0.5) : 0;
      frame.style.display = fr > 0.001 ? 'block' : 'none'; frame.style.opacity = fr.toFixed(3);
      if (!on) return;
      const a = G.src, b = G.panel, w = mix(a.w, b.w, g), h = mix(a.h, b.h, g), x = mix(a.x, b.x, g), y = mix(a.y - sh, b.y, g), fs = fly.style;
      fs.width = `${w.toFixed(2)}px`; fs.height = `${h.toFixed(2)}px`;
      fs.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${(1 + 0.07 * lift * (1 - g)).toFixed(4)})`;
      fs.boxShadow = `0 ${(20 * lift).toFixed(1)}px ${(60 * lift).toFixed(1)}px rgba(0,0,0,${(0.6 * lift).toFixed(3)})`;
      frame.style.width = fs.width; frame.style.height = fs.height; frame.style.transform = fs.transform;
      pv.style.left = `${((w - b.w) / 2).toFixed(2)}px`; pv.style.top = `${((h - b.h) / 2).toFixed(2)}px`; pv.style.width = `${b.w.toFixed(2)}px`; pv.style.height = `${b.h.toFixed(2)}px`;
      clone.style.width = `${a.w.toFixed(2)}px`; clone.style.height = `${a.h.toFixed(2)}px`;
      clone.style.transform = `scale(${(w / a.w).toFixed(4)},${(h / a.h).toFixed(4)})`;   // its ground grows with the window
      clone.style.opacity = (1 - prog(g, 0.1, 0.42)).toFixed(3);                            // and is gone before half way
      cwords.style.opacity = (1 - prog(g, 0.02, 0.12)).toFixed(3);
      flat.style.opacity = (1 - prog(g, 0.2, 0.55)).toFixed(3);
      VA.V.front.style.opacity = prog(g, 0.6, 0.38).toFixed(3);
    }

    /* \u2500\u2500 THE FOUR DIMENSIONS, each shown in the block's own view as the app has it (the kit's blockView at the app's 720: EventDetail,
       its quick rater, its reflection editor), each with motion of the app's own:
         0  the view as it arrived: the block as planned (its name, when, its pillar and activity, where; not yet rated)
         1  STRUCTURE   what, when, which pillar and activity, where: each in turn at full strength with the rest set back
                        (he asks for a part to be shown by darkening the others, never by a window cut round it)
         2  ENERGY      the knob is pressed, the rater opens over the view, the reading is drawn up to 8.9, let go: the knob holds it
         3  REFLECT     the editor: the block's own reflection written, Done pressed
         4  RECORD      the view again with the reflection in it as the app then shows it; Add Media is pressed and the block's photo
                        comes in as the app lands one (behind the view, fading in, settling from 1.08, and as the first of its
                        media under the reflection), then its film plays in the photo's place: the runners the square showed */
    const rowsOf = () => [...VA.V.el.content.children].slice(0, 4), cam = VC.V.el.foot.children[0];
    const R = { type: 0.7, every: 0.03 }; R.typed = +(R.type + RUN.say.length * R.every).toFixed(2); R.done = +(R.typed + 0.45).toFixed(2);
    const when = (n) => R.type + (n - 1) * R.every;
    let plan = VB.V.plan(RUN.say, when), stepNow = -2, raf = 0, saidIn = null, mtile = null;
    /* the reflection as the view shows it once written (ViewMode2: REFLECTION, and 16 under it the words in Season Mix at the size
       their number gives, on lines 1.4 high), set on the editor's own lines so that nothing moves as the editor gives way to
       the view; and 32 under it the block's media (one photo: the column's width, two cells and their gap high, a pixel in
       from white at 10%, black at 62% going clear down it), which runs under the foot as the app's does, fading over the
       last 100px */
    function said() {
      if (saidIn) saidIn.remove();
      const c = VC.V.el.content, st = plan.st[RUN.say.length], X = 40, CW = PV9 - 2 * X;
      saidIn = add(c, 'v5-a', 'left:0;top:0;width:100%');
      add(saidIn, 'v5-a v5-m', `left:0;width:100%;top:${U(VC.V.rows.refl)};text-align:center;font-size:${U(12)};letter-spacing:${U(1)};line-height:${U(18)};color:rgba(255,255,255,.5);white-space:pre`, 'REFLECTION');
      st.ls.forEach((l, i) => add(saidIn, 'v5-a v5-s', `left:${U(X + 12)};top:${U(VC.V.rows.text + i * st.lh)};font-size:${U(st.size)};line-height:${U(st.lh)};color:#fff;white-space:pre;-webkit-text-stroke:0;text-shadow:0 ${U(2)} ${U(5.62)} rgba(0,0,0,.05),0 ${U(4)} ${U(7.93)} rgba(0,0,0,.1)`, esc(l.text)));
      const cell = (CW - 24) / 3;
      mtile = add(saidIn, 'v5-a', `left:${U(X)};top:${U(VC.V.rows.text + Math.ceil(st.ls.length * st.lh + 0.5) + 32)};width:${U(CW)};height:${U(2 * cell + 12)};background:rgba(255,255,255,.1);opacity:0`);
      mtile.insertAdjacentHTML('beforeend', `<img alt="" src="${A9}p-01.webp" style="position:absolute;left:1px;top:1px;width:calc(100% - 2px);height:calc(100% - 2px);object-fit:cover">`);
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
        const x = prog(t, 0, 0.3); show(VA.w, 1 - x); show(VB.w, x);
        VB.V.write(RUN.say, typed(RUN.say, t, R.type, R.every), t, plan, press(t, R.done));
      } },
      { dur: 4.2, render(t) {
        const x = prog(t, 0, 0.35); show(VB.w, 1 - x); show(VC.w, x);
        cam.style.transform = `scale(${(1 - 0.14 * press(t, 0.75)).toFixed(3)})`;
        const k = OUT(prog(t, 0.9, 0.9)); cimg.style.opacity = k.toFixed(3); cimg.style.transform = `scale(${(1.08 - 0.08 * k).toFixed(4)})`;
        if (mtile) mtile.style.opacity = k.toFixed(3);
        const f2 = prog(t, 2.0, 0.6); cvid.style.opacity = f2.toFixed(3);
        if (t >= 1.7 && cvid.paused && !reduce.matches) { cvid.preload = 'auto'; go(cvid); }
      } },
    ];
    function base(i) {   // what the parts before it left
      show(VA.w, i <= 2 ? 1 : 0); show(VB.w, i === 3 || i === 4 ? 1 : 0); show(VC.w, 0);
      rowsOf().forEach((r) => { r.style.opacity = '1'; }); VA.V.el.foot.style.opacity = '1';
      VA.V.setKnob(i >= 3 ? RUN.energy : null); VA.V.rate(0.5, 0, 0);
      VC.V.setKnob(RUN.energy);
      if (i === 4) VB.V.write(RUN.say, RUN.say.length, 9.3, plan, 0); else VB.V.write(RUN.say, 0, 0, plan, 0);
      cimg.style.opacity = '0'; cvid.style.opacity = '0'; if (!cvid.paused) cvid.pause(); cam.style.transform = 'none';
      if (mtile) mtile.style.opacity = '0';
    }
    function step(i) {
      i = Math.max(0, Math.min(STEP.length - 1, i));
      if (i === stepNow) return;
      stepNow = i; cancelAnimationFrame(raf); base(i);
      const S = STEP[i];
      if (!S.dur) return;
      if (reduce.matches) { S.render(S.dur); return; }
      const t0 = performance.now(), tick = (now) => { const t = Math.min(S.dur, (now - t0) / 1000); S.render(t); if (t < S.dur) raf = requestAnimationFrame(tick); };
      S.render(0); raf = requestAnimationFrame(tick);
    }

    const out = { T, shift, form, scrub, step, parts: { blocks, tiles: () => tiles, fly, frame, VA, VB, VC, app, glow, calBox, G: () => G }, play() { if (api && tNow < T.end) api.play(); }, get entered() { return entered; }, get formed() { return mNow; } };
    out.ready = (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => new Promise((res) => {
      const start = () => {
        if (!layout()) { requestAnimationFrame(start); return; }
        build(); place();
        plan = VB.V.plan(RUN.say, when); said();
        api = player(root, T.end, intro, { rest: T.end });
        calBox.style.visibility = 'visible';
        base(0); stepNow = 0;
        if ('ResizeObserver' in window) new ResizeObserver(() => { if (!layout()) return; place(); render(); scrub(curF); }).observe(root);
        res(out);
      };
      start();
    }));
    root.__v9 = out;   // (for the checks)
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', `Thirty-five squares side by side, seven across and five down, each a moment of a life in a photo or a film: a slow morning, a long run, a picnic with friends, a desk, a family breakfast, a trail run. Scrolling, each square becomes a Time Block of the app${Q}s week, Sunday December 6 to Saturday December 12, as it was lived, some keeping their photo: a long run with Dana, deep work on the board deck, a picnic with the Wilsons, the leadership offsite in Sonoma. The app stands whole round them: its rail, its top bar, the days and the hours. Scrolling on, Wednesday${Q}s trail run at Lands End comes out of the middle of the week and opens into its own view, where it is given its structure, an energy rating of ${RUN.energy}, a reflection (${RUN.say}) and its photo and film.`);
    return out;
  };

  /* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 "THIS IS TIME INTELLIGENCE": small Time Blocks drawn in to the mark, which pulses as each goes in.
     The earlier picture of this (assets/feat/feed.js, the simple version's section 3: the mark fed the app's icons, which stood
     on a round and wound in) is where the mark, its light, its swell, the ring going out from its rim and the logo's loader step
     are from. Here what goes in is Time Blocks, and they are PULLED: each appears a little way off, stands a moment, then falls
     straight to the middle, faster as it nears, growing small and slipping under the rim. It goes round for as long as it shows. */
  const RING = { box: '77.8763 126.99 44.3 45.1457', r: 18.3673, w: 1.6666, c: [99.9785, 150.4613], o: [[0.0068, -1.9739], [-2.4009, 1.9739], [2.4009, 1.9739]], ang: [90, 180, 135] };
  { const TO = [2, 0, 1], c = Math.cos(-2 * Math.PI / 3), sn = Math.sin(-2 * Math.PI / 3); RING.to = RING.o.map((_, i) => { const t = RING.o[TO[i]]; return [t[0] * c - t[1] * sn, t[0] * sn + t[1] * c]; }); }
  function rings(parent, css) {
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', RING.box); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', '#fff'); svg.setAttribute('stroke-width', RING.w);
    svg.setAttribute('style', `position:absolute;overflow:visible;${css}`);
    const g = document.createElementNS(NS, 'g'); svg.appendChild(g);
    const el = RING.o.map(() => { const e = document.createElementNS(NS, 'ellipse'); e.setAttribute('rx', RING.r); g.appendChild(e); return e; });
    parent.appendChild(svg);
    return { svg, turn(p) {   // p: 0 to 1 through one step of the app's loader (0 and 1: the logo as it is drawn)
      const q = p <= 0 || p >= 1 ? 0 : E_LOADER(p);
      g.setAttribute('transform', `translate(${RING.c[0]} ${RING.c[1]}) rotate(${(120 * q).toFixed(2)})`);
      el.forEach((e, i) => { const a = Math.pow(q, 1 + Math.min(0.75, i * 0.125) * 3), k = 0.5 - 0.5 * Math.cos(2 * Math.PI * a), oo = RING.o[i], to = RING.to[i];
        e.setAttribute('transform', `translate(${((oo[0] + (to[0] - oo[0]) * q) * (1 - k)).toFixed(3)} ${((oo[1] + (to[1] - oo[1]) * q) * (1 - k)).toFixed(3)}) rotate(${RING.ang[i]})`);
        e.setAttribute('ry', (RING.r * Math.max(0.01, Math.abs(Math.cos(Math.PI * a)))).toFixed(3)); });
    } };
  }
  FV.v9mark = (root) => {
    const W = 640, H = 300, cx = W / 2, cy = H / 2, DISC = 104, N = 14, EVERY = 0.3, LIFE = 1.75, P = N * EVERY, GULP = 0.26, RIPPLE = 0.55, FLARE = 0.6;
    const lay = stage(root, W, H, 'v9mark');
    const light = add(lay, 'v5-a', `left:${U(cx - DISC * 0.7)};top:${U(cy - DISC * 0.7)};width:${U(DISC * 1.4)};height:${U(DISC * 1.4)};border-radius:50%;background:${SWEEP};filter:blur(${U(34)});will-change:transform,opacity`);
    const PILL = ['work', 'life', 'health', 'sleep', 'work', 'life', 'health', 'work', 'life', 'work', 'health', 'life', 'sleep', 'work'];
    const bl = Array.from({ length: N }, (_, k) => add(lay, 'v5-a', `left:0;top:0;width:0;height:0;will-change:transform,opacity`));
    const face = bl.map((w) => add(w, 'v5-a', `box-shadow:0 ${U(6)} ${U(14)} rgba(0,0,0,.4)`));
    const ripples = Array.from({ length: 4 }, () => add(lay, 'v5-a', `left:${U(cx - DISC / 2)};top:${U(cy - DISC / 2)};width:${U(DISC)};height:${U(DISC)};border-radius:50%;box-shadow:0 0 0 1px rgba(255,255,255,.55);opacity:0;will-change:transform,opacity`));
    const disc = add(lay, 'v5-a', `left:${U(cx - DISC / 2)};top:${U(cy - DISC / 2)};width:${U(DISC)};height:${U(DISC)};border-radius:50%;border:1px solid rgba(255,255,255,.14);background:radial-gradient(circle at 50% 35%,#191b1c,#0a0b0b 70%);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 ${U(20)} ${U(50)} rgba(0,0,0,.6);will-change:transform`);
    const MK = 50, rg = rings(lay, `left:${U(cx - MK / 2)};top:${U(cy - (MK * 45.1457 / 44.3) / 2)};width:${U(MK)};height:${U(MK * 45.1457 / 44.3)}`);
    const shown = new Array(N).fill(-1);
    function render(t) {
      let gulp = 0, flare = 0; const lands = [];
      for (let k = 0; k < N; k++) {
        const u = t - k * EVERY, c = Math.floor(u / P), tau = u - c * P, w = bl[k];
        if (u < 0 || tau > LIFE) { show(w, 0); }
        else {
          if (shown[k] !== c) {   // a new block: its size, its pillar and where it appears, anywhere round the mark but over it or under the heading
            shown[k] = c; const r = rand(k * 7919 + c * 104729 + 17), bw = 30 + r() * 44, bh = 18 + r() * 30, side = (k + c) % 2 ? -1 : 1, ang = (side < 0 ? Math.PI : 0) + (r() - 0.5) * 2.1, rad = 0.55 + r() * 0.45;   // (left and right by turns, so the mark is fed from both sides)
            w.__g = { x: cx + Math.cos(ang) * rad * (W / 2 - 40), y: cy + Math.sin(ang) * rad * (H / 2 - 22), bw, bh, tilt: (r() - 0.5) * 24 };
            const f = face[k].style, col = PILLAR[PILL[(k + c * 5) % PILL.length]];
            f.left = U(-bw / 2); f.top = U(-bh / 2); f.width = U(bw); f.height = U(bh); f.background = `linear-gradient(180deg,rgba(255,255,255,.1) 0%,rgba(0,0,0,.16) 100%),${col}`;
          }
          const g = w.__g, p = tau / LIFE, inn = BACK(prog(p, 0, 0.18)), fall = E_IN(prog(p, 0.38, 0.62)), x = mix(g.x, cx, fall), y = mix(g.y, cy, fall), dist = Math.hypot(x - cx, y - cy);
          const near = clamp01((dist - DISC * 0.32) / (DISC * 0.7));
          show(w, Math.min(1, prog(p, 0, 0.1) * 1.4) * Math.min(1, near * 1.5));
          w.style.transform = `translate(${U(x)},${U(y)}) rotate(${(g.tilt * fall).toFixed(2)}deg) scale(${((0.6 + 0.4 * inn) * mix(1, 0.3, fall)).toFixed(4)})`;
        }
        if (u >= 0) { const since = tau > LIFE * 0.94 ? tau - LIFE * 0.94 : -1; if (since >= 0) { lands.push(since); if (since < GULP) gulp += Math.sin((Math.PI * since) / GULP) * 0.07; if (since < FLARE) flare += (1 - since / FLARE) * 0.16; } }
      }
      lands.sort((a, b) => a - b);
      ripples.forEach((R, i) => { const s = lands[i], rp = s == null ? 1 : prog(s, 0, RIPPLE); R.style.opacity = (rp < 1 ? 0.5 * (1 - rp) : 0).toFixed(3); R.style.transform = `scale(${(1 + 0.5 * OUT(rp)).toFixed(4)})`; });
      disc.style.transform = `scale(${(1 + gulp).toFixed(4)})`;
      const breath = 0.5 + 0.5 * Math.sin((t / 6) * 2 * Math.PI - Math.PI / 2);
      light.style.transform = `scale(${(0.95 + 0.13 * breath + flare * 0.5).toFixed(4)})`;
      light.style.opacity = Math.min(0.95, 0.34 + 0.12 * breath + flare).toFixed(3);
      rg.turn(((t % (P * 0.75)) / 1.6));
    }
    const api = player(root, P * 3000, render, { loop: true, rest: 0.9 });
    whileSeen(root, api, 0.25);
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', 'The Existence mark, with small Time Blocks in the colours of Work, Life, Health and Sleep drawn in to it one after another. The mark pulses as each one goes in.');
    return api;
  };

  /* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 STREAMS: Tuesday from waking to the early afternoon, its Time Blocks as bars with heart rate and its
     variability drawn across them, read at three moments in the app's reading card (the kit's Streams scene with the desktop
     page's day; the data below is assets/feat/v8.js's own, taken by tools/v9/make_v9.py) */
  const DAY_HR = [[5.6, 0.07], [6.14, 0.13], [6.3, 0.72], [6.44, 0.68], [6.62, 0.3], [6.95, 0.14], [7.25, 0.3], [7.5, 0.33], [7.8, 0.47], [7.95, 0.5], [8.15, 0.35], [8.7, 0.29], [9.1, 0.3], [9.6, 0.21], [10.4, 0.26], [11.3, 0.24], [11.95, 0.3], [12.12, 0.7], [12.38, 0.93], [12.6, 0.9], [12.78, 0.52], [13.1, 0.3], [13.7, 0.27]];
  const DAY_HRV = [[5.6, 0.82], [6.14, 0.76], [6.3, 0.36], [6.46, 0.3], [6.7, 0.5], [7.05, 0.64], [7.5, 0.58], [7.85, 0.46], [8.1, 0.55], [8.6, 0.6], [9.1, 0.52], [9.6, 0.63], [10.4, 0.58], [11.3, 0.6], [11.95, 0.52], [12.15, 0.3], [12.4, 0.2], [12.62, 0.22], [12.85, 0.42], [13.2, 0.55], [13.7, 0.58]];
  const DAY_BARS = [{ s: 2, e: 6.17, p: 'sleep', title: 'Sleep', felt: 7.1 }, { s: 6.17, e: 6.5, p: 'health', title: `Morning Loop ${D} Pier 7`, felt: 4.1 }, { s: 6.5, e: 6.67, p: 'health', title: '', name: 'Morning Meditation', felt: 5.2 }, { s: 6.67, e: 7, p: 'life', title: `Get Ready ${D} Quick Inbox Scan`, felt: 5.5 },
    { s: 7, e: 7.5, p: 'life', title: `Breakfast ${D} Cereal Morning`, felt: 7.1 }, { s: 7.5, e: 8, p: 'life', title: `Dropoff ${D} Theo to Kindergarten`, felt: 6.9 }, { s: 8, e: 9, p: 'work', title: '1:1 with Erik (Coach)', felt: 7.1 },
    { s: 9, e: 10, p: 'work', title: `Deep Work ${D} Forecast Launch Plan`, felt: 8.5 }, { s: 10, e: 12, p: 'work', title: `Project Work ${D} Q3 Planning`, felt: 7.8 }, { s: 12, e: 12.75, p: 'health', title: `Equinox ${D} Compound Lifts`, felt: 7.8 },
    { s: 12.75, e: 13.25, p: 'life', title: `Quick Lunch ${D} Sweetgreen`, felt: 6.9 }, { s: 13.25, e: 13.75, p: 'work', title: '1:1 with Naomi', felt: 7.1 }, { s: 13.75, e: 14.5, p: 'work', title: `UX Review ${D} Enterprise Console`, felt: 6.7 }];
  // Magnify the stretch of the Streams day where lifting gives way to lunch.
  FV.wearableExcerpt = root => {
    const find = selector => root.querySelector(selector);
    const start = 12.2, end = 13.2;
    const x = hour => (hour - start) * 200 / (end - start);
    const y = level => 45 - level * 42;
    const workout = DAY_BARS.find(block => block.s === 12);
    const lunch = DAY_BARS.find(block => block.s === workout.e);
    find('.workout-band').setAttribute('width', x(workout.e));
    function trace(marks, rough, seed, selector) {
      const samples = reading(marks, .05, rough, seed).filter(([hour]) => hour >= start && hour <= end);
      const path = samples.map(([hour, level], i) => (i ? 'L' : 'M') + x(hour).toFixed(2) + ',' + y(level).toFixed(2));
      find(selector).setAttribute('d', path.join(' '));
      return hour => {
        const i = samples.findIndex(([time]) => time >= hour);
        const [t0, low] = samples[i - 1], [t1, high] = samples[i];
        return mix(low, high, (hour - t0) / (t1 - t0));
      };
    }
    const heart = trace(DAY_HR, .016, 3.7, '.heart-trace');
    const hrv = trace(DAY_HRV, .02, 1.9, '.hrv-trace');
    const cursor = find('.wearable-cursor'), hrPoint = find('.heart-point'), hrvPoint = find('.hrv-point');
    const time = find('time'), title = find('strong'), energy = find('.energy-value');
    find('.wearable-energy .v5-ic').textContent = IC.energy;
    const hrValue = find('.heart-value'), hrvValue = find('.hrv-value');
    let lastMinute;
    const api = player(root, 10, seconds => {
      // Pause on each activity so the labels and both readings can be read together.
      const travel = INOUT(clamp01((seconds - 2) / 3)) - INOUT(clamp01((seconds - 7) / 3));
      const hour = mix(12 + 25 / 60, 13, travel);
      const minute = Math.round(hour * 60);
      const pulse = heart(hour), variability = hrv(hour);
      cursor.setAttribute('transform', 'translate(' + x(hour) + ' 0)');
      hrPoint.setAttribute('cy', y(pulse));
      hrvPoint.setAttribute('cy', y(variability));
      hrValue.textContent = Math.round(35 + 105 * pulse);
      hrvValue.textContent = Math.round(15 + 95 * variability);
      if (minute === lastMinute) return;
      lastMinute = minute;
      const block = minute < workout.e * 60 ? workout : lunch;
      const clock = clockOf(minute);
      time.textContent = clock.t + ' ' + clock.ap;
      title.textContent = block === workout ? 'Compound lifts' : 'Lunch at Sweetgreen';
      energy.textContent = block.felt;
    }, {loop:true, rest:0});
    whileSeen(root, api, .18);
  };

  FV.v9streams = (root, o = {}) => {
    const SW = 880, SH = o.h || 620;   // (o.h: the picture's height to its 880 across, 620 unless said. The second version's page has it at 496: MATT 11/24, "leave the bottom base but reduce the height of this module by about 20%")
    /* MATT 11/24, of the two gold bars at the day's start: "this morning loop vertical time block should not be split...". The day's
       second gold block (ten minutes of meditation after the loop) is too narrow for its name and so read as the loop cut in
       two. Here a block with no room for a name is taken into the one before it when they are of the same pillar: the loop
       runs to 6:40 as one block. (The desktop page's own day, in assets/feat/v8.js, is not changed.) */
    const BARS = DAY_BARS.reduce((a, b) => { const l = a[a.length - 1]; if (l && !b.title && l.p === b.p && Math.abs(l.e - b.s) < 0.01) a[a.length - 1] = { ...l, e: b.e }; else a.push(b); return a; }, []);
    return FV.v5see(root, 'streams', { w: SW, h: SH, W: SW, H: SH, from: 5.6, to: 13.7, ticks: [6, 7, 8, 9, 10, 11, 12, 13], bars: BARS, lines: [{ k: 'hrv', pts: reading(DAY_HRV, 0.05, 0.02, 1.9) }, { k: 'hr', pts: reading(DAY_HR, 0.05, 0.016, 3.7) }], stops: [6.33, 9.5, 12.42],
      label: 'Streams in the app: Tuesday from waking to the early afternoon, its Time Blocks side by side with two readings from a wearable drawn across them, heart rate and heart rate variability. Heart rate climbs on the morning loop and peaks in the noon lifts, where variability dips. The day is then read at three moments, as the app reads it under the pointer, in a card that gives the minute, the Time Block there and each reading.' });
  };

  /* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 TIME INTELLIGENCE: the app itself, in a window, one film for each of the four. Each is the clone as live
     v1.83 draws it, recorded frame by frame on its own clock (review/product-update-1123/source: the week's last days with the
     Data Explorer docked at their right, as the app docks it):
       0  ALIGNMENT   its tab pressed: the two circles come together as the score counts up to 85, Intentional, over Intent vs. Creation
       1  ENERGY      its tab pressed: the week turns to its Energy layer, the orb opens on 7.1, and the panel is scrolled to what
                      gives energy: Strategy 8.7, Workout 8.2
       2  TIME        its tab pressed: the pillars' wheel, 91.4% of the week accounted for, and the panel scrolled to where the time
                      went; the pointer rests on Strategy (11 hours), and the app lights that activity's blocks in the week
       3  THE GRID    the weeks of a year, each with its photo, its average energy, its reflections and its media (a picture)
     goto(i) brings one up and plays it from its start; it rests on its last frame. */
  const TI = [['ti-alignment', true, 'Time Alignment in the app: beside the week as it was lived, the Data Explorer on its Alignment tab, with an alignment score of 85, Intentional, over Intent vs. Creation for December 6 to 12.'],
    ['ti-energy', true, 'Energy in the app: the week on its Energy layer, each Time Block lit by how it felt, and beside it the Data Explorer on its Energy tab: an average of 7.1, 99% of the week rated, and the activities that gave the most energy, Strategy at 8.7 and Workout at 8.2.'],
    ['ti-time', true, 'Time in the app: the Data Explorer on its Time tab, with the four pillars as a wheel, 91.4% of the week accounted for, and its activities by hours. Strategy, 11 hours, is under the pointer, and its Time Blocks are lit in the week.'],
    ['ti-grid', false, 'The Existence Grid: the weeks of spring 2026 side by side, each with a photo from that week, its average energy, and its counts of reflections and media.']];
  FV.v9ti = (root) => {
    root.classList.add('v9win');
    const L = TI.map(([name, isFilm, label]) => {
      const e = add(root, '', 'position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .5s cubic-bezier(.4,0,.2,1),visibility 0s .5s');
      // a film stands on its own first frame until it plays; its picture (its last frame) is for reduced motion, and for a film that will not load
      const im = Object.assign(document.createElement('img'), { alt: '', src: `${A9}${name}.webp` }); im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
      e.appendChild(im);
      let v = null;
      if (isFilm && !reduce.matches) { v = film('', '', false); v.preload = 'none'; v.dataset.src = `${A9}${name}.mp4`; v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000'; e.appendChild(v); v.addEventListener('error', () => { v.style.display = 'none'; }); }
      return { e, v, label };
    });
    let cur = -1;
    const api = { get now() { return cur; }, load() { L.forEach((l) => { if (l.v && !l.v.src) { l.v.preload = 'auto'; l.v.src = l.v.dataset.src; l.v.load(); } }); },
      goto(i) {
        i = Math.max(0, Math.min(L.length - 1, i));
        if (i === cur) return;
        cur = i; api.load();
        L.forEach((l, k) => { const on = k === i; l.e.style.transition = on ? 'opacity .5s cubic-bezier(.4,0,.2,1),visibility 0s' : 'opacity .5s cubic-bezier(.4,0,.2,1),visibility 0s .5s'; l.e.style.opacity = on ? '1' : '0'; l.e.style.visibility = on ? 'visible' : 'hidden';
          if (l.v) { if (on) { try { l.v.currentTime = 0; } catch (e) { /* not ready: it plays from its start anyway */ } go(l.v); } else l.v.pause(); } });
        root.setAttribute('aria-label', L[i].label);
      } };
    root.setAttribute('role', 'img');
    root.__v9 = api;
    return api;
  };

  /* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 EXISTENCE AI: the Assistant over the app, then in its place in the app.
     THE APP, WHOLE, as live v1.83 lays it out (the desktop page's own drawing of it, assets/feat/v8.js: the rail, the top bar,
     the week's small buttons; taken by tools/v9/make_v9.py), here in a window 1360 of its px across: the week from 199, the
     Assistant's panel 459 wide docked 16 from the right under the top bar, and the seven days narrowed so that the last ends
     5px short of the panel, exactly as the app makes room for it (assistant/geometry, gridInset).
     THE WEEK is December 6 to 12 seen from its Sunday morning: Monday to Saturday as they are planned (designed blocks: the
     pillar's future tint, 4px corners; the persona's own names, each long enough to stand whole in a column this narrow), and
     Sunday, today, empty.
     WHAT HAPPENS, in three parts (goto(0), goto(1), goto(2): the page calls each as its line of copy comes up; a part plays
     to its end and rests there):
       0  The app stands faded with the panel in the middle of it, larger than life. "Help me design my day." is typed and sent
          (it is the first of the app's own suggestions under the field). The Assistant answers, the panel goes to its own place
          at the app's own size, the app comes to full strength, and Sunday fills from nine: five blocks, one after another.
       1  "Add a workout from 7 to 8 this morning. I felt great afterward." (the narrative document's own example of accounting
          for time.) The Assistant says what it added, and the block lands on Sunday at seven AS LIVED: the app's past texture,
          its reading 9.0.
       2  "Which activities gave me the most energy this month?" The Assistant answers from the recorded time.
     THE ASSISTANT'S WORDS ARE MINE (SAY): they are not approved. */
  function assistantPanel(mod, conversation = false) {
    const card = add(mod, 'v5-a', `inset:0;border-radius:${U(10)};padding:1px;background:linear-gradient(180deg,rgba(255,255,255,.169),rgba(255,255,255,.078))`);
    const inner = add(card, '', `position:relative;width:100%;height:100%;border-radius:${U(9)};background:#141414;overflow:hidden`);
    const head = add(inner, 'v5-a', `left:0;top:0;width:100%;height:${U(72)};display:flex;align-items:center;justify-content:center`);
    if (conversation) {
      // Docked conversation header, measured from the product's Assistant capture.
      [[0xe852, 'left', 24], [0xe83a, 'left', 72], [0xe84d, 'right', 72], [0xe81f, 'right', 24]].forEach(([glyph, side, inset]) => {
        const box = add(head, 'v5-a', `${side}:${U(inset)};width:${U(40)};display:grid;place-items:center`);
        icon(box, String.fromCharCode(glyph), 20);
      });
    } else icon(head, IC.sparkle, 20);
    add(head, 'v5-m', `margin-left:${U(conversation ? 0 : 8.5)};font-size:${U(14)};letter-spacing:${U(1.12)};line-height:1;color:${GREY};white-space:nowrap`, 'ASSISTANT');
    return { card, inner };
  }

  // Standalone cut of the same panel for the integrations row.
  FV.planningAssistant = (root, prompt, reply) => {
    const lay = stage(root, 380, 280, 'planning-assistant');
    const { inner } = assistantPanel(lay);
    const thread = add(inner, 'planning-thread', '');
    thread.append(prompt);
    const response = add(thread, 'planning-response', '');
    const working = add(response, 'planning-working', '', 'Thinking...');
    const answer = add(response, 'planning-answer', '');
    answer.append(reply);
    icon(answer, String.fromCharCode(0xe834), 16, GREY, 'display:block;margin-top:' + U(10));
    const composer = field(inner, 15);
    composer.box(18, 221, 342, 42, 21);
    const ask = prompt.textContent.trim();
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', 'Existence Assistant. ' + ask + ' ' +
      reply.textContent);
    const send = 0.35 + ask.length * 0.035 + 0.35;
    const answered = send + 2;
    const clip = player(root, answered + 0.3, t => {
      const sent = t >= send;
      composer.say(sent ? '' : ask.slice(0, typed(ask, t, 0.35, 0.035)), t,
        { typing: !sent, live: !sent, press: press(t, send) });
      show(prompt, OUT(prog(t, send, 0.22)));
      show(working, sent && t < answered ? 1 : 0);
      show(answer, OUT(prog(t, answered, 0.3)));
    });
    whileSeen(root, clip, 0.25);
  };

  FV.v9ai = (root, o = {}) => {
    /* o.aw: the app's width in its own px (1360 unless said). MATT 11/24, of the second version's page, with a picture of the live app in a
       wide window: "the calendar is getting really smushed when you expand the AI module. Is it possible to fix that so it
       looks more like this smaller but wider allocation". With the panel in its place a day is 87px across at 1360 and 144 at
       1760, where the same stage shows the app smaller and its week wider, as that window does. A taller app shows more of
       the day: its hours are named as far as it goes, and with o.evening the week has its evenings too. */
    const W = 1000, H = o.h || 640, AWT = o.aw || 1360, K8 = W / AWT, AHT = H / K8;   // (o.h: the stage's height to its 1000 across, 640 unless said: a lower stage shows fewer of the day's hours and a shorter panel)
    const lay = stage(root, W, H, 'v5--hero');
    const SAY = Object.assign({
      u1: 'Help me design my day.',
      a1: [`Here${Q}s a Sunday around what you said matters most: a slow morning with the kids, the park at noon, and an hour to plan the week before Monday${Q}s board deck.`],
      u2: 'Add a workout from 7 to 8 this morning. I felt great afterward.',
      a2: ['Added. Workout, 7 to 8 AM, in Health, with your energy at 9.'],
      u3: 'Which activities gave me the most energy this month?',
      a3: ['Trail runs gave you the most: 8.9 on average across four this month.', 'Strategy work came next at 8.7, then time outdoors with the family at 8.5.', 'The lowest was end of day approvals, at 4.4.'],
    }, o.say || {});
    const { app, dx, pillRing } = appFrame(lay, AWT);
    // the week: seven days, which narrow to make room for the panel (m: 0 the whole width, 1 with the panel in its place)
    const GRIDX = 199, HEADY = 73, GRIDY = 125, T0 = 420, DOCK = AWT - 475, PW = (AWT - GRIDX - 72) / 7, PN = (DOCK - 5 - 72 - GRIDX) / 7, COLN = PN - 9;
    const yOf = (min) => ((min - T0) / 60) * HOUR;
    const HOURS = []; for (let hr = 8; GRIDY + yOf(hr * 60) < AHT - 12; hr++) HOURS.push(hr);   // (8 AM to 4 PM in the app at 1360: nine, as it was)
    HOURS.forEach((hr) => { const c = clockOf(hr * 60); add(app, 'v5-a v5-m', `left:${U(GRIDX - 47)};width:${U(39)};top:${U(GRIDY + yOf(hr * 60) - 6.75)};height:${U(13.5)};text-align:right;font-size:${U(9)};letter-spacing:${U(0.8)};line-height:${U(13.5)};color:${GREY2};white-space:pre`, `${c.t} ${c.ap}`); });
    const rule = add(app, 'v5-a', `left:${U(GRIDX)};top:${U(GRIDY)};height:1px;margin-top:-1px;background:#464646`);
    const hourRule = o.runPreview ? 'background:rgba(113,118,128,.22)' :
      `background-image:linear-gradient(90deg,rgba(113,118,128,.5) 50%,transparent 50%);background-size:${U(8)} 1px`;
    const cols = DAYS7.map(([name, num], i) => {
      const c = add(app, 'v5-a', 'top:0;height:100%');
      const h = add(c, 'v5-a v5-m', `left:0;top:${U(HEADY)};width:100%;height:${U(52)};text-align:center;color:${GREY}`);
      add(h, '', `margin-top:${U(3.5)};font-size:${U(10)};letter-spacing:${U(0.8)};line-height:${U(15)}`, name);
      const today = !o.runPreview && i === 0;
      const dn = add(h, o.runPreview ? 'run-date' : '', `margin:${U(6.5)} auto 0;width:${U(today ? 26 : 40)};font-size:${U(14)};letter-spacing:${U(1.12)};line-height:${U(21)}`, num);
      if (today) { dn.style.background = '#fff'; dn.style.color = '#000'; dn.style.paddingLeft = U(1.1); }   // today, as the app marks it: the date in a white box
      HOURS.forEach((hr) => add(c, 'v5-a', `left:0;top:${U(GRIDY + yOf(hr * 60))};width:100%;height:1px;${hourRule}`));
      return c;
    });
    if (o.runPreview) {
      app.classList.add('run-week');
      app.style.setProperty('--docked-pitch', U(PN));
      app.style.setProperty('--full-pitch', U(PW));
      cols.forEach((column, i) => {
        column.style.left = `calc(${U(GRIDX)} + var(--day-pitch) * ${i})`;
        column.style.width = `calc(var(--day-pitch) - ${U(9)})`;
      });
      rule.style.width = `calc(var(--day-pitch) * 7 - ${U(9)})`;
      dx.style.left = `calc(${U(GRIDX + 12)} + var(--day-pitch) * 7)`;
      pillRing.style.background = 'rgba(255,255,255,.1)';
      const event = (day, pillar, title, start, end, props = {}) => {
        const b = appBlock(cols[day], {x:0, y:GRIDY + yOf(start), w:COLN,
          h:yOf(end) - yOf(start), p:pillar, title, s:start, e:end, future:true, ...props});
        b.e.style.width = '100%';
        return b.e;
      };
      const thursdayNoon = 12 * 60 + 30;
      const elapsedBlocks = [];
      WEEK.forEach(([day, start, end, pillar, title, energy, marks, media, keep], i) => {
        if (day === 3 && start === RUN.s) return;
        const lived = {future:false, energy, badges:[...marks].map(m => MARK[m]),
          cover:keep ? A9 + media + '.webp' : null, turn:.9 + i * 1.7};
        event(day, pillar, title, start, end, day < 3 ? lived : {});
        // Thursday stops at the AI conversation. An event still underway keeps its planned face.
        if (day === 3 || (day === 4 && end <= thursdayNoon)) {
          elapsedBlocks.push({day, start, end, el:event(day, pillar, title, start, end, lived)});
        }
      });
      const plannedEnd = RUN.s + 60;
      const planned = event(3, RUN.p, RUN.title, RUN.s, plannedEnd);
      const recorded = event(3, RUN.p, RUN.title, RUN.s, RUN.e, {
        future:false, energy:RUN.energy, badges:[IC.reflection, IC.place], cover:BASE + 'cover-trail.jpg'
      });
      const slot = add(cols[3], 'run-slot', `top:${U(GRIDY + yOf(RUN.s))};height:${U(HOUR - 2)}`);
      const suggested = event(6, RUN.p, RUN.title, 900, 960);
      suggested.classList.add('run-suggestion');

      const accountAt = 3.5, openAt = 5.45, closeAt = 11.65;
      const resumeAt = closeAt + .22, nextDayAt = resumeAt + 1.15;
      const optimizeAt = nextDayAt + 1.5, replyAt = optimizeAt + .55;
      const addAt = 1.45, typeAt = 7.95, letterTime = .036;
      const redLine = add(app, 'run-now-today', `width:calc(var(--day-pitch) - ${U(9)})`);
      // The last visible hour varies with the stage's responsive aspect ratio.
      let bottomMinute = T0 + (AHT - GRIDY) * 60 / HOUR;
      function measureCalendar() {
        if (app.clientWidth) bottomMinute = T0 + (AWT * app.clientHeight / app.clientWidth - GRIDY) * 60 / HOUR;
      }
      measureCalendar();
      new ResizeObserver(measureCalendar).observe(app);
      const dateNumbers = cols.map(c => c.querySelector('.run-date'));
      let calendarDay = -1;
      function advanceCalendar(t) {
        // Use constant travel speed at the day boundary so the line never parks at the foot.
        const day = t < nextDayAt ? 3 : 4;
        const morningMinute = mix(480, RUN.e, prog(t, accountAt, openAt - accountAt));
        const minute = day === 3
          ? mix(morningMinute, bottomMinute, prog(t, resumeAt, nextDayAt - resumeAt))
          : mix(T0, thursdayNoon, prog(t, nextDayAt, optimizeAt - nextDayAt));
        if (day !== calendarDay) {
          calendarDay = day;
          dateNumbers.forEach((n, i) => n.classList.toggle('is-today', i === day));
          redLine.style.left = `calc(${U(GRIDX)} + var(--day-pitch) * ${day})`;
        }
        redLine.style.top = U(GRIDY + yOf(minute));
        elapsedBlocks.forEach(({day:blockDay, start, end, el}) => {
          const elapsed = clamp01(((day - blockDay) * 1440 + minute - start) / (end - start));
          el.style.clipPath = `inset(0 0 ${((1 - elapsed) * 100).toFixed(2)}% 0)`;
        });
      }
      // The cutout tracks the same column pitch and hour scale as the block.
      const focus = add(app, 'run-slot-focus', `width:calc(var(--day-pitch) - ${U(9)});height:${U(HOUR - 2)}`);
      const shade = add(app, 'run-shade', '');
      const detail = add(app, 'run-detail', `left:calc(${U(GRIDX - 4.5)} + var(--day-pitch) * 3.5)`);
      const view = blockView9(detail, {...RUN, cover:'cover-trail.jpg'}, {rater:true});
      const photo = view.view.firstChild.querySelector('img');
      const reflectionLabel = add(view.el.content, 'run-reflection-label v5-m', '', 'Reflection');
      const entry = add(view.el.content, 'run-entry', '');
      const reflection = add(entry, 'run-reflection v5-s', '');
      const attachment = add(entry, 'run-photo', '');
      const tileImage = document.createElement('img');
      tileImage.alt = '';
      tileImage.src = photo.src;
      attachment.append(tileImage);
      view.el.win.classList.add('run-content-window');

      const editor = blockView9(detail, RUN, {editor:true});
      const letterAt = n => typeAt + (n - 1) * letterTime;
      let writing = editor.plan(RUN.say, letterAt);
      document.fonts.ready.then(() => { writing = editor.plan(RUN.say, letterAt); });
      const frame = add(detail, 'run-detail-frame', '');
      drawDetailFrame(frame);
      for (const [side, glyph] of [['right', 0xe827], ['left', 0xe828]]) {
        const arrow = add(frame, 'run-detail-arrow', `${side}:102.2222%`);
        icon(arrow, String.fromCharCode(glyph), 20);
      }

      const panel = add(root, 'run-preview-panel', '');
      const {inner} = assistantPanel(panel, true);
      const thread = add(inner, 'run-preview-thread', '');
      const history = add(thread, 'run-history', '');
      add(history, 'run-chat-stamp', '', 'Dec 9, 2026 At 8:00 AM');
      const turn = (parent, question) => {
        const group = add(parent, 'run-chat-turn', '');
        add(group, 'run-chat-user', '', esc(question));
        const response = add(group, 'run-chat-response', '');
        return {group, response};
      };
      const reply = (parent, text) => {
        add(parent, 'run-chat-text', '', text);
        icon(parent, String.fromCharCode(0xe834), 16, GREY, 'display:block;margin:' + U(22) + ' 0 0 ' + U(8));
      };
      const design = turn(history, 'Plan a trail run for me today.');
      const working = add(design.response, 'run-chat-working', '');
      add(working, '', '', `<img alt="" src="${BASE}app-logo-ring.png">`);
      add(working, '', '', 'Adding to your calendar\u2026');
      const result = add(design.response, '', '');
      reply(result, 'I added a run at Lands End from <strong>10:45 to 11:45 AM</strong>. You\u2019ll be back before lunch.');
      const optimize = turn(history, 'When should I run again?');
      const thursdayStamp = add(optimize.group, 'run-chat-stamp run-next-stamp', '', 'Dec 10, 2026 At 12:30 PM');
      optimize.group.prepend(thursdayStamp);
      reply(optimize.response, 'You gave the Lands End run <strong>8.9 for energy</strong> and wrote \u201cFoggy and cold. Magic.\u201d I\u2019d go again <strong>Saturday, 3\u20134 PM</strong>, after Mission Bay Park.');

      const composer = add(inner, 'run-preview-composer', `background:${SWEEP}`);
      const fieldBody = add(composer, 'run-field-body', '');
      add(fieldBody, 'run-field-placeholder', '', 'Ask Assistant');
      [0xe854, 0xe866, 0xe80e].forEach((glyph, i) => {
        const box = add(fieldBody, 'run-field-icon', '');
        icon(box, String.fromCharCode(glyph), i === 0 ? 20 : 24);
      });

      let designScroll = 0, optimizeScroll = 0, chatTime = 0;
      function followConversation(t) {
        chatTime = t;
        const firstScroll = designScroll * SOFT(prog(t, addAt, .35));
        thread.scrollTop = mix(firstScroll, optimizeScroll, SOFT(prog(t, optimizeAt, .55)));
      }
      function measureChat() {
        designScroll = Math.max(0, design.group.offsetTop + design.group.offsetHeight - thread.clientHeight);
        optimizeScroll = Math.max(0, history.offsetHeight - thread.clientHeight);
        followConversation(chatTime);
      }
      measureChat();
      const chatSize = new ResizeObserver(measureChat);
      chatSize.observe(thread);
      chatSize.observe(history);

      const walk = root.closest('.run-walkthrough');
      const steps = [...walk.querySelectorAll('.run-steps button')];
      const accountCaption = steps[1].querySelector('span');
      const accountDefault = accountCaption.textContent;
      const playback = walk.querySelector('.run-playback');
      const beats = [{start:0, still:3}, {start:accountAt, still:11}, {start:optimizeAt, still:replyAt + 2.2}];
      const duration = replyAt + 4.8;
      steps.forEach((button, i) => {
        const title = button.querySelector('strong');
        title.dataset.title = title.textContent;
        const node = document.createElement('span');
        node.className = 'run-node';
        node.dataset.number = String(i + 1);
        node.setAttribute('aria-hidden', 'true');
        node.innerHTML = '<svg viewBox="0 0 28 28"><path d="m8.5 14 3.7 3.8 7.3-8" pathLength="1"/></svg>';
        button.prepend(node);
        if (i < steps.length - 1) {
          const connector = document.createElement('i');
          connector.className = 'run-connector';
          connector.setAttribute('aria-hidden', 'true');
          button.append(connector);
        }
      });
      let currentBeat = -1, paused = false, visible = false;
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', 'Existence AI plans a Wednesday run at Lands End. The run ends at 12:15. Its Time Block records energy of 8.9, the reflection \u201cTrail run at Lands End. Foggy and cold. Magic.\u201d and a photo. The calendar advances to Thursday at 12:30 PM, filling elapsed time with lived blocks. Asked when to go again, Existence AI recommends another run on Saturday at 3 PM.');
      const clip = player(root, duration, t => {
        const beat = t >= beats[2].start ? 2 : t >= beats[1].start ? 1 : 0;
        if (beat !== currentBeat) {
          currentBeat = beat;
          steps.forEach((button, i) => {
            button.setAttribute('aria-pressed', String(i === beat));
            button.toggleAttribute('data-complete', i < beat);
            button.toggleAttribute('data-leads-active', i === beat - 1);
          });
        }
        steps.forEach((button, i) => {
          const end = beats[i + 1]?.start ?? duration;
          button.style.setProperty('--progress', prog(t, beats[i].start, end - beats[i].start).toFixed(4));
          const check = reduce.matches || paused ? Number(i < beat) : prog(t, end, .2);
          button.style.setProperty('--checked', check.toFixed(3));
          const sweep = prog(t, end - .24, .24);
          button.style.setProperty('--sweep', (sweep * 200 - 100).toFixed(1) + '%');
        });
        show(working, OUT(prog(t, .12, .18)) * (1 - OUT(prog(t, addAt, .18))));
        show(result, OUT(prog(t, addAt, .3)));
        show(optimize.group, OUT(prog(t, optimizeAt, .28)));
        show(optimize.response, OUT(prog(t, replyAt, .4)));
        followConversation(t);
        show(slot, OUT(prog(t, .35, .24)) * (1 - OUT(prog(t, addAt, .35))));

        advanceCalendar(t);
        const opened = SOFT(prog(t, openAt, .5)) * (1 - SOFT(prog(t, closeAt, .46)));
        const saved = SOFT(prog(t, closeAt - .06, .35));
        land(planned, landing(t, addAt), RUN.p, Math.max(opened, saved));
        show(recorded, saved);
        const recommending = t >= beats[2].start;
        const spotlight = recommending
          ? SOFT(prog(t, replyAt - .12, .32)) * (1 - SOFT(prog(t, replyAt + 2.45, .45)))
          : SOFT(prog(t, addAt - .18, .32)) * (1 - SOFT(prog(t, accountAt - .45, .45)));
        focus.style.left = `calc(${U(GRIDX)} + var(--day-pitch) * ${recommending ? 6 : 3})`;
        focus.style.top = U(GRIDY + yOf(recommending ? 900 : RUN.s) + 1);
        show(focus, spotlight);
        show(shade, .702 * opened);
        panel.style.setProperty('--dim', (.702 * opened).toFixed(3));
        detail.hidden = opened <= .001;
        if (!detail.hidden) {
          detail.style.setProperty('--open', opened.toFixed(4));
          const shortHeight = yOf(mix(plannedEnd, RUN.e, saved)) - yOf(RUN.s) - 2;
          detail.style.setProperty('--slot-height', U(shortHeight));
          detail.style.top = U(mix(GRIDY + yOf(RUN.s) + 1, 151, opened));
          view.panel.style.opacity = OUT(prog(opened, .04, .85));
          const rating = SOFT(prog(t, 6.02, 1.0));
          const dial = SOFT(prog(t, 5.84, .25)) * (1 - SOFT(prog(t, 7.35, .32)));
          view.rate(rating * RUN.energy / 10, dial, dial * 6);
          view.setKnob(t >= 7.05 ? RUN.energy : null);
          const editing = SOFT(prog(t, 7.65, .22)) * (1 - SOFT(prog(t, 9.8, .22)));
          show(editor.panel, editing);
          if (editing) editor.write(RUN.say, typed(RUN.say, t, typeAt, letterTime), t, writing, press(t, 9.8));
          show(reflectionLabel, prog(t, 9.74, .1));
          reflection.textContent = t >= 9.74 ? RUN.say : '';
          show(frame, SOFT(prog(opened, .45, .55)));
          const added = SOFT(prog(t, 9.99, .52));
          show(photo, added);
          show(attachment, added);
          const scroll = 105 * added;
          view.el.win.style.setProperty('--top-mask-alpha', 1 - clamp01(scroll / 48));
          view.el.content.style.transform = `translateY(${U(-scroll)})`;
        }
        const caption = opened < .5 ? accountDefault : t < 7.7 ? 'Rate energy' : t < 9.99 ? 'Add a reflection' : 'Add a photo';
        if (accountCaption.textContent !== caption) accountCaption.textContent = caption;
        const recommend = OUT(prog(t, replyAt, .4));
        show(suggested, recommend);
      }, {loop:true, rest:duration});
      function syncPlayback() {
        if (visible && !paused && !reduce.matches) clip.play();
        else clip.pause();
        playback.setAttribute('aria-label', paused ? 'Play walkthrough' : 'Pause walkthrough');
        playback.dataset.paused = String(paused);
      }
      clip.setVisible = value => { visible = value; syncPlayback(); };
      playback.addEventListener('click', () => { paused = !paused; syncPlayback(); });
      steps.forEach((button, index) => button.addEventListener('click', () => {
        clip.seek(reduce.matches || paused ? beats[index].still : beats[index].start);
        syncPlayback();
      }));
      return clip;
    }
    /* [pillar, name, from, to]: Monday to Saturday as planned; Sunday as the Assistant designs it ('ai'), and the hour it is told about ('lived') */
    const PLAN = [   // (the hours are also set so that each block's time stands whole over its name: in a column this narrow the app cuts a time longer than about thirteen letters)
      [['health', 'Workout', 420, 480, 'lived'], ['life', 'Pancakes with the Kids', 510, 600, 'ai'], ['life', 'Farmers Market', 600, 690, 'ai'], ['life', 'Picnic at Dolores Park', 720, 825, 'ai'], ['work', 'Plan the Week', 840, 930, 'ai'], ['life', `Read ${D} Outlive`, 930, 1020, 'ai']],
      [['work', `Deep Work ${D} Board Deck`, 540, 690], ['health', `Trace SF ${D} Push Day`, 720, 825], ['work', '1:1 with Jordan', 840, 930]],
      [['work', '1:1 with Erik (Coach)', 480, 585], ['work', `Sprint Demos ${D} Eng`, 600, 705], ['work', '1:1 with Naomi', 720, 825]],
      [['health', `Sunlight Walk ${D} Presidio`, 420, 525], ['health', `Trail Run ${D} Lands End`, 600, 705], ['life', 'Lunch at Marufuku', 750, 855]],
      [['life', `Drive to Sonoma ${D} Podcast`, 450, 570], ['work', `Offsite ${D} 2027 Bets Readout`, 600, 900]],
      [['work', 'Coffee + Email Triage', 540, 645], ['life', 'Drive Home from Sonoma', 780, 900]],
      [['life', `Mia${Q}s Soccer Game`, 495, 600], ['life', `Theo${Q}s Playdate`, 600, 705], ['life', 'Lunch with Priya', 780, 885]],
    ];
    if (o.evening) [[['life', `Family Dinner ${D} Sunday Pasta`, 1080, 1170]], [['life', 'Family Dinner', 1080, 1155]], [['health', `Evening Run ${D} Embarcadero`, 1050, 1125]], [['life', `Family Dinner ${D} Stir-Fry Night`, 1095, 1170]],
      [['work', `Offsite Dinner ${D} Leadership Team`, 1080, 1185]], [['life', 'Pizza Night', 1095, 1170]], [['life', `Cook Dinner ${D} Tacos`, 1080, 1170]]].forEach((d, i) => PLAN[i].push(...d));
    const all = [];
    PLAN.forEach((day, i) => day.forEach(([p, title, s, e, tag]) => all.push({ i, p, s, tag: tag || '', title,
      ...appBlock(cols[i], { x: 0, y: GRIDY + 1 + yOf(s) - 1, w: COLN, h: ((e - s) / 60) * HOUR, p, title, s, e, future: tag !== 'lived', energy: tag === 'lived' ? 9 : null, turn: 2.3 }) })));
    const mine = all.filter((b) => b.tag === 'ai'), lived = all.find((b) => b.tag === 'lived'), there = all.filter((b) => !b.tag);
    if (o.edge !== false) add(app, 'v5-a', `inset:0;border-radius:${U(18)};box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);pointer-events:none`);   // (o.edge false: the page draws the app's edge itself)
    // \u2500\u2500 the Assistant's panel, over the app (not in it: the app fades, the panel does not)
    const PWID = 459, HC = 520, HD = AHT - 96, SC = 1.3, CX0 = (AWT - PWID * SC) / 2, CY0 = (AHT - HC * SC) / 2 - 6, COLP = PWID - 48, PILLH = 65.5;
    const mod = add(lay, 'v5-a v5-app', `left:0;top:0;--u:calc(100cqw / ${AWT.toFixed(3)});transform-origin:0 0;will-change:transform,opacity`);
    mod.style.width = `calc(100cqw / ${AWT.toFixed(3)} * ${PWID})`;
    const glow = add(mod, 'v5-a', `left:${U(30)};right:${U(30)};top:${U(40)};bottom:${U(40)};border-radius:${U(40)};background:${SWEEP};filter:blur(${U(60)});opacity:0;pointer-events:none`);
    const { card, inner } = assistantPanel(mod);
    const hey = add(inner, 'v5-a', `left:0;top:${U(152)};width:100%;text-align:center;font-size:${U(16.5)};line-height:${U(24)};color:${GREY};white-space:nowrap`, 'Hey Alex');
    const how = add(inner, 'v5-a v5-s', `left:0;top:${U(183.5)};width:100%;text-align:center;font-size:${U(40.5)};line-height:${U(48)};color:#fff;white-space:nowrap;-webkit-text-stroke:0`, 'How can I help?');
    const MASK = `linear-gradient(180deg,transparent 0,#000 ${U(18)},#000 calc(100% - ${U(40)}),transparent 100%)`;
    const list = add(inner, 'v5-a', `left:0;top:${U(72)};width:100%;overflow:hidden;-webkit-mask-image:${MASK};mask-image:${MASK}`);
    const track = add(list, 'v5-a', `left:${U(24)};top:0;width:${U(COLP)};padding-top:${U(22.5)};display:flex;flex-direction:column;will-change:transform`);
    const TEXT = `font-size:${U(14.5)};line-height:${U(21)};color:#fff`;
    const stamp = add(track, '', `text-align:center;font-size:${U(12.5)};line-height:${U(20)};color:${GREY2}`, 'Dec 6, 2026 at 8:15 AM');
    const bubble = (text, top) => add(track, '', `align-self:flex-end;max-width:${U(COLP * 0.75)};margin-top:${U(top)};border-radius:${U(24)} ${U(3)} ${U(24)} ${U(24)};border:1px solid #4a4a4a;background:linear-gradient(180deg,#2b2b2b,#202020);padding:${U(16)} ${U(24)};${TEXT};will-change:transform,opacity`, esc(text));
    const answer = (l) => { const e = add(track, '', `margin-top:${U(24)};padding-bottom:${U(8)};${TEXT}`); return { e, ps: l.map((t, i) => add(e, '', i ? `margin-top:${U(12)}` : '', esc(t))) }; };
    const b1 = bubble(SAY.u1, 15), a1 = answer(SAY.a1), b2 = bubble(SAY.u2, 16), a2 = answer(SAY.a2), b3 = bubble(SAY.u3, 16), a3 = answer(SAY.a3);
    const f = field(inner, 14);

    const T = { in: 0.2, type1: 1.0, every: 0.035 };
    T.send1 = +(T.type1 + SAY.u1.length * T.every + 0.25).toFixed(2); T.a1 = +(T.send1 + 0.4).toFixed(2);
    T.dock = +(T.a1 + 1.8).toFixed(2); T.docked = +(T.dock + 1.0).toFixed(2); T.fall = +(T.docked - 0.15).toFixed(2); T.each = 0.16;
    T.endA = +(T.fall + mine.length * T.each + 0.52 + 0.5).toFixed(2);
    T.type2 = +(T.endA + 0.5).toFixed(2); T.send2 = +(T.type2 + SAY.u2.length * 0.03 + 0.25).toFixed(2); T.a2 = +(T.send2 + 0.5).toFixed(2); T.lived = +(T.a2 + 0.3).toFixed(2);
    T.endB = +(T.lived + 0.52 + 0.7).toFixed(2);
    T.type3 = +(T.endB + 0.5).toFixed(2); T.send3 = +(T.type3 + SAY.u3.length * 0.03 + 0.25).toFixed(2); T.a3 = +(T.send3 + 0.55).toFixed(2);
    T.endC = +(T.a3 + 0.35 * SAY.a3.length + 0.8).toFixed(2);
    const ENDS = [T.endA, T.endB, T.endC];
    root.dataset.kind = 'ai9';
    root.__T = T;
    root.__parts = { app, mod, card, list, track, field: f.pill, mine: mine.map((b) => b.e), lived: lived.e, there: there.map((b) => b.e), cols, msgs: { b1, a1: a1.e, b2, a2: a2.e, b3, a3: a3.e }, say: SAY, K: K8, AW: AWT, PW, PN, DOCK };

    // the conversation's places, in the app's px (read once the picture has a width, and again when the faces come in)
    let unit = 0, wide = -1, M = null;
    const measure = () => { const w = lay.clientWidth; if (!w || w === wide) return; wide = w; unit = w / AWT; const bot = (e) => (e.offsetTop + e.offsetHeight) / unit; M = { a1: bot(a1.e), a2: bot(a2.e), a3: bot(a3.e) }; };
    function render(t) {
      measure();
      const inK = OUT(prog(t, T.in, 0.7)), m = GLIDE(prog(t, T.dock, T.docked - T.dock));
      const ao = mix(0.3, 1, INOUT(prog(t, T.dock, 0.8))).toFixed(3); app.style.opacity = ao;
      if (o.edge === false && root.parentElement) root.parentElement.style.setProperty('--app', ao);   // (the page's edge round the app is as faint as the app)
      const pitch = mix(PW, PN, m);
      cols.forEach((c, i) => { c.style.left = U(GRIDX + i * pitch); c.style.width = U(pitch - 9); });
      rule.style.width = U(7 * pitch - 9);
      dx.style.left = U(GRIDX + 7 * pitch + 12);
      pillRing.style.background = m >= 1 ? 'rgba(255,255,255,.1)' : SWEEP;   // (the app's: the pill loses its ring of colours while the panel is open)
      // the panel: in the middle and larger than life, then to its place at the app's own size and height
      const h = mix(HC, HD, m), sc = mix(SC, 1, m), x = mix(CX0, DOCK, m), y = mix(CY0, 72, m) + 16 * (1 - inK);
      mod.style.height = `calc(100cqw / ${AWT.toFixed(3)} * ${h.toFixed(2)})`;
      mod.style.transform = `translate(calc(100cqw / ${AWT.toFixed(3)} * ${x.toFixed(2)}),calc(100cqw / ${AWT.toFixed(3)} * ${y.toFixed(2)})) scale(${sc.toFixed(4)})`;
      show(mod, inK);
      card.style.boxShadow = `0 ${U(24 * (1 - m))} ${U(70 * (1 - m))} rgba(0,0,0,${(0.6 * (1 - m)).toFixed(3)})`;
      glow.style.opacity = (0.2 * inK * (1 - m)).toFixed(3);
      const listH = h - 2 - 72 - (PILLH + 40) - 14, listD = HD - 2 - 72 - (PILLH + 40) - 14;
      list.style.height = U(listH);
      const s1 = OUT(prog(t, T.send1, 0.25));
      show(hey, 1 - s1); show(how, 1 - s1); show(stamp, s1);
      const up = (e, at) => { const k = OUT(prog(t, at + 0.02, 0.28)); if (show(e, k)) e.style.transform = `translateY(${U(6 * (1 - k))})`; };
      up(b1, T.send1); show(a1.e, prog(t, T.a1, 0.3));
      up(b2, T.send2); show(a2.e, prog(t, T.a2, 0.3));
      up(b3, T.send3); show(a3.e, t >= T.a3 ? 1 : 0); a3.ps.forEach((p, i) => { const k = OUT(prog(t, T.a3 + i * 0.35, 0.4)); p.style.opacity = k.toFixed(3); p.style.transform = `translateY(${U(5 * (1 - k))})`; });
      // the list follows each ask up, so that it and its answer are in view
      let sc2 = 0;
      if (M) { const n2 = Math.max(0, M.a2 + 16 - listD), n3 = Math.max(0, M.a3 + 16 - listD); sc2 = n2 * GLIDE(prog(t, T.send2 + 0.05, 0.45)) + (n3 - n2) * GLIDE(prog(t, T.send3 + 0.05, 0.45)); }
      track.style.transform = `translateY(${U(-sc2)})`;
      // the field: each ask typed and sent
      const n1 = typed(SAY.u1, t, T.type1, T.every), n2 = typed(SAY.u2, t, T.type2, 0.03), n3 = typed(SAY.u3, t, T.type3, 0.03), one = t < T.send1, two = t >= T.type2 && t < T.send2, three = t >= T.type3 && t < T.send3;
      f.box(24, h - 2 - 40 - PILLH, COLP, PILLH, PILLH / 2);
      f.say(one ? SAY.u1.slice(0, n1) : two ? SAY.u2.slice(0, n2) : three ? SAY.u3.slice(0, n3) : '', t, { typing: (one && t >= T.type1 && n1 < SAY.u1.length) || (two && n2 < SAY.u2.length) || (three && n3 < SAY.u3.length),
        live: (t > T.in + 0.3 && t < T.send1) || (t > T.type2 - 0.5 && t < T.send2) || (t > T.type3 - 0.5 && t < T.send3), press: Math.max(press(t, T.send1), press(t, T.send2), press(t, T.send3)) });
      // the week: what was planned is there from the start (or, with o.load, lands block by block as the part arrives: MATT 11/24, of the second
      // version's page, "this section is not load animating like the rest are"); Sunday fills, and then the hour it is told about lands as lived
      if (o.load) there.forEach((b, k) => land(b.e, landing(t, T.dock + 0.12 + k * 0.04), b.p));   // (as the panel goes to its place: until then the week is empty, as on the desktop site. MATT 11/24, with that site's picture: "the way you have the calendar faded in this screen, I want the same as the initial background calendar you have in this one.")
      mine.forEach((b, k) => land(b.e, landing(t, T.fall + k * T.each), b.p));
      land(lived.e, landing(t, T.lived), lived.p);
    }
    /* THE CLOCK, AND THE SCROLL. A part plays at its own pace to its end and rests there. The page also says how far the reader
       has scrolled through the part's stretch of the page (goto(i, f), f from 0 to 1), and the clock is not left behind
       that: where the scroll is ahead of it the clock goes faster, THROUGH what it has not yet shown, and comes back to its
       own pace as it draws level (CATCH: the lead, in seconds, at which it goes twice as fast). However far ahead the scroll
       is, the panel's way to its place and the week's filling (Z0 to Z1) are never gone through at more than SLOW times
       their own pace, so they are always seen; the typing, the wait and the answers at FAST at most.
       Until 11/27 the clock was SET to a part's start when the scroll got there before it, and at any ordinary pace of
       scrolling that was before the first part had played (it takes 6.9s, and its line of copy is up for a window and a bit):
       the panel was in the middle of the app in one frame and in its place, the week full, in the next. MATT 11/27: "when I
       scroll relatively quickly, it jumps / skips into the module being already contracted into the window. Almost like it
       skips a step. It definitely does not behave like the other scrolls."
       Going back up the page a part is shown as it ended, as it was. */
    const CATCH = 0.2, SLOW = 2, FAST = 8, Z0 = T.dock, Z1 = +(T.fall + mine.length * T.each + 0.52).toFixed(2);
    /* where the scroll has the FIRST part: [share of its stretch, time]. It is not laid evenly along the clock: the wait before
       the panel goes to its place is there to be read in, and nothing moves in it, so it has little of the scroll; and the
       panel's way and the week's filling have nearly half of it, so that at an ordinary pace it is the scroll that carries
       them (as it carries the other parts' pictures), not the limit above. The other two parts are laid evenly. */
    const WAY0 = [[0, 0], [0.36, +(T.a1 + 0.3).toFixed(2)], [0.43, Z0], [0.89, Z1], [1, T.endA]];
    const along = (pts, f) => { let k = 1; while (k < pts.length - 1 && f > pts[k][0]) k++; const a = pts[k - 1], b = pts[k]; return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (f - a[0]) / (b[0] - a[0]))); };
    let t = 0, target = 0, floor = 0, raf = 0, last = 0, part = -1;
    const tick = (now) => { raf = 0; const dt = Math.min(0.1, (now - last) / 1000); last = now;
      const lead = floor - t, k = lead > 0 ? Math.min(t >= Z0 && t < Z1 ? SLOW : FAST, 1 + lead / CATCH) : 1;
      let to = t + dt * k; if (t < Z0 && to > Z0) to = Math.max(Z0, t + dt);   // (not past the start of the panel's way in one step)
      t = Math.min(target, to); render(t); if (t < target) raf = requestAnimationFrame(tick); };
    const api = { ENDS, T, get time() { return t; }, get part() { return part; },
      seek(x) { cancelAnimationFrame(raf); raf = 0; floor = 0; t = target = x; render(t); },
      goto(i, f) {
        i = Math.max(0, Math.min(ENDS.length - 1, i));
        const end = ENDS[i], from = i ? ENDS[i - 1] : 0;
        if (i !== part) {
          part = i;
          if (reduce.matches || t > end) { api.seek(end); return; }   // going back up the page: that part as it ended
          target = end;
        }
        if (reduce.matches) return;
        f = Math.max(0, Math.min(1, f || 0));   // (a page that does not say how far: the part's start)
        floor = i ? from + (end - from) * f : along(WAY0, f);
        if (t < target && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
      },
      rest() { part = -1; api.seek(0); } };
    root.__v9 = api;
    render(reduce.matches ? T.endC : 0);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { wide = -1; render(t); });
    if ('ResizeObserver' in window) new ResizeObserver(() => { if (!raf) render(t); }).observe(root);
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', `A conversation with Existence AI in the app. Asked: ${SAY.u1} The Assistant: ${SAY.a1.join(' ')} Its panel then takes its place at the right of the app, and Sunday fills with Time Blocks: pancakes with the kids, the farmers market, a picnic at Dolores Park, an hour to plan the week. Asked: ${SAY.u2} The Assistant: ${SAY.a2.join(' ')} The workout lands on Sunday morning as a lived Time Block rated 9.0. Asked: ${SAY.u3} The Assistant: ${SAY.a3.join(' ')}`);
    return api;
  };
})();
