/* The second half of the Time Block story uses the calendar's real event nodes.
   The flight and its Wednesday slot always share the same product geometry. */
window.ExistenceCalendarBridge = function ({ lowerSection, lower }) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = x => Math.min(1, Math.max(0, x));
  const ease = (x, start, end) => {
    const t = clamp((x - start) / (end - start));
    return t * t * (3 - 2 * t);
  };
  const singleTitle = 'Everything you do happens in a block of time.';
  const weekTitle = 'Block by block, you create yourself.';
  const runway = document.createElement('section');
  runway.className = 'week-runway';
  runway.setAttribute('aria-labelledby', 'week-story-title');
  const heading = document.createElement('h2');
  heading.id = 'week-story-title';
  heading.textContent = singleTitle;
  const populatedHeading = document.createElement('h2');
  populatedHeading.textContent = weekTitle;
  runway.append(heading, populatedHeading);
  const track = document.createElement('div');
  track.className = 'week-track';
  lowerSection.before(track);
  track.append(runway, lowerSection);

  const week = lower.origin.parentElement;
  const calendar = week.parentElement;
  const frame = lowerSection.querySelector('.frame');
  const sectionHeading = heading.cloneNode(true);
  sectionHeading.removeAttribute('id');
  sectionHeading.className = 'week-bridge-title';
  sectionHeading.setAttribute('aria-hidden', 'true');
  lowerSection.append(sectionHeading);
  calendar.classList.add('week-bridge-app');
  week.classList.add('week-bridge-events');

  const source = lower.blocks.find(block => block.e === lower.origin);
  const distance = block => Math.hypot((block.d - source.d) * 1.15, (block.s - source.s) / 105);
  const groups = [...lower.blocks].sort((a, b) => distance(a) - distance(b) || a.d - b.d);
  groups.forEach((block, i) => {
    if (block.e === lower.origin) return;
    // Give near neighbours their own beat; corners arrive as a soft cascade.
    const order = .38 + .27 * Math.pow(i / (groups.length - 1), .77);
    block.e.style.setProperty('--week-arrival', order.toFixed(4));
    block.e.classList.add('week-bridge-cell');
  });
  for (const child of calendar.children) {
    if (child === week) continue;
    if (/^(SUN|MON|TUE|WED|THU|FRI|SAT)\d{1,2}$/.test(child.textContent.trim()) ||
        /^\d{1,2}\s[AP]M$/.test(child.textContent.trim())) child.classList.add('week-bridge-label');
  }

  // Reduced motion gives the headline a normal place in the page and follows
  // it with the fully populated week, without a second sticky scroll interval.
  function draw(position, blockTop) {
    const t = clamp(position - 1);
    const showing = !reduced.matches && t > 0 && t < 1;
    track.classList.toggle('is-waiting', !reduced.matches && position <= 1);
    lowerSection.classList.toggle('week-bridge-on', showing);
    if (!showing) {
      frame.style.removeProperty('transform');
      return;
    }

    const dock = ease(t, .19, .43);
    const chrome = ease(t, .685, .805);
    const dateOpacity = ease(t, .54, .73);
    const single = t < .34;
    const title = single ? singleTitle : weekTitle;
    if (sectionHeading.textContent !== title) sectionHeading.textContent = title;
    const headline = single ? ease(t,.035,.09) * (1-ease(t,.26,.34))
      : ease(t,.34,.41) * (1-ease(t,.66,.75));
    lowerSection.style.setProperty('--week-chrome', chrome.toFixed(4));
    lowerSection.style.setProperty('--week-labels', dateOpacity.toFixed(4));
    week.style.setProperty('--week-clock', Math.min(.75, Math.max(.37,t)).toFixed(4));
    lowerSection.style.setProperty('--week-headline', headline.toFixed(4));

    // On phones begin with a readable neighbourhood, then widen to a full week.
    // Zoom toward Wednesday's actual event rather than the centre of the frame.
    const magnification = innerWidth < 701 ? 1.94 : 1.22;
    const zoom = 1 + (magnification - 1) * (1 - ease(t, .40, .76));
    frame.style.transform = 'scale(' + zoom.toFixed(4) + ')';

    // Make room for the wrapped heading before it fades in. As the block docks,
    // smoothly release the offset so it lands on the real calendar event.
    const gap = Math.max(18, Math.min(36, innerHeight * .04));
    const blockOffset = single
      ? Math.max(0, sectionHeading.getBoundingClientRect().bottom + gap - blockTop)
        * ease(t,0,.035) * (1-ease(t,.23,.335))
      : 0;
    return { dock, blockOffset };
  }
  function endOffset() {
    return track.offsetTop + runway.offsetHeight;
  }
  return { draw, endOffset };
};
