/* assets/feat/v5.js: the pictures of full site 2's phone layout (index-v5.html).
 *
 * MATT 11/18, with artboards of a phone screen: "we need to start a duplicate - full site -2 and we're first going to focus
 * on the mobile version". Three pictures, each drawn in HTML from the app's own parts.
 *
 * THE APP'S PARTS ARE THE CLONE'S, 1:1 (MATT 11/18, of the first build: "this is critical: the calendar blocks should look
 * exactly like the app"; and of the cards: "these animations / designs should match as exact as possible to the app interface
 * (check clone you made if you need to) and they shuoud fill as much of the square as possible"). ~/existence-clone is the
 * pixel-matched clone of app.existence.io; what is drawn here is ported from it, measure for measure:
 *   components/TimeBlock.tsx   a Time Block on the "all" layer: a lived one (square, its pillar's colour, the texture of a
 *                              gradient, shadowRipple.png and noiseFaint.png, a cover photo inset 3px under its shades, the
 *                              badges and the energy reading) and a designed one (radius 4, the pillar's future tint, no
 *                              texture, no reading); the foreground's four height modes (under 10 nothing, under 48 one
 *                              row, under 65 the title and the readings, else the time over the title); padding 8, the
 *                              title 14px at most, the time 11px, "9 - 11 AM" with a narrow space before AM
 *   components/LayerBlocks.tsx the Energy layer's tile (centerLight.png, mesh.png, lightBulge.png, noise.png, a white rim
 *                              from 8.0 up), the Reflections layer's tile (the pillar at 15% over black, Season Mix 16px,
 *                              fading from 40% down where it is too long for its tile) and the dark tile of a block with nothing in that layer
 *   components/WeekView.tsx    the week's day heads (the name 10px and the date 14px in the mono, #a4a7ae), the line under
 *                              them (#464646), the dashed hour lines, an hour 80px tall, 9px between days, a block 1px
 *                              inside its slot top and bottom
 *   screens/streams/*          Streams: the day as bars (a pillar at 45%, 3px apart), their names turned up the bar (Roobert
 *                              600 12px), the readings as 2px lines over a 6px glow at 20% (heart rate #b493d0, HRV #6faebb,
 *                              breathing #c4b084), an energy reading as a dot on a 2px line, the hours along the top
 *
 *   FeatVisuals.v5hero(root)    The hero. "we should have the AI module (again, mobile only). This module should input
 *                               something very impactful and short. It should build the calendar and should transition
 *                               elegantly and smoothly into the calendar populating. That population should look like this
 *                               (faded on sides)"; then, of the first build: "all three days should be filled out and this
 *                               is critical: the calendar blocks should look exactly like the app but just faded / hidden
 *                               on the sides / bottom". The Assistant's panel; the ask is typed and sent; the field itself
 *                               becomes the first Time Block of the middle day, the panel lets go, and three days of the
 *                               app's week land round it, designed blocks at the app's own size, fading at the sides and
 *                               the foot. It plays once and rests as the week.
 *   FeatVisuals.v5tell(root)    "Tell it what matters." "we lead with just the AI pill and it transforms into a calendar.
 *                               then shows each input and has the calendar updating accordingly". The field alone; the
 *                               first ask opens it into a week, the field settling under it; each of the three asks then
 *                               lands its own blocks. It loops while it is on screen.
 *   FeatVisuals.v5card(root, kind)   One card of "It learns how you live": live, sleep, work, move, feel, think. Each is a
 *                               piece of the app as the app shows that thing, filling the card: live and work are lived
 *                               days on the "all" layer; feel is the same morning on the Energy layer and think on the
 *                               Reflections layer; sleep and move are Streams. Each is built once; the page sets .is-on
 *                               on the card that is showing, and the card's parts come in on their own delays (CSS).
 *
 * Every length is U(n): n px of the picture's design box (--w wide), which scales with the root's width; the boxes are
 * drawn at the app's own size (1 of the box is 1px of the app at a phone 402 wide).
 * The two timed pictures hand back { play, pause, seek, still, restart, duration, time } as root.__v5, and are still, on
 * their resting frame, with reduced motion. */
(() => {
  const FV = (window.FeatVisuals = window.FeatVisuals || {});
  const me = document.currentScript, BASE = me && me.src ? new URL('.', me.src).href : 'assets/feat/';
  const SITE = new URL('..', BASE).href;   // assets/
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // ----------------------------- the kit
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const mix = (a, b, p) => a + (b - a) * p;
  function cubic(x1, y1, x2, y2) {
    return (t) => {
      if (t <= 0) return 0;
      if (t >= 1) return 1;
      let lo = 0, hi = 1, m = t;
      for (let i = 0; i < 28; i++) { m = (lo + hi) / 2; const x = 3 * x1 * m * (1 - m) ** 2 + 3 * x2 * m * m * (1 - m) + m ** 3; if (x < t) lo = m; else hi = m; }
      return 3 * y1 * m * (1 - m) ** 2 + 3 * y2 * m * m * (1 - m) + m ** 3;
    };
  }
  const OUT = cubic(0, 0, 0.58, 1);         // the app's easeOut: landings
  const INOUT = cubic(0.42, 0, 0.58, 1);    // leaving
  const GLIDE = cubic(0.55, 0, 0.3, 1);     // something carried across the picture
  const prog = (t, at, d) => clamp01((t - at) / d);
  const PILLAR = { work: '#3297AB', life: '#48A294', health: '#E8AF00', sleep: '#A8ABA8' };
  const TINT = { work: '#42a2b5', life: '#59ab9e', health: '#ecb715', sleep: '#b5b7b5' };   // a designed block: the pillar lighter by 0.05, at 85% saturation
  const INK = { work: '#fff', life: '#fff', health: '#fff', sleep: '#000' };                  // black on a pillar lighter than half
  const SWEEP = 'conic-gradient(from 54deg,#3297AB,#48A294,#E8AF00,#A8ABA8,#3297AB)';
  const GREY = '#a4a7ae', GREY2 = '#717680';
  const STREAM = { hr: '#b493d0', hrv: '#6faebb', resp: '#c4b084', sleep: '#a5aea7' };       // the readings' colours (the clone's streams/devices.ts)
  const IC = { energy: '\ue840', reflection: '\ue883', people: '\ue879', place: '\ue85d', media: '\ue832', camera: '\ue81d', sparkle: '\ue803',
    bolt: '\ue83f', more: '\ue869', cancel: '\ue81f', check: '\ue822', voice: '\ue8a5', bold: '\ue8b0', italic: '\ue8b1', underline: '\ue8b5', numbered: '\ue8b4', bulleted: '\ue8b2', link: '\ue8b3', clear: '\ue8ad' };   // the app's icon font (the clone's lib/icons.ts)
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const rgba = (h, a) => `rgba(${rgb(h).join(',')},${(+a).toFixed(3)})`;
  const mixHex = (a, b, p) => { const A = rgb(a), B = rgb(b); return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], p))).join(',')})`; };
  // a colour's lightness moved by d (HSL), as the app shades a lived block's texture
  function shade(hex, d) {
    let [r, g, b] = rgb(hex).map((v) => v / 255);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0, l = (mx + mn) / 2;
    if (mx !== mn) { const k = mx - mn; s = l > 0.5 ? k / (2 - mx - mn) : k / (mx + mn); h = mx === r ? (g - b) / k + (g < b ? 6 : 0) : mx === g ? (b - r) / k + 2 : (r - g) / k + 4; h /= 6; }
    l = clamp01(l + d);
    const f = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    if (!s) { r = g = b = l; } else { const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; r = f(p, q, h + 1 / 3); g = f(p, q, h); b = f(p, q, h - 1 / 3); }
    return `rgb(${[r, g, b].map((v) => Math.round(v * 255)).join(',')})`;
  }
  const U = (n) => `calc(var(--u) * ${+(+n).toFixed(3)})`;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const el = (cls, css, html) => { const e = document.createElement('div'); if (cls) e.className = cls; if (css) e.setAttribute('style', css); if (html != null) e.innerHTML = html; return e; };
  const add = (p, cls, css, html) => p.appendChild(el(cls, css, html));
  const show = (e, o) => { e.style.opacity = (+o).toFixed(3); e.style.visibility = o > 0.001 ? 'visible' : 'hidden'; return o > 0.001; };

  const CSS = `
