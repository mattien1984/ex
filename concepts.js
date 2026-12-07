(() => {
  'use strict';
  const review = document.querySelector('#cx-layout');
  const existing = document.querySelector('#how');
  if (!review && !existing) return;
  function addSectionOptions(section, param, label, names, alignOnChange = false) {
    const chooser = document.createElement('div');
    chooser.className = 'cx-layout-options';
    chooser.setAttribute('role', 'group');
    chooser.setAttribute('aria-label', label);
    chooser.hidden = true;
    const buttons = names.map((name, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = index + 1;
      button.title = name;
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-controls', section.id);
      button.addEventListener('click', () => {
        const url = new URL(location.href);
        if (index === 0) url.searchParams.delete(param);
        else url.searchParams.set(param, String(index + 1));
        history.replaceState(history.state, '', url);
        sync();
        if (alignOnChange) section.scrollIntoView({block:'start', behavior:'instant'});
      });
      chooser.append(button);
      return button;
    });
    function sync() {
      const value = Number(new URLSearchParams(location.search).get(param));
      const option = Number.isInteger(value) && value >= 1 && value <= names.length ? value : 1;
      section.dataset.option = option;
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i + 1 === option)));
    }
    sync();
    window.addEventListener('popstate', sync);
    document.body.append(chooser);
    new IntersectionObserver(([entry]) => { chooser.hidden = !entry.isIntersecting; },
      {rootMargin:'-24% 0px -24% 0px'}).observe(section);
  }
  const testimonials = document.getElementById('testimonials');
  if (testimonials) addSectionOptions(testimonials, 'testimonials', 'Testimonial style', ['Original testimonials', 'Black with silver highlights']);

  const options = ['sequence', 'ledger', 'orbit'];
  const requested = new URLSearchParams(location.search).get('layout');
  const layout = options.includes(requested) ? requested : (review ? 'sequence' : 'cards');
  const homepageSection = './index.html?layout=' + layout + '#how';
  if (review) document.querySelector('.cx-review-bar > a').href = homepageSection;
  const howLink = review ? homepageSection : existing.querySelector('[data-go="how"]')?.href;
  const pricingLink = existing?.querySelector('[data-go="pricing"]')?.href;

  /* The narrative and visuals are shared by all three studies. */
  const headline = 'What you can see, you can shape.';
  const benefit = !review && layout === 'cards'
    ? '<p class="cx-benefit">Five minutes a day. Three simple check-ins.</p>'
    : '';
  const steps = [
    { name: 'Design', body: 'Design your time around the person you want to be, with AI to help you build your plan.' },
    { name: 'Account', body: 'Update your Time Blocks as you go. AI helps capture what happened and how it felt.' },
    { name: 'Optimize', body: 'Review your insights and use what you learn to design a more intentional week ahead.' }
  ];

  const specimens = [
    `<div class="cx-product cx-plan"><div class="cx-product-label cx-assistant"><img src="assets/feat/app-logo-ring.png" alt="">Assistant</div><p class="cx-prompt">Plan a trail run for me today.</p><div class="cx-calendar-entry"><span class="cx-day-tab">WED<b>21</b></span><div class="cx-mini-event"><span>10:45 AM</span><b>Trail Run — Lands End</b><small>Health · Workout</small></div></div></div>`,
    `<div class="cx-product cx-log"><div class="cx-photo"><span>Trail Run — Lands End</span></div><div class="cx-log-in"><p class="cx-product-label">Reflection</p><p class="cx-reflection">Foggy and cold. Magic.</p><div class="cx-readout"><span>Energy rating</span><b>8.9</b></div></div></div>`,
    `<div class="cx-product cx-learn"><div class="cx-product-label cx-assistant"><img src="assets/feat/app-logo-ring.png" alt="">Assistant</div><p class="cx-prompt">When should I run again?</p><p class="cx-answer">You gave your Lands End run <strong>8.9 for energy.</strong> Go again Saturday after Mission Bay Park.</p><div class="cx-suggestion"><i></i><span>Saturday</span><b>3–4 PM</b></div></div>`
  ];
  if (layout === 'cards') {
    steps[0].description = 'The Add Time Block panel places Trail Run — Lands End on Wednesday from 10:45 AM to 12:15 PM, before lunch.';
    steps[1].description = 'Catch-Up records 8.9 for energy and saves the reflection “Cold air. Clear head.” on the run.';
    steps[2].description = 'The Assistant uses the 8.9 rating to suggest another trail run on Saturday from 3–4 PM and asks whether to add the Time Block.';
  }
  function stepButton(step, i, style = '') {
    return `<button type="button" class="cx-step ${style}" data-step="${i}" aria-controls="cx-detail-${layout}" aria-pressed="${i === 0}"><span class="cx-index">0${i+1}</span><span class="cx-titles"><strong>${step.name}</strong><span>${step.body}</span></span><span class="cx-arrow" aria-hidden="true">↗</span></button>`;
  }
  const detail = `<div class="cx-detail" id="cx-detail-${layout}" data-active="0">${specimens.map((content,i)=>`<div class="cx-detail-panel" ${i ? 'hidden' : ''}>${content}</div>`).join('')}</div>`;
  function scene() {
    if (layout === 'cards') {
      return `<ol class="cx-checkins">${steps.map((step,i)=>`<li><div class="cx-checkin-window"><ex-grid static></ex-grid><div class="cx-checkin-art"></div></div><div class="cx-checkin-copy"><h3><span class="cx-index">0${i+1}</span>${step.name}</h3><p>${step.body}</p><span class="ck-sr">${step.description}</span></div></li>`).join('')}</ol>`;
    }
    if (layout === 'ledger') {
      return `<ol class="cx-entries">${steps.map((step,i)=>`<li><span class="cx-index">0${i+1}</span><div class="cx-entry-text"><h3>${step.name}</h3><p>${step.body}</p></div><div class="cx-entry-visual">${specimens[i]}</div></li>`).join('')}</ol>`;
    }
    if (layout === 'orbit') {
      return `<div class="cx-orbit"><div class="cx-orbit-stage"><div class="cx-ring" aria-hidden="true"></div>${detail}</div><div class="cx-orbit-key">${steps.map((step,i)=>stepButton(step,i,'cx-orbit-button')).join('')}</div></div>`;
    }
    return `<div class="cx-spread"><div class="cx-steps">${steps.map((step,i)=>stepButton(step,i)).join('')}</div><div class="cx-spread-plate">${detail}</div></div>`;
  }
  const target = document.createElement('section');
  target.id = review ? 'section-mock' : 'how';
  target.setAttribute('aria-labelledby', 'cx-headline');
  target.className = 'cx-story cx-'+layout;
  target.innerHTML = `<div class="cx-inner"><header class="cx-heading"><span class="${review ? 'cx-label' : 'lab'}">How it works</span><h2 id="cx-headline">${headline}</h2>${benefit}</header>${scene()}${!review && howLink ? '<div class="cx-links"><a class="cx-more" href="'+howLink+'">Explore how it works <span aria-hidden="true">↗</span></a>'+(pricingLink ? '<a class="cx-signup" href="'+pricingLink+'">Try it free</a>' : '')+'</div>' : ''}</div>`;
  if (review) {
    review.append(target);
    document.querySelector('[data-layout="'+layout+'"]').setAttribute('aria-current', 'page');
  } else {
    existing.replaceWith(target);
  }
  if (layout === 'cards') {
    if (!review) {
      const title = target.querySelector('#cx-headline');
      title.replaceChildren();
      ['What you', 'can see,', 'you can shape.'].forEach((phrase, i) => {
        const part = document.createElement('span');
        part.textContent = phrase;
        if (i) title.append(' ');
        title.append(part);
      });
      addSectionOptions(target, 'how', 'How it works layout', ['Layout 1', 'Layout 2', 'Layout 3', 'Layout 4'], true);
    }
    const demo = document.createElement('script');
    demo.src = 'assets/feat/checkins.bundle.js';
    document.head.append(demo);
  }
  const buttons = [...target.querySelectorAll('[data-step]')];
  const panel = target.querySelector('.cx-detail');
  function selectStep(index) {
    panel.dataset.active = String(index);
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed', String(i===index)));
    [...panel.children].forEach((child,i)=>{ child.hidden = i!==index; });
  }
  buttons.forEach((button,i)=>{
    button.addEventListener('click',()=>selectStep(i));
    button.addEventListener('keydown',event=>{
      const movement = { ArrowDown:1, ArrowRight:1, ArrowUp:-1, ArrowLeft:-1 };
      if (!(event.key in movement)) return;
      event.preventDefault();
      const next = (i+movement[event.key]+buttons.length)%buttons.length;
      buttons[next].focus();
      selectStep(next);
    });
  });
})();
