/* Existence site chrome: the one nav and the one footer that every page of the site shows.
 *
 * A page loads this file in its <head> and puts <ex-nav> where its header was and <ex-footer> at its end:
 *
 *     <script src="../existence-homepage/site/chrome.js"></script>
 *     <ex-nav current="pricing" cta-href="#join"></ex-nav>   ...   <ex-footer current="pricing"></ex-footer>
 *
 * Each draws itself in a shadow root, so a page's own styles and these never touch, whatever the page calls its classes.
 * Change the nav, the footer or where a link goes here and all five pages follow.
 *
 * <ex-nav>      current   home | how | streams | pricing | faq: which link is lit (and, on home, the logo scrolls to the top)
 *               cta-href  where Get started goes on this page (default: the homepage's closing section)
 *               member    (11/19, the desktop homepage index-v7.html: "Change header nav buttons to be same style and copy as
 *                         mobile") the two buttons as full site 2's phone header has them: Member login in a 1px white line,
 *                         to the app, and Become a member, filled, to the pricing page; both 32px tall with the phone's
 *                         type. A page that does not ask for it keeps Member login and Get started as they were.
 *               away      set by a page to take the bar off the screen for a while (How It Works does, during its journey,
 *                         whose own bar then holds the top of the window). While it is away, a scroll back up brings it
 *                         down again, over whatever the page has there, and a scroll down sends it off: the page keeps
 *                         the whole window for its experience and the nav is still one flick away. The bar sets `peek`
 *                         on itself for that; a page has nothing to do.
 *               It is fixed to the top of the window: 72px tall, 64px at 760px and under. Its z-index is 50; a page can raise
 *               it with  ex-nav{--ex-nav-z:60}.
 * <ex-footer>   current   as above
 *               One bar: the logo, the four policies in the middle of the page, the copyright at the right. Under 1100px it
 *               stacks, centred; at 900px and under, where the nav has no room for the page links, they sit here.
 *
 * <ex-grid>     The Existence grid, the site's background: square cells an eighth of its box wide (a quarter at 991px and
 *               under), hairlines with white corner marks, seen through a soft spotlight that drifts. It fills whatever box
 *               the page gives it (by default the nearest positioned ancestor) and adds only light (screen blend), so it sits
 *               over a page's own ground: fixed behind the homepage, inside the dark scenes of How It Works. While its box
 *               is hidden (display, visibility or opacity 0 anywhere above it) it rests.
 *
 * Links are worked out from where this file is served, so the pages work from any address that keeps the folders side by side.
 */
