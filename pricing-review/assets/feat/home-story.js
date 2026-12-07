(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const visuals = window.FeatVisuals;
  const clamp = n => Math.max(0, Math.min(1, n));
  const ramp = (x, start, end) => {
    const t = clamp((x - start) / (end - start));
    return t * t * (3 - 2 * t);
  };
  function reveal(el, amount) {
    el.style.opacity = amount;
    el.style.visibility = amount > .001 ? 'visible' : 'hidden';
    el.inert = amount < .98;
  }

  all('[data-go]').forEach(link => { link.href = window.ExSite.pages[link.dataset.go]; });
  const signup = $('ex-nav').shadowRoot?.querySelector('.btn--primary');
  if (signup) signup.textContent = 'Try it free';
  all('#heroCopy .hin0').forEach((el,i) => {
    el.style.setProperty('--in-d', (i * 105) + 'ms');
    el.classList.replace('hin0','hin');
  });

  const hero = visuals.v10hero($('#heroCal'), {trailRun:true});
  hero.run();
  const center = $('#centerPanel'), stage = $('#tbStage');
  const block = visuals.v10block(stage, {origin:hero.origin, center, linearTravel:true, completedFlight:true});
  const lower = visuals.v10hero($('#lowerCal'), {trailRun:true});
  lower.fill(1);
  $('#lowerCal').setAttribute('aria-label', 'The same October week, with the Lands End trail run on Wednesday.');
  const slots = all('.slot');
  // The traveling block occupies the Media slot. Only its three siblings need a separate view.
  const mediaMini = slots[3].firstElementChild;
  let stackSize = 0, rowExcess = 0;
  let fittedOrigin = null, fittedProgress = -1;
  const cards = slots.slice(0,3).map(slot => {
    const mini = slot.firstElementChild;
    return visuals.v10block(mini,{origin:hero.origin, center:mini.firstElementChild, manageOrigin:false});
  });
  const dimensions = $('#dimensions'), captions = all('.caption');
  const story = $('#tbStory'), lowerSection = $('#insightSection'), insights = $('#insights');
  // A sticky viewport origin keeps the moving face on the compositor while the calendar scrolls.
  const pickupLayer = document.createElement('div');
  pickupLayer.style.cssText = 'position:sticky;top:0;height:0;z-index:4;pointer-events:none';
  story.prepend(pickupLayer);
  // Keep the same composited face from pickup through the fan, headline and dock.
  const anchor = document.createElement('div');
  anchor.style.position = 'absolute';
  pickupLayer.append(anchor);
  const bridge = window.ExistenceCalendarBridge?.({lowerSection, lower});
  // Mirror the complete closing treatment, including the black area behind the footer.
  const closingGrid = $('.home-ending .close > ex-grid');
  if (closingGrid) {
    const opening = document.createElement('div');
    opening.className = 'opening-backdrop';
    opening.setAttribute('aria-hidden', 'true');
    opening.append(closingGrid.cloneNode(false));
    story.prepend(opening);
    new ResizeObserver(([entry]) => {
      story.style.setProperty('--opening-grid-depth', entry.contentRect.height + 'px');
    }).observe(closingGrid);
  }
  const screen = $('#insightScreen'), rail = $('.insight-controls');
  const calendarControls = rail;
  lowerSection.querySelector('.h10__shot').prepend(rail);
  reveal(rail, 0);
  const carousel = window.ExistenceInsights({screen,rail,line:$('#insightLine'),visuals,reduced});
  let insightsOpen = false, lastBlend = -1;
  const spreadOpacities = [.10, .30, .55, 1];
  const faceFade = [.21,.32];
  const fanStops = [.02,.40,.60,.98];
  let fanAnimations = [];
  let geometry = [], ready = false, position = 0, fan = 0, raf = 0, detailing = false;
  const cardTrack = document.createElement('div');
  cardTrack.className = 'card-track';
  dimensions.before(cardTrack);
  cardTrack.append(dimensions);
  function fitCardTrack() {
    const rowHeight = dimensions.offsetHeight;
    const viewport = document.documentElement.clientHeight;
    story.style.setProperty('--week-overlap', Math.min(rowHeight, viewport) + 'px');
    cardTrack.style.setProperty('--row-pin-top', Math.min(0, viewport - rowHeight) + 'px');
    cardTrack.classList.add('can-pin');
  }
  fitCardTrack();
  new ResizeObserver(fitCardTrack).observe(dimensions);
  addEventListener('resize', fitCardTrack);
  function measure() {
    fanAnimations.forEach(animation => animation.cancel());
    fanAnimations = [];
    fittedOrigin = null;
    const c = center.getBoundingClientRect();
    const row = dimensions.getBoundingClientRect();
    stackSize = c.width;
    rowExcess = Math.max(0,dimensions.offsetHeight-document.documentElement.clientHeight);
    Object.assign(anchor.style, {
      left:(c.left-pickupLayer.getBoundingClientRect().left)+'px', top:(c.top-row.top-rowExcess)+'px',
      width:stackSize+'px', height:stackSize+'px',
    });
    const parent = reduced.matches ? mediaMini : anchor;
    if (stage.parentElement !== parent) parent.append(stage);
    stage.style.transform = 'none';
    geometry = slots.map((slot,i) => {
      const mini = slot.firstElementChild;
      mini.style.transform = 'none';
      cards[i]?.scrub(1);
      const r = slot.getBoundingClientRect();
      return {x:c.x + c.width/2 - r.x - r.width/2, y:c.y + c.height/2 - r.y - r.height/2, scale:c.width/r.width, width:r.width};
    });
    // The leading and trailing positions of the track define one reversible
    // compositor timeline for all four cards, even during momentum scrolling.
    if ('ViewTimeline' in window && !reduced.matches) {
      const viewport = document.documentElement.clientHeight;
      const rowHeight = dimensions.offsetHeight;
      const length = viewport + cardTrack.offsetHeight;
      const pinned = cardTrack.offsetHeight - rowHeight;
      const start = Math.max(viewport, rowHeight);
      const timeline = new ViewTimeline({subject:cardTrack, axis:'block', inset:'0px'});
      slots.forEach((slot,i) => {
        const [open, apart, close, together] = fanStops;
        const offset = phase => (start + phase*pinned)/length;
        // Sample the flat turn on the scroll timeline so the return retraces the spread.
        const poses = Array.from({length:65}, (_, j) => {
          const progress = j / 64;
          return {transform:fanTransform(i, progress), opacity:fanOpacity(i, progress)};
        });
        const opening = poses.map((pose,j) => ({...pose,offset:offset(open+(apart-open)*j/64)}));
        const closing = poses.slice().reverse().map((pose,j) => ({...pose,offset:offset(close+(together-close)*j/64)}));
        const face = i === 3 ? stage : slot.firstElementChild;
        fanAnimations.push(face.animate([
          {...poses[0],offset:0}, ...opening, ...closing, {...poses[0],offset:1},
        ],{timeline,fill:'both'}));
      });
    }
    frame(true);
  }
  function motionPhase(p, start, end) {
    const t = clamp((p-start)/(end-start));
    return t*t*t*(10+t*(-15+6*t));
  }
  function fanOpacity(i, progress) {
    const entrance = i < cards.length ? ramp(progress, ...faceFade) : 1;
    const spread = ramp(progress, .18, .32) * (1 - ramp(progress, .68, .98));
    return entrance * (1 - (1 - spreadOpacities[i]) * spread);
  }
  function fanTransform(i, progress) {
    const g = geometry[i];
    const traveler = i === 3 && !reduced.matches;
    const turn = motionPhase(progress, 0, .32);
    const stagger = .014 * (3-i);
    const unfold = motionPhase(progress, .49+stagger, .92+stagger);
    const angle = 81 * turn * (1-unfold);
    const depart = motionPhase(progress, .20, .52);
    const land = motionPhase(progress, .42, .96);
    const resize = motionPhase(progress, .33, .90);
    // Camera distance and lateral spacing are proportional to the assembled
    // block, as in the 302px-wide reference. Only the front plane is rendered.
    const distance = stackSize * (1000/302);
    const split = (i-1.5) * stackSize * (2.8*turn + 49*depart)/302 * (1-land);
    const travel = traveler ? -land : 1-land;
    const scale = traveler ? 1+(1/g.scale-1)*resize : g.scale+(1-g.scale)*resize;
    return 'translate3d('+(g.x*travel+split)+'px,'+g.y*travel+'px,0) perspective('+distance+'px) scale3d('+scale+','+scale+','+scale+') rotateY('+angle+'deg)';
  }
  function midpoint(el) {
    const rect = el.getBoundingClientRect();
    return rect.top + rect.height / 2;
  }
  function draw() {
    const blockTop = pickupLayer.getBoundingClientRect().top + anchor.offsetTop;
    const handoff = bridge?.draw(position, blockTop);
    const leaving = position <= 1;
    const pickingUp = !reduced.matches && position < 1;
    // Before a tall row pins, follow its remaining scroll into place.
    const rowOffset = !reduced.matches && position === 1
      ? Math.max(0,dimensions.getBoundingClientRect().top+rowExcess) : 0;
    const offsetY = rowOffset + (handoff?.blockOffset ?? 0);
    anchor.style.transform = offsetY ? 'translateY('+offsetY+'px)' : 'none';
    // Keep the departure at reading height as the calendar scrolls away.
    const c = center.getBoundingClientRect();
    const travel = clamp(position-1);
    let lift = position, flightMid;
    if (pickingUp) {
      const end = cardTrack.offsetTop;
      const scrolled = -story.getBoundingClientRect().top;
      const destination = midpoint(center) - (end - scrolled);
      const source = midpoint(hero.origin) + scrolled;
      const start = Math.min(end - 1, Math.max(0, source - destination - 28));
      hero.closeDrawer(ramp(scrolled,0,start + end*.08));
      lift = clamp((scrolled-start)/Math.max(1,end-start));
      // Match the calendar's upward velocity at lift-off, then brake to reading height.
      const gap = source-start-destination;
      flightMid = gap > 0
        ? destination + gap * (1-clamp((scrolled-start)/Math.min(end-start,2*gap)))**2
        : destination + gap * (1-ramp(lift,0,1));
    } else if (leaving) {
      hero.closeDrawer(position);
    }
    const dock = handoff?.dock ?? ramp(travel, 0, .79);
    // AI Summary replaces the calendar content inside the same product frame.
    const blend = ramp(travel, .835, .96);
    if (blend !== lastBlend) {
      screen.style.opacity = blend;
      if (blend === 0) carousel.reset();
      lastBlend = blend;
    }
    // Let the product view settle before its caption enters. Leave a small
    // buffer on reverse scroll so a trackpad nudge cannot restart the entrance.
    const showInsights = insightsOpen ? travel > .925 : travel >= .96;
    if (insightsOpen !== showInsights) {
      insightsOpen = showInsights;
      carousel.reveal(showInsights);
    }
    const progress = leaving ? lift : 1-dock;
    const origin = leaving ? hero.origin : lower.origin;
    if (!fanAnimations.length) {
      slots.forEach((slot,i) => {
        const face = i === 3 && !reduced.matches ? stage : slot.firstElementChild;
        face.style.transform = fanTransform(i,fan);
        face.style.opacity = fanOpacity(i,fan);
        if (i === 3 && reduced.matches) stage.style.opacity = 1;
      });
    }
    // While the headline appears the centered face stays in its existing layer and layout.
    const centered = progress === 1;
    const stationary = centered || progress === 0;
    if (!stationary || fittedOrigin !== origin || fittedProgress !== progress) {
      const r = stage.getBoundingClientRect();
      // A mid-turn resize can make the projected width a hairline. Lay the
      // settled face out in its own square before applying the outer projection.
      const flatCenter = centered && !reduced.matches;
      const target = pickingUp ? {x:c.left,y:c.top,size:c.width} : {x:r.left,y:r.top,size:flatCenter ? stackSize : r.width};
      const baseWidth = reduced.matches ? geometry[3].width : stackSize;
      block.scrub(progress,0,{origin,...target,midY:flightMid,coordinateScale:flatCenter ? 1 : r.width/baseWidth || 1});
      fittedOrigin = stationary ? origin : null;
      fittedProgress = progress;
    }
    // Prepare the four different views while they are turned, so their content
    // is already visible when the panels swing forward. Playback resumes on landing.
    if (fan >= .27 && !detailing && !reduced.matches) {
      cards[0].previewStep(1, 0);
      cards[1].previewStep(2, 1.9);
      cards[2].previewStep(3, 1.75);
      block.previewStep(4, 1.55);
      detailing = true;
    }
    stage.style.setProperty('--media-reveal', ramp(fan,.29,.55));
    const resting = fan === 1 && !document.hidden;
    if (resting) block.step(4);
    else if (!fan) block.step(0);
    else block.holdMedia();
    dimensions.style.visibility = 'visible';
    dimensions.inert = fan < .95;
    dimensions.querySelector('header').style.opacity = ramp(fan,.70,.96);
    const insightVisibility = ramp(position,1.72,1.93);
    reveal(insights,insightVisibility);
    if (calendarControls) reveal(calendarControls,insightVisibility);
    slots.forEach((slot,i) => {
      captions[i].style.opacity = ramp(fan,.72,1);
    });
    if (resting) {
      detailing = true;
      cards.forEach((card,i) => card.step(i+1, i === 1 ? () => card.parts.VA.V.rate(.89,1,0) : undefined));
    } else if (detailing) {
      if (fan) cards.forEach(card => card.holdStep());
      else {
        cards.forEach(card => card.step(0));
        detailing = false;
      }
    }
    const inInsights = insightsOpen && lowerSection.getBoundingClientRect().bottom > innerHeight * .3;
    carousel.setActive(inInsights);

  }
  const backdrop = $('#block-backdrop'), pageGrid = $('#top > ex-grid');
  let backdropOpacity = -1;
  function frame(force = false) {
    raf = 0;
    if (!ready) return;
    const first = cardTrack.offsetTop, second = bridge.endOffset();
    const hold = reduced.matches ? 0 : cardTrack.offsetHeight - Math.min(dimensions.offsetHeight, document.documentElement.clientHeight);
    const release = first + hold;
    const y = -story.getBoundingClientRect().top;
    const target = y < first ? clamp(y/first) : 1 + clamp((y-release)/(second-release));
    // Settle before pickup, then keep one still background through the full dock.
    // Scroll distance controls both fades so reversing direction retraces the same blend.
    const still = reduced.matches ? 0 : ramp(y, 0, first * .24) *
      (1 - ramp(y, second, second + document.documentElement.clientHeight * .65));
    if (backdrop && still !== backdropOpacity) {
      backdrop.style.opacity = still;
      pageGrid?.toggleAttribute('paused', still > 0);
      backdropOpacity = still;
    }
    if (target > .025 && !hero.over) hero.finish();
    const previous = position;
    position = target;
    // The same scroll position always gives the same geometry in either direction.
    // A tall row first scrolls far enough to bring its bottom edge into view.
    if (reduced.matches) {
      position = Math.round(position);
      fan = position === 1 ? 1 : 0;
    } else {
      const pinned = cardTrack.offsetHeight - dimensions.offsetHeight;
      const phase = (y - release + pinned) / Math.max(1,pinned);
      fan = Math.min(clamp((phase-fanStops[0])/(fanStops[1]-fanStops[0])),
        clamp((fanStops[3]-phase)/(fanStops[3]-fanStops[2])));
    }
    if (!force && previous === 2 && position === 2) {
      // Below the landing, only playback visibility can change with scrolling.
      carousel.setActive(lowerSection.getBoundingClientRect().bottom > innerHeight * .3);
    } else {
      draw();
    }
    if (target > .025 && !hero.over) schedule();
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(() => frame());
  }
  Promise.all([block.ready,...cards.map(c=>c.ready)]).then(() => {
    ready = true;
    measure();
    schedule();
    new ResizeObserver(() => { measure(); schedule(); }).observe(story);
    addEventListener('scroll',schedule,{passive:true});
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { block.holdMedia(); cards.forEach(card => card.holdStep()); }
    else schedule();
  });
  reduced.addEventListener('change', () => { block.step(0); if (ready) measure(); });

  const aiStage = $('#aiStage');
  const runPreview = aiStage.hasAttribute('data-run-preview');
  const ai = visuals.v9ai(aiStage, {aw:1560,h:625,load:true,edge:false,runPreview});
  const planning = $('.light-sections .planning-sheet');
  if (planning) visuals.planningAssistant(planning, planning.querySelector('.planning-prompt'), planning.querySelector('.planning-reply'));
  const merge = $('.calendar-merge');
  if (merge) {
    const duration = 8000;
    const tracks = [...merge.querySelectorAll('.calendar-join path')];
    const rings = [...merge.querySelectorAll('.send-ring')];
    const rows = [...merge.querySelectorAll('.calendar-hour')];
    const sendTimes = [1300, 2400, 3500];
    const travel = 620;
    const signals = tracks.map((track, index) => {
      const signal = track.cloneNode(false);
      signal.setAttribute('class', 'calendar-signal');
      signal.style.color = index === 0 ? '#a9e9d7' : '#b3e7f4';
      signal.setAttribute('stroke', 'currentColor');
      track.parentNode.append(signal);
      return signal;
    });
    merge.classList.add('merge-ready');
    let visible = false;
    let animations = [];

    // Every cue is measured from the same frame, including the loop reset.
    function cue(element, timedFrames) {
      const frames = timedFrames.map(([time, style]) => ({...style, offset: time / duration}));
      frames.push({...frames[frames.length - 1], offset: 1});
      animations.push(element.animate(frames, {duration, iterations: Infinity, fill: 'both'}));
    }
    function playMerge() {
      cue(merge, [[0,{opacity:0}], [320,{opacity:1}], [7460,{opacity:1}], [7950,{opacity:0}]]);
      tracks.forEach(track => cue(track, [
        [0,{strokeDashoffset:100}], [160,{strokeDashoffset:100,easing:'cubic-bezier(.45,0,.22,1)'}],
        [1080,{strokeDashoffset:0}]
      ]));
      const thinking = merge.querySelector('.merge-thinking');
      cue(thinking, [[0,{opacity:0}], [520,{opacity:0}], [940,{opacity:1}],
        [4540,{opacity:1}], [4820,{opacity:0}]]);
      cue(thinking, [[0,{backgroundPosition:'100% 0'}], [880,{backgroundPosition:'100% 0'}],
        [4450,{backgroundPosition:'-500% 0'}]]);
      cue(merge.querySelector('.merge-date'), [[0,{opacity:0}], [4720,{opacity:0}], [5080,{opacity:1}]]);
      const ringFrames = rings.map(() => [[0,{opacity:0}]]);
      const pulseFrames = signals.map(() => [[0,{opacity:0,strokeDashoffset:0}]]);
      rows.forEach((row, i) => {
        const source = row.dataset.source === 'personal' ? 0 : 1;
        const send = sendTimes[i], arrive = send + travel;
        ringFrames[source].push([send-120,{opacity:0}], [send+80,{opacity:.9}],
          [arrive-120,{opacity:.6}], [arrive+60,{opacity:0}]);
        pulseFrames[source].push([send,{opacity:0,strokeDashoffset:0}],
          [send+70,{opacity:1,strokeDashoffset:-11}], [arrive-60,{opacity:1,strokeDashoffset:-90}],
          [arrive,{opacity:0,strokeDashoffset:-100}]);
        cue(row.querySelector('.merge-placeholder'), [
          [0,{opacity:0,backgroundPosition:'100% 0'}], [send-80,{opacity:0,backgroundPosition:'100% 0'}],
          [send+120,{opacity:1,backgroundPosition:'76% 0'}], [arrive,{opacity:1,backgroundPosition:'5% 0'}],
          [arrive+240,{opacity:0,backgroundPosition:'0% 0'}]
        ]);
        const waiting = {opacity:0,filter:'blur(3px)',transform:'translateY(4px)'};
        cue(row.querySelector('span'), [[0,waiting], [arrive,{...waiting,easing:'cubic-bezier(.18,.74,.23,1)'}],
          [arrive+400,{opacity:1,filter:'blur(0px)',transform:'translateY(0)'}]]);
      });
      rings.forEach((ring,i) => cue(ring,ringFrames[i]));
      signals.forEach((signal,i) => cue(signal,pulseFrames[i]));
      const start = document.timeline.currentTime;
      animations.forEach(animation => { animation.startTime = start; });
    }
    function syncPlayback() {
      if (visible && !document.hidden && !reduced.matches) {
        if (!animations.length) playMerge();
      } else {
        animations.forEach(animation => animation.cancel());
        animations = [];
      }
    }
    new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      if (!entry.isIntersecting) visible = false;
      else if (entry.intersectionRatio >= .35) visible = true;
      syncPlayback();
    }, {threshold:[0,.35]}).observe(merge);
    reduced.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
  }
  const streams = visuals.v9streams($('#streamsStage'), {h:496});
  new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-on');
        if (!reduced.matches) streams?.restart();
      } else streams?.pause();
    }
  }, {threshold:.18}).observe($('#streamsStage'));
  if (runPreview) {
    const calendar = aiStage.querySelector('.v5-lay');
    let entryObserver, entryShare;
    function watchCalendar() {
      const height = calendar.getBoundingClientRect().height;
      if (!height) return;
      // On short screens use the portion of the calendar the viewport can actually show.
      const share = .85 * Math.min(1, document.documentElement.clientHeight / height);
      if (entryShare === share) return;
      entryShare = share;
      entryObserver?.disconnect();
      entryObserver = new IntersectionObserver(entries => {
        const entry = entries[entries.length - 1];
        if (entry.isIntersecting && entry.intersectionRatio >= share) ai.setVisible(true);
      }, {threshold:share});
      entryObserver.observe(calendar);
    }
    watchCalendar();
    new ResizeObserver(watchCalendar).observe(calendar);
    addEventListener('resize', watchCalendar);
    // On mobile the Assistant sits below the calendar. Keep playing while the visitor reads it.
    new IntersectionObserver(entries => {
      if (!entries[entries.length - 1].isIntersecting) ai.setVisible(false);
    }).observe(aiStage);
    reduced.addEventListener('change', () => {
      if (reduced.matches) ai.still();
      else {
        ai.seek(0);
        ai.setVisible(false);
        entryObserver?.unobserve(calendar);
        entryObserver?.observe(calendar);
      }
    });
  } else {
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) ai.goto(2);
      else if (ai.part >= 0) ai.rest();
    }, {threshold:.2}).observe(aiStage);
  }
})();
