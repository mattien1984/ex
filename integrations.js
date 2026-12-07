(() => {
  'use strict';
  // Three-ring loader geometry and easing from the earlier homepage feed animation.
  function cubic(x1, y1, x2, y2) {
    return (t) => {
      if (t <= 0) return 0;
      if (t >= 1) return 1;
      let lo = 0, hi = 1, m = t;
      for (let i = 0; i < 32; i++) {
        m = (lo + hi) / 2;
        const x = 3 * x1 * m * (1 - m) ** 2 + 3 * x2 * m * m * (1 - m) + m ** 3;
        if (x < t) lo = m; else hi = m;
      }
      return 3 * y1 * m * (1 - m) ** 2 + 3 * y2 * m * m * (1 - m) + m ** 3;
    };
  }
  const E_LOADER = cubic(.215,.61,.355,1);
  const clamp01 = value => Math.max(0,Math.min(1,value));
  const RING = { box: '77.8763 126.99 44.3 45.1457', r: 18.3673, w: 1.6666, c: [99.9785, 150.4613], o: [[0.0068, -1.9739], [-2.4009, 1.9739], [2.4009, 1.9739]], ang: [90, 180, 135] };
  const STEP = 1600;
  { const BACK = [2, 0, 1], c = Math.cos(-2 * Math.PI / 3), sn = Math.sin(-2 * Math.PI / 3);   // top goes to lower right, lower left to top, lower right to lower left
    RING.to = RING.o.map((_, i) => { const t = RING.o[BACK[i]]; return [t[0] * c - t[1] * sn, t[0] * sn + t[1] * c]; }); }
  function ringsSvg(parent) {
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', RING.box); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', '#fff'); svg.setAttribute('stroke-width', RING.w);

    const g = document.createElementNS(NS, 'g'); svg.appendChild(g);
    const el = RING.o.map(() => { const e = document.createElementNS(NS, 'ellipse'); e.setAttribute('rx', RING.r); g.appendChild(e); return e; });
    parent.appendChild(svg);
    // turn(ms, step, passes): ms into the motion; each pass is one step of the loader, step ms long. A pass ends as the logo
    // exactly, so the next begins from the logo as the first did: the passes follow one another with no jump
    return { svg, turn(ms, step = STEP, passes = 1) {
      const p = ms <= 0 || ms >= step * passes ? 0 : clamp01(E_LOADER((ms % step) / step));   // 0 before the motion and after it: the logo as it is drawn
      g.setAttribute('transform', `translate(${RING.c[0]} ${RING.c[1]}) rotate(${(120 * p).toFixed(2)})`);
      el.forEach((e, i) => { const a = Math.pow(p, 1 + Math.min(0.75, i * 0.125) * 3), k = 0.5 - 0.5 * Math.cos(2 * Math.PI * a), o = RING.o[i], to = RING.to[i];
        e.setAttribute('transform', `translate(${((o[0] + (to[0] - o[0]) * p) * (1 - k)).toFixed(3)} ${((o[1] + (to[1] - o[1]) * p) * (1 - k)).toFixed(3)}) rotate(${RING.ang[i]})`);
        e.setAttribute('ry', (RING.r * Math.max(0.01, Math.abs(Math.cos(Math.PI * a)))).toFixed(3)); });
    } };
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const card = document.querySelector('.ai-connections');
  if (!card) return;
  const holder = card.querySelector('.existence-node i');
  const pulses = [...card.querySelectorAll('.ai-pulse')];
  const passes = 2, period = 1600, lead = 640;
  // Let both rings settle back into the mark before the next pair of signals.
  const cycle = lead + period * passes + 650;
  let rings, frame, previous, elapsed = 0, visible = false;

  function draw(time) {
    pulses.forEach((pulse, i) => {
      const progress = clamp01((time - i * 360 - 160) / 1550);
      const distance = progress * progress * (3 - 2 * progress);
      pulse.style.strokeDashoffset = -100 * distance;
      pulse.style.opacity = Math.min(1, progress * 8, (1 - progress) * 8);
    });
    rings.turn(time - lead, period, passes);
  }
  function tick(now) {
    if (previous !== undefined) elapsed += now - previous;
    previous = now;
    elapsed %= cycle;
    draw(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = undefined;
    if (reducedMotion.matches || !visible) {
      elapsed = 0;
      if (rings) draw(0);
      return;
    }
    if (document.hidden) return;
    if (!rings) {
      rings = ringsSvg(holder);
      rings.turn(0);
      holder.querySelector('img').remove();
    }
    frame = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(entries => {
    const entry = entries[entries.length - 1];
    visible = entry.isIntersecting && entry.intersectionRatio >= .35;
    sync();
  }, {threshold:[0,.35]});
  observer.observe(card);
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
})();

(() => {
  const section = document.querySelector('#streams');
  if (!section) return;
  const picker = document.createElement('div');
  picker.className = 'cx-layout-options';
  picker.hidden = true;
  picker.setAttribute('role', 'group');
  picker.setAttribute('aria-label', 'Integrations backgrounds');

  const choices = ['Teal and amber', 'Silver glow', 'Lighter Slate & Fog', 'Charcoal glow', 'Silver and charcoal'];
  choices.forEach((label, i) => {
    const button = document.createElement('button');
    const value = String(i + 1);
    button.type = 'button';
    button.textContent = value;
    button.title = label;
    button.setAttribute('aria-label', 'Option ' + value + ', ' + label);
    button.setAttribute('aria-controls', section.id);
    button.addEventListener('click', () => {
      const url = new URL(location.href);
      if (value === '1') url.searchParams.delete('integrations');
      else url.searchParams.set('integrations', value);
      history.replaceState(history.state, '', url);
      sync();
    });
    picker.append(button);
  });

  function sync() {
    const requested = new URLSearchParams(location.search).get('integrations');
    const selected = Array.from(picker.children).some(button => button.textContent === requested) ? requested : '1';
    section.dataset.background = selected;
    for (const button of picker.children) {
      button.setAttribute('aria-pressed', String(button.textContent === selected));
    }
  }
  sync();
  window.addEventListener('popstate', sync);
  document.body.append(picker);
  new IntersectionObserver(([entry]) => { picker.hidden = !entry.isIntersecting; },
    {rootMargin:'-40% 0px -40% 0px'}).observe(section);
})();