(() => {
  if (customElements.get('ex-nav')) return;
  const HOME = new URL('..', document.currentScript.src);   // the homepage folder
  const at = (p) => new URL(p, HOME).href;

  // ── The site map. A page's file changes here and nowhere else
  const PAGES = {
    home: 'index-v3.html',
    how: '../existence-how-it-works/how-it-works-site.html',
    streams: '../existence-streams/streams-site.html',
    pricing: '../existence-pricing/pricing-site.html',
    faq: '../existence-faq/faq-site.html',
  };
  // The standalone centered-hero preview shares the published sibling pages.
  const siblingPreview = document.currentScript.dataset.siblingPreview;
  if (siblingPreview) {
    Object.assign(PAGES, {
      how: new URL('how-it-works/', siblingPreview).href,
      streams: new URL('streams/', siblingPreview).href,
      pricing: new URL('pricing/', siblingPreview).href,
      faq: new URL('faq/', siblingPreview).href,
    });
  }
  const LINKS = [['how', 'How it works'], ['streams', 'Integrations'], ['pricing', 'Pricing'], ['faq', 'FAQ']];
  const LOGIN = '#';                                   // Member login: no address yet
  const APP = 'https://app.existence.io/';             // where the live site's own MEMBER LOGIN leads (used where a page asks for the phone header's buttons: member)
  const START = at(PAGES.home) + '#start';             // Get started, unless the page says otherwise
  const POLICY = 'https://www.existence.io/';
  const POLICIES = [['terms-of-service', 'Terms of Service'], ['privacy-policy', 'Privacy Policy'], ['refund-policy', 'Refund Policy'],
    ['consumer-health-data-privacy-policy', 'Consumer Health Data Policy']];
  const LOGO = at('assets/logo-white.svg');
  const VEIL = at('assets/grid-veil-1600.webp');

  // The page's fonts are its own business; these two are the chrome's, under names no page uses
  const SANS = "'ExSite Sans',-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif";
  const MONO = "'ExSite Mono',ui-monospace,'SF Mono',Menlo,monospace";
  const fonts = document.createElement('style');
  fonts.textContent = `@font-face{font-family:'ExSite Sans';src:url(${at('fonts/RoobertTRIAL-Regular.otf')}) format('opentype');font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:'ExSite Mono';src:url(${at('fonts/RoobertSemiMonoTRIAL-Regular.otf')}) format('opentype');font-weight:400;font-style:normal;font-display:swap}`;
  document.head.appendChild(fonts);

  const BASE = `*{box-sizing:border-box;margin:0;padding:0}
a{color:inherit;text-decoration:none}
img{display:block}
a:focus-visible{outline:2px solid #fff;outline-offset:3px;border-radius:4px}`;
  const EASE = 'cubic-bezier(.16,1,.3,1)';
  const pageLinks = (current) => LINKS.map(([k, label]) => `<a href="${current === 'home' && k === 'streams' ? '#streams' : at(PAGES[k])}"${k === current ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const homeHref = (current) => (current === 'home' ? '#top' : at(PAGES.home));

  class Nav extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const current = this.getAttribute('current') || '';
      const cta = this.getAttribute('cta-href') || (current === 'home' ? '#start' : START);
      const member = this.hasAttribute('member');   // the phone header's two buttons (see the note at the top)
      this.setAttribute('role', 'banner');
      this.attachShadow({ mode: 'open' }).innerHTML = `<style>${BASE}
/* a page's own reset (*{margin:0;padding:0}) reaches this element and outranks :host rules: what must hold is marked important */
:host{position:fixed !important;left:0 !important;right:0 !important;top:0 !important;z-index:var(--ex-nav-z,50);display:block !important;margin:0 !important;
  border-bottom:1px solid transparent;color:#fff;font-family:${SANS};
  -webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility;
  transition:background .4s ${EASE},border-color .4s,-webkit-backdrop-filter .4s,backdrop-filter .4s,opacity .45s ease,transform .5s ${EASE},visibility 0s}
:host([scrolled]){background:rgba(5,6,6,.72);-webkit-backdrop-filter:blur(18px) saturate(1.2);backdrop-filter:blur(18px) saturate(1.2);border-bottom-color:rgba(255,255,255,.08)}
/* away: off the top of the window. peek (MATT 11/14, of How It Works: "a header drop down that occurs if the user scrolls back
   up while they're in the scroll led journey ... websites ... that need a lot of real estate for an experience"): it drops
   back down over what the page has at the top. It is solid there (the page's black, not glass), with a soft foot and no
   hairline, so the page's own bar under it is covered and not seen through it: the journey's chapter rail ends 4px lower
   than this bar, and at 94% its white day mark still showed */
:host([away]){opacity:0;transform:translateY(-100%);pointer-events:none;visibility:hidden;transition:opacity .35s ease,transform .5s ${EASE},visibility 0s .5s}
:host([away][peek]){opacity:1;transform:none;pointer-events:auto;visibility:visible;background:#050606;-webkit-backdrop-filter:none;backdrop-filter:none;border-bottom-color:transparent;
  transition:opacity .25s ease,transform .5s ${EASE},visibility 0s}
:host([away])::after{content:'';position:absolute;left:0;right:0;top:100%;height:32px;background:linear-gradient(180deg,#050606 0,#050606 40%,rgba(5,6,6,0) 100%);pointer-events:none}   /* the foot: solid for 13px (past the rail's last 4 to 8px), then gone */
@media (prefers-reduced-motion:reduce){:host([away]){transform:none}}
/* the bar spans the window; the logo and the right-most pill sit the same distance from its edges, the links centred between */
.in{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px;height:72px;padding:0 clamp(20px,2.6vw,40px)}
.logo{justify-self:start}
.logo img{width:138px;height:auto}
.links{display:flex;gap:34px;font:400 12.8px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:rgba(255,255,255,.72)}
:host([current="home"]) .links{color:#fff}
:host([current="home"]) .links a:hover{text-decoration:underline;text-underline-offset:.25em}
.links a{transition:color .25s}
.links a:hover,.links a[aria-current]{color:#fff}
.acts{justify-self:end;display:flex;align-items:center;gap:10px}
.btn{display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 20px;border-radius:999px;font:400 11.52px/1 ${MONO};letter-spacing:.12em;
  text-transform:uppercase;white-space:nowrap;transition:background .3s ${EASE},box-shadow .3s ${EASE},color .3s,border-color .3s}
.btn--primary{background:#fff;color:#000;box-shadow:0 0 0 0 rgba(255,255,255,0)}
.btn--primary:hover{box-shadow:0 0 18px rgba(255,255,255,.35),0 0 44px rgba(255,255,255,.18)}
.btn--ghost{border:1px solid rgba(255,255,255,.4);color:#fff}
.btn--ghost:hover{border-color:#fff;background:rgba(255,255,255,.06)}
.btn:focus-visible{border-radius:999px}
.short{display:none}
/* member: full site 2's two pills (index-v5.html, .n5 .btn): 32 tall, 12 at their sides, 10px type .1em apart, 8 between; the first in a 1px white line */
:host([member]) .acts{gap:8px}
:host([member]) .btn{height:32px;padding:0 12px;font-size:10px;letter-spacing:.1em}
:host([member]) .btn--ghost{border:0;box-shadow:inset 0 0 0 1px #fff}
:host([member]) .btn--ghost:hover{background:rgba(255,255,255,.12)}
@media (max-width:900px){.links{display:none}.in{grid-template-columns:1fr auto}}
@media (max-width:760px){.in{height:64px;gap:12px;padding:0 16px}.logo img{width:104px}.acts{gap:8px}.btn{height:34px;padding:0 13px;font-size:9.92px;letter-spacing:.1em}
  .full{display:none}.short{display:inline}}
</style>
<div class="in" part="bar">
  <a class="logo" href="${homeHref(current)}" aria-label="Existence home"><img src="${LOGO}" alt="Existence"></a>
  <nav class="links" aria-label="Main">${pageLinks(current)}</nav>
  <div class="acts">
    <a part="action" class="btn btn--ghost" href="${member ? APP : LOGIN}"><span class="full">Member login</span><span class="short">Log in</span></a>
    <a part="action primary" class="btn btn--primary" href="${member ? at(PAGES.pricing) : cta}">${member ? 'Become a member' : 'Get started'}</a>
  </div>
</div>`;
      // clear over the top of the page; a dark glass once the page has moved under it.
      // While a page has sent the bar away: 24px of scrolling up brings it down (peek), 8px down sends it off again. Travel is
      // counted in one direction at a time, so a tremor at the end of a scroll does not flip it; it stays while it holds the
      // keyboard's focus
      const revealAt = parseFloat(getComputedStyle(this).getPropertyValue('--ex-nav-reveal-at')) || 8;
      let last = window.scrollY, run = 0;
      this._scroll = () => {
        const y = window.scrollY, d = y - last;
        last = y;
        this.toggleAttribute('scrolled', y > (this.hasAttribute('scrolled') ? Math.min(8, revealAt) : revealAt));
        if (!this.hasAttribute('away')) { run = 0; this.removeAttribute('peek'); return; }
        if (!d) return;
        if ((d > 0) !== (run > 0)) run = 0;
        run += d;
        if (run <= -24) this.setAttribute('peek', '');
        else if (run >= 8 && !this.matches(':focus-within')) this.removeAttribute('peek');
      };
      addEventListener('scroll', this._scroll, { passive: true });
      this._scroll();
    }
    disconnectedCallback() { removeEventListener('scroll', this._scroll); }
    // back from away (the page's own bar has gone): no peek left behind
    static get observedAttributes() { return ['away']; }
    attributeChangedCallback(name, was, now) { if (name === 'away' && now === null) this.removeAttribute('peek'); }
  }

  class Footer extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const current = this.getAttribute('current') || '';
      const policy = ([slug, label]) => `<a href="${POLICY}${slug}">${label}</a>`;
      const sep = (mid) => `<span class="sep${mid ? ' sep--mid' : ''}" aria-hidden="true">|</span>`;
      this.setAttribute('role', 'contentinfo');
      this.attachShadow({ mode: 'open' }).innerHTML = `<style>${BASE}
/* the spacing is on .bar, not the host: a page's own reset (*{margin:0;padding:0}) reaches the host and outranks :host rules */
:host{display:block !important;position:relative;z-index:1;color:#fff;font-family:${SANS};text-align:left;
  -webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}
.bar{padding:48px 0 calc(48px + env(safe-area-inset-bottom))}
.in{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:20px 24px;max-width:1240px;margin:0 auto;padding:0 clamp(20px,4vw,48px)}
.logo{justify-self:start}
.logo img{width:120px;height:auto;opacity:.9}
.pages{display:none;flex-wrap:wrap;justify-content:center;gap:14px 28px;font:400 11.52px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:#a4a7ae}
.pages a:hover,.pages a[aria-current]{color:#fff}
.policies{display:flex;justify-content:center;align-items:center;font:400 14px/1.5 ${SANS};color:#fff}
.pair{display:flex;align-items:center;white-space:nowrap}
.sep{margin:0 .34em}
.policies a{text-decoration:underline transparent;text-underline-offset:4px;transition:text-decoration-color .25s}
.policies a:hover{text-decoration-color:rgba(255,255,255,.7)}
.legal{justify-self:end;font:400 12px/1.5 ${SANS};text-transform:uppercase;white-space:nowrap;color:var(--ember-muted,#fff)}
@media (max-width:1099.98px){.in{grid-template-columns:minmax(0,1fr);justify-items:center;gap:22px;text-align:center}.logo,.legal{justify-self:center}}
@media (max-width:900px){.pages{display:flex}}
@media (max-width:760px){.in{padding:0 16px}}
@media (max-width:600px){.policies{flex-direction:column;gap:4px;font-size:13px}.sep--mid{display:none}}   /* two policies to a line */
</style>
<div class="bar"><div class="in">
  <a class="logo" href="${homeHref(current)}" aria-label="Existence home"><img src="${LOGO}" alt="Existence"></a>
  <nav class="pages" aria-label="Pages">${pageLinks(current)}</nav>
  <nav class="policies" aria-label="Policies">
    <span class="pair">${policy(POLICIES[0])}${sep()}${policy(POLICIES[1])}</span>${sep(true)}<span class="pair">${policy(POLICIES[2])}${sep()}${policy(POLICIES[3])}</span>
  </nav>
  <p class="legal">© 2026 All rights reserved.</p>
</div></div>`;
    }
  }

  /* The Existence grid: existence.io's background as the homepage drew it (MATT 11/12: "the exact existence grid"; slower and
     subtler than existence.io's: the spotlight moves up to 22% of the box either way, scale .92 to 1.08, 7 to 11 s a move).
     MATT 11/13: the same grid on How It Works, "I want this site to feel more consistent" */
  class Grid extends HTMLElement {
    static get observedAttributes() { return ['paused']; }
    attributeChangedCallback() { this._sync?.(); }

    connectedCallback() {
      if (this.shadowRoot) return;
      this.setAttribute('aria-hidden', 'true');
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>
/* black under screen blend adds nothing, so only the lines light the page; the veil is black with one soft clear spot */
:host{position:absolute;inset:0;display:block;overflow:hidden;pointer-events:none;background:#000;mix-blend-mode:screen;isolation:isolate;opacity:.18}
.boxes{position:absolute;left:0;top:0;width:100%;font-size:0;line-height:1}
.box{position:relative;display:inline-block;box-sizing:border-box;width:12.5%;border:0 solid #bfbfbf;border-right-width:1px;border-bottom-width:1px;opacity:.5;vertical-align:top}
.box::before{content:'';display:block;padding-top:100%}
.box i{position:absolute;box-sizing:border-box;width:5%;height:5%;border:1px solid #fff}
.box i:nth-child(1){border-right-width:0;border-bottom-width:0;top:-1px;left:-1px}
.box i:nth-child(2){border-left-width:0;border-bottom-width:0;top:-1px;right:-1px}
.box i:nth-child(3){border-right-width:0;border-top-width:0;bottom:-1px;left:-1px}
.box i:nth-child(4){border-left-width:0;border-top-width:0;bottom:-1px;right:-1px}
.veil{position:absolute;left:50%;top:50%;width:300%;height:300%;max-width:none;object-fit:cover;transform:translate(-50%,-50%);will-change:transform}
@media (max-width:991px){.box{width:25%}}
</style><div class="boxes"></div><img class="veil" src="${VEIL}" alt="" decoding="async">`;
      const boxes = root.querySelector('.boxes'), veil = root.querySelector('.veil');
      const narrow = matchMedia('(max-width:991px)'), reduce = matchMedia('(prefers-reduced-motion: reduce)');
      // fill the box with square cells
      let n = 0;
      const fill = () => {
        const w = this.clientWidth, h = this.clientHeight;
        if (!w || !h) return;
        const cols = narrow.matches ? 4 : 8, want = cols * Math.ceil(h / (w / cols));
        if (want === n) return;
        n = want;
        boxes.innerHTML = '<div class="box"><i></i><i></i><i></i><i></i></div>'.repeat(want);
      };
      this._ro = new ResizeObserver(fill);
      this._ro.observe(this);
      fill();
      if (this.hasAttribute('static')) return;
      // the spotlight wanders; it rests with reduced motion and while the grid cannot be seen
      const tfm = (x, y, sc) => `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${sc.toFixed(3)})`;
      let cur = { x: 0, y: 0, s: 1 }, anim = null, on = false;
      const move = () => {
        const nx = { x: (Math.random() - 0.5) * this.clientWidth * 0.44, y: (Math.random() - 0.5) * this.clientHeight * 0.44, s: 0.92 + Math.random() * 0.16 };
        anim = veil.animate([{ transform: tfm(cur.x, cur.y, cur.s) }, { transform: tfm(nx.x, nx.y, nx.s) }],
          { duration: 7000 + Math.random() * 4000, easing: 'cubic-bezier(.455,.03,.515,.955)', fill: 'forwards' });
        cur = nx;
        anim.onfinish = () => { veil.style.transform = tfm(cur.x, cur.y, cur.s); anim = null; if (on) move(); };
      };
      const sync = () => {
        const seen = !this.hasAttribute('paused') && !document.hidden && (!this.checkVisibility || this.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
        if (reduce.matches) {
          if (anim) { anim.onfinish = null; anim.cancel(); anim = null; }
          on = false; cur = { x: 0, y: 0, s: 1 }; veil.style.transform = tfm(0, 0, 1);
          return;
        }
        if (seen === on) return;
        on = seen;
        if (on) { if (anim) anim.play(); else move(); } else if (anim) anim.pause();
      };
      this._sync = sync;
      this._timer = setInterval(sync, 400);
      document.addEventListener('visibilitychange', sync);
      reduce.addEventListener('change', sync);
      sync();
    }
    disconnectedCallback() {
      clearInterval(this._timer);
      this._ro?.disconnect();
      document.removeEventListener('visibilitychange', this._sync);
    }
  }

  customElements.define('ex-nav', Nav);
  customElements.define('ex-footer', Footer);
  customElements.define('ex-grid', Grid);
  // for a page's own links to the other pages (the homepage's FAQ button, the FAQ's cards)
  window.ExSite = { pages: Object.fromEntries(Object.entries(PAGES).map(([k, p]) => [k, at(p)])) };
})();
