/* Shared grid and review destinations for homepage content. */
(() => {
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
  const VEIL = at('assets/grid-veil-1600.webp');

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

  customElements.define('ex-grid', Grid);
  // for a page's own links to the other pages (the homepage's FAQ button, the FAQ's cards)
  window.ExSite = { pages: Object.fromEntries(Object.entries(PAGES).map(([k, p]) => [k, at(p)])) };
})();

document.addEventListener('DOMContentLoaded', () => {
  // Consent Pro stores preferences on the first-party site. The shared preview
  // links directly to its privacy control. The integrated homepage opens it here.
  if (location.hostname === 'www.existence.io' || location.hostname === 'existence.io') {
    const choices = document.querySelector('[data-privacy-choices]');
    if (document.querySelector('script[data-consentpro-script="runtime"]')) {
      choices.setAttribute('aria-haspopup', 'dialog');
      choices.addEventListener('click', event => {
        event.preventDefault();
        document.dispatchEvent(new CustomEvent('consentpro:open-preferences'));
      });
    }
  }
  const header = document.querySelector('.xn');
  const menu = document.querySelector('#xn-menu');
  const burger = header.querySelector('.xn__burger');
  const closeButton = menu.querySelector('.xn-menu__close');
  function toggleMenu(open) {
    menu.inert = !open;
    menu.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('xn-locked', open);
    burger.setAttribute('aria-expanded', String(open));
    if (open) closeButton.focus();
    else if (burger.offsetWidth) burger.focus();
  }
  burger.addEventListener('click', () => toggleMenu(true));
  closeButton.addEventListener('click', () => toggleMenu(false));
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape') toggleMenu(false);
    if (event.key !== 'Tab') return;
    const items = menu.querySelectorAll('a[href],button');
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  matchMedia('(min-width:960px)').addEventListener('change', event => {
    if (event.matches && !menu.inert) toggleMenu(false);
  });
  let previous = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY, delta = y - previous;
    if (menu.inert && (y < 140 || Math.abs(delta) >= 6)) {
      header.classList.toggle('is-up', y >= 140 && delta > 0 && !header.contains(document.activeElement));
      previous = y;
    }
  }, {passive:true});
  header.addEventListener('focusin', () => header.classList.remove('is-up'));
});
