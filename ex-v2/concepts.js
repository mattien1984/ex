(() => {
  'use strict';
  const section = document.querySelector('#how');
  if (!section) return;

  const headline = section.querySelector('h2').textContent;
  const benefit = section.querySelector('.feature-text p').textContent;
  const links = section.querySelectorAll('[data-go]');
  const steps = [
    {
      name: 'Design your<br>day.',
      body: 'Use AI to help build your day around the person you want to be.',
      description: 'The Add Time Block panel places Trail Run — Lands End on Wednesday from 10:45 AM to 12:15 PM, before lunch.'
    },
    {
      name: 'Check in as you<br>live it.',
      body: 'Update your Time Blocks to reflect what happened, how it felt, and what it meant.',
      description: 'Catch-Up records 8.9 for energy and saves the reflection “Cold air. Clear head.” on the run.'
    },
    {
      name: 'Reflect on what you created.',
      body: 'Use your insights to make small adjustments to your next design.',
      description: 'The Assistant uses the 8.9 rating to suggest another trail run on Saturday from 3–4 PM and asks whether to add the Time Block.'
    }
  ];

  const finishes = [['inverse', 'Charcoal and silver'], ['photo', 'Lifestyle photos']];
  section.className = 'cx-story cx-cards';
  section.dataset.option = '1';
  section.dataset.finish = finishes[0][0];
  section.setAttribute('aria-labelledby', 'cx-headline');
  section.innerHTML = `<div class="cx-inner">
    <header class="cx-heading"><h2 id="cx-headline"></h2><p class="cx-benefit"></p></header>
    <ol class="cx-checkins">${steps.map((step, i) => `<li>
      <div class="cx-checkin-window"><ex-grid static></ex-grid><div class="cx-checkin-art"></div></div>
      <div class="cx-checkin-copy"><h3><span class="cx-index">0${i + 1}</span>${step.name}</h3>
        <p>${step.body}</p><span class="ck-sr">${step.description}</span></div>
    </li>`).join('')}</ol>
    <div class="cx-links"></div>
  </div>
  <div class="cx-finish-rail">
    <fieldset class="cx-finishes" aria-label="Check-in card backgrounds">
      ${finishes.map(([value, label], i) =>
        `<label title="${label}"><input type="radio" name="checkin-finish" value="${value}" aria-label="${i + 1}. ${label}" ${i === 0 ? 'checked' : ''}><span aria-hidden="true">${i + 1}</span></label>`
      ).join('')}
    </fieldset>
  </div>`;
  section.querySelector('.cx-finishes').addEventListener('change', event => {
    section.dataset.finish = event.target.value;
  });
  section.querySelector('h2').textContent = headline;
  section.querySelector('.cx-benefit').textContent = benefit;
  for (const link of links) {
    link.classList.add(link.dataset.go === 'how' ? 'cx-more' : 'cx-signup');
    section.querySelector('.cx-links').append(link.closest('.section-signup') || link);
  }

  const demo = document.createElement('script');
  demo.src = 'assets/feat/checkins.bundle.js?review=december';
  document.head.append(demo);
})();