@font-face{font-family:'AppIcons1822';src:url('${BASE}AppIcons-1822.ttf') format('truetype');font-weight:400;font-style:normal;font-display:block}
.v5{position:relative;display:block;text-align:left;container-type:inline-size;font-family:'Roobert','Helvetica Neue',Arial,sans-serif;font-weight:400;font-synthesis:none;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;color:#fff;-webkit-user-select:none;user-select:none}
.v5 *{box-sizing:border-box;margin:0;padding:0}
.v5--hero{overflow:hidden}   /* nothing of the week is left to widen the page */
.v5-lay{position:absolute;inset:0;--u:calc(100cqw / var(--w))}
.v5-a{position:absolute}
.v5-m{font-family:'Roobert Mono','RoobertSemiMono',ui-monospace,Menlo,monospace}
.v5-s{font-family:'Season Mix',Georgia,serif}
.v5-ic{font-family:AppIcons1822;text-align:center;letter-spacing:0;flex:none;font-style:normal;-webkit-text-stroke:0}
.v5 img{display:block}
.v5-app{-webkit-text-stroke:.17px}   /* the app's own type: its canvas draws light type on dark a little heavier than a browser does (the clone carries the same stroke) */
/* a card of "It learns": its parts wait unseen and come in when the page says the card is the one showing (.is-on), each on
   its own delay (--d). .v5-land: as a block lands in the app (from 94%, 8px low). .v5-cover: a block's photo, as the app
   lands one (fading in, settling from 1.08x). .v5-draw: a line drawn along its length. .v5-wipe: uncovered from left to right,
   between --from and --to (how far its right edge is from the card's, before and after). Still with reduced motion */
.v5c :is(.v5-in,.v5-land,.v5-pop,.v5-cover){opacity:0}
.v5c.is-on .v5-in{animation:v5in .5s cubic-bezier(0,0,.58,1) var(--d,0s) both}
.v5c.is-on .v5-land{animation:v5land .52s cubic-bezier(0,0,.58,1) var(--d,0s) both}
.v5c.is-on .v5-pop{animation:v5pop .5s cubic-bezier(.3,1.4,.4,1) var(--d,0s) both}
.v5c.is-on .v5-cover{animation:v5fade .9s cubic-bezier(0,0,.58,1) var(--d,0s) both}
.v5c.is-on .v5-cover img{animation:v5settle .9s cubic-bezier(0,0,.58,1) var(--d,0s) both}
.v5c .v5-draw{stroke-dasharray:1;stroke-dashoffset:1}
.v5c.is-on .v5-draw{animation:v5draw var(--t,1.3s) cubic-bezier(.42,0,.58,1) var(--d,0s) both}
.v5c .v5-wipe{clip-path:inset(0 var(--from,100%) 0 0)}
.v5c.is-on .v5-wipe{animation:v5wipe var(--t,1.6s) cubic-bezier(.42,0,.58,1) var(--d,0s) both}
@keyframes v5in{from{opacity:0;transform:translateY(calc(var(--u) * 5))}to{opacity:1;transform:none}}
@keyframes v5land{from{opacity:0;transform:translateY(calc(var(--u) * 8)) scale(.94)}30%{opacity:1}to{opacity:1;transform:none}}
@keyframes v5pop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}
@keyframes v5fade{from{opacity:0}to{opacity:1}}
@keyframes v5settle{from{transform:scale(1.08)}to{transform:none}}
@keyframes v5draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes v5wipe{from{clip-path:inset(0 var(--from,100%) 0 0)}to{clip-path:inset(0 var(--to,0%) 0 0)}}
@media (prefers-reduced-motion:reduce){
  .v5c :is(.v5-in,.v5-land,.v5-pop,.v5-cover){opacity:1}
  .v5c .v5-draw{stroke-dashoffset:0}
  .v5c .v5-wipe{clip-path:none}
  .v5c.is-on :is(.v5-in,.v5-land,.v5-pop,.v5-cover,.v5-cover img,.v5-draw,.v5-wipe){animation:none}
}`;
  let styled = false;
  function style() { if (styled) return; styled = true; const s = document.createElement('style'); s.dataset.v5 = ''; s.textContent = CSS; document.head.appendChild(s); }
  // the root: the picture's box (w by h design px), one layer over it
  function stage(root, w, h, cls) {
    style();
    root.classList.add('v5');
    if (cls) root.classList.add(cls);
    root.style.aspectRatio = `${w} / ${h}`;
    root.textContent = '';
    return add(root, 'v5-lay', `--w:${w}`);
  }
  const icon = (parent, cp, size, col, css) => add(parent, 'v5-ic', `width:${U(size)};height:${U(size)};font-size:${U(size)};line-height:${U(size)};color:${col || '#fff'};${css || ''}`, cp);

  // A picture on a clock. loop: begin again at the end. rest: the frame it stands on when it is still (the end, unless given)
  function player(root, dur, render, o = {}) {
    let t = 0, raf = 0, last = 0, playing = false, ended = false;
    const rest = o.rest != null ? o.rest : dur;
    const draw = (x) => { t = x; render(x); };
    const frame = (now) => {
      raf = 0;
      if (!playing) return;
      let x = t + Math.min(0.25, (now - last) / 1000);
      last = now;
      if (x >= dur) {
        if (o.loop) x %= dur;
        else { draw(dur); playing = false; ended = true; root.dispatchEvent(new CustomEvent('v5:end')); return; }
      }
      draw(x);
      raf = requestAnimationFrame(frame);
    };
    const api = {
      duration: dur, rest,
      get time() { return t; },
      get playing() { return playing; },
      play() { if (playing || ended || reduce.matches) return; playing = true; last = performance.now(); raf = requestAnimationFrame(frame); },
      pause() { playing = false; if (raf) cancelAnimationFrame(raf); raf = 0; },
      seek(x) { api.pause(); ended = false; draw(Math.min(dur, Math.max(0, x))); },
      still() { api.pause(); ended = true; draw(rest); },
      restart() { api.pause(); ended = false; if (reduce.matches) { ended = true; draw(rest); return; } draw(0); api.play(); },
    };
    root.__v5 = api;
    draw(reduce.matches ? rest : 0);
    return api;
  }
  // plays while enough of it is on screen (the share asked for, not any sliver of it)
  function whileSeen(root, api, share = 0.4) {
    if (reduce.matches || !('IntersectionObserver' in window)) return;
    new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && e.intersectionRatio >= share - 0.01) api.play(); else api.pause(); }), { threshold: [0, share] }).observe(root);
  }

  // A block landing (the app's appearLoop): over 520ms it grows from 94% and rises 8px into place, fading in fast, and its
  // pillar's light opens round it and fades over the next 900ms
  function landing(t, at) {
    if (t < at) return null;
    const p = clamp01((t - at) / 0.52), e = OUT(p);
    return { o: Math.min(1, p / 0.3), s: 0.94 + 0.06 * e, dy: 8 * (1 - e), g: t < at + 0.52 ? p : Math.max(0, 1 - (t - at - 0.52) / 0.9) };
  }
  function land(e, st, pillar, out = 0) {
    if (!show(e, st ? st.o * (1 - out) : 0)) { e.style.boxShadow = 'none'; return; }
    e.style.transform = `translateY(${U(st.dy)}) scale(${st.s.toFixed(4)})`;
    e.style.boxShadow = st.g > 0.01 ? `0 0 ${U(6 + 14 * Math.min(1, st.g * 1.4))} ${rgba(PILLAR[pillar], 0.4 * Math.min(1, st.g * 1.6))}` : 'none';
  }
  // A small designed block for a week too narrow for the app's own type (Tell it's seven days across a phone): radius 3,
  // the pillar's future tint, its name
  function block(parent, b) {
    const e = add(parent, 'v5-a', `left:${U(b.x)};top:${U(b.y)};width:${U(b.w)};height:${U(b.h)};border-radius:${U(b.r || 4)};background:${TINT[b.p]};color:${INK[b.p]};overflow:hidden;will-change:transform,opacity`);
    const fs = b.fs || 11.5, pad = b.pad != null ? b.pad : 8;
    add(e, 'v5-a', `left:${U(pad)};right:${U(Math.max(0, pad - 2))};top:50%;transform:translateY(-50%);font-size:${U(fs)};line-height:${U(b.lh || fs * 1.2)};white-space:${b.wrap ? 'pre' : 'nowrap'};overflow:hidden;text-overflow:clip`, esc(b.title));
    return e;
  }

  // The Assistant's field (the clone's PromptPill): a 1px ring of the pillar sweep round a pill in the panel's own dark; the
  // placeholder, the words and the caret, the send button. Its box is set by whoever draws it, a frame at a time.
  // fit(longest): MATT 11/18, of an ask that ran under the send button: "this input text disappears, and it cant. shrter
  // smaller, find a fix". The asks are short now, and stand whole at the field's own size. And whatever is typed, nothing
  // can go under the button: the longest thing the field will hold is measured against the room it has and the type comes
  // down by as much as it must (to 70% at most); past that the line moves along with the caret, as a field does, so the
  // end being typed is always in view
  function field(parent, fs) {
    const pill = add(parent, 'v5-a', 'will-change:transform,opacity');
    const ring = add(pill, 'v5-a', `inset:0;border-radius:inherit;background:${SWEEP}`);
    const body = add(pill, 'v5-a', 'inset:1px;border-radius:inherit;background:#141414;overflow:hidden');
    const inner = add(body, 'v5-a', 'inset:0');
    const ph = add(inner, 'v5-a', `left:${U(21)};top:0;height:100%;display:flex;align-items:center;font-size:${U(fs)};letter-spacing:${U(0.2)};line-height:1;color:${GREY2};white-space:nowrap`, 'Ask Assistant');
    const line = add(inner, 'v5-a', `left:${U(17)};right:${U(44)};top:0;height:100%;display:flex;align-items:center;font-size:${U(fs)};letter-spacing:${U(0.2)};line-height:1;color:#fff;white-space:pre;overflow:hidden`);
    const words = line.appendChild(document.createElement('span'));
    const caret = line.appendChild(document.createElement('i'));
    caret.setAttribute('style', `flex:none;display:block;width:${U(1.5)};height:1.35em;margin-left:${U(1)};background:#3b82f6`);
    const send = add(inner, 'v5-a', `right:${U(7)};top:50%;width:${U(30)};height:${U(30)};margin-top:${U(-15)};border-radius:50%;display:flex;align-items:center;justify-content:center;will-change:transform`,
      `<svg viewBox="0 0 24 24" style="display:block;width:${U(17)};height:${U(17)};fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round"><path d="M12 19V5.5M6.2 11.3L12 5.5l5.8 5.8"/></svg>`);
    const arrow = send.firstChild;
    let shown = null;
    return {
      pill, ring, body, inner, line,
      box(x, y, w, h, r) { pill.style.left = U(x); pill.style.top = U(y); pill.style.width = U(w); pill.style.height = U(h); pill.style.borderRadius = U(r); },
      fit(longest, room) {   // room: the px the words have when the field is at its full width (it is measured so, whatever the field is doing now)
        line.style.fontSize = U(fs);
        const m = document.createElement('span'); m.style.cssText = 'position:absolute;visibility:hidden;white-space:pre'; m.textContent = longest; line.appendChild(m);
        const need = m.getBoundingClientRect().width, have = room - parseFloat(getComputedStyle(line).fontSize) * 0.4;   // less the caret's own
        m.remove();
        const k = need > 0 && have > 0 && need > have ? Math.max(0.7, have / need) : 1;
        line.style.fontSize = k < 1 ? `calc(${U(fs)} * ${k.toFixed(4)})` : U(fs);
        return k;
      },
      // text: what stands in the field. typing: the caret is steady. live: the caret shows at all. dim: how far the words are set back. press: 0..1, the send button going down
      say(text, t, { typing = false, live = true, dim = 0, press = 0 } = {}) {
        if (shown !== text) { words.textContent = text; shown = text; line.style.justifyContent = text && line.scrollWidth > line.clientWidth + 1 ? 'flex-end' : 'flex-start'; }   // longer than the field: its end stays in view
        show(ph, text ? 0 : 1);
        words.style.opacity = (1 - dim).toFixed(3);
        show(caret, live && (typing || (t * 1000) % 1000 < 560) ? 1 : 0);
        const ready = !!text && dim < 0.2;
        send.style.background = ready ? '#fff' : 'transparent';
        arrow.style.stroke = ready ? '#000' : GREY;
        send.style.transform = `scale(${(1 - 0.14 * press).toFixed(3)})`;
      },
    };
  }
  // the type is fitted once the faces are in, and again if the picture changes size
  function keepFitted(root, f, longest, room) {
    const go = () => f.fit(longest, room());
    go();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    if ('ResizeObserver' in window) new ResizeObserver(go).observe(root);
  }
  const typed = (text, t, at, every) => (t < at ? 0 : Math.min(text.length, Math.floor((t - at) / every) + 1));
  const press = (t, at) => (t < at - 0.14 || t > at + 0.1 ? 0 : t < at - 0.04 ? (t - (at - 0.14)) / 0.1 : 1 - (t - (at - 0.04)) / 0.14);
  // the head of a day column in a small week: its name over its date
  function dayHead(parent, x, w, y, name, num, k = 1) {
    const h = add(parent, 'v5-a', `left:${U(x)};top:${U(y)};width:${U(w)};text-align:center`);
    add(h, 'v5-m', `font-size:${U(8.5 * k)};line-height:${U(10 * k)};letter-spacing:${U(1.1 * k)};color:${GREY2}`, name);
    add(h, '', `margin-top:${U(2 * k)};font-size:${U(13 * k)};line-height:${U(15 * k)};color:rgba(255,255,255,.86)`, num);
    return h;
  }

  // ----------------------------- the app's own parts, 1:1 (see the note at the top for where each is from)
  const bodySize = (h, d = 0) => Math.max(8, Math.min(14, h * 0.8) + d);   // the body type for a row h tall
  const NN = '\u202f';                                                      // the narrow space the app puts before AM / PM
  const clockOf = (min) => { const h = Math.floor(min / 60) % 24, m = min % 60, h12 = h % 12 || 12; return { t: m ? `${h12}:${String(m).padStart(2, '0')}` : `${h12}`, ap: h < 12 ? 'AM' : 'PM' }; };
  const rangeLabel = (s, e) => { const a = clockOf(s), b = clockOf(e); return a.ap === b.ap ? `${a.t} \u2013 ${b.t}${NN}${b.ap}` : `${a.t}${NN}${a.ap} \u2013 ${b.t}${NN}${b.ap}`; };
  const compactTime = (min) => { const c = clockOf(min); return `${c.t}${NN}${c.ap}`; };
  // the row of readings at a block's foot: its badges at the left, its reading (energy with the bolt, or a count with the camera) at the right
  function trailing(parent, o, hParam, badges, spacer) {
    const fs = bodySize(hParam == null ? 100 : hParam, -3), ic = Math.floor(fs) * 1.2, t = o.trailing;
    const row = add(parent, o.trailCls || '', `flex:none;display:flex;align-items:center;color:${o.color};${o.trailCss || ''}`);
    if (badges && t.badges && t.badges.length) { const b = add(row, '', `display:flex;gap:${U(ic * 0.25)}`); t.badges.forEach((cp) => icon(b, cp, ic, o.color)); }
    if (spacer) add(row, '', 'flex:1');
    if (t.text != null) {
      const r = add(row, '', `display:flex;align-items:center;margin-left:${U(8)};transform:translateY(${U(fs < 12 ? -0.5 : 0)})`);
      add(r, 'v5-m', `font-size:${U(fs)};line-height:1;white-space:pre;transform:${t.glyph === IC.camera ? `translateX(${U(-1)})` : `translateY(${U(1)})`}`, t.text);
      // MATT 11/19, with a reading from the live product beside this page's: "these bolt icons look a little high, they shuld come down to be in
      // line with the numbers." Set as the clone sets it, the bolt's ink stood 0.9px over the numerals' middle in this page's faces (measured
      // from a picture at four device px); it is brought down by that, so its middle is the numerals' middle, as in the product
      icon(r, t.glyph || IC.energy, ic, o.color, t.glyph === IC.camera ? '' : `transform:translateY(${U(0.9)})`);
    }
    return row;
  }
  // a block's words (the app's Foreground): o = { w, h, title, time, color, secondary, shortTime, trailing: { badges, text, glyph } }
  function foreground(parent, o) {
    const mode = o.h < 10 ? 0 : o.h < 48 ? 1 : o.h < 65 ? 2 : 3;
    if (!mode) return null;
    const timeInRow = !!o.secondary && o.w > 150 && !!o.shortTime, trail = !!o.trailing && (o.trailing.text != null || (o.trailing.badges || []).length > 0);
    const pad = add(parent, 'v5-a', `inset:0;padding:0 ${U(8)};color:${o.color};opacity:${o.secondary ? 0.7 : 1};display:flex`);
    if (mode === 1) {
      const fs = bodySize(o.h), wide = o.w > 200 && !o.secondary;
      pad.style.alignItems = 'center';
      add(pad, '', `flex:1;min-width:${U(50)};overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:${U(fs)};line-height:1.2;transform:translateY(${U(-0.1 * fs)})`, esc(o.title));
      add(pad, '', `flex:none;width:${U(4)}`);
      if (timeInRow) add(pad, '', `flex:none;font-size:${U(bodySize(o.h, -3))};white-space:pre`, o.shortTime);
      if (wide) add(pad, '', `flex:none;width:${U(8)}`);
      if (trail) trailing(pad, o, o.h, wide, false);
      return pad;
    }
    const titleAvail = mode === 2 ? o.h - 16 - 9.6 - 4 : o.h - 16 - (timeInRow ? 10.8 : 0) - 9.6 - 8;
    const fs = bodySize(titleAvail), lines = Math.max(1, Math.floor(titleAvail / (fs * 1.2 * 1.4)));
    pad.style.flexDirection = 'column'; pad.style.paddingTop = U(o.secondary ? 8 : 9); pad.style.paddingBottom = U(8);
    if (mode === 3 && !o.secondary && o.time) add(pad, '', `flex:none;font-size:${U(bodySize(o.h, -3))};line-height:1.2;white-space:pre`, esc(o.time));
    const row = add(pad, '', 'flex:1;min-height:0;overflow:hidden;display:flex;align-items:flex-start');
    add(row, '', `flex:1;min-width:0;font-size:${U(fs)};line-height:${U(fs * 1.264)};transform:translateY(${U(-0.132 * fs + (mode === 2 ? -0.5 : 0.5))});display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:${lines};overflow:hidden`, esc(o.title));
    if (timeInRow && mode === 2) add(row, '', `flex:none;margin-left:${U(4)};font-size:${U(bodySize(o.h, -3))};white-space:pre`, o.shortTime);
    if (mode === 3) add(pad, '', `flex:none;height:${U(4)}`);
    if (trail) trailing(pad, o, mode === 2 ? o.h : null, !o.secondary, true);
    return pad;
  }
  // a lived block's texture: the pillar going two and five hundredths darker down it, the ripple turned to its own angle, the noise
  function pastTexture(e, col, w, h, turn) {
    add(e, 'v5-a', `inset:0;background:linear-gradient(180deg,${col} 0%,${shade(col, -0.02)} 35%,${shade(col, -0.05)} 90%);opacity:${h < 50 ? 0.5 : 1}`);
    const p = Math.max(w, h) * 1.5;
    add(e, 'v5-a', 'inset:0;overflow:hidden', `<img alt="" src="${BASE}shadowRipple.png" style="position:absolute;left:${U((w - p) / 2)};top:${U((h - p) / 2)};width:${U(p)};height:${U(p)};object-fit:cover;opacity:.4;transform:rotate(${turn}rad)">`);
    add(e, 'v5-a', `inset:0;background:url('${BASE}noiseFaint.png') center / ${U(400)} ${U(400)} repeat`);
  }
  // a block's photo: inset 3px; on a lived block under the pillar rising from its foot and two inner shades; always under a shade for the words
  function coverLayer(e, src, col, future, cls, d) {
    const c = add(e, `v5-a ${cls || ''}`, `inset:0;${d != null ? `--d:${d}s` : ''}`);
    add(c, 'v5-a', `inset:${U(3)};border-radius:${future ? U(4) : '0'};overflow:hidden;opacity:${future ? 0.5 : 1}`, `<img alt="" src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:center">`);
    if (!future) {
      add(c, 'v5-a', `inset:0;background:linear-gradient(180deg,${skia([[[0, 0, 0, 0.1], 0.5], [[...rgb(col), 1], 1]])})`);   // blended as the app blends it (the clone's block: skiaGradientStops), which a browser's own blend of the two is brighter than; found 11/19 with the reflection tile's
      add(c, 'v5-a', `inset:0;box-shadow:inset 0 ${U(8)} ${U(16)} 0 #000`);
      add(c, 'v5-a', `inset:0;box-shadow:inset 0 0 ${U(12)} ${U(8)} ${rgba(col, 0.4)}`);
    }
    add(c, 'v5-a', 'inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5) 50%,rgba(0,0,0,0) 100%)');
    return c;
  }
  // the app's mark on a block that is hovered or chosen: a hairline round it and an 8px bracket at each corner
  function corners(e, cls, d) {
    const k = (css) => `<div class="v5-a" style="width:${U(8)};height:${U(8)};border:0 solid #fff;${css}"></div>`;
    return add(e, `v5-a ${cls || ''}`, `inset:0;${d != null ? `--d:${d}s` : ''}`, `<div class="v5-a" style="inset:0;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.3)"></div>` +
      k('left:0;top:0;border-left-width:1px;border-top-width:1px') + k('right:0;top:0;border-right-width:1px;border-top-width:1px') + k('left:0;bottom:0;border-left-width:1px;border-bottom-width:1px') + k('right:0;bottom:0;border-right-width:1px;border-bottom-width:1px'));
  }
  /* MATT 11/19, of the cards' first and last blocks, which stood 1px inside the card as a block stands 1px inside its
     slot: "i want you to "artificially inflate" the background size of the top and bottoms of these ... they are not making
     it all the way to the top and bottom to fill the card. hwever, I don't want to increase the size f everything
     contained in the block (I don't want the text moving, in other words). So expand up or down the background color."
     So a block or tile can be given up / down: its ground runs that far past its own top or foot, and its words are
     held where they were (held()) */
  const held = (words, up, down) => { if (words && (up || down)) { words.style.top = U(up || 0); words.style.bottom = U(down || 0); } };
  /* A Time Block as the app's "all" layer draws it. b = { x, y, w, h (its slot: the block is 1px inside it top and bottom),
     p (pillar), title, s, e (minutes of the day), future (designed, not yet lived), cover (a photo), energy (a lived block's
     reading), badges (icons), turn (the ripple's angle), cls and d (how it comes in, on a card), range ([from, to]: the whole
     event's hours, where the block drawn is one day's part of it) }. Returns { e, cover } */
  function appBlock(parent, b) {
    const h = b.h - 2, col = b.future ? TINT[b.p] : PILLAR[b.p], up = b.up || 0, down = b.down || 0;
    const e = add(parent, `v5-a ${b.cls || ''}`, `left:${U(b.x)};top:${U(b.y + 1 - up)};width:${U(b.w)};height:${U(h + up + down)};border-radius:${b.future ? U(4) : '0'};overflow:hidden;background:${col};${b.d != null ? `--d:${b.d}s;` : ''}will-change:transform,opacity`);
    if (!b.future) pastTexture(e, col, b.w, h + up + down, b.turn || 0);
    const cover = b.cover && h > 30 ? coverLayer(e, b.cover, col, !!b.future, b.cls ? 'v5-cover' : '', b.d != null ? b.d + 0.3 : null) : null;
    const words = foreground(e, { w: b.w, h, title: b.title, time: rangeLabel(...(b.range || [b.s, b.e])), color: cover ? '#fff' : INK[b.p],
      trailing: { badges: b.badges || [], text: b.future || b.energy == null ? null : b.energy.toFixed(1), glyph: IC.energy }, trailCls: b.cls ? 'v5-in' : '', trailCss: b.d != null ? `--d:${(b.d + 0.5).toFixed(2)}s` : '' });
    held(words, up, down);
    return { e, cover };
  }
  // the dark tile the Media and Reflections layers give a block with nothing of theirs: #141414 in a 1px line, its name set back, its start at the right
  function darkTile(parent, b) {
    const h = b.h - 2, up = b.up || 0, down = b.down || 0;
    const e = add(parent, `v5-a ${b.cls || ''}`, `left:${U(b.x)};top:${U(b.y + 1 - up)};width:${U(b.w)};height:${U(h + up + down)};overflow:hidden;background:#141414;box-shadow:inset 0 0 0 1px rgba(255,255,255,.15);${b.d != null ? `--d:${b.d}s` : ''}`);
    held(foreground(e, { w: b.w, h, title: b.title, color: '#fff', secondary: true, shortTime: compactTime(b.s) }), up, down);
    return e;
  }
  // the Reflections layer's tile: the pillar at 15% going to black, a 1px line of the pillar at 15%, the words in Season Mix (16px)
  // MATT 11/19, with the live product's tile beside this page's (a line of a reflection, whole and white): "For the reflections, I think they're
  // being obscured by the black gradient fade. Attaching how they look in product, match more closely." The fade had been put on every tile over
  // 32 tall, across the words' own lines, which took the second line of a two-line reflection most of the way out. It is kept for what it is for:
  // a reflection too long for its tile fades where it is cut off. One that fits stands whole, as his does. (Both on this page fit.)
  // And the tile's ground is blended as the app blends it (skia(), as the clone's tile is): the pillar at 15% going to black with its colour and
  // its strength each going their own way, which keeps the pillar's colour well down the tile. A browser's own blend of the same two colours is
  // nearly black by the middle (13,21,22 where the app has 27,55,60), and that was the black he saw over the words.
  function reflectionTile(parent, b) {
    const h = b.h - 2, size = Math.min(Math.max(h, 8), 16), top = h < 19.2 ? 0 : Math.min(12, h * 0.1), up = b.up || 0, down = b.down || 0;
    const lines = Math.ceil(widthOf(b.text, size, "'Season Mix',Georgia,serif") / ((b.w - 34) * 0.9)), fits = lines * size * 1.3 <= h - top - 2;
    const fade = h > 32 && !fits ? 'linear-gradient(180deg,#fff 40%,transparent 100%)' : 'none';
    const e = add(parent, `v5-a ${b.cls || ''}`, `left:${U(b.x)};top:${U(b.y + 1 - up)};width:${U(b.w)};height:${U(h + up + down)};overflow:hidden;display:flex;align-items:center;justify-content:center;padding:${U(top + 1 + up)} ${U(17)} ${U(1 + down)};` +
      `background:linear-gradient(180deg,${skia([[[...rgb(PILLAR[b.p]), 0.15], 0], [[0, 0, 0, 1], 1]])}),#141414;box-shadow:inset 0 0 0 1px ${rgba(PILLAR[b.p], 0.15)};${b.d != null ? `--d:${b.d}s` : ''}`);
    add(e, 'v5-s', `font-size:${U(size)};line-height:1.3;color:#fff;max-width:100%;max-height:100%;overflow:hidden;-webkit-mask-image:${fade};mask-image:${fade};-webkit-text-stroke:0`, esc(b.text));
    return e;
  }
  /* The Energy layer's tile (the app's energy painter). energy: 0 to 10. Near black, lit from its middle by as much as the
     reading: the light (centerLight.png) is 0.1 to 2 times the tile's size and as strong as the reading, blurred; the mesh
     over it; from 8.0 up a white rim, the bulge of light past its edges and the two-coloured shadow. The words are black
     from 5.0 up. Returns the tile */
  // MATT 11/19, of the first tile of the feel card (its light fell away a few px short of the card's top and sides, leaving a dark band inside the
  // card's edge): "the background on this is not making it all the way to the end of the card. increase without increasing or moving text, etc."
  // So a tile's light is drawn REACH times as large as the app draws it (the same light, the same strength, its middle where it was), which carries
  // it to the tile's edges; the name, the reading and the tile's own box are where they were.
  // And of 1.45 times: "the background on this top entry is STILL not making it to fill the bounding box. Can you please expand the background so it
  // does?" The light's picture is at full strength over the inner four tenths of its half-width and falls away outside that, so at 1.45 the top
  // tile (6.6: a light 1.35 times the tile in the app) still had its edges in the fall. At 2 the whole of that tile lies inside the full
  // strength (its light 2.7 times the tile), so its ground is one brightness to all four edges.
  const REACH = 2;
  function energyTile(parent, b) {
    const h = b.h - 2, w = b.w, v = clamp01(b.energy / 10), strong = v >= 0.8, cw = w - 2, ch = h - 2, k = 0.1 + 1.9 * v, g = Math.round(13 + 13 * v), blur = Math.min(15, ch * 0.2), up = b.up || 0, down = b.down || 0;
    const at = (sw, sh) => `left:${U((cw - sw) / 2)};top:${U((ch - sh) / 2 + up)};width:${U(sw)};height:${U(sh)}`;
    const e = add(parent, `v5-a ${b.cls || ''}`, `left:${U(b.x)};top:${U(b.y + 1 - up)};width:${U(w)};height:${U(h + up + down)};border:1px solid ${strong ? '#fff' : 'rgba(255,255,255,.3)'};` +
      `${strong ? `box-shadow:${U(2)} ${U(-2)} ${U(2)} 0 #375491,${U(-2)} ${U(2)} ${U(4)} 0 rgba(177,147,52,.5);` : ''}${b.d != null ? `--d:${b.d}s` : ''}`);
    add(e, 'v5-a', `inset:0;overflow:hidden;isolation:isolate;background:rgb(${g},${g},${g})`,
      `<img alt="" src="${BASE}centerLight.png" style="position:absolute;${at(cw * k * (b.reach || REACH), ch * k * (b.reach || REACH))};opacity:${v.toFixed(3)};filter:blur(${U(blur)})">` +
      `<img alt="" src="${BASE}mesh.png" style="position:absolute;${at(cw, ch)};opacity:.25;mix-blend-mode:color-dodge">`);
    if (strong) add(e, 'v5-a', `${at(cw * 1.2, ch * 1.2)};filter:blur(${U(20)});pointer-events:none`, `<img alt="" src="${BASE}lightBulge.png" style="width:100%;height:100%">`);
    add(e, 'v5-a', `inset:0;background:url('${BASE}noise.png') repeat;opacity:.1;mix-blend-mode:multiply`);
    add(e, 'v5-a', 'inset:0;background:rgba(90,106,125,.75);mix-blend-mode:color-dodge');
    // the words (the app's energy foreground): the name, and the reading with its bolt
    const color = b.energy >= 5 ? '#000' : '#fff', o = { color, trailing: { badges: [], text: b.energy.toFixed(1), glyph: IC.energy } }, vpad = h > 22 ? 4 : 0;
    if (h < 70) {
      const th = h - vpad, fs = bodySize(th), lines = Math.max(1, Math.floor(th / (fs * 1.2 * 1.4)));
      const p = add(e, 'v5-a', `inset:0;padding:${U(vpad)} ${U(8)};display:flex;align-items:center;color:${color}`);
      add(p, '', `flex:1;min-width:0;font-size:${U(fs * 1.0344)};line-height:${U(fs * 1.264)};transform:translateY(${U(-0.132 * fs + 0.5)});display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:${lines};overflow:hidden`, esc(b.title));
      add(p, '', `flex:none;width:${U(8)}`);
      trailing(p, o, h, false, false);
      held(p, up, down);
    } else {
      const th = h - 22 - vpad, fs = bodySize(th), lines = Math.max(1, Math.floor(th / (fs * 1.2 * 1.4)));
      const p = add(e, 'v5-a', `inset:0;padding:${U(8)};color:${color}`);
      add(p, '', `font-size:${U(fs * 1.0344)};line-height:${U(fs * 1.264)};transform:translateY(${U(-0.132 * fs + 0.5)});display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:${lines};overflow:hidden`, esc(b.title));
      trailing(add(p, 'v5-a', `right:${U(8)};bottom:${U(8)}`), o, h, false, false);
      held(p, up, down);
    }
    return e;
  }

  // ----------------------------- the week as the page shows it twice (the hero, and Tell it what matters): its fades, its ground, its top
  const WEEK_SIDES = 'linear-gradient(90deg,transparent 0,rgba(0,0,0,.55) 12%,#000 21%,#000 79%,rgba(0,0,0,.55) 88%,transparent 100%)', WEEK_FOOT = 'linear-gradient(180deg,#000 0,#000 68%,transparent 91%)';
  const WEEK_GROUND = 'linear-gradient(180deg,var(--bg,#050606) 0,var(--bg,#050606) 91%,rgba(5,6,6,0) 100%)';
  // the line of light over the calendar (the site's .lsep: a hairline, brighter at its middle, its light falling on the days), the day heads, and the app's line under them
  function weekTop(heads, DAYS, colX, COLW, TOPY) {
    add(heads, 'v5-a', 'left:0;top:0;width:100%;height:1px;background:rgba(211,237,248,.22)');
    add(heads, 'v5-a', 'left:16%;top:0;width:68%;height:1px;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(225,232,236,.95) 50%,rgba(255,255,255,0) 100%)');
    add(heads, 'v5-a', `left:4%;top:0;width:92%;height:${U(120)};background:radial-gradient(58% 100% at 50% 0,rgba(205,215,220,.2) 0%,rgba(205,215,220,0) 100%)`);
    DAYS.forEach(([name, num], i) => {
      const h = add(heads, 'v5-a v5-m', `left:${U(colX(i))};top:${U(TOPY)};width:${U(COLW)};height:${U(52)};text-align:center;color:${GREY}`);
      add(h, '', `margin-top:${U(3.5)};font-size:${U(10)};letter-spacing:${U(0.8)};line-height:${U(15)}`, name);
      add(h, '', `margin-top:${U(6.5)};font-size:${U(14)};letter-spacing:${U(1.12)};line-height:${U(21)}`, num);
    });
    add(heads, 'v5-a', `left:0;top:${U(TOPY + 52)};width:100%;height:1px;background:#464646`);
  }

  // ----------------------------- the hero: the Assistant's panel, one ask, and the week it becomes
  FV.v5hero = (root, o = {}) => {
    const W = 402, H = 324;
    const lay = stage(root, W, H, 'v5--hero');
    /* MATT 11/19, later: "the AI prompt currently says, make time for what matters. I don't want that. I want it to say, I need to
       work out more. Then the populating of the calendar should show workouts being added."
       MATT 11/20: "I want to change the hero AI prompt to How can I make time for more exercise?" */
    const ASK = o.ask || 'How can I make time for more exercise?';
    /* The week: the app's week view, every measure the app's own (an hour 80px, the day heads 52px, 9px between days,
       each block 1px inside its slot, the name 14px and the time 11px), SHOWN AT THREE QUARTERS so that five days stand
       across a phone: the layer's unit is the app's px times 0.75. MATT 11/18, of three days at full size with free time
       between the blocks: "I still don't like how this looks. there should be no gaps in the events, it should feel more
       full maybe we do 5 columns, make everythign smaller and add some disparity to the top of the calendar because it's
       blending too much with the copy above it". So: Monday to Friday from six in the morning, each day's blocks back to
       back (one ends as the next begins, only the app's 2px seam between them). Over the day heads a line of light, the
       site's own separator (its .lsep), so the calendar has a top of its own under the copy.
       They are DESIGNED blocks (his "keep designed"): the pillar's future tint, radius 4, no texture, no energy reading.
       "faded / hidden on the sides / bottom": a mask takes Monday and Friday away toward the edges and the foot to nothing.
       MATT 11/19, later, of the week as it stood (short blocks and long ones, named Breakfast, Dropoff, Standup, Planning):
       "the blocks you've currently created are not consistent. Some have time and titles, some just have titles. They should
       all have time and titles. What's more, the titles are very generic. You need to think about our target persona, Alex
       Mercer, and the clone, and what real titles would go in there to make it more believable." So:
       - EVERY BLOCK SHOWS ITS TIME OVER ITS NAME. The app shows a block's time only from 65px of height (under that, the
         name alone), so no block here is under an hour, and each is long enough for its name to stand whole on the lines
         the app gives it (a name of two lines has an hour and a quarter, of three an hour and a half). Nothing is drawn
         that the app would not draw so. (The foot of the night's Sleep, which stood at the top without words, is gone:
         the week begins at six with each day's first block.)
       - THE NAMES ARE ALEX MERCER'S OWN, from the clone's world for the persona (alex-orientation, the week of Oct 18):
         his gym and his club, his children's school run, the people he meets and the work he does, as that calendar has
         them, with the app's own dash between a block's kind and its particular.
       - THE WORKOUTS ARE THE ASK'S. The field becomes the middle day's (Trace SF, Push Day, at six), the week as it stood
         lands round it, its mornings open at the top on the days beside it, and then two more workouts land there, one
         and then the other, each with its pillar's light: three sessions in the week's gold, where there were none */
    const K = 0.75, AW = W / K, AH = H / K, TOPY = 9, HEAD = TOPY + 52, HOUR = 80, PITCH = 106, COLW = PITCH - 9, X0 = (AW - (PITCH * 5 - 9)) / 2, T0 = 360;
    const colX = (i) => X0 + i * PITCH, yAt = (min) => HEAD + 1 + ((min - T0) / 60) * HOUR;
    const DAYS = [['MON', '19'], ['TUE', '20'], ['WED', '21'], ['THU', '22'], ['FRI', '23']];
    const PLAN = [   // each day from six, down the clock: the pillar, the name, how many minutes; 'new' is a workout the ask adds. The first of the middle day is what the field becomes
      [['life', 'Eggs & Toast with the Kids', 90], ['life', 'School Run', 60], ['work', 'Deep Work \u2014 Board Deck', 180]],
      [['health', 'Trail Run \u2014 Lands End', 75, 'new'], ['life', 'Dropoff \u2014 Mia & Theo', 75], ['work', '1:1 with Erik (Coach)', 75], ['work', 'Deep Work \u2014 Forecast Launch Plan', 120]],
      [['health', 'Trace SF \u2014 Push Day', 75, 'new'], ['life', 'Walk + BART to Office', 75], ['work', 'Deep Work \u2014 Enterprise Motion', 120], ['work', '1:1 with Naomi', 75]],
      [['health', 'Equinox \u2014 Compound Lifts', 90, 'new'], ['life', 'School Run', 60], ['work', 'Sprint Demos \u2014 Eng', 90], ['work', 'Project Work \u2014 Q3 Planning', 120]],
      [['life', 'Family Breakfast \u2014 Pancakes', 90], ['work', 'Coffee + Email Triage', 75], ['work', 'Offsite \u2014 2027 Bets Readout', 180]],
    ];
    /* MATT 11/19, with a picture of the week as it stood: "when this builds and lands, it should not be transparent / it
       shouldn't be showing the grid background through it." The fades were holes: where the week faded, at its sides and
       its foot and between its blocks, the page's grid of lines and corner marks showed through. So the week stands on
       a ground of the page's own colour, from the line of light down, and fades INTO that; the ground comes in with the
       day heads and lets go only under the last of the blocks */
    const SIDES = WEEK_SIDES, FOOT = WEEK_FOOT;
    const ground = add(lay, 'v5-a', `inset:0;background:${WEEK_GROUND}`);
    const week = add(lay, 'v5-a v5-app', `inset:0;--u:calc(100cqw / ${AW.toFixed(3)});-webkit-mask-image:${SIDES},${FOOT};mask-image:${SIDES},${FOOT};-webkit-mask-composite:source-in;mask-composite:intersect`);
    const heads = add(week, 'v5-a', 'inset:0');
    weekTop(heads, DAYS, colX, COLW, TOPY);
    [7, 8, 9, 10].forEach((h) => add(heads, 'v5-a', `left:0;top:${U(Math.round(yAt(h * 60)))};width:100%;height:1px;background-image:linear-gradient(90deg,rgba(113,118,128,.5) ${U(4)},transparent ${U(4)});background-size:${U(8)} 1px`));
    const all = [];
    PLAN.forEach((day, i) => {
      let s = T0;
      day.forEach(([p, title, mins, mark], n) => { const e = s + mins; all.push({ i, n, p, s, mins, title, added: mark === 'new', ...appBlock(week, { x: colX(i), y: yAt(s) - 1, w: COLW, h: (mins / 60) * HOUR, p, title, s, e, future: true }) }); s = e; });
    });
    const first = all.find((b) => b.i === 2 && b.n === 0), more = all.filter((b) => b.added && b !== first);
    // the week as it stood lands down each day by the clock, the middle day ahead; the workouts the ask adds land after it, one and then the other
    const blocks = all.filter((b) => !b.added).map((b) => ({ e: b.e, p: b.p, at: ((b.s - T0) / 60) * 0.2 + Math.abs(b.i - 2) * 0.06 + 0.06 }));
    const LAST = Math.max(...blocks.map((b) => b.at)), EACH = 0.34;
    // where the field ends, in the picture's own px: the first block's box
    const TX = colX(2) * K, TY = yAt(T0) * K, TW = COLW * K, TH = ((first.mins / 60) * HOUR - 2) * K;
    // the panel (the clone's overlays/assistant): the card, the sparkle and ASSISTANT, "Hey Alex / How can I help?", then the
    // ask as a bubble and "Deliberating..."
    const CX = 55, CY = 8, CW = 292, CH = 296, FX = CX + 14, FW = CW - 28, FH = 44, FY = CY + CH - 14 - FH;
    const card = add(lay, 'v5-a', `left:${U(CX)};top:${U(CY)};width:${U(CW)};height:${U(CH)};border-radius:${U(14)};background:#1c1c1e;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 ${U(18)} ${U(44)} rgba(0,0,0,.55);overflow:hidden;will-change:transform,opacity`);
    const head = add(card, 'v5-a', `left:0;top:0;width:100%;height:${U(42)};border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center`);
    icon(head, IC.sparkle, 15);
    add(head, 'v5-m', `margin-left:${U(7)};font-size:${U(11)};letter-spacing:${U(0.9)};line-height:1;color:${GREY};white-space:nowrap`, 'ASSISTANT');
    const hey = add(card, 'v5-a', `left:0;top:${U(90)};width:100%;text-align:center;font-size:${U(13)};line-height:${U(18)};color:${GREY};white-space:nowrap`, 'Hey Alex');
    const how = add(card, 'v5-a v5-s', `left:0;top:${U(111)};width:100%;text-align:center;font-size:${U(26)};line-height:${U(33)};color:#fff;white-space:nowrap`, 'How can I help?');
    const bubble = add(card, 'v5-a', `right:${U(14)};top:${U(58)};max-width:${U(CW - 28)};border-radius:${U(18)} ${U(3)} ${U(18)} ${U(18)};border:1px solid #4a4a4a;background:linear-gradient(180deg,#2b2b2b,#202020);padding:${U(10)} ${U(15)};font-size:${U(12.5)};line-height:${U(18)};color:#fff;white-space:nowrap;will-change:transform,opacity`, esc(ASK));
    const think = add(card, 'v5-a', `left:${U(16)};top:${U(114)};height:${U(18)};display:flex;align-items:center;font-size:${U(12)};line-height:1;color:${GREY2};white-space:nowrap`);
    icon(think, IC.sparkle, 13, GREY2);
    add(think, '', `margin-left:${U(8)}`, 'Deliberating...');
    // the field, over the panel (it outlives it)
    const f = field(lay, 13);

    /* MATT 11/20: "when the hero loads, there's hero text and subtext. The user needs a minute to read that. So what I'd love to do is
       have the AI's, you know, vertical line cursor thing blinking and have that delay for maybe 2 seconds, just blinking, and then it
       types the prompt." So the caret is in the field from the moment the panel is there and blinks for about two and a half seconds
       before the first letter (typing began at 1.2s, the caret showing 0.6s before it) */
    const T = { in: 0.15, type: 2.6, every: 0.035, send: 0, morph: 0, fall: 0 };   // (a letter every 35ms, as the duplicate's conversation types: the ask of 11/20 is half as long again as the one before it, and at 50ms a letter the picture ran 0.7s longer)
    T.send = +(T.type + ASK.length * T.every + 0.4).toFixed(2);
    T.morph = +(T.send + 1.25).toFixed(2);
    T.fall = +(T.morph + 0.74).toFixed(2);
    T.more = +(T.fall + LAST + 0.42).toFixed(2);   // the other workouts: once the week as it stood is down
    const DUR = +(T.more + (more.length - 1) * EACH + 0.52 + 0.9 + 0.2).toFixed(2);
    root.dataset.kind = 'hero';
    root.__T = T;
    root.__parts = { card, week, heads, ground, field: f.pill, first: first.e, blocks: blocks.map((b) => b.e), more: more.map((b) => b.e), all: all.map((b) => ({ e: b.e, title: b.title, mins: b.mins, p: b.p, added: b.added, day: b.i })) };

    function render(t) {
      const inK = OUT(prog(t, T.in, 0.7)), go = INOUT(prog(t, T.morph, 0.45));
      // the panel: up into place, then letting go as the field leaves it
      if (show(card, inK * (1 - go))) card.style.transform = `translateY(${U(14 * (1 - inK))}) scale(${(1 + 0.03 * go).toFixed(4)})`;
      const sent = OUT(prog(t, T.send, 0.25));
      show(hey, 1 - sent); show(how, 1 - sent);
      const up = OUT(prog(t, T.send + 0.02, 0.28));
      if (show(bubble, up)) bubble.style.transform = `translateY(${U(6 * (1 - up))})`;
      show(think, clamp01(prog(t, T.send + 0.3, 0.2)));
      // the field: the ask typed, sent; then it leaves the panel and becomes the middle day's first block
      const n = typed(ASK, t, T.type, T.every), typing = t >= T.type && n < ASK.length;
      f.say(t < T.send ? ASK.slice(0, n) : '', t, { typing, live: t > T.in && t < T.send, press: press(t, T.send) });
      const m = GLIDE(prog(t, T.morph, 0.78)), there = prog(t, T.morph + 0.66, 0.18);
      f.box(mix(FX, TX, m), mix(FY, TY, m) + 14 * (1 - inK), mix(FW, TW, m), mix(FH, TH, m), mix(22, 4 * K, m));
      show(f.pill, inK * (1 - prog(t, T.morph + 0.84, 0.1)));
      show(f.ring, 1 - clamp01(m / 0.55));
      f.body.style.inset = m >= 1 ? '0' : '1px';
      f.body.style.background = mixHex('#141414', TINT.health, clamp01((m - 0.2) / 0.65));
      show(f.inner, 1 - prog(t, T.morph, 0.16));
      // the block itself comes up over the field once it is in its place, and its light opens and fades as a landing's does
      const lit = t < T.morph + 0.78 ? 0 : Math.max(0, 1 - (t - T.morph - 0.78) / 0.9);
      if (show(first.e, there)) first.e.style.boxShadow = lit > 0.01 ? `0 0 ${U(6 + 14 * lit)} ${rgba(PILLAR.health, 0.4 * lit)}` : 'none';
      // the week: its line of light and the days' names, then the blocks, down each day by the clock, the middle day ahead
      show(ground, OUT(prog(t, T.morph + 0.3, 0.5)));
      show(heads, OUT(prog(t, T.morph + 0.3, 0.5)));
      blocks.forEach((b) => land(b.e, landing(t, T.fall + b.at), b.p));
      more.forEach((b, k) => land(b.e, landing(t, T.more + k * EACH), b.p));
    }
    const api = player(root, DUR, render);
    keepFitted(root, f, ASK, () => ((FW - 17 - 44) * root.getBoundingClientRect().width) / W);
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', `The Assistant is asked: ${ASK} The ask becomes a week in the app, Monday to Friday, each day\u2019s Time Blocks back to back from six in the morning, and three workouts are added to it before the day begins: a trail run at Lands End on Tuesday, a push day at Trace SF on Wednesday and compound lifts at Equinox on Thursday. Under them, breakfast, the school run and the walk to the office, then deep work and the day\u2019s meetings.`);
    return api;
  };

  // ----------------------------- the duplicate's Tell it (index-v6.html): a conversation with the Assistant, then the week it leaves
  /* MATT 11/19, for a duplicate of the page on a link of its own: "we need to essentially reuse the animation / composition of the hero.
     That is, this section will start with the AI module conversation, then it will transition into a calendar (styled like the hero one)
     that's populated with the consequential time block set up (almost completely full). The aim of this is to show the intelligence of the
     AI conversation and the tru personalization." With a line he had been given as the kind of thing (the Assistant answering in context,
     and asking a follow-up), and: "I defer to you on the content and context".
     And of the first build of it (a taller panel; the Assistant shown at work between an ask and its answer; the app's card for an event it
     had made, CREATED EVENT and the calendar's name, which then became the event): "can you redice this down a bit vertically, so a
     smaller box? don't decrease anything else tho (fonts, etc). also make this animation move faster. The beats in between can be removed.
     Also, remove this google calendar thing completely."
     So it is the hero's panel, its field and its week again, with a conversation where the hero has one ask:
     - The ask is typed and sent as the hero's is. The Assistant answers in context (what it knows of two calendars and of the last four
       weeks) and ends on a question. The answer to that is typed and sent, and the list follows it up to the top of the view as the app's
       does. The Assistant says what it has done, and what it moved to make the room. An answer comes straight after its ask (no working
       row between them) and fades in over the app's 0.3s; it is left only long enough to be read.
     - Then, exactly as in the hero, the field leaves the panel and becomes a block: Family Dinner on Tuesday at 6:30 PM, and the week lands
       round it as the hero's does: an evening from a quarter to six, each day's blocks back to back, almost full, all four pillars in it.
       The block that was moved to make room (Thursday's gym) lands last, by itself.
     The panel is as tall as what is said in it needs (312; the first build's was 380), and the picture with it (340).
     With reduced motion it stands on the conversation's last moment (the answer, what was done and moved); its words for a screen reader
     give the whole of it. The words of the conversation are MINE, for Matt to accept or replace (o.say replaces them).
     Returns the player; root.__T its moments, root.__parts its pieces */
  FV.v6tell = (root, o = {}) => {
    const W = 402, H = 340;
    const lay = stage(root, W, H, 'v5--hero');
    const SAY = Object.assign({
      u1: 'Make time for family dinner.',
      a1: ['Sure. Tuesday at 6:30 is the one evening you and Sarah are both free, and it has been for four weeks running.', 'Want it as a Time Block every Tuesday?'],
      u2: 'Yes, every Tuesday.',
      a2: ['Done. Family Dinner, Tuesdays 6:30 to 8 PM.', 'Your gym session was in that slot, so I moved it to Thursday at 6, your next open evening.'],
    }, o.say || {});
    const paras = (list) => list.map((t, i) => `<p${i ? ` style="margin-top:${U(10)}"` : ''}>${esc(t)}</p>`).join(''), flat = (list) => list.join(' ');
    // the week, as the hero's (the app's week at three quarters, five days, designed blocks back to back), on an evening
    const K = 0.75, AW = W / K, AH = H / K, TOPY = 9, HEAD = TOPY + 52, HOUR = 80, PITCH = 106, COLW = PITCH - 9, X0 = (AW - (PITCH * 5 - 9)) / 2, T0 = 1020;
    const colX = (i) => X0 + i * PITCH, yIn = (min) => ((min - T0) / 60) * HOUR;
    const DAYS = [['MON', '19'], ['TUE', '20'], ['WED', '21'], ['THU', '22'], ['FRI', '23']];
    /* MATT 11/19, later, of the hero's week (and this is the same persona's): "They should all have time and titles ... the titles are very
       generic ... think about our target persona, Alex Mercer, and the clone". So, as in the hero: an evening from five, each
       day's blocks back to back, none under an hour (so each shows its time over its name), each long enough for its whole name, and the
       names the persona's own (the clone's world for him). The gym session the Assistant moves is his own, Trace SF */
    const PLAN = [   // each day down the clock: the pillar, the name, from, to (minutes of the day). 'new': the event the Assistant made. 'moved': what it moved to make room
      [['life', 'School Pickup', 1020, 1095], ['health', 'Evening Yoga \u2014 Living Room', 1095, 1185], ['work', 'Finish the Exec Memo', 1185, 1305]],
      [['work', 'Output & Approvals', 1020, 1110], ['life', 'Family Dinner', 1110, 1200, 'new'], ['work', 'Read \u2014 Board Materials', 1200, 1290]],
      [['work', 'End of Day \u2014 Approvals', 1020, 1110], ['health', 'Trail Run \u2014 Lands End', 1110, 1185], ['life', 'Bath + Bedtime \u2014 Mia & Theo', 1185, 1275]],
      [['life', 'School Run', 1020, 1080], ['health', 'Trace SF \u2014 Push Day', 1080, 1155, 'moved'], ['life', 'Dinner with the Kids', 1155, 1245]],
      [['work', 'Wrap Up \u2014 Weekly Update', 1020, 1110], ['life', 'Pizza Night with the Kids', 1110, 1215], ['life', 'Reading \u2014 Outlive', 1215, 1305]],
    ];
    const ground = add(lay, 'v5-a', `inset:0;background:${WEEK_GROUND}`);
    const week = add(lay, 'v5-a v5-app', `inset:0;--u:calc(100cqw / ${AW.toFixed(3)});-webkit-mask-image:${WEEK_SIDES},${WEEK_FOOT};mask-image:${WEEK_SIDES},${WEEK_FOOT};-webkit-mask-composite:source-in;mask-composite:intersect`);
    const heads = add(week, 'v5-a', 'inset:0');
    weekTop(heads, DAYS, colX, COLW, TOPY);
    [18, 19, 20, 21, 22].forEach((h) => add(heads, 'v5-a', `left:0;top:${U(Math.round(HEAD + 1 + yIn(h * 60)))};width:100%;height:1px;background-image:linear-gradient(90deg,rgba(113,118,128,.5) ${U(4)},transparent ${U(4)});background-size:${U(8)} 1px`));
    const under = add(week, 'v5-a', `left:0;top:${U(HEAD + 1)};width:100%;bottom:0;overflow:hidden`);   // the grid under the day heads
    const all = [];
    PLAN.forEach((day, i) => day.forEach(([p, title, s, e, tag]) => all.push({ i, p, s, tag, ...appBlock(under, { x: colX(i), y: yIn(s) - 1, w: COLW, h: ((e - s) / 60) * HOUR, p, title, s, e: e % 1440, future: true }) })));
    const first = all.find((b) => b.tag === 'new'), moved = all.find((b) => b.tag === 'moved');
    const blocks = all.filter((b) => b !== first && b !== moved).map((b) => ({ e: b.e, p: b.p, at: Math.max(0, (b.s - T0) / 60) * 0.14 + Math.abs(b.i - 1) * 0.045 + 0.05 }));
    const LAST = Math.max(...blocks.map((b) => b.at)) + 0.3;   // the moved block lands by itself, after the rest
    // where the field ends, in the picture's own px: the new block's box
    const TX = colX(first.i) * K, TY = (HEAD + 1 + yIn(first.s)) * K, TW = COLW * K, TH = (((1200 - 1110) / 60) * HOUR - 2) * K;   // (Family Dinner: 6:30 to 8 PM)
    // the panel (the hero's): the card, the sparkle and ASSISTANT, "Hey Alex / How can I help?", and under its head the conversation
    const CX = 36, CY = 8, CW = 330, CH = 312, FX = CX + 14, FW = CW - 28, FH = 44, FY = CY + CH - 14 - FH, LT = 43, LH = CH - LT - 14 - FH - 10, PAD = 14;
    const card = add(lay, 'v5-a', `left:${U(CX)};top:${U(CY)};width:${U(CW)};height:${U(CH)};border-radius:${U(14)};background:#1c1c1e;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 ${U(18)} ${U(44)} rgba(0,0,0,.55);overflow:hidden;will-change:transform,opacity`);
    const head = add(card, 'v5-a', `left:0;top:0;width:100%;height:${U(42)};border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center`);
    icon(head, IC.sparkle, 15);
    add(head, 'v5-m', `margin-left:${U(7)};font-size:${U(11)};letter-spacing:${U(0.9)};line-height:1;color:${GREY};white-space:nowrap`, 'ASSISTANT');
    const hey = add(card, 'v5-a', `left:0;top:${U(98)};width:100%;text-align:center;font-size:${U(13)};line-height:${U(18)};color:${GREY};white-space:nowrap`, 'Hey Alex');
    const how = add(card, 'v5-a v5-s', `left:0;top:${U(119)};width:100%;text-align:center;font-size:${U(26)};line-height:${U(33)};color:#fff;white-space:nowrap`, 'How can I help?');
    const list = add(card, 'v5-a', `left:0;top:${U(LT)};width:100%;height:${U(LH)};overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 ${U(14)});mask-image:linear-gradient(180deg,transparent 0,#000 ${U(14)})`);
    const track = add(list, 'v5-a', `left:0;top:0;width:100%;padding:${U(15)} ${U(PAD)} 0;display:flex;flex-direction:column;will-change:transform`);
    const TEXT = `font-size:${U(14)};line-height:${U(20)};color:#fff`;   // the conversation at the app's own size, near enough (the app's is 14.5 on 21 in a wider panel)
    const bubble = (text, top) => add(track, '', `align-self:flex-end;max-width:${U(CW - 2 * PAD - 34)};margin-top:${U(top)};border-radius:${U(18)} ${U(3)} ${U(18)} ${U(18)};border:1px solid #4a4a4a;background:linear-gradient(180deg,#2b2b2b,#202020);padding:${U(11)} ${U(16)};${TEXT};will-change:transform,opacity`, esc(text));
    const b1 = bubble(SAY.u1, 0), a1 = add(track, '', `margin-top:${U(16)};${TEXT}`, paras(SAY.a1));
    const b2 = bubble(SAY.u2, 20), a2 = add(track, '', `margin-top:${U(16)};padding-bottom:${U(8)};${TEXT}`, paras(SAY.a2));
    // the field, over the panel (it outlives it)
    const f = field(lay, 13);

    const T = { in: 0.15, type1: 0.5, every: 0.035, read1: 2.2, read2: 1.9 };
    T.send1 = +(T.type1 + SAY.u1.length * T.every + 0.2).toFixed(2);
    T.a1 = +(T.send1 + 0.3).toFixed(2);
    T.type2 = +(T.a1 + 0.3 + T.read1).toFixed(2);
    T.send2 = +(T.type2 + SAY.u2.length * T.every + 0.2).toFixed(2);
    T.a2 = +(T.send2 + 0.45).toFixed(2);
    T.morph = +(T.a2 + 0.3 + T.read2).toFixed(2);
    T.fall = +(T.morph + 0.6).toFixed(2);
    T.moved = +(T.fall + LAST).toFixed(2);
    const DUR = +(T.moved + 0.52 + 0.9 + 0.2).toFixed(2);
    root.dataset.kind = 'tell6';
    root.__T = T;
    root.__parts = { card, week, heads, ground, list, track, field: f.pill, fieldBody: f.body, first: first.e, moved: moved.e, blocks: blocks.map((b) => b.e), msgs: { b1, a1, b2, a2 }, hey, how, say: SAY, K, AW, COLW, X0, PITCH, T0, HEAD };

    function render(t) {
      const inK = OUT(prog(t, T.in, 0.7)), go = INOUT(prog(t, T.morph, 0.45));
      // the panel: up into place, then letting go as the field leaves it
      if (show(card, inK * (1 - go))) card.style.transform = `translateY(${U(14 * (1 - inK))}) scale(${(1 + 0.03 * go).toFixed(4)})`;
      const s1 = OUT(prog(t, T.send1, 0.25));
      show(hey, 1 - s1); show(how, 1 - s1);
      // the first ask and the Assistant's answer
      const up1 = OUT(prog(t, T.send1 + 0.02, 0.28));
      if (show(b1, up1)) b1.style.transform = `translateY(${U(6 * (1 - up1))})`;
      show(a1, prog(t, T.a1, 0.3));
      // the answer to its question; the list follows it up to the top of the view; what the Assistant did
      const up2 = OUT(prog(t, T.send2 + 0.02, 0.28));
      if (show(b2, up2)) b2.style.transform = `translateY(${U(6 * (1 - up2))})`;
      track.style.transform = `translateY(${(-(b2.offsetTop - b1.offsetTop) * GLIDE(prog(t, T.send2 + 0.05, 0.4))).toFixed(2)}px)`;
      show(a2, prog(t, T.a2, 0.3));
      // the field: each ask typed and sent; then it leaves the panel and becomes the new block, as the hero's does
      const n1 = typed(SAY.u1, t, T.type1, T.every), n2 = typed(SAY.u2, t, T.type2, T.every), one = t < T.send1, two = t >= T.type2 && t < T.send2;
      f.say(one ? SAY.u1.slice(0, n1) : two ? SAY.u2.slice(0, n2) : '', t, { typing: (one && t >= T.type1 && n1 < SAY.u1.length) || (two && n2 < SAY.u2.length), live: (t > T.type1 - 0.4 && t < T.send1) || (t > T.type2 - 0.6 && t < T.send2), press: Math.max(press(t, T.send1), press(t, T.send2)) });
      const m = GLIDE(prog(t, T.morph, 0.78)), there = prog(t, T.morph + 0.66, 0.18);
      f.box(mix(FX, TX, m), mix(FY, TY, m) + 14 * (1 - inK), mix(FW, TW, m), mix(FH, TH, m), mix(22, 4 * K, m));
      show(f.pill, inK * (1 - prog(t, T.morph + 0.84, 0.1)));
      show(f.ring, 1 - clamp01(m / 0.55));
      f.body.style.inset = m >= 1 ? '0' : '1px';
      f.body.style.background = mixHex('#141414', TINT.life, clamp01((m - 0.2) / 0.65));
      show(f.inner, 1 - prog(t, T.morph, 0.16));
      // the block itself comes up over the field once it is in its place, and its light opens and fades as a landing's does
      const lit = t < T.morph + 0.78 ? 0 : Math.max(0, 1 - (t - T.morph - 0.78) / 0.9);
      if (show(first.e, there)) first.e.style.boxShadow = lit > 0.01 ? `0 0 ${U(6 + 14 * lit)} ${rgba(PILLAR.life, 0.4 * lit)}` : 'none';
      // the week: its line of light and the days' names, then the blocks, down each day by the clock; last, by itself, the block that was moved
      show(ground, OUT(prog(t, T.morph + 0.3, 0.5)));
      show(heads, OUT(prog(t, T.morph + 0.3, 0.5)));
      blocks.forEach((b) => land(b.e, landing(t, T.fall + b.at), b.p));
      land(moved.e, landing(t, T.moved), moved.p);
    }
    const api = player(root, DUR, render, { rest: reduce.matches ? +(T.morph - 0.02).toFixed(2) : DUR });
    keepFitted(root, f, SAY.u1.length > SAY.u2.length ? SAY.u1 : SAY.u2, () => ((FW - 17 - 44) * root.getBoundingClientRect().width) / W);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => render(api.time));   // the answers' lines are set again once the faces are in
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', `A conversation with the Assistant. Asked: ${SAY.u1} The Assistant: ${flat(SAY.a1)} Answered: ${SAY.u2} The Assistant: ${flat(SAY.a2)} Then the week in the app, Monday to Friday, an evening from five, each day\u2019s Time Blocks back to back: Family Dinner on Tuesday from 6:30 to 8 PM where the Assistant put it, the gym session on Thursday at 6 PM where it was moved to, and round them the school pickups, evening yoga, a trail run, dinner and pizza night with the kids, the day\u2019s last work.`);
    return api;
  };

  // ----------------------------- tell it what matters: the week, which goes to the hours an ask is about and takes its blocks
  /* MATT 11/19, "a new directin" for this section, with an artboard (the headline, a line under it, the sparkle beside
     four buttons, and under them a dashed box): "style this how it's as close as possible to the product and ur current
     styling. the dashed box is the calendar. the buttons literally populate the calendar with the requested click. if the
     user clicks, it's essentially pushing the AI feature to satisfy the request."
     And, of the first build of it (the week in a card, with the hours named down its left): "for this calendar, I really
     think you should do it just like we did with the calendar in the hero". SO IT IS THE HERO'S CALENDAR: the app's week
     at three quarters, Monday to Friday across the whole phone, the line of light across its top, the day heads, the
     dashed hour lines, DESIGNED blocks (the pillar's future tint, radius 4), Monday and Friday fading toward the edges
     and the foot to nothing, on a ground of the page's own colour (nothing of the page's grid shows through it).
     (The four buttons and the sparkle are the page's, index-v5.html.)
     The week is already there, with room in it. An ask does what the Assistant does: the view goes to the hours the
     ask is about (the app's grid moving under its heads), the rest of the week is set back as the app sets back what a
     filter leaves out (to 20%, over 600ms), and the ask's Time Blocks land in the open time as blocks land in the app
     (from 94%, 8px low, their pillar's light opening and fading). A moment later the week comes back whole, the new
     blocks part of it. Asked a second time, an ask is taken off the week again. Four asks, one for each pillar:
       dinners (Life): Family Dinner on three evenings \u00b7 marathon (Health): three runs before breakfast \u00b7
       proposal (Work): three long mornings on it \u00b7 sleep (Sleep): every night's Sleep begins at 10 instead of 11:30
       (the blocks grow upward: bedtime moves).
     What an ask adds stands high in the view, clear of the foot's fade, and mostly on the three whole days.
     v5tell returns { toggle(id), ask(id, { instant }), drop(id), reset(), state(), said(id, on) }; root.__tell is the
     same, root.__parts its pieces */
  /* o (11/19, for the desktop page, index-v7.html: the same week and the same four asks in a wide window): { w, h } the picture's
     box, k the app's scale in it, pitch a day column's step in the app's px. Without it the picture is the phone's, as it was:
     402 by 324, the app at three quarters, a column every 106 */
  FV.v5tell = (root, o = {}) => {
    const W = o.w || 402, H = o.h || 324;
    const lay = stage(root, W, H, 'v5--hero');
    const K = o.k || 0.75, AW = W / K, AH = H / K, TOPY = 9, HEAD = TOPY + 52, HOUR = 80, PITCH = o.pitch || 106, COLW = PITCH - 9, X0 = (AW - (PITCH * 5 - 9)) / 2, VIEW = AH - HEAD - 1, DAYH = 24 * HOUR;
    const colX = (i) => X0 + i * PITCH, yOf = (min) => (min / 60) * HOUR;
    const DAYS = [['MON', '19'], ['TUE', '20'], ['WED', '21'], ['THU', '22'], ['FRI', '23']];
    const ground = add(lay, 'v5-a', `inset:0;background:${WEEK_GROUND}`);
    const week = add(lay, 'v5-a v5-app', `inset:0;--u:calc(100cqw / ${AW.toFixed(3)});-webkit-mask-image:${WEEK_SIDES},${WEEK_FOOT};mask-image:${WEEK_SIDES},${WEEK_FOOT};-webkit-mask-composite:source-in;mask-composite:intersect`);
    const heads = add(week, 'v5-a', 'inset:0');
    weekTop(heads, DAYS, colX, COLW, TOPY);
    // the grid under the heads: the whole day, moved up and down under them (with room past midnight, so that the night can stand high in the view)
    const view = add(week, 'v5-a', `left:0;top:${U(HEAD + 1)};width:100%;bottom:0;overflow:hidden`);
    const day = add(view, 'v5-a', `left:0;top:0;width:100%;height:${U(DAYH + VIEW)};will-change:transform`);
    for (let h = 1; h <= 24; h++) add(day, 'v5-a', `left:0;top:${U(h * HOUR)};width:100%;height:1px;background-image:linear-gradient(90deg,rgba(113,118,128,.5) ${U(4)},transparent ${U(4)});background-size:${U(8)} 1px`);
    const put = (d, s, e, p, title, range) => { const b = appBlock(day, { x: colX(d), y: yOf(s), w: COLW, h: yOf(e - s), p, title, s, e, range, future: true }).e; b.style.transition = 'opacity .6s cubic-bezier(0,0,.58,1)'; return b; };
    // the week as it stands: [day, from, to (minutes of the day), pillar, name]
    const BED = 1410, EARLY = 1320, WAKE = 360, ALL = [0, 1, 2, 3, 4];
    /* MATT 11/19, of the hero's week (and this is the same week): "the blocks you've currently created are not consistent. Some have
       time and titles, some just have titles. They should all have time and titles. What's more, the titles are very generic ...
       think about our target persona, Alex Mercer, and the clone, and what real titles would go in there". So, as in the hero:
       no block is under an hour (the app shows a block's time only from 65px of height), each is long enough for its name to
       stand whole, and the names are the persona's own, from the clone's world for him. And each of the four views begins where
       a block begins or the day is open (six, ten, a quarter past five, a quarter past nine in the evening), so no view opens
       on the wordless foot of a block that began above it, and what an ask adds stands high in the view, clear of the foot's
       fade (the proposal's three mornings are at the view's top, 10 AM to 12 PM, in the time left open for them) */
    const base = ALL.map((d) => put(d, 0, WAKE, 'sleep', 'Sleep', [BED, WAKE]));   // the night before (it ends where the first view begins)
    const D = '\u2014';
    [ [0, 360, 450, 'life', 'Eggs & Toast with the Kids'], [0, 450, 510, 'life', 'School Run'], [0, 510, 600, 'work', `All Hands ${D} Lumen`], [0, 600, 720, 'work', `Deep Work ${D} Enterprise Motion`], [0, 720, 795, 'health', `Trace SF ${D} Push Day`],
      [0, 795, 870, 'life', 'Lunch at Marufuku'], [0, 870, 945, 'work', '1:1 with Jordan'], [0, 945, 1035, 'work', `Output ${D} Inbox & Doc Reviews`], [0, 1035, 1110, 'life', 'School Pickup'], [0, 1200, 1275, 'life', 'Bath + Bedtime'],
      [1, 420, 510, 'life', `Breakfast ${D} Cereal Morning`], [1, 510, 600, 'life', 'Walk + BART to Office'], [1, 720, 810, 'life', `Quick Lunch ${D} Sweetgreen`], [1, 810, 885, 'work', '1:1 with Naomi'], [1, 885, 1035, 'work', `UX Review ${D} Enterprise Console`],
      [1, 1035, 1110, 'health', `Trail Run ${D} Lands End`], [1, 1110, 1200, 'life', 'Theo\u2019s Playdate'], [1, 1200, 1275, 'life', `Reading ${D} Outlive`],
      [2, 360, 450, 'health', `Morning Loop ${D} Pier 7`], [2, 450, 510, 'life', 'School Run'], [2, 510, 600, 'work', `Deep Work ${D} Board Deck`], [2, 720, 795, 'life', 'Lunch with Priya'], [2, 795, 885, 'work', 'Sprint Review & Demos'],
      [2, 885, 1035, 'work', `Project Work ${D} Pricing Model`], [2, 1035, 1110, 'life', 'School Pickup'], [2, 1200, 1275, 'health', 'Evening Yoga'],
      [3, 420, 510, 'life', `Family Breakfast ${D} Pancakes`], [3, 510, 600, 'work', '1:1 with Erik (Coach)'], [3, 720, 810, 'life', 'Quick Walk to Sightglass'], [3, 810, 930, 'work', `Project Work ${D} Q3 Planning`], [3, 930, 1035, 'work', `Design Review ${D} Component Library`],
      [3, 1035, 1110, 'life', 'Returns + Pharmacy'], [3, 1200, 1275, 'life', 'Bath + Bedtime'],
      [4, 450, 510, 'life', 'School Run'], [4, 510, 600, 'work', 'Coffee + Email Triage'], [4, 600, 720, 'work', `Offsite ${D} 2027 Bets Readout`], [4, 720, 810, 'life', `Offsite Lunch ${D} Last Session`], [4, 810, 930, 'work', `Wrap Up ${D} Weekly Update`],
      [4, 930, 1035, 'work', 'Output & Approvals'], [4, 1035, 1110, 'life', 'School Pickup'], [4, 1110, 1275, 'life', 'Date Night at Rich Table'],
    ].forEach((b) => base.push(put(...b)));
    const late = ALL.map((d) => put(d, BED, 1440, 'sleep', 'Sleep', [BED, WAKE]));   // each night's Sleep as it stands, from 11:30
    base.push(...late);
    // what each ask adds: where the view goes (the minute at its top), its blocks, and what to say of them
    const ASKS = {
      dinners: { p: 'life', at: 1035, list: [[0, 1110, 1200], [2, 1110, 1200], [3, 1110, 1200]], title: 'Family Dinner', say: 'Family Dinner on Monday, Wednesday and Thursday, 6:30 to 8 PM' },
      marathon: { p: 'health', at: 360, list: [[1, 360, 420, 'Easy Run'], [3, 360, 420, 'Intervals'], [4, 360, 450, 'Long Run']], say: 'an easy run on Tuesday and intervals on Thursday, 6 to 7 AM, and a long run on Friday, 6 to 7:30 AM' },
      proposal: { p: 'work', at: 600, list: [[1, 600, 720], [2, 600, 720], [3, 600, 720]], title: 'Q3 Proposal', say: 'Q3 Proposal on Tuesday, Wednesday and Thursday, 10 AM to 12 PM' },
      sleep: { p: 'sleep', at: 1275, grow: true, list: ALL.map((d) => [d, EARLY, 1440]), title: 'Sleep', range: [EARLY, WAKE], say: 'every night\u2019s Sleep from 10 PM instead of 11:30 PM' },
    };
    const IDS = Object.keys(ASKS);
    IDS.forEach((id) => { const a = ASKS[id]; a.els = a.list.map(([d, s, e, title]) => { const b = put(d, s, e, a.p, title || a.title, a.range); show(b, 0); return b; }); });
    const START = ASKS.marathon.at;
    const st = { cur: null, on: new Set(), at: START, run: 0, timers: [] };
    const owner = (e) => IDS.find((id) => ASKS[id].els.includes(e));
    const standing = () => [...base, ...IDS.filter((id) => st.on.has(id)).flatMap((id) => ASKS[id].els)];   // every block that is on the week now
    const later = (ms, f) => { const run = st.run; st.timers.push(setTimeout(() => { if (run === st.run) f(); }, ms)); };
    const fresh = () => { st.run++; st.timers.forEach(clearTimeout); st.timers = []; };
    const go = (min, ms) => { st.at = min; day.style.transition = ms ? `transform ${ms}ms cubic-bezier(.55,0,.3,1)` : 'none'; day.style.transform = `translateY(${U(-yOf(min))})`; };
    const still = (e) => { e.getAnimations().forEach((a) => a.cancel()); };
    const snap = (e, o) => { const t = e.style.transition; e.style.transition = 'none'; show(e, o); void e.offsetWidth; e.style.transition = t; };
    const nights = () => { const grown = st.on.has('sleep'); late.forEach((e) => { e.style.visibility = grown ? 'hidden' : 'visible'; }); };
    // everything is put where it belongs: what an earlier ask left half done is finished
    const settle = (dim) => { [...base, ...IDS.flatMap((id) => ASKS[id].els)].forEach((e) => { still(e); const k = owner(e); snap(e, k && !st.on.has(k) ? 0 : dim && dim(e) ? 0.2 : 1); }); nights(); };
    const describe = () => {
      const on = IDS.filter((id) => st.on.has(id));
      root.setAttribute('aria-label', 'A week in the app, Monday to Friday, with its Time Blocks: family breakfasts and the school run, deep work and the day\u2019s meetings, lunch, a workout, the school pickup, evenings at home and each night\u2019s sleep.' + (on.length ? ` Added by the Assistant: ${on.map((id) => ASKS[id].say).join('; ')}.` : ' There is open time in it.'));
    };
    // a block lands as one does in the app (appearLoop), its pillar's light opening and fading after it
    const landIn = (e, p, delay) => {
      snap(e, 1);
      e.animate([{ opacity: 0, transform: `translateY(${U(8)}) scale(.94)` }, { opacity: 1, offset: 0.3 }, { opacity: 1, transform: 'none' }], { duration: 520, delay, easing: 'cubic-bezier(0,0,.58,1)', fill: 'backwards' });
      e.animate([{ boxShadow: `0 0 0 ${rgba(PILLAR[p], 0)}` }, { boxShadow: `0 0 ${U(20)} ${rgba(PILLAR[p], 0.42)}`, offset: 0.36 }, { boxShadow: `0 0 ${U(6)} ${rgba(PILLAR[p], 0)}` }], { duration: 1420, delay, easing: 'linear' });
    };
    // a night's Sleep grows up from where it began: the block's top goes from 11:30 to 10
    const SHORT = `inset(${U(yOf(BED - EARLY))} 0 0 0 round ${U(4)})`, FULL = `inset(0 round ${U(4)})`;
    const growIn = (e, i, delay) => {
      snap(e, 1); late[i].style.visibility = 'hidden';
      e.animate([{ clipPath: SHORT }, { clipPath: FULL }], { duration: 620, delay, easing: 'cubic-bezier(.55,0,.3,1)', fill: 'backwards' });
      e.animate([{ boxShadow: `0 0 0 ${rgba(PILLAR.sleep, 0)}` }, { boxShadow: `0 0 ${U(20)} ${rgba(PILLAR.sleep, 0.42)}`, offset: 0.4 }, { boxShadow: `0 0 ${U(6)} ${rgba(PILLAR.sleep, 0)}` }], { duration: 1500, delay, easing: 'linear' });
    };
    const TRAVEL = 900, EVERY = 110, HOLD = 3200, NEAR = 260;
    // an ask is made: the view goes to its hours, the rest of the week is set back, its blocks land; then the week is whole again
    function ask(id, o = {}) {
      const a = ASKS[id];
      if (!a) return false;
      const instant = !!o.instant || reduce.matches, far = Math.abs(a.at - st.at) > 1;
      fresh(); st.on.add(id); st.cur = id; describe();
      if (instant) { go(a.at, 0); settle(); return true; }
      const mine = new Set(a.els);
      settle((e) => !mine.has(e) && e.style.opacity === '0.200');   // what was set back stays so; what was whole is brought down below
      a.els.forEach((e) => snap(e, 0));
      if (a.grow) late.forEach((e) => { e.style.visibility = 'visible'; });
      go(a.at, far ? TRAVEL : 0);
      standing().forEach((e) => { if (!mine.has(e)) show(e, 0.2); });
      const at = far ? TRAVEL - 120 : NEAR;
      later(at, () => a.els.forEach((e, i) => (a.grow ? growIn(e, i, i * EVERY) : landIn(e, a.p, i * EVERY))));
      later(at + a.els.length * EVERY + 520 + HOLD, () => standing().forEach((e) => show(e, 1)));
      return true;
    }
    // an ask is taken back: the view goes to its hours and its blocks leave the week (a night's Sleep goes back to 11:30)
    function drop(id, o = {}) {
      const a = ASKS[id];
      if (!a || !st.on.has(id)) return false;
      const instant = !!o.instant || reduce.matches, far = Math.abs(a.at - st.at) > 1;
      fresh(); st.on.delete(id); if (st.cur === id) st.cur = null; describe();
      if (instant) { go(a.at, 0); settle(); return true; }
      settle(); a.els.forEach((e) => snap(e, 1));
      if (a.grow) late.forEach((e) => { e.style.visibility = 'hidden'; });
      go(a.at, far ? TRAVEL : 0);
      later(far ? TRAVEL - 120 : 60, () => a.els.forEach((e, i) => {
        if (a.grow) e.animate([{ clipPath: FULL }, { clipPath: SHORT }], { duration: 420, delay: i * 60, easing: 'cubic-bezier(.55,0,.3,1)', fill: 'forwards' });
        else e.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.96)' }], { duration: 300, delay: i * 60, easing: 'cubic-bezier(.42,0,1,1)', fill: 'forwards' });
      }));
      later((far ? TRAVEL - 120 : 60) + a.els.length * 60 + 440, () => settle());
      return true;
    }
    const toggle = (id, o) => (st.on.has(id) ? (drop(id, o), false) : ask(id, o));
    function reset() { fresh(); st.cur = null; st.on.clear(); go(START, 0); settle(); describe(); }
    reset();
    const api = { toggle, ask, drop, reset, state: () => ({ cur: st.cur, on: IDS.filter((id) => st.on.has(id)), at: st.at }), ids: IDS,
      said: (id, on = true) => (ASKS[id] ? (on ? `The Assistant added ${ASKS[id].say}.` : `Taken off the week: ${ASKS[id].say}.`) : '') };
    root.dataset.kind = 'tell';
    root.setAttribute('role', 'img');
    root.__tell = api;
    root.__parts = { week, heads, ground, view, day, base, late, asks: Object.fromEntries(IDS.map((id) => [id, ASKS[id].els])), wins: Object.fromEntries(IDS.map((id) => [id, ASKS[id].at])), K, X0, PITCH, COLW, VIEW, START };
    return api;
  };

  // ----------------------------- "It learns how you live": the six cards
  /* MATT 11/18, of the cards as first matched to the app (a day's blocks 10px inside the card, a fourth running out under
     its foot, free time left between two of them): "I want it to be "full bleed" and the events should line up with no gaps
     between them. Also, they should appear one, two three, top middle, bottom to give the card some intrigue." So a card
     of blocks is THREE of them, the top, the middle and the bottom, filling the card to its edges, back to back (only
     the app's 2px seam between them), and they come in one, two, three.
     A card's day runs four hours down the card, so an hour is 77px there (the app's is 80).

     WHICH APP. MATT 11/19, as the feel and think cards were being built on the clone's EnergyEditor and ReflectEditor:
     "wait, i think you're looking at a dated clone...". He was right. On this Mac the clone opens in the app's OLD
     layout (v1.81) unless its address says ?compact=1 (src/lib/metrics.ts: COMPACT is on by default only on the published
     link), and those two editors are the old ones. Everything below is from the clone AS LIVE v1.83 DRAWS IT
     (the clone on this machine, with compact=1): a block's view is overlays/detail/ViewMode2, a past block is rated with its
     knob's quick rater (QuickRater), a reflection is written in the view itself (ViewMode2's InlineEditor and
     EditorToolbar), and Streams is painted by screens/streams/paint2. The week's blocks and the Layers' tiles are the
     same in both layouts. ALWAYS add compact=1 when rendering the clone for reference */
  const CARD = 308, HR = 77, BEAT = [0.1, 0.55, 1.0];
  const BLEED = 2;   // how far the first block's ground runs up past the card's top and the last one's down past its foot (the card cuts it off at its edge)
  const rows3 = (mins) => { let y = 0; return mins.map((m, i) => { const r = { x: 0, w: CARD, y, h: (m / 60) * HR, up: i ? 0 : BLEED, down: i === mins.length - 1 ? BLEED : 0 }; y += r.h; return r; }); };
  // one weekday morning stands in three cards, as the app's Layers show one morning three ways (work, feel, think)
  const MORNING = [
    { title: 'Design Review', s: 510, e: 570, p: 'work', energy: 6.6, badges: [IC.people] },
    { title: 'Strategy Sync', s: 570, e: 660, p: 'work', energy: 8.7, badges: [IC.reflection, IC.place], place: 'Lumen HQ', acts: ['Meetings'], hours: 'H///341217', say: 'We landed on one plan in ten minutes. The easiest sync all quarter.' },
    { title: 'Deep Work', s: 660, e: 750, p: 'work', energy: 9.1, badges: [IC.reflection, IC.place], cover: 'cover-laptop.jpg', say: 'Clear head. The best deep work of the week came right after the run.' },
  ];
  const MORNING_ROWS = rows3(MORNING.map((b) => b.e - b.s));
  const DAY = 'Tuesday, Oct 20';
  const pic = (parent, file, css) => { const im = document.createElement('img'); im.alt = ''; im.src = BASE + file; im.setAttribute('style', `position:absolute;${css || ''}`); parent.appendChild(im); return im; };
  // a tile coming in under the script's clock, as a block lands
  const landed = (e, st) => { if (show(e, st ? st.o : 0)) e.style.transform = `translateY(${U(st.dy)}) scale(${st.s.toFixed(4)})`; };
  // Skia blends a gradient's colours without their strength multiplied in, a browser with it; where both change between
  // two stops the two differ, so Skia's curve is sampled into close stops (the clone's skiaGradientStops). stops: [[r, g, b, a], at]
  const skia = (stops, n = 24) => {
    const first = stops[0], last = stops[stops.length - 1], out = [], css = (c) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${(+c[3]).toFixed(3)})`;
    const at = (t) => { if (t <= first[1]) return first[0]; if (t >= last[1]) return last[0]; let i = 0; while (i < stops.length - 2 && t > stops[i + 1][1]) i++; const a = stops[i], b = stops[i + 1], u = (t - a[1]) / (b[1] - a[1] || 1); return a[0].map((v, k) => v + (b[0][k] - v) * u); };
    if (first[1] > 0) out.push(`${css(first[0])} 0%`);
    for (let k = 0; k <= n; k++) { const t = first[1] + ((last[1] - first[1]) * k) / n; out.push(`${css(at(t))} ${(t * 100).toFixed(2)}%`); }
    return out.join(',');
  };
  // text measured as the app's layout measures it, in the app's px
  const ruler = document.createElement('canvas').getContext('2d');
  const widthOf = (text, size, family) => { ruler.font = `${size}px ${family}`; return ruler.measureText(text).width; };
  const eLabel = (v) => (v <= 0 ? '0' : v >= 10 ? '10' : (Math.round(v * 10) / 10).toFixed(1));   // a reading as the app writes it (0 to 10)

  /* A TIME BLOCK'S VIEW as live v1.83 draws it, with its knob's quick rater and its reflection editor.
     The app's panel is 720 wide and as tall as its window allows, 720 at most. Here it is PV by PV of the app's px: the
     panel of a short window, brought in to the card's width, every part at the app's own measure and in the app's own
     place (the title 200 down, the row of three buttons 32 over the foot, the rater's dial standing 58 over the foot, its
     light a third of the way down from 104), and the card shows the whole of it at CARD / PV. Its top row is the app's:
     CLOSE, the hours lived, more, EDIT. No frame is drawn: the card's own edge is the panel's.
     b: { title, s, e, p, cover, place, acts, hours }. o.editor: the block is being reflected on (the app slides the
     three buttons away while it is). Returns what the two scenes drive */
  const PV = 520, PS = CARD / PV;
  const reflSize = (len) => 40 + (24 - 40) * clamp01(len / 250);   // a reflection's type by its length (the app's A.dzr)
  // MATT 11/19, of the think card: "even if true to the product, this reflection text that types feels big. Can you take only it
  // down in scale by about 20%?" Only the words being written: their label, the hint and USE VOICE keep the app's own sizes
  const TYPED = 0.8;
  function blockView(lay, b, o = {}) {
    const W = PV, H = PV, X = 40, CW = W - 2 * X, cx = W / 2, col = PILLAR[b.p], c3 = rgb(col);
    const hair = (n = 1) => `max(.75px,${U(n)})`;
    const panel = add(lay, 'v5-a v5-app', `inset:0;--u:calc(100cqw / ${PV});overflow:hidden;will-change:clip-path,opacity`);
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
    const face = add(knob, 'v5-a', 'inset:0;border-radius:50%;overflow:hidden');
    add(face, 'v5-a', `left:${U(-24)};top:${U(-20)};width:${U(112)};height:${U(112)};border-radius:50%;background:rgba(0,0,0,.25);filter:blur(${U(14.36)})`);
    add(face, 'v5-a', `inset:0;border-radius:50%;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 ${hair()} #a4a7ae`);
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
        const size = reflSize(text.trim().length) * TYPED, lh = size * 1.4, ls = text ? wrap(text, size) : [];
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

  /* A PIECE OF STREAMS as live v1.83 paints it (the clone's screens/streams: Timeline, paint2, paint). A 28px head with
     the hours; under it the day's blocks as bars 3px apart, their pillar at 45%, each name turned up its bar; a faint
     dash down every hour; black coming up over the lower third. The readings, the night's stages and the energy
     readings share one band, from 30% of the way down to 8 over the foot. A reading is a 2px line over a 6px one at a
     fifth, each across the whole band between its own lowest and highest. A night: its stretch of a block at 26% under
     a 2px strip of the block's colour, a dashed guide at each of four levels (awake, REM, light, deep), a 12px bar for
     each stage on its level (awake as an outline), 1px joins between levels. A rated block: a 2px line across it at
     its reading and a dot at its middle, in the pillar brought halfway to white.
     c = { from, to (hours; past 24 is the next morning), ticks (the hours named),
     bars: [{ s, e, p, title, energy }], lines: [{ k, pts: [[hour, 0..1]] }], night: { a, b, stages: [[stage, from, to]] } } */
  const STAGE = { awake: 'hsl(133.33 2.63% 90%)', rem: 'hsl(133.33 4.74% 84%)', light: 'hsl(133.33 5.26% 66%)', deep: 'hsl(133.33 9.32% 44%)' }, LEVELS = ['awake', 'rem', 'light', 'deep'];
  let streamsN = 0;
  function streams(lay, c) {
    const W = c.W || CARD, H = c.H || CARD, HEAD = 28, BODY = H - HEAD, id = `v5s${++streamsN}`;
    const x = (h) => ((h - c.from) / (c.to - c.from)) * W;
    const top = BODY * 0.3, bottom = BODY - 8, yv = (v) => bottom - clamp01(v) * (bottom - top);
    const L = add(lay, 'v5-a v5-app', 'inset:0;overflow:hidden;background:#000'), hair1 = `max(.75px,${U(1)})`;
    // the head: every hour a hairline over its last 5px, the named ones 3px after their hairline
    for (let h = Math.ceil(c.from); h <= c.to; h++) add(L, 'v5-a v5-in', `left:${U(x(h))};top:${U(HEAD - 5)};width:max(.5px,${U(0.5)});height:${U(5)};background:rgba(255,255,255,.15)`);
    c.ticks.forEach((h) => { const k = clockOf((h % 24) * 60); add(L, 'v5-a v5-m v5-in', `left:${U(x(h) + 3)};top:${U(7)};font-size:${U(9)};letter-spacing:${U(0.8)};line-height:${U(13.5)};color:${GREY};white-space:pre`, `${k.t} ${k.ap}`); });
    const body = add(L, 'v5-a', `left:0;top:${U(HEAD)};width:100%;height:${U(BODY + BLEED)};overflow:hidden`);
    const n = c.night, na = n ? x(n.a) : 0, nb = n ? x(n.b) : 0;
    /* The names up the bars are in the app's bold (the clone: Roobert 600, its Roobert-Bold). MATT 11/19, of them: "this text treatment
       looks weird -- what's up with it?" The page had no bold of its type, so the browser made one by thickening the medium's
       outlines, which showed as a second edge round every letter. The page declares the real bold now (fonts/RoobertTRIAL-Bold.otf
       at 600), and .v5 lets no weight be faked (font-synthesis:none) */
    c.bars.forEach((b, i) => {
      const l = x(b.s) <= 0 ? x(b.s) : x(b.s) + 1.5, r = x(b.e) - 1.5, a = n ? Math.max(l, na) : 0, z = n ? Math.min(r, nb) : 0, d = `--d:${(0.05 + i * 0.09).toFixed(2)}s`;
      const bar = add(body, 'v5-a v5-in', `left:${U(l)};top:${U(1.5)};width:${U(r - l)};height:${U(BODY - 1.5 + BLEED)};overflow:hidden;${d}`);   // MATT 11/19: "this streams bottom is not making it to the bottom of the card": the app stops a bar 1.5 short of the foot; here its ground runs to the card's foot and past it
      bar.dataset.bar = b.p;
      if (z > a) {   // the stretch a night covers
        if (a > l) add(bar, 'v5-a', `left:0;top:0;width:${U(a - l)};height:100%;background:${rgba(PILLAR[b.p], 0.45)}`);
        add(bar, 'v5-a', `left:${U(a - l)};top:0;width:${U(z - a)};height:100%;background:${rgba(PILLAR[b.p], 0.26)};border-top:${U(2)} solid ${PILLAR[b.p]}`).dataset.night = '';
        if (r > z) add(bar, 'v5-a', `left:${U(z - l)};top:0;width:${U(r - z)};height:100%;background:${rgba(PILLAR[b.p], 0.45)}`);
      } else bar.style.background = rgba(PILLAR[b.p], 0.45);
      if (r - l - 8 >= 10) add(bar, 'v5-a', `left:${U(Math.max(4, 4 - l))};top:${U(8)};transform-origin:0 0;transform:rotate(-90deg) translateX(-100%);font-weight:600;font-size:${U(12)};line-height:${U(18)};white-space:pre;color:rgba(255,255,255,.8)`, esc(b.title));
    });
    for (let h = Math.ceil(c.from); h <= c.to; h++) add(body, 'v5-a v5-in', `left:${U(x(h))};top:0;width:max(.5px,${U(0.5)});height:100%;background-image:linear-gradient(180deg,rgba(255,255,255,.1) 50%,transparent 50%);background-size:100% ${U(8)}`);
    add(body, 'v5-a', `left:0;top:${U((BODY * 2) / 3)};width:100%;height:${U(BODY / 3)};background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.6))`);
    if (n) {   // the night's stages
      const f = (bottom - top) / 4, e = Math.min(12, f / 2), d = e / 2, y = (i) => top + f * (i + 0.5), lv = (s) => LEVELS.indexOf(s);
      /* MATT 11/19, of the sleep card: "I'm not sure if the product has animation for this. If it does, animate it the way the product does.
         If it doesn't, implement a simple animation fr the sleep graph." The app has none for it (in Streams it moves a dot under the
         pointer and fades a reading in 120ms when it is switched on; the stages are simply there). So, simply: the four levels' guides
         come in as the bars do, and the stages are drawn through the night from its first minute to its last (uncovered left to right,
         1.7s, the pace and curve of the heart's line on the move card) */
      const G = add(body, 'v5-a v5-in', 'inset:0;--d:.35s');
      const N = add(body, 'v5-a v5-wipe', `inset:0;--d:.55s;--t:1.7s;--from:${(100 - ((na - 4) / W) * 100).toFixed(2)}%;--to:${(100 - ((nb + 4) / W) * 100).toFixed(2)}%`);
      N.dataset.stages = '';
      for (let i = 0; i < 4; i++) add(G, 'v5-a', `left:${U(na)};top:${U(Math.round(y(i)))};width:${U(nb - na)};height:${hair1};background-image:linear-gradient(90deg,rgba(255,255,255,.1) 50%,transparent 50%);background-size:${U(8)} 100%`);
      const edge = (s) => { const m = (x(s[1]) + x(s[2])) / 2, r = Math.max(2, (x(s[2]) - x(s[1])) / 2); return [m - r, m + r]; };
      n.stages.forEach((p, k) => {
        const q = n.stages[k + 1];
        if (!q || Math.abs(p[2] - q[1]) > 1e-9 || p[0] === q[0]) return;
        const at = Math.floor(p[2] - p[1] <= q[2] - q[1] ? edge(p)[1] : edge(q)[0]), hi = Math.min(lv(p[0]), lv(q[0])), lo = Math.max(lv(p[0]), lv(q[0]));
        add(N, 'v5-a', `left:${U(at)};top:${U(y(hi) + d)};width:${hair1};height:${U(y(lo) - y(hi) - e)};background:linear-gradient(180deg,${STAGE[LEVELS[hi]]},${STAGE[LEVELS[lo]]})`);
      });
      n.stages.forEach((s) => {
        const [l, r] = edge(s), i = lv(s[0]);
        add(N, 'v5-a', `left:${U(l)};top:${U(y(i) - d)};width:${U(r - l)};height:${U(e)};` + (s[0] === 'awake' ? `background:hsl(133.33 2.63% 90% / .14);box-shadow:inset 0 0 0 ${U(1.25)} ${STAGE.awake}` : `background:${STAGE[s[0]]}`)).dataset.stage = s[0];
      });
    }
    // the energy readings' lines, the readings, then the dots
    const path = (pts) => pts.map(([h, v], i) => `${i ? 'L' : 'M'}${x(h).toFixed(1)} ${yv(v).toFixed(1)}`).join('');
    let g = `<defs><clipPath id="${id}"><rect x="-4" y="${(top - 4).toFixed(1)}" width="${W + 8}" height="${(bottom - top + 8).toFixed(1)}"/></clipPath></defs>`;
    const rated = c.bars.filter((b) => b.energy != null).map((b, i) => ({ b, p: Math.pow(b.energy / 10, 2.2), col: mixHex(PILLAR[b.p], '#ffffff', 0.5), y: yv(b.energy / 10), d: (0.9 + i * 0.14).toFixed(2) }));
    rated.forEach((r) => { g += `<line class="v5-in" x1="${x(r.b.s).toFixed(1)}" x2="${x(r.b.e).toFixed(1)}" y1="${r.y.toFixed(1)}" y2="${r.y.toFixed(1)}" stroke="${r.col}" stroke-opacity="${(0.45 + 0.45 * r.p).toFixed(2)}" stroke-width="2" style="--d:${r.d}s"/>`; });
    const order = [...c.lines.filter((l) => l.k !== 'hr'), ...c.lines.filter((l) => l.k === 'hr')];   // the heart's line is painted last, over the others
    g += `<g clip-path="url(#${id})">` + order.map((ln, i) => {
      const dd = path(ln.pts), a = `fill="none" stroke="${STREAM[ln.k]}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="v5-draw" style="--d:${(0.5 + i * 0.22).toFixed(2)}s;--t:1.6s"`;
      return `<path d="${dd}" stroke-width="6" stroke-opacity=".2" ${a}/><path d="${dd}" stroke-width="2" ${a}/>`;
    }).join('') + '</g>';
    add(body, 'v5-a', 'inset:0', `<svg viewBox="0 0 ${W} ${BODY}" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">${g}</svg>`);
    rated.forEach((r) => {   // the dot (A.b4Q): its glow, a ring of black 40%, the colour, a white middle
      const cxx = (x(r.b.s) + x(r.b.e)) / 2, dot = add(body, 'v5-a v5-pop', `left:${U(cxx)};top:${U(r.y)};width:0;height:0;--d:${r.d}s`);
      const disc = (rad, css) => add(dot, 'v5-a', `left:${U(-rad)};top:${U(-rad)};width:${U(rad * 2)};height:${U(rad * 2)};border-radius:50%;${css}`);
      disc(8 + 12 * r.p, `background:${r.col};opacity:${(0.2 + 0.5 * r.p).toFixed(2)};filter:blur(${U(3 + 8 * r.p)})`);
      disc(9, 'background:rgba(0,0,0,.4)'); disc(7, `background:${r.col}`); disc(2.5, 'background:#fff');
    });
    L.__geo = { x, yv, HEAD, BODY, body };   // for what is laid over it (See your time's read-out)
    return L;
  }
  // a reading through the hours: from a few marks, with the small unevenness a wearable's line has
  /* MATT 11/19, of the two Streams cards: "these data lines stop just shy of the right side f this card -- they should
     continue through edge to create visual that they keep going." A line used to end on its last whole step, which fell
     short of the last mark (the card's right edge) by up to a step. It now has a step before the first mark and runs on
     past the last one, so it goes through both edges and the card cuts it; the steps between are the ones it had */
  function reading(marks, step, rough, seed) {
    const out = [], first = marks[0][0], last = marks[marks.length - 1][0];
    const at = (h, n) => {
      let i = 0; while (i < marks.length - 2 && h > marks[i + 1][0]) i++;
      const a = marks[i], b = marks[i + 1], p = clamp01((h - a[0]) / (b[0] - a[0])), s = p * p * (3 - 2 * p);
      return [+h.toFixed(3), clamp01(a[1] + (b[1] - a[1]) * s + rough * (Math.sin(n * 2.1 + seed) * 0.6 + Math.sin(n * 0.83 + seed * 1.7) * 0.4))];
    };
    let h = first, n = 0;
    for (; h <= last + 1e-6; h += step, n++) out.push(at(h, n));
    out.unshift(at(first - step, -1));
    for (let k = 0; k < 2; k++, h += step, n++) out.push(at(h, n));
    return out;
  }
  // a night's stages from their lengths in minutes, one after another from its start (hours)
  const night = (a, list) => { let h = a; const stages = list.map(([s, m]) => { const from = h; h = +(h + m / 60).toFixed(4); return [s, from, h]; }); return { a, b: h, stages }; };
  const CARDS = {
    // live: a lived Saturday on the "all" layer, as the app shows time once it has been lived: its photos, who was there, where, how it felt
    live(lay) {
      const L = add(lay, 'v5-a v5-app', 'inset:0'), R = rows3([60, 105, 75]);
      appBlock(L, { ...R[0], s: 540, e: 600, p: 'life', title: 'Farmers Market', energy: 8.2, badges: [IC.people, IC.place], turn: 1.3, cls: 'v5-land', d: BEAT[0] });
      appBlock(L, { ...R[1], s: 600, e: 705, p: 'health', title: 'Trail Run with Dana', energy: 9.4, badges: [IC.reflection, IC.people, IC.place], cover: `${BASE}cover-trail.jpg`, turn: 4.1, cls: 'v5-land', d: BEAT[1] });
      appBlock(L, { ...R[2], s: 705, e: 780, p: 'life', title: 'Lunch at Lupa', energy: 8.7, badges: [IC.people, IC.place], cover: `${BASE}cover-table.jpg`, turn: 2.2, cls: 'v5-land', d: BEAT[2] });
      return { label: 'A lived Saturday as the app shows it, three Time Blocks back to back: the farmers market from 9 to 10 AM, rated 8.2; a trail run with Dana until 11:45 with its photo, a reflection, who was there and where, rated 9.4; lunch at Lupa with its photo, rated 8.7.' };
    },
    /* sleep and move. A review note of 11/19 (its words are in the homepage README, round 9) asked for one thing on each
       of these two. (They had three readings each, heart rate, heart rate variability and
       breathing, with an energy reading on every block, and move had the end of the night's stages too.) So:
       sleep = the night alone: the Sleep block with its stages, and nothing drawn across it;
       move = ONE line, the heart's, climbing through the run and coming down after. No energy readings on either (those
       are lines too; the feel card is where energy is shown). Both are still Streams as the app paints it, with the
       other streams switched off in its panel. */
    // sleep: a night in Streams, its stages across the Sleep block
    sleep(lay) {
      streams(lay, { from: 20.9, to: 31.5, ticks: [22, 24, 26, 28, 30],
        night: night(22.5, [['awake', 7], ['light', 26], ['deep', 44], ['light', 24], ['rem', 19], ['light', 38], ['deep', 36], ['light', 30], ['rem', 27], ['awake', 6], ['light', 42], ['deep', 22], ['light', 31], ['rem', 33], ['light', 34], ['rem', 29], ['light', 26], ['awake', 6]]),
        bars: [{ s: 20.5, e: 22.25, p: 'life', title: 'Wind Down' }, { s: 22.5, e: 30.5, p: 'sleep', title: 'Sleep' }, { s: 30.5, e: 32, p: 'health', title: 'Morning Run' }],
        lines: [] });
      return { label: 'A night in Streams: the Sleep block from 10:30 PM to 6:30 AM with its stages of awake, REM, light and deep sleep.' };
    },
    // work: a weekday morning on the "all" layer
    work(lay) {
      const L = add(lay, 'v5-a v5-app', 'inset:0');
      MORNING.forEach((b, i) => appBlock(L, { ...MORNING_ROWS[i], s: b.s, e: b.e, p: b.p, title: b.title, energy: b.energy, badges: b.badges, cover: b.cover ? BASE + b.cover : null, turn: 0.9 + i * 1.7, cls: 'v5-land', d: BEAT[i] }));
      return { label: 'A lived weekday morning as the app shows it, three Time Blocks back to back: a design review from 8:30 to 9:30 AM, rated 6.6; a strategy sync until 11, rated 8.7; deep work until 12:30 PM with its photo, rated 9.1.' };
    },
    // move: a morning run in Streams, the heart's line climbing through it (one line: see the note over sleep)
    move(lay) {
      streams(lay, { from: 5.4, to: 10.3, ticks: [6, 7, 8, 9],
        bars: [{ s: 4, e: 6.25, p: 'sleep', title: 'Sleep' }, { s: 6.5, e: 7.5, p: 'health', title: 'Morning Run' }, { s: 7.75, e: 8.5, p: 'life', title: 'Family Breakfast' }, { s: 9, e: 11, p: 'work', title: 'Deep Work' }],
        lines: [
          { k: 'hr', pts: reading([[5.4, 0.06], [6.3, 0.14], [6.75, 0.72], [7.2, 0.96], [7.5, 0.86], [7.9, 0.36], [8.6, 0.24], [10.3, 0.3]], 0.1, 0.03, 5.1) },
        ] });
      return { label: 'A morning in Streams: the run from 6:30 to 7:30 AM with the heart\u2019s line across the morning. Heart rate climbs through the run and comes down after.' };
    },
    /* feel. MATT 11/18: "this one should be rating of a time block (you know how to show this from clone), then it should
       contract into where it sits now (also full bleed, no gaps)". The middle block of the morning is open in its view,
       not yet rated (the knob holds the open bolt). The knob is pressed: the quick rater comes up over the view, and
       the value is drawn from 5.0 up to 8.7, the ruler sliding under the needle and the light growing. Let go, the
       rater fades and the knob holds 8.7. Then the view draws in to that block's place in the morning on the Energy
       layer, and the tiles over and under it come in: one, two, three */
    feel(lay) {
      const R = MORNING_ROWS, E = 1, b = MORNING[E], L = add(lay, 'v5-a v5-app', 'inset:0');
      const tiles = MORNING.map((m, i) => energyTile(L, { ...R[i], title: m.title, energy: m.energy }));
      const V = blockView(lay, b, { rater: true });
      const TO = b.energy, T = { press: 0.9, drag: 1.1, rated: 2.4, release: 2.65, draw: 3.3 }, DUR = T.draw + 1.75;
      function render(t) {
        const open = t >= T.press, away = prog(t, T.release, 0.3), v = open ? mix(5, TO, INOUT(prog(t, T.drag, T.rated - T.drag))) : 5;
        V.setKnob(t >= T.release ? TO : null);
        V.rate(v / 10, open ? 1 - away : 0, open ? 6 * prog(t, T.press, 0.3) * (1 - away) : 0);
        V.draw(GLIDE(prog(t, T.draw, 0.7)), R[E], 1 - prog(t, T.draw, 0.24), 1 - prog(t, T.draw + 0.38, 0.34));
        show(tiles[E], prog(t, T.draw + 0.3, 0.3));
        landed(tiles[0], landing(t, T.draw + 0.02));
        landed(tiles[2], landing(t, T.draw + 0.74));
      }
      return { dur: DUR, render, T, parts: { ...V.el, tiles }, label: `Rating a Time Block as the app has it: the strategy sync, open in its view, is rated with its energy knob, the light growing as the reading is drawn up to ${TO}. Then the morning on the app\u2019s Energy layer, each Time Block lit by how it felt: the design review 6.6, the strategy sync 8.7, deep work 9.1.` };
    },
    /* think. MATT 11/18: "And the reflection, same thing. write it in a time block (from clone inspo), then contract into
       where it is". And 11/19, of it drawing in to the BOTTOM tile: "the card that you contract into looks like it should
       be the center one but it's the bottom one -- it's visually confusing. fix." So it is the MIDDLE block of the
       morning, the one feel rates: open in its view with its reflection being written ("Start typing or" and USE VOICE,
       then the words, in Season Mix at the size their number gives, the view moving up under its top row as the lines
       are added, Done turning white). Done is pressed, and the view draws in to that block's place, the middle of the
       morning on the Reflections layer, where the words stand as the layer sets them, as the tile over it comes in and
       then the one under it: one, two, three */
    think(lay) {
      const R = MORNING_ROWS, E = 1, b = MORNING[E], L = add(lay, 'v5-a v5-app', 'inset:0');
      const tiles = MORNING.map((m, i) => (m.say ? reflectionTile : darkTile)(L, { ...R[i], p: m.p, title: m.title, text: m.say, s: m.s }));
      const V = blockView(lay, b, { editor: true });
      const SAY = b.say, T = { type: 0.9, every: 0.028 };
      T.typed = +(T.type + SAY.length * T.every).toFixed(2); T.done = +(T.typed + 0.45).toFixed(2); T.draw = +(T.done + 0.25).toFixed(2);
      const DUR = T.draw + 1.75, when = (n) => T.type + (n - 1) * T.every;
      let plan = V.plan(SAY, when), last = 0;
      function render(t) {
        last = t;
        V.write(SAY, typed(SAY, t, T.type, T.every), t, plan, press(t, T.done));
        V.draw(GLIDE(prog(t, T.draw, 0.7)), R[E], 1 - prog(t, T.draw, 0.3), 1 - prog(t, T.draw + 0.38, 0.34));
        landed(tiles[0], landing(t, T.draw + 0.02));
        show(tiles[E], prog(t, T.draw + 0.3, 0.3));
        landed(tiles[2], landing(t, T.draw + 0.74));
      }
      // the lines are measured again once the app's faces are in
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { plan = V.plan(SAY, when); render(last); });
      return { dur: DUR, render, T, parts: { ...V.el, tiles }, label: `Writing a reflection on a Time Block as the app has it, in the block\u2019s own view, on the strategy sync: \u201c${SAY}\u201d Then the morning on the app\u2019s Reflections layer, with what was written on two of its Time Blocks: \u201c${SAY}\u201d and \u201c${MORNING[2].say}\u201d` };
    },
  };
  /* Builds one card. A card of blocks or of Streams comes in by the stylesheet when the page sets .is-on on it. feel and
     think are on a clock (root.__v5, as the hero's): the page starts them again each time the card is the one showing,
     and they stand on their last frame with reduced motion */
  FV.v5card = (root, kind) => {
    const make = CARDS[kind];
    if (!make) return null;
    const lay = stage(root, CARD, CARD, 'v5c');
    root.dataset.kind = kind;
    const out = make(lay);
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', out.label);
    if (out.parts) { root.__parts = out.parts; root.__T = out.T; }
    return out.render ? player(root, out.dur, out.render) : null;
  };
  FV.v5card.kinds = Object.keys(CARDS);

  // ----------------------------- "See your time like never before": the three frames that are drawn here (the fourth, Time Alignment, is the app's own film)
  /* MATT 11/19, later, of the section's four frames (till then four pictures of the app's screens, two with a film):
     - "we start with streams. Streams does not animate on load. It should animate on load like it does in the product and like you
       have done previously. It needs to be more dynamic and show that animation."
     - "in the insights section, we want to include different insights ... look at the summary of the actual product and include a
       version of that, whether it's the energy like you have now, but smaller, or the pillar allotment pie chart. But we also want
       to show that there's an AI summary that comes with it. Don't make it too small, but obviously it needs to be abstracted
       slightly. The user just needs to look at it and feel like there's a lot of information and a verbal summary that comes with
       all the insights."
     - "instead of grid, it's going to say calendar ... a version that's not too small, but borrows from the styling of the calendar
       in the hero, but it needs to show some of the filter system ... you can toggle between energy and reflections to see
       different patterns that are shaping your week."
     So three of the frames are drawn from the app's parts, as the cards of "It learns" are (a frame is a card's size, 308 of the
     app's px across, and comes in when the page says it is the one showing):
     streams   the same Tuesday morning the picture had (the clone's alex-orientation, Oct 20, six to ten, its blocks' own names),
               one reading, the heart's. The bars come in one after another and the line is drawn across them, as on the move card.
               (The clone has no motion for Streams arriving, which is why the picture stood still: this is the cards' own.)
     insights  the app's Insights screen itself, at one scale: its tabs and the week pinned, and under them the Summary tab going
               down through the Assistant's write-up of the week, then Time and Energy with their charts (his note of 11/20 is
               over the scene, with how it is laid out).
     calendar  three days of the persona's week as lived (the same world, Oct 19 to 21, from eight), with the hero's top (the line
               of light, the day heads, the fades), on the app's Energy layer and then on its Reflection layer: the top bar's
               layer button is pressed, the app's Layers menu opens under it, the other layer is picked and the week changes
               (the app's 0.3s fade from one layer to the other), and back. The tiles are the layers' own (energyTile,
               reflectionTile, darkTile); the names, the readings and the reflections are that week's */
  const SEES = {
    streams(lay, o = {}) {   // o (the desktop page's, assets/feat/v8.js): { W, H, from, to, ticks, bars, lines, stops, cardX, label }; none of it given, the phone's frame
      const D = '\u2014';
      // the morning's blocks (the clone's world for the persona, Tuesday Oct 20). felt: the block's own energy reading, for the read-out
      const BARS = o.bars || [{ s: 2, e: 6.17, p: 'sleep', title: 'Sleep', felt: 6.1 }, { s: 6.17, e: 6.5, p: 'health', title: `Morning Loop ${D} Pier 7`, felt: 4.1 }, { s: 6.5, e: 6.67, p: 'health', title: '', name: 'Morning Meditation', felt: 5.2 }, { s: 6.67, e: 7, p: 'life', title: `Get Ready ${D} Quick Inbox Scan`, felt: 5.5 },
        { s: 7, e: 7.5, p: 'life', title: `Breakfast ${D} Cereal Morning`, felt: 7.1 }, { s: 7.5, e: 8, p: 'life', title: `Dropoff ${D} Theo to Kindergarten`, felt: 6.9 }, { s: 8, e: 9, p: 'work', title: '1:1 with Erik (Coach)', felt: 7.1 },
        { s: 9, e: 10, p: 'work', title: `Deep Work ${D} Forecast Launch Plan`, felt: 8.5 }, { s: 10, e: 12, p: 'work', title: `Project Work ${D} Q3 Planning`, felt: 7.8 }];
      /* two readings, as a ring gives them: the heart's rate, and under it how much it varies (the app's own two colours for them). The second is here so the
         frame is Streams as the app shows it, more than one reading across the same blocks, and so that it has something to do as it arrives:
         MATT 11/19, of this frame as a still picture: "Streams does not animate on load. It should animate on load like it does in the product and like
         you have done previously. It needs to be more dynamic and show that animation." (The app has no motion of its own for a day arriving in
         Streams; what was done previously is the cards' of It learns: the bars come in one after another and the readings are drawn along the day) */
      const LINES = o.lines || [{ k: 'hrv', pts: reading([[5.9, 0.8], [6.14, 0.76], [6.3, 0.33], [6.46, 0.27], [6.7, 0.5], [7.05, 0.64], [7.5, 0.58], [7.85, 0.46], [8.1, 0.55], [8.6, 0.6], [9.1, 0.52], [9.6, 0.63], [10.3, 0.57]], 0.05, 0.02, 1.9) },
        { k: 'hr', pts: reading([[5.9, 0.08], [6.14, 0.14], [6.3, 0.9], [6.42, 0.86], [6.6, 0.3], [6.9, 0.12], [7.25, 0.3], [7.5, 0.34], [7.8, 0.5], [7.95, 0.52], [8.15, 0.36], [8.7, 0.3], [9.1, 0.31], [9.6, 0.21], [10.3, 0.27]], 0.05, 0.016, 3.7) }];
      const SW = o.W || CARD, FROM = o.from != null ? o.from : 5.9, TO = o.to != null ? o.to : 10.3;
      const L = streams(lay, { W: o.W, H: o.H, from: FROM, to: TO, ticks: o.ticks || [6, 7, 8, 9, 10], bars: BARS, lines: LINES }), G = L.__geo;
      /* MATT 11/20, with a picture of the live product's Streams under the pointer (the reading card: "AT 3:29 PM", the block there, then each
         reading with its number) beside this frame: "im not sure if it fits, but adjust accordingly and show this data point pop up in the streams
         animation here to give the user a little more context and something to look at."
         So, once the readings are drawn, the frame is read as the app reads a day under the pointer (the clone's Timeline and HoverCard2, live
         v1.82+): a 1px line down the day at that minute, a bead on each reading where the line crosses it, the block there brought up a little under a
         1px edge, and the app's reading card: 210 wide, black 76% over a blur of 24, a 1px edge of white 10% with a bracket at each corner; in it
         the minute, the block with its own energy reading, a rule, and each reading with its unit and its number (one ring's two, so no device's
         name over them, as the app has it for one device). It stands at three moments of the morning in turn (the walk, where the heart is at its
         highest; the kindergarten dropoff; deep work), going from one to the next along the day, the numbers changing as it goes.
         ADJUSTED TO FIT: in the app the card goes beside the pointer; a frame 308 wide has no room beside it for a card 210 wide, so here the card
         keeps one place, the frame's upper right, clear of both beads at all three moments. The numbers are the drawn lines' own (each reading
         across the app's range for it: 35 to 140 bpm, 15 to 110 ms) */
      const RANGE = { hr: [35, 140], hrv: [15, 110] }, NAMES = { hr: ['HEART RATE', 'BPM'], hrv: ['HRV', 'MS'] }, ROWS = ['hr', 'hrv'].filter((k) => LINES.some((l) => l.k === k)), PTS = Object.fromEntries(LINES.map((l) => [l.k, l.pts]));
      const level = (k, h) => { const pts = PTS[k]; let i = 0; while (i < pts.length - 2 && h > pts[i + 1][0]) i++; const a = pts[i], b = pts[i + 1]; return a[1] + (b[1] - a[1]) * clamp01((h - a[0]) / (b[0] - a[0])); };
      const number = (k, h) => Math.round(RANGE[k][0] + level(k, h) * (RANGE[k][1] - RANGE[k][0]));
      const minute = (h) => { const q = Math.round(h * 60), hh = Math.floor(q / 60) % 24, m = q % 60; return `AT ${hh % 12 || 12}:${String(m).padStart(2, '0')} ${hh < 12 ? 'AM' : 'PM'}`; };
      const over = add(G.body, 'v5-a', 'inset:0;pointer-events:none');
      const hot = add(over, 'v5-a', `left:0;top:${U(1.5)};height:100%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.55);opacity:0`);
      const rule = add(over, 'v5-a', 'left:0;top:0;width:1px;height:100%;background:rgba(255,255,255,.5);opacity:0;will-change:transform');
      const beads = ROWS.map((k) => { const b = add(over, 'v5-a', 'left:0;top:0;width:0;height:0;opacity:0;will-change:transform');
        add(b, 'v5-a', `left:${U(-4)};top:${U(-4)};width:${U(8)};height:${U(8)};border-radius:50%;background:#000`); add(b, 'v5-a', `left:${U(-2)};top:${U(-2)};width:${U(4)};height:${U(4)};border-radius:50%;background:${STREAM[k]}`); return b; });
      // the reading card (HoverCard2). Its glass, its edge and its words are three layers faded each by itself: a faded parent would be all the glass could see
      const CW = 210, card = add(lay, 'v5-a v5-app', `left:${U(o.cardX != null ? o.cardX : SW - CW - 6)};top:${U(G.HEAD + 6)};width:${U(CW)};pointer-events:none`);
      const glass = add(card, 'v5-a', `inset:0;-webkit-backdrop-filter:blur(${U(24)});backdrop-filter:blur(${U(24)});background:rgba(0,0,0,.76);opacity:0`);
      const edge = add(card, 'v5-a', 'inset:0;border:1px solid rgba(255,255,255,.1);opacity:0'), ARM = 'rgba(113,118,128,.5)';
      [['left:-1px;top:-1px', 'left:-1px;top:-1px'], ['right:-1px;top:-1px', 'right:-1px;top:-1px'], ['left:-1px;bottom:-1px', 'left:-1px;bottom:-1px'], ['right:-1px;bottom:-1px', 'right:-1px;bottom:-1px']].forEach(([a, b]) => {
        add(edge, 'v5-a', `${a};width:${U(12)};height:1px;background:${ARM}`); add(edge, 'v5-a', `${b};width:1px;height:${U(12)};background:${ARM}`); });
      const words = add(card, '', `position:relative;padding:${U(13)};opacity:0`);
      const small = (px, lh, ink) => `font-size:${U(px)};letter-spacing:${U(0.8)};line-height:${U(lh)};color:${ink};white-space:nowrap`;
      const when = add(words, 'v5-m', `${small(9, 13.5, GREY)};height:${U(13.5)}`);
      const blockRow = add(words, '', `display:flex;align-items:center;height:${U(18)};margin-top:${U(16)}`);
      const swatch = add(add(blockRow, '', `flex:none;width:${U(6)};height:${U(18)};display:grid;place-items:center`), '', `width:${U(4)};height:${U(4)}`);
      const what = add(blockRow, '', `flex:1;min-width:0;margin-left:${U(4)};font-size:${U(12)};line-height:${U(18)};color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis`);
      const felt = add(blockRow, 'v5-m', `flex:none;margin-left:${U(4)};${small(10, 15, '#fff')}`);
      icon(blockRow, IC.energy, 10, GREY2, `margin-left:${U(4)}`);
      add(words, '', `height:1px;margin:${U(12)} 0;background:rgba(255,255,255,.15)`);
      const values = Object.fromEntries(ROWS.map((k, j) => { const r = add(words, '', `display:flex;align-items:center;height:${U(15)};margin-top:${U(j ? 4 : 0)}`);
        add(add(r, '', `flex:none;width:${U(6)};height:${U(15)};display:grid;place-items:center`), '', `width:${U(4)};height:${U(4)};border-radius:50%;background:${STREAM[k]}`);
        add(r, 'v5-m', `flex:1;min-width:0;margin-left:${U(4)};${small(10, 15, '#fff')}`, `${NAMES[k][0]}<span style="color:${GREY2}">, ${NAMES[k][1]}</span>`);
        return [k, add(r, 'v5-m', `flex:none;margin-left:${U(4)};${small(10, 15, '#fff')}`)]; }));
      // the clock: nothing until the readings are drawn; then three moments in turn, round and round
      const STOPS = o.stops || [6.33, 7.85, 9.5], T = { from: 2.5, hold: 1.5, go: 1.1, out: 0.3, gap: 0.45 };
      T.round = +(STOPS.length * T.hold + (STOPS.length - 1) * T.go + T.out + T.gap).toFixed(2);
      const state = { on: 0, hour: STOPS[0], block: '' };
      function render(t) {
        const tt = t < T.from ? -1 : (t - T.from) % T.round, last = STOPS.length * T.hold + (STOPS.length - 1) * T.go;
        let hour = STOPS[0], on = 0;
        if (tt >= 0) { const k = Math.min(STOPS.length - 1, Math.floor(tt / (T.hold + T.go))), into = tt - k * (T.hold + T.go);
          hour = into <= T.hold || k === STOPS.length - 1 ? STOPS[k] : mix(STOPS[k], STOPS[k + 1], GLIDE(prog(into, T.hold, T.go)));
          on = Math.min(prog(tt, 0, 0.14), 1 - prog(tt, last, T.out)); }
        const x = ((hour - FROM) / (TO - FROM)) * SW, b = BARS.find((q) => hour >= q.s && hour < q.e) || BARS[BARS.length - 1];
        rule.style.opacity = on.toFixed(3); rule.style.transform = `translateX(${U(x)})`;
        ROWS.forEach((k, i) => { beads[i].style.opacity = on.toFixed(3); beads[i].style.transform = `translate(${U(x)},${U(G.yv(level(k, hour)))}) scale(${(0.6 + 0.4 * OUT(prog(tt, 0, 0.18))).toFixed(3)})`; });
        const l = G.x(b.s) <= 0 ? G.x(b.s) : G.x(b.s) + 1.5, r = G.x(b.e) - 1.5;
        hot.style.opacity = on.toFixed(3); hot.style.transform = `translateX(${U(l)})`; hot.style.width = U(r - l); hot.style.background = rgba(PILLAR[b.p], 0.45);   // over the bar's own 45%: about the 72% of a block of today, a lift and not a spotlight
        glass.style.opacity = (0.92 * on).toFixed(3); edge.style.opacity = words.style.opacity = on.toFixed(3);
        const name = b.name || b.title, said = minute(hour);
        if (when.textContent !== said) when.textContent = said;
        if (what.textContent !== name) { what.textContent = name; swatch.style.background = PILLAR[b.p]; felt.textContent = b.felt.toFixed(1); }
        ROWS.forEach((k) => { const v = String(number(k, hour)); if (values[k].textContent !== v) values[k].textContent = v; });
        state.on = on; state.hour = hour; state.block = name;
      }
      return { dur: T.from + T.round * 400, render, loop: true, rest: T.from + 0.8, T, parts: { over, hot, rule, beads, card, glass, edge, words, when, what, felt, swatch, values, state, stops: STOPS, bars: BARS, number, minute },
        label: o.label || 'Streams in the app: a morning from 6 to 10 AM, its Time Blocks side by side with two readings from a wearable drawn across them, heart rate and heart rate variability. Heart rate peaks during the morning walk, where variability dips, and settles through the working morning. Then the day is read at three moments, as the app reads it under the pointer, in a card that gives the minute, the Time Block there and each reading: at 6:20 AM, on the morning loop, heart rate ' + number('hr', 6.33) + ' bpm and HRV ' + number('hrv', 6.33) + ' ms; at 7:51 AM, at the kindergarten dropoff, ' + number('hr', 7.85) + ' and ' + number('hrv', 7.85) + '; at 9:30 AM, in deep work, ' + number('hr', 9.5) + ' and ' + number('hrv', 9.5) + '.' };
    },
    insights(lay, o = {}) {   // o (the desktop page's): { AW, AH, X0, CH, CHART }; none of it given, the phone's frame
      /* MATT 11/20, of the frame as first drawn (two charts cut from the clone, each small over its write-up, under a row of tabs set at
         a size of my own): "I think the insights section still feels a bit unexciting. Like the graphics feel a little wonky and too far
         from the product. Likes are too thick, etc. I think the summary tab inside there should animate down so you see it does a lot of
         writing about you."
         So the frame is the app's Insights screen itself now, at ONE scale (468 of the app's px across the frame, so every size and every
         line is the app's own times 0.66: a 1px edge is two thirds of a px), laid out as the clone lays it out (screens/Insights.tsx and
         screens/insights/summary.tsx, blocks.tsx AiBlock, ui.tsx, feedback.tsx):
         - PINNED, as in the app: the five tabs (32 tall, 4px corners, a 1px edge of white 30%, a 16px icon and a 12px label; the open one
           white 10%), the week ("October 18 \u2013 October 24, 2026") and its W/// line. Each tab scrolls under them from the app's own line
           (194 down its screen), its top and foot fading over 60px while there is more that way, the app's 8px scrollbar showing while
           it moves.
         - SUMMARY first, and it goes down by itself: the week's write-up as the app sets it (the title, the paragraphs in grey with
           what they cite in white, ALL MEDIA over the cited blocks' photos, ALL REFLECTIONS over a reflection between two white rules
           with its hours-lived mark, the next heading, the next reflection, the row that asks if it was helpful). The words are the
           clone's own for that week, whole. In a column this narrow the photos' row is 210 tall (the app's is 500) and a reflection's
           card has no photo at its side.
         - then TIME and then ENERGY, each as the app's tab begins: the Assistant's write-up for it (its title and paragraph, whole),
           the helpful row, and its chart (the week's pillars as a wheel; the orb with the week's average), cut from the clone. On a wide
           screen the app sets the chart beside the write-up; here it is under it, and the tab goes down to it.
         A write-up arrives as the app's does (fading in over 0.6s, rising a fifth of its height); a tab is pressed as a button is
         (white 30%), the one left is gone at once. Then round again */
      const AW = o.AW || 468, X0 = o.X0 || 24, COL = AW - 2 * X0, TOP = 18, VIEWY = TOP + 106, VIEWH = (o.AH || AW) - VIEWY, D = '\u2014', CH = o.CH || 210, CHART = o.CHART || 270;
      const A = add(lay, 'v5-a v5-app', `inset:0;--u:calc(100cqw / ${AW});overflow:hidden;background:#000`);
      const hair = `max(.5px,${U(1)})`;
      const serif = (px, css = '') => `font-size:${U(px)};line-height:${U(px * 1.2)};letter-spacing:${U(0.25)};color:#fff;-webkit-text-stroke:0;${css}`;
      const sans = (px, css = '') => `font-size:${U(px)};line-height:${U(px * 1.5)};letter-spacing:${px >= 16 ? U(0.25) : '0'};color:${GREY};${css}`;
      const mono = (px, ls, css = '') => `font-size:${U(px)};line-height:${U(px * 1.5)};letter-spacing:${U(ls)};${css}`;
      // each tab's own scroll view, under the pinned head
      const view = add(A, 'v5-a', `left:0;top:${U(VIEWY)};width:100%;height:${U(VIEWH)};overflow:hidden`);
      const sheet = () => add(view, 'v5-a', `left:${U(X0)};top:0;width:${U(COL)};padding-top:${U(34)};will-change:transform,opacity`);
      // the row under every write-up: the Assistant's mark, copy, write again ... Was this helpful? and the two thumbs
      const helpful = (parent, top) => {
        const r = add(parent, '', `position:relative;height:${U(40)};margin-top:${U(top)}`), at = (x, y, w, h, css = '') => add(r, 'v5-a', `left:${U(x)};top:${U(y)};width:${U(w)};height:${U(h)};display:grid;place-items:center;${css}`);
        icon(at(0, 4, 32, 32, 'border-radius:50%;background:#262626'), IC.sparkle, 16, GREY);
        icon(at(40, 4, 32, 32), '\ue834', 16, GREY); icon(at(76, 4, 32, 32), '\ue884', 16, GREY);
        add(r, 'v5-a', `right:${U(100)};top:${U(8)};white-space:nowrap;${sans(16)}`, 'Was this helpful?');
        icon(at(COL - 92, 0, 40, 40), '\ue898', 20); icon(at(COL - 48, 0, 40, 40), '\ue897', 20);
        return r;
      };
      // SUMMARY: the week's write-up (the clone's ai-summaries, overall, for the week of Oct 18), as summary.tsx lays it out
      const SUM = { title: 'Illustrative example',
        paras: [[['On days you worked out before work, you reported higher afternoon energy. Consider protecting that time next week.']]],
        media: [['see-sum-run.webp', 1.498, `Long Run with Dana ${D} Crissy to Bridge`], ['see-sum-picnic.webp', 1.5, `Picnic with the Wilsons ${D} Dolores Park`]],
        quote: { text: 'Whiteboarded 2027 in a barn. Agreed on three bets and killed a fourth I liked.', of: `Leadership Offsite ${D} Sonoma`, hours: 375104 },
        next: { heading: 'Home still found you', quote: { text: 'Theo showed me his T-rex roar over FaceTime. Mia rolled her eyes, then roared too.', of: 'FaceTime with the Kids Before School', hours: 375126 } } };
      const link = (parent, text, below) => { const l = add(parent, '', `height:${U(20)};margin-bottom:${U(below)};display:flex;justify-content:flex-end;align-items:center`); add(l, 'v5-m', `${mono(12, 1)};color:${GREY};white-space:nowrap`, text); icon(l, '\ue828', 14, GREY, `margin-left:${U(4)}`); return l; };
      const quoteCard = (parent, q) => {
        const c = add(parent, '', `position:relative;height:${U(340)};margin-bottom:${U(40)}`);
        add(c, 'v5-a', `left:0;top:0;width:100%;height:${hair};background:#fff`); add(c, 'v5-a', `left:0;bottom:0;width:100%;height:${hair};background:#fff`);
        add(c, 'v5-a v5-m', `left:${U(15.5)};top:${U(170)};${mono(10, 0.8)};color:rgba(255,255,255,.5);white-space:nowrap;transform:translate(-50%,-50%) rotate(-90deg)`, `H///${q.hours}`);
        const words = add(add(c, 'v5-a', `left:${U(40)};top:0;width:${U(COL - 48)};height:${U(303)};display:flex;align-items:center`), 'v5-s', serif(36), esc(q.text));
        add(c, 'v5-a', `left:${U(40)};top:${U(287)};white-space:nowrap;${sans(14)}`, esc(q.of));
        return { card: c, words };
      };
      const S = sheet(), sum = { el: S };
      sum.title = add(S, 'v5-s', serif(40, `margin-bottom:${U(16)}`), SUM.title);
      sum.paras = add(S, '', sans(20, `margin-bottom:${U(16)};white-space:pre-wrap`), SUM.paras.map((p) => p.map(([text, cited]) => (cited ? `<span style="color:#fff">${esc(text)}</span>` : esc(text))).join('')).join('\n\n'));
      link(S, 'ALL MEDIA', 16);
      sum.media = add(S, '', `position:relative;height:${U(CH + 29)};margin-bottom:${U(16)};overflow:hidden;-webkit-mask-image:linear-gradient(90deg,#000 92%,transparent 100%);mask-image:linear-gradient(90deg,#000 92%,transparent 100%)`);
      { let x = 0; SUM.media.forEach(([file, ar, name]) => { const w = Math.round(CH * ar * 100) / 100, it = add(sum.media, 'v5-a', `left:${U(x)};top:0;width:${U(w)}`);
        add(it, '', `height:${U(CH)};border-radius:${U(4)};overflow:hidden`, `<img alt="" src="${BASE}${file}" style="width:100%;height:100%;object-fit:cover">`);
        add(it, '', sans(14, `margin-top:${U(8)};white-space:nowrap;overflow:hidden;text-overflow:ellipsis`), esc(name)); x += w + 16; }); }
      link(S, 'ALL REFLECTIONS', 24);
      sum.quotes = [quoteCard(S, SUM.quote)];
      sum.heading = add(S, 'v5-s', serif(32, `height:${U(38)};margin-bottom:${U(16)};white-space:nowrap`), SUM.next.heading);
      link(S, 'ALL MEDIA', 16); link(S, 'ALL REFLECTIONS', 24);
      sum.quotes.push(quoteCard(S, SUM.next.quote));
      sum.helpful = helpful(S, -16);
      add(S, '', `height:${U(56)}`);
      // TIME and ENERGY: the Assistant's write-up for the tab (blocks.tsx, AiBlock), the helpful row, the tab's chart
      const TABBED = [
        { key: 'time', img: 'see-ins-time.webp', title: 'Sleep and Work Led the Week', body: 'Sleep took the largest share at 2 days 5 hours (31.7%) across 7 events, followed by Work at 1 day 23 hours (28%). Life accounted for 1 day 20 hours (26.3%) and Health 8h 55m (5.3%). You spent 16h with Priya Shah and 15h 45m with Rachel Levin. Work hours ran above your usual.' },
        { key: 'energy', img: 'see-ins-energy.webp', title: 'Highs in Fitness, Connection, and Flow', body: 'Average energy landed at 7.1, with peaks tied to fitness, connection, and flow: an 8.9 trail run at Lands End, an 8.8 picnic with the Wilsons in Dolores Park, and an 8.8 focus block on the board deck. Strategy averaged 8.7 and Workout averaged 8.2. Lower points clustered in evening wind-downs and early walks, averaging around 2.9-4.4.' },
      ].map((tb) => {
        const el = sheet(), text = add(el, '', 'will-change:transform,opacity');
        const title = add(text, 'v5-s', serif(40, `margin-bottom:${U(16)}`), tb.title), body = add(text, '', sans(20), esc(tb.body));
        const row = helpful(el, 24);
        const chart = add(el, '', `position:relative;width:${U(CHART)};height:${U(CHART)};margin:${U(30)} auto ${U(18)};will-change:transform,opacity`);
        pic(chart, tb.img, 'left:0;top:0;width:100%;height:100%;-webkit-mask-image:radial-gradient(closest-side,#000 84%,transparent 100%);mask-image:radial-gradient(closest-side,#000 84%,transparent 100%)');
        return { ...tb, el, text, titleEl: title, bodyEl: body, row, chart };
      });
      const pages = { summary: sum, time: TABBED[0], energy: TABBED[1] }, ORDER = ['summary', 'time', 'energy'];
      // the app's scrollbar: an 8px thumb 1px off the right edge, white 30%
      const thumb = add(A, 'v5-a', `left:${U(AW - 9)};top:${U(VIEWY)};width:${U(8)};background:rgba(255,255,255,.3);opacity:0`);
      // the pinned head, over the views
      const TABS = [['summary', 'SUMMARY', '\ue895'], ['time', 'TIME', '\ue82b'], ['energy', 'ENERGY', IC.energy], ['reflection', 'REFLECTION', IC.reflection], ['media', 'MEDIA', IC.camera]];
      const bar = add(A, 'v5-a', `left:${U(X0)};top:${U(TOP)};height:${U(32)};display:flex;gap:${U(8)};white-space:nowrap`);
      const chips = Object.fromEntries(TABS.map(([key, name, cp]) => {
        const c = add(bar, '', `position:relative;flex:none;display:flex;align-items:center;height:100%;padding:0 ${U(17)};border-radius:${U(4)};box-shadow:inset 0 0 0 ${hair} rgba(255,255,255,.3)`);
        const fill = add(c, 'v5-a', 'inset:0;border-radius:inherit;background:#fff;opacity:0');
        icon(c, cp, 16, '#fff', 'position:relative');
        add(c, 'v5-m', `position:relative;margin-left:${U(8)};${mono(12, 0)};color:#fff`, name);
        return [key, fill];
      }));
      const week = add(A, 'v5-a v5-s', `left:${U(X0)};top:${U(TOP + 56)};white-space:nowrap;${serif(24)}`, 'October 18 \u2013 October 24, 2026');
      const lived = add(A, 'v5-a v5-m', `left:${U(X0)};top:${U(TOP + 85)};white-space:nowrap;${mono(14, 1.12)};color:rgba(255,255,255,.5)`, 'W///2233');
      // the clock: SUMMARY arrives, waits a moment, goes down to its foot; then TIME, then ENERGY, each arriving and going down to its chart
      const T = { arrive: 0.6, down: 1.1, glide: 5.2, foot: 0.7, wait: 1.2, to: 0.9, each: 3.1 };
      T.time = +(T.down + T.glide + T.foot).toFixed(2); T.energy = +(T.time + T.each).toFixed(2);
      const DUR = +(T.energy + T.each).toFixed(2);
      // how far each tab can go, in the app's px (read from the page once it has a width, and again when that changes or the faces come in)
      let unit = 0, wide = -1;
      const measure = () => { const w = A.clientWidth; if (!w || w === wide) return; wide = w; unit = w / AW;
        ORDER.forEach((k) => { const p = pages[k]; p.h = p.el.offsetHeight / unit; p.max = Math.max(0, p.h - VIEWH); p.rise = 0.2 * (p.text ? p.text.offsetHeight / unit : p.h); }); };
      const EASE = (p) => p * p * (3 - 2 * p) * 0.4 + p * 0.6;   // the long way down: nearly even, with a soft start and stop
      const state = { tab: 'summary', scroll: 0 };
      function render(t) {
        measure();
        const tab = t < T.time ? 'summary' : t < T.energy ? 'time' : 'energy', since = tab === 'summary' ? t : tab === 'time' ? t - T.time : t - T.energy, pg = pages[tab];
        ORDER.forEach((k) => { if (k !== tab) show(pages[k].el, 0); });
        Object.keys(chips).forEach((k) => { const tap = k === 'time' ? press(t, T.time) : k === 'energy' ? press(t, T.energy) : k === 'summary' ? press(t, DUR) : 0; chips[k].style.opacity = Math.max(k === tab ? 0.1 : 0, 0.3 * tap).toFixed(3); });
        // where the tab is, and when it is moving
        const from = tab === 'summary' ? T.down : T.wait, len = tab === 'summary' ? T.glide : T.to, p = prog(since, from, len), max = pg.max || 0;
        const sc = max * (tab === 'summary' ? EASE(p) : INOUT(p));
        const a = prog(since, 0, T.arrive), rise = (1 - OUT(a)) * (pg.rise || 0);
        if (pg.text) { show(pg.el, 1); pg.text.style.opacity = a.toFixed(3); pg.text.style.transform = `translateY(${U(rise)})`; pg.el.style.transform = `translateY(${U(-sc)})`;
          const c = prog(since, 0.15, 0.45); pg.chart.style.opacity = c.toFixed(3); pg.chart.style.transform = `scale(${(0.94 + 0.06 * OUT(c)).toFixed(4)})`; }
        else { show(pg.el, a); pg.el.style.transform = `translateY(${U(rise - sc)})`; }
        // the view's edges fade while there is more that way; the scrollbar shows while the tab moves and a little after
        const ft = max ? Math.min(1, sc / 48) : 0, fb = max ? Math.min(1, (max - sc) / 48) : 0, mask = `linear-gradient(180deg,rgba(0,0,0,${(1 - ft).toFixed(3)}) 0,#000 ${U(60)},#000 calc(100% - ${U(60)}),rgba(0,0,0,${(1 - fb).toFixed(3)}) 100%)`;
        view.style.webkitMaskImage = mask; view.style.maskImage = mask;
        const track = VIEWH - 2, th = max ? Math.max(48, (track * VIEWH) / (pg.h || VIEWH)) : 0, moving = clamp01(Math.min(prog(since, from, 0.3), 1 - prog(since, from + len + 0.6, 0.3)));
        thumb.style.opacity = (max ? moving : 0).toFixed(3); thumb.style.height = U(th); thumb.style.transform = `translateY(${U(1 + (max ? ((track - th) * sc) / max : 0))})`;
        state.tab = tab; state.scroll = sc; state.max = max;
      }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { wide = -1; if (lay.parentNode && lay.parentNode.__v5) render(lay.parentNode.__v5.time); });
      const flat = (runs) => runs.map((r) => r[0]).join('');
      return { dur: DUR, render, loop: true, rest: 1, T,
        parts: { A, view, thumb, bar, chips, week, lived, pages, order: ORDER, sum: SUM, state, AW, COL, VIEWY, VIEWH, K: CARD / AW, again: () => { wide = -1; } },
        label: `Insights in the app, for the week of October 18 to 24, its tabs across the top: Summary, Time, Energy, Reflection, Media. The Summary tab is the Assistant\u2019s write-up of the week, and it scrolls down through it: \u201c${SUM.title}.\u201d ${SUM.paras.map(flat).join(' ')} Photos of the long run and the picnic. A reflection quoted: \u201c${SUM.quote.text}\u201d Then \u201c${SUM.next.heading}\u201d: \u201c${SUM.next.quote.text}\u201d After it the Time tab, \u201c${TABBED[0].title}\u201d: ${TABBED[0].body} With the week\u2019s pillars drawn as a wheel. And the Energy tab, \u201c${TABBED[1].title}\u201d: ${TABBED[1].body} With the week\u2019s average, 7.1, in its orb.` };
    },
    calendar(lay, o = {}) {   // o (the desktop page's): { AW, days, pitch, x0, barX, week, labels, lastHour, mid }; none of it given, the phone's frame
      const D = '\u2014', K = 0.75, AW = o.AW || CARD / K, DAYS = o.days || [['MON', '19'], ['TUE', '20'], ['WED', '21']], MID = o.mid != null ? o.mid : 1;
      const TOPY = 66, HEAD = TOPY + 52, HOUR = 80, PITCH = o.pitch || 128, COLW = PITCH - 9, X0 = o.x0 != null ? o.x0 : (AW - (PITCH * DAYS.length - 9)) / 2, BARX = o.barX != null ? o.barX : X0, T0 = 480;   // three days, each column a little wider than the hero's (119 for its 97), so a reflection has room to be read
      const colX = (i) => X0 + i * PITCH, yOf = (min) => ((min - T0) / 60) * HOUR;
      const A = add(lay, 'v5-a v5-app', `inset:0;--u:calc(100cqw / ${AW.toFixed(3)});overflow:hidden;background:#000`);
      const FOOT = 'linear-gradient(180deg,#000 0,#000 78%,transparent 100%)';   // the days run to the frame's foot and go there (the hero's week lets go sooner, over the page; this one is in a frame)
      const week = add(A, 'v5-a', `inset:0;-webkit-mask-image:${FOOT};mask-image:${FOOT}`);
      weekTop(week, DAYS, colX, COLW, TOPY);
      const grid = add(week, 'v5-a', `left:0;top:${U(HEAD + 1)};width:100%;bottom:0;overflow:hidden`);
      (o.labels || []).forEach((h) => { const c = clockOf((h % 24) * 60); add(grid, 'v5-a v5-m', `left:0;width:${U(X0 - 8)};top:${U(yOf(h * 60) - 6.75)};height:${U(13.5)};text-align:right;font-size:${U(9)};letter-spacing:${U(0.8)};line-height:${U(13.5)};color:${GREY2};white-space:pre`, `${c.t} ${c.ap}`); });   // (the hours down the side, where the picture has the room: the desktop page's)
      for (let h = 9; h <= (o.lastHour || 12); h++) add(grid, 'v5-a', `left:0;top:${U(yOf(h * 60))};width:100%;height:1px;background-image:linear-gradient(90deg,rgba(113,118,128,.5) ${U(4)},transparent ${U(4)});background-size:${U(8)} 1px`);
      /* The days as lived: [day, from, to, pillar, name, the energy reading, the reflection]. The names, the readings and the reflections are
         that week's own (the clone's world for the persona). The hours are set so that every name stands whole on both layers: at this
         column's width the app cuts a half-hour block's name short on the Energy layer (its reading stands beside it) and gives a block
         with no reflection one line under an hour and a quarter, so no block here is under an hour, and each has the lines its name needs.
         The top row has a low reading, a middling one and the week's highest, so the layer's pattern can be seen at a glance */
      const WEEK = o.week || [
        [0, 480, 660, 'work', `Deep Work ${D} Board Deck`, 8.8, 'Rewrote the narrative slide four times. The fourth one says less and lands harder.'], [0, 660, 780, 'work', `Focus Block ${D} Exec Memo`, 8.5, 'Got 90 minutes of true focus. The rest was reactive. Need to ratio that better.'],
        [1, 480, 555, 'work', '1:1 with Erik (Coach)', 7.1, 'Erik asked what I\u2019d protect if the quarter got worse. Said family before he finished the question.'], [1, 555, 645, 'work', `Deep Work ${D} Forecast Launch Plan`, 8.5, 'Q4 plan finally fits on one page. Took three drafts.'], [1, 645, 765, 'work', `Project Work ${D} Q3 Planning`, 7.8, null],
        [2, 480, 540, 'health', `Sunlight Walk ${D} Presidio`, 4.3, 'Skipped the phone until after the walk. Different person by 7am.'], [2, 540, 630, 'work', `Deep Work ${D} Enterprise Motion`, 7.6, 'Phone in the drawer. Slack closed. Made more progress than the last three days combined.'], [2, 630, 750, 'work', `Project Work ${D} Pricing Model`, 6.0, null],
      ];
      /* Each block is drawn twice in the one place, its Reflection tile under its Energy tile, and each of the two is its own to fade, with its
         words apart from its ground (see the clock below). The Reflection tile is not see-through, so while the Energy tile over it is whole
         nothing of it shows, and while the Energy tile is thinning the hour lines never show through the block */
      const R = add(grid, 'v5-a', 'inset:0'), E = add(grid, 'v5-a', 'inset:0');
      const tiles = WEEK.map(([d, s, e, p, title, energy, say]) => {
        const box = { x: colX(d), y: yOf(s), w: COLW, h: yOf(e) - yOf(s), p, title, s };
        const re = (say ? reflectionTile : darkTile)(R, { ...box, text: say }), en = energyTile(E, { ...box, energy, reach: 1 });
        en.style.willChange = 'transform,opacity';
        // (the words of each: the Energy tile's name and reading are its last layer; a Reflection tile holds only its words; a tile with no reflection has its name set back to 70%)
        return { d, s, title, energy, say, en, re, enWords: en.lastElementChild, reWords: re.firstElementChild, reBase: say ? 1 : 0.7, hours: (s - T0) / 60, off: Math.abs(d - MID) };
      });
      // the app's top bar, the part that filters the week: the timeframe button, and the layer that is showing with the cross that clears it
      const BAR = 14, BTN = 'rgba(255,255,255,.1)', lab = `font-size:${U(14)};letter-spacing:${U(0.94)};line-height:1;color:#fff;white-space:nowrap`;
      const tf = add(A, 'v5-a', `left:${U(BARX)};top:${U(BAR)};width:${U(98)};height:${U(40)};background:${BTN};display:flex;align-items:center;justify-content:space-between;padding:0 ${U(8)} 0 ${U(13.2)}`);
      add(tf, 'v5-m', lab, 'WEEK'); icon(tf, '\ue809', 20);
      const CHIPX = BARX + 98 + 8, LAYERS = [['pillars', 'PILLARS', '\ue87f'], ['energy', 'ENERGY', IC.energy], ['reflections', 'REFLECTION', IC.reflection], ['media', 'MEDIA', IC.camera]];
      /* ONE button for the layer. (There were two, one for each layer, and the one was swapped for the other at a stroke: the button jumped
         36px wider with its cross.) Its two names lie one over the other inside it, each with its icon, and only one is ever seen; the button
         is as wide as the name showing and glides from the one width to the other, its cross riding on its end */
      const chip = add(A, 'v5-a', `left:${U(CHIPX)};top:${U(BAR)};height:${U(40)};display:flex`);
      const main = add(chip, '', `position:relative;flex:none;height:100%;background:${BTN};overflow:hidden`), pressed = add(main, 'v5-a', 'inset:0;background:#fff;opacity:0');
      const face = (cp, name) => { const f = add(main, 'v5-a', `left:0;top:0;height:100%;display:flex;align-items:center;padding:0 ${U(10)};white-space:nowrap`); icon(f, cp, 20, '#fff'); add(f, 'v5-m', `margin-left:${U(8)};${lab}`, name); return f; };
      const faces = { energy: face(IC.energy, 'ENERGY'), reflections: face(IC.reflection, 'REFLECTION') };
      icon(add(chip, '', `flex:none;display:grid;place-items:center;width:${U(40)};height:100%;background:${BTN}`), IC.cancel, 14);
      // each name's width in the app's px, as the page's own faces set it (measured once they are in; till then, what they come to in the app's face)
      let wide = null;
      const sizes = () => {
        if (wide) return wide;
        const u = A.getBoundingClientRect().width / AW, e = faces.energy.getBoundingClientRect().width / u, r = faces.reflections.getBoundingClientRect().width / u;
        if (!(u > 0) || !(e > 20) || !(r > 20)) return { energy: 103.9, reflections: 140.4 };
        return (wide = { energy: e, reflections: r });
      };
      // the Layers menu (the clone's LayersMenu): a glass panel 202 wide under the button, four rows 48 tall
      const MW = 202, MH = LAYERS.length * 50 + 16;
      /* The glass, its line and its rows are three layers side by side, each faded on its own. The blur is of what is behind the menu IN THE WEEK,
         and a parent that is faded (or told it will be) becomes all the glass can see: with the three inside one faded box the days showed through
         sharp, their names crossing the menu's */
      const menu = add(A, 'v5-a', `left:${U(CHIPX)};top:${U(BAR + 44)};width:${U(MW)};height:${U(MH)};border-radius:${U(36)}`);
      const glass = add(menu, 'v5-a', `inset:0;border-radius:inherit;-webkit-backdrop-filter:blur(${U(24)});backdrop-filter:blur(${U(24)});background:rgba(92,92,92,.235);box-shadow:0 ${U(4)} ${U(24)} 0 rgba(0,0,0,.25)`);
      const ring = add(menu, 'v5-a', 'inset:0;border-radius:inherit;padding:1px;background:linear-gradient(180deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.3) 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)');
      const inner = add(menu, 'v5-a', 'inset:0');
      const rows = Object.fromEntries(LAYERS.map(([key, name, cp], i) => {
        const r = add(inner, 'v5-a', `left:${U(9)};top:${U(9 + i * 50)};width:${U(MW - 18)};height:${U(48)};border-radius:${U(24)};display:flex;align-items:center;padding-left:${U(16)}`);
        const fill = add(r, 'v5-a', 'inset:0;border-radius:inherit;background:#fff;opacity:0');
        icon(r, cp, 20, '#fff', 'position:relative'); add(r, 'v5-m', `position:relative;margin-left:${U(8)};font-size:${U(14)};letter-spacing:${U(1.12)};line-height:1;color:#fff`, name);
        return [key, fill];
      }));
      /* THE CLOCK. MATT 11/20, later, with a picture of the frame caught halfway through a change (the menu still open over the week, and
         in every block the two layers at once, a name and a reading lying across a reflection): "for the filter change on calendar, make
         this way more smooth, the whole transition and how the calendar comes in and the filter changes. consult agent or expert in motion
         and make this elegant and clean."
         What it did: the menu faded in and out at a stroke, the whole week crossfaded from one layer to the other in 0.3s WHILE the menu was
         still open over it, and the button was swapped for a wider one in a single frame. Three things at once, and for a third of a second
         two sets of words in every block.
         What it does (worked out with a motion designer's spec, which was tried on the page's own parts; its numbers are the ones here but
         for the round's length, kept at the 6.4s he asked for the same morning with "should move through the animation faster"):
         \u00b7 ONE THING AT A TIME, each the cause of the next: the button is pressed, the menu comes, a row is pressed, the menu goes, the
           button takes the new name, and only then does the week change. Nothing of the week moves until the glass is all but gone.
         \u00b7 NO BLOCK EVER SHOWS TWO LAYERS' WORDS. In each block the old words go first (0.12s), then the ground turns from the one layer
           to the other with no words on it (0.28s), then the new words come (0.22s): there are 0.14s between the last of the old words
           and the first of the new.
         \u00b7 The week changes as a wave and not as a sheet: block by block down the morning, the middle day a step ahead of the days at
           its sides, which is the order the hero's week lands in. The last block starts a quarter of a second after the first.
         \u00b7 How it comes in: the frame comes up out of black as every frame of this row does (the app's own 0.3s, the stylesheet's), and
           with it the top bar, the days' names and the hour lines, which do not move; the blocks then LAND, as the hero's do and as a
           block lands in the app (from 94%, 8px low, over 0.52s), the earliest first and the middle day ahead. They land once, each time
           the frame is come to; the round that follows begins from the week standing whole.
         \u00b7 The menu is the product's own: its glass comes first (0.1s), its rows a moment after, settling 3px (the app's 0.15s), and they
           are first to go. No row is lit until the pointer is on it: in the app the Layers menu marks no row as the one showing (the
           clone's LayersMenu hands its rows no "selected"), so a row rests clear, is white 15% under the pointer and white 30% pressed.
           (This frame used to hold the showing layer's row at 15%, which the product does not do.) */
      const T = {
        land: 0.2, perHour: 0.2, perDay: 0.06, in: 1.4,                                   // coming in: when the first block lands, how much later for each hour down the morning and for a day off the middle one; the round begins at `in`
        round: 6.4, tap1: 0.55, tap2: 4.3,                                               // one round, from the week standing on the Energy layer: the button is tapped for Reflection, and again for Energy
        press: 0.1, release: 0.24,                                                       // a change of layer, in seconds from that tap. The button: white 10% to 30% and back
        glass: 0.1, glassIn: 0.1, rows: 0.18, rowsIn: 0.15,                              // the menu: its glass and line, then its rows
        hover: 0.34, hoverIn: 0.12, pick: 0.46, pickIn: 0.1,                             // the row: under the pointer, pressed (held till the rows go)
        rowsOut: 0.62, rowsGone: 0.09, glassOut: 0.66, glassGone: 0.12,                  // the menu going: rows first, the glass last
        name: 0.62, nameOut: 0.1, glide: 0.24, nameIn: 0.74, nameShown: 0.16,            // the button: the old name out, its width gliding, the new name in
        wave: 0.74, stepHour: 0.07, stepDay: 0.04,                                       // the week: when the first block begins to change, and how much later for each hour and for a day off the middle one
        wordsOut: 0.12, ground: 0.08, groundFor: 0.28, wordsIn: 0.26, wordsFor: 0.22,    // one block, from its own beginning: old words out; the ground turned; new words in
      };
      T.tile = +(T.wordsIn + T.wordsFor).toFixed(2);
      T.change = +(T.wave + Math.max(...tiles.map((tl) => tl.hours * T.stepHour + tl.off * T.stepDay)) + T.tile).toFixed(2);   // a change, from the tap to the week at rest
      tiles.forEach((tl) => { tl.lands = +(T.land + tl.hours * T.perHour + tl.off * T.perDay).toFixed(3); tl.turns = +(T.wave + tl.hours * T.stepHour + tl.off * T.stepDay).toFixed(4); });
      /* What everything is at time t, as plain numbers (render() only writes them down, and the checks read them: that no block has two
         sets of words, that the week does not move under the glass):
         tt     the round's clock (-1 while the week is coming in)
         back   the change in hand is the one back to Energy
         u      seconds from that change's tap
         press  the button's pressed look, 0 to 1
         glass, rows   how much of the menu's glass and of its rows show
         fill   the picked row's white, 0 to 0.3
         to, from   the layer the change goes to, and the one it leaves
         out, in, wide   the button: how far the old name has gone, how far the new one has come, how far its width has glided
         tiles  for each block: en (its Energy tile), enWords, re (its Reflection tile: there or not), reWords */
      const read = (t) => {
        const tt = t < T.in ? -1 : (t - T.in) % T.round, back = tt >= T.tap2 - 0.05, u = tt < 0 ? -9 : tt - (back ? T.tap2 : T.tap1);
        const s = { t, tt, back, u, to: back ? 'energy' : 'reflections', from: back ? 'reflections' : 'energy' };
        s.press = u < 0 ? 0 : u < T.press ? u / T.press : 1 - prog(u, T.press, T.release);
        s.glass = u < T.glassOut ? OUT(prog(u, T.glass, T.glassIn)) : 1 - INOUT(prog(u, T.glassOut, T.glassGone));
        s.rows = u < T.rowsOut ? OUT(prog(u, T.rows, T.rowsIn)) : 1 - prog(u, T.rowsOut, T.rowsGone);
        s.fill = 0.15 * prog(u, T.hover, T.hoverIn) + 0.15 * prog(u, T.pick, T.pickIn);
        s.out = prog(u, T.name, T.nameOut); s.in = OUT(prog(u, T.nameIn, T.nameShown)); s.wide = GLIDE(prog(u, T.name, T.glide));
        s.tiles = tiles.map((tl) => {
          const v = u - tl.turns, gone = prog(v, 0, T.wordsOut), turn = INOUT(prog(v, T.ground, T.groundFor)), come = OUT(prog(v, T.wordsIn, T.wordsFor));
          return back ? { en: turn, enWords: come, re: turn < 1 ? 1 : 0, reWords: 1 - gone } : { en: 1 - turn, enWords: 1 - gone, re: v > 0 ? 1 : 0, reWords: come };
        });
        return s;
      };
      const set = (e, k, v) => { if (e['_' + k] !== v) { e['_' + k] = v; e.style[k] = v; } };   // (written only when it has changed: most of a round the week is standing still)
      function render(t) {
        const s = read(t);
        tiles.forEach((tl, i) => {
          const x = s.tiles[i], st = landing(t, tl.lands), o = st ? st.o * x.en : 0;
          set(tl.en, 'opacity', o.toFixed(3)); set(tl.en, 'visibility', o > 0.001 ? 'visible' : 'hidden');
          set(tl.en, 'transform', st && st.s < 1 ? `translateY(${U(st.dy)}) scale(${st.s.toFixed(4)})` : 'none');
          set(tl.enWords, 'opacity', x.enWords.toFixed(3));
          set(tl.re, 'visibility', x.re ? 'visible' : 'hidden'); set(tl.reWords, 'opacity', (x.reWords * tl.reBase).toFixed(3));
        });
        // the button: pressed; its two names; its width
        const w = sizes();
        set(pressed, 'opacity', (0.2 * s.press).toFixed(3));
        set(faces[s.from], 'opacity', (1 - s.out).toFixed(3)); set(faces[s.to], 'opacity', s.in.toFixed(3));
        set(main, 'width', U(mix(w[s.from], w[s.to], s.wide)));
        // the menu: the glass and its line; the rows, which settle 3px (the app's); the picked row's white
        const on = s.glass > 0.001 || s.rows > 0.001;
        set(menu, 'visibility', on ? 'visible' : 'hidden');
        if (on) {
          set(glass, 'opacity', s.glass.toFixed(3)); set(ring, 'opacity', s.glass.toFixed(3)); set(inner, 'opacity', s.rows.toFixed(3));
          set(inner, 'transform', s.u < T.rowsOut ? `translateY(${U(3 * (s.rows - 1))})` : 'none');
          LAYERS.forEach(([key]) => set(rows[key], 'opacity', (key === s.to ? s.fill : 0).toFixed(3)));
        }
      }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { wide = null; if (lay.parentNode && lay.parentNode.__v5) render(lay.parentNode.__v5.time); });
      return { dur: T.in + T.round * 400, render, loop: true, rest: T.in + 0.2, T,
        parts: { week, E, R, tiles, tf, chip, main, pressed, faces, menu, glass, ring, inner, rows, read, sizes, K, X0, PITCH, COLW },
        label: 'The calendar in the app with a layer on: three days of a lived week, Monday to Wednesday. On the Energy layer each Time Block is lit by how it felt (deep work on the board deck 8.8, the forecast launch plan 8.5, a walk before the day 4.3). The layer is changed in the Layers menu to Reflection, and the same Time Blocks show what was written on them: \u201cRewrote the narrative slide four times. The fourth one says less and lands harder.\u201d Then back.' };
    },
  };
  /* Builds one frame of See your time. streams comes in by the stylesheet when the page sets .is-on on it; insights and calendar are on a
     clock (root.__v5), which the page starts again each time the frame is the one showing, and which goes round while it shows */
  FV.v5see = (root, kind, o = {}) => {   // o: the desktop page's (its box, o.w by o.h, and what its scene takes)
    const make = SEES[kind];
    if (!make) return null;
    const lay = stage(root, o.w || CARD, o.h || CARD, 'v5c');
    root.dataset.kind = `see-${kind}`;
    const out = make(lay, o);
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', out.label);
    if (out.parts) { root.__parts = out.parts; root.__T = out.T; }
    if (!out.render) return null;
    const api = player(root, out.dur, out.render, { loop: !!out.loop, rest: out.rest });
    if (out.loop) whileSeen(root, api, 0.25);   // a scene that goes round rests while it is out of sight (scrolled past, the page under a menu); the page begins it again each time its frame is arrived at
    return api;
  };
  FV.v5see.kinds = Object.keys(SEES);
  // the kit's parts as they are, for the desktop page's own scenes (assets/feat/v8.js, which the phone pages do not load)
  FV.__kit = { BASE, reduce, CARD, clamp01, mix, cubic, OUT, INOUT, GLIDE, prog, PILLAR, TINT, INK, SWEEP, GREY, GREY2, STREAM, IC, rgb, rgba, mixHex, U, esc, add, show, icon, stage, player, whileSeen, landing, land, landed, field,
    typed, press, clockOf, rangeLabel, appBlock, darkTile, reflectionTile, energyTile, weekTop, skia, widthOf, pic, blockView, streams, reading, night, SEES };
})();
