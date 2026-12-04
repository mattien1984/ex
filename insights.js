/* The same October week drives the four views. The summary uses the original
   product scene, including its pinned week, cited Time Blocks and reflections. */
window.ExistenceInsights = function ({screen, rail, line, visuals, reduced}) {
  const playbackRate = 2;
  const records = [
    {name:'AI Summary', film:'summary', duration:12000, headline:'See what your time reveals.', line:'Discover patterns and connections you might never see on your own.'},
    {name:'Alignment', film:'dx-alignment', media:'dx-alignment-patterns', entry:'dx-alignment-patterns-entry', still:'dx-alignment-patterns-still', start:0, duration:7500, line:'Set weekly time goals for Work, Life, Health, and Sleep. See how closely your actual time matches.'},
    {name:'Energy', film:'dx-energy', media:'dx-energy-patterns', entry:'dx-energy-patterns-entry', still:'dx-energy-patterns-still', start:0, duration:7500, line:'Discover the activities, people, and places connected to your highest and lowest energy.'},
    {name:'Time', film:'dx-time', entry:'dx-time-entry', start:.6, end:4.8, still:'dx-time-open', duration:6200, line:'See exactly where your time goes, across every aspect of your life.'},
  ];
  const tabs = document.createElement('div');
  tabs.className = 'insights-tabs';
  tabs.setAttribute('role','tablist');
  tabs.setAttribute('aria-label','Insight views');
  const play = document.createElement('button');
  play.type = 'button';
  play.className = 'insights-play';
  rail.replaceChildren(tabs, play);
  rail.setAttribute('role','group');
  rail.setAttribute('aria-label','Insights playback');
  line.replaceChildren();
  screen.replaceChildren();
  screen.removeAttribute('aria-hidden');
  screen.setAttribute('role','tabpanel');
  screen.setAttribute('aria-describedby',line.id);
  let selected = 0, elapsed = 0, last = 0, frame = 0, active = false;
  let paused = reduced.matches;
  const asset = name => 'assets/v10/'+name;

  records.forEach((record, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('role','tab');
    button.id = 'insights-tab-'+index;
    button.dataset.film = record.film;
    button.setAttribute('aria-controls',screen.id);
    button.textContent = record.name;
    record.button = button;
    tabs.append(button);
    const description = document.createElement('span');
    const label = document.createElement('strong');
    label.textContent = record.name;
    label.dataset.film = record.film;
    description.append(label);
    if (record.headline) {
      const headline = document.createElement('b');
      headline.textContent = record.headline;
      description.append(headline, document.createElement('br'));
    }
    description.append(record.line);
    record.description = description;
    line.append(description);
    const layer = document.createElement('div');
    layer.className = 'insights-layer';
    layer.setAttribute('aria-hidden','true');
    screen.append(layer);
    record.layer = layer;
    button.addEventListener('click',()=>select(index));
    button.addEventListener('keydown',event=>{
      const target = {ArrowRight:(index+1)%4, ArrowLeft:(index+3)%4, Home:0, End:3}[event.key];
      if(target===undefined)return;
      event.preventDefault();
      select(target);
      records[target].button.focus();
    });
  });

  function prepare(record) {
    if (record.ready) return;
    record.ready = true;
    if (record.film === 'summary') {
      const host = document.createElement('div');
      host.className = 'insights-summary';
      record.layer.append(host);
      const kit = visuals.__kit;
      const layout = kit.stage(host, 960, 590, 'v5c');
      record.scene = kit.SEES.insights(layout,{AW:960,AH:590,X0:55,CH:225,CHART:265});
      new ResizeObserver(()=>{record.scene.parts.again(); if(selected===0) drawSummary();}).observe(host);
      return;
    }
    const poster = new Image();
    poster.alt = '';
    const video = document.createElement('video');
    video.muted = video.playsInline = true;
    video.preload = 'auto';
    video.defaultPlaybackRate = video.playbackRate = playbackRate;
    video.style.visibility = 'hidden';
    record.layer.append(poster,video);
    record.video = video;
    record.poster = poster;
    video.addEventListener('playing',()=>{if(!reduced.matches)video.style.visibility = 'visible';});
    video.addEventListener('error',()=>{ video.style.visibility='hidden'; poster.src=asset((record.still || record.film)+'.webp'); });
    if(!reduced.matches) loadVideo(record);
  }

  function loadVideo(record) {
    if (!record.video.hasAttribute('src')) {
      record.video.src = asset((record.media || record.film)+'.mp4#t='+record.start);
    }
  }

  function drawSummary(){
    const r=records[0];
    if(!r.scene)return;
    // This scene originally included two more tabs. Stop before its internal Time
    // tab takes over, leaving carousel selection entirely under this controller.
    const time = reduced.matches ? .9 : Math.min(6.78, .65+Math.max(0,elapsed-750)/1550);
    r.scene.render(time);
  }

  function syncPlayback(){
    if(frame)cancelAnimationFrame(frame);
    frame=0; last=0;
    const canPlay=active && !paused && !document.hidden;
    records.forEach((r,i)=>{
      if(!r.video)return;
      if(i!==selected || !canPlay || reduced.matches || r.video.ended || (r.end && r.video.currentTime>=r.end)){
        r.video.pause();
      }else{
        loadVideo(r);
        r.video.play().catch(()=>{});
      }
    });
    play.setAttribute('aria-label',paused?'Play Insights walkthrough':'Pause Insights walkthrough');
    play.title = play.getAttribute('aria-label');
    play.dataset.paused = String(paused);
    if(canPlay)frame=requestAnimationFrame(tick);
  }

  function tick(now){
    elapsed += last ? Math.min(100,now-last) * playbackRate : 0;
    last=now;
    const record=records[selected];
    if(selected===0)drawSummary();
    if(record.video && record.end && !record.video.paused && record.video.currentTime>=record.end){
      record.video.pause();
      record.video.currentTime=record.end;
    }
    if(elapsed>=record.duration){select((selected+1)%records.length);return;}
    frame=requestAnimationFrame(tick);
  }

  function select(index){
    const record=records[index];
    selected=index; elapsed=0; last=0;
    prepare(record);
    tabs.style.setProperty('--selection',index);
    line.style.setProperty('--callout-step',index);
    screen.setAttribute('aria-labelledby',record.button.id);
    records.forEach((r,i)=>{
      const on=i===index;
      r.layer.classList.toggle('is-current',on);
      r.button.setAttribute('aria-selected',String(on));
      r.button.tabIndex=on?0:-1;
      r.description.setAttribute('aria-hidden',String(!on));
    });
    if(record.video){
      record.video.style.visibility='hidden';
      record.poster.src=asset(((reduced.matches || paused)? (record.still||record.film) : record.entry)+'.webp');
      if(record.video.readyState>=1)record.video.currentTime=record.start;
    }else drawSummary();
    syncPlayback();
  }

  play.addEventListener('click',()=>{paused=!paused;syncPlayback();});
  document.addEventListener('visibilitychange',syncPlayback);
  reduced.addEventListener('change',()=>{paused=reduced.matches;select(selected);});
  select(0);

  return {
    reset() {
      if (selected !== 0 || elapsed !== 0) select(0);
    },
    reveal(visible){
      line.classList.toggle('is-open',visible);
    },
    setActive(value){if(active!==value){active=value;syncPlayback();}}
  };
};
