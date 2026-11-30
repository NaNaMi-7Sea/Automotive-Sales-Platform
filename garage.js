(() => {
  'use strict';
  function mount() {
    const garage = document.querySelector('#garage');
    const layers = document.querySelector('#night-layers');
    if (!garage || !layers || garage.querySelector('#garage-camera')) return;
    const copy = {
      camera: ['Night garage', '夜间车库'], heading: ['After hours.', '闭馆之后。'],
      monitor: ['Security feed', '安防监控'], channel: ['CAM 03 · SENTRY', 'CAM 03 · 真眼'],
      plate: ['BAY 03', '03 号车位'], motion: ['MOTION DETECTED', '检测到移动'],
      caption: ['Showroom closed. Vehicle secured.', '展厅已关闭，车辆已锁。'],
      alert: ['Vehicle locked. Driver’s seat occupied.', '车辆已锁，驾驶位检测到乘员。'],
      keyTag: ['Dark Sight enabled. The key tag is legible in the rear-view mirror: TEMOC.', '黑暗视域已开启。后视镜里能读到钥匙签：TEMOC。'],
      alt: ['Security camera view of the Corvette parked in Bay 03 after closing', '闭馆后，安防监控中的科尔维特停在 03 号车位'],
      terminal: ['Door access · overnight report', '门禁系统 · 夜间记录'],
      eye1: ['The showroom is empty.', '展厅里没有人。'], eye2: ['The seats are not.', '可座位上有人。'],
      eye3: ['Check the mirror.', '看看后视镜。'], rear: ['Something moved in the rear-view mirror.', '后视镜里，有东西动了。'],
      after: ['You left the keys inside.', '你把钥匙留在了车里。'], key: ['Keys taken', '钥匙已取走'],
      keyReady: ['Keys in showroom', '钥匙在展厅'],
      titleDay: ['Hearthly Motors | Pre-owned showroom','Hearthly Motors | 二手车展厅'],
      titleNight: ['Hearthly Motors | After hours','Hearthly Motors | 闭馆之后'],
      titleGate: ['Hearthly Motors | Door access log','Hearthly Motors | 门禁记录'],
      titleEyes: ['Hearthly Motors | Occupant detected','Hearthly Motors | 检测到乘员'],
      titleMirror: ['Hearthly Motors | Check the mirror','Hearthly Motors | 看看后视镜'],
      titleAfter: ['Hearthly Motors | Keys taken','Hearthly Motors | 钥匙已取走'],
      titleHidden: ['The car is still here.','车还在这里。'],
      soundOff: ['Ambient sound off','环境音：关'], soundOn: ['Ambient sound on','环境音：开'], soundFail: ['Sound unavailable','环境音不可用'],
      soundPending: ['Ambient sound pending','环境音：待播放']
    };
    const crowEntry = ['03:13:57   The crows outside the west gate all took flight.', '03:13:57   西门外，乌鸦突然全飞了。'];
    const logCopy = [
      ['22:00:00   SHOWROOM CLOSED', '22:00:00   展厅已闭馆'],
      ['22:00:01   Bay 03 / Corvette', '22:00:01   03 号车位 / 科尔维特'],
      ['22:00:02   Ignition off', '22:00:02   点火开关关闭'],
      ['22:00:03   Key cabinet sealed', '22:00:03   钥匙柜已封存'],
      ['22:00:04   Doors locked', '22:00:04   车门已锁'],
      ['22:00:05   Cabin empty', '22:00:05   驾驶舱无人'],
      ['03:13:55   Work order 1896: three on duty.', '03:13:55   工单 1896：三人到岗。'],
      crowEntry,
      ['03:13:59   Evacuation count: three. Who’s in the car?', '03:13:59   撤离清点：三人。车里是谁？'],
      ['03:14:00   Driver’s seat sensor active', '03:14:00   驾驶位传感器触发'],
      ['03:14:01   Occupants: 1', '03:14:01   乘员人数：1'],
      ['03:14:02   Checking key cabinet…', '03:14:02   正在核对钥匙柜…'],
      ['03:14:03   Key missing', '03:14:03   未找到车辆钥匙'],
      ['03:14:04   Mirror position changed', '03:14:04   后视镜位置改变'],
      ['03:14:05   Passenger door unlocked', '03:14:05   副驾驶车门已解锁'],
      ['03:14:06   Access granted', '03:14:06   已授予通行权限'],
      ['Take a seat.', '请上车。']
    ];
    const language = () => document.documentElement.lang.startsWith('zh') ? 1 : 0;
    const tr = key => copy[key][language()];
    const clamp = (v, min=0, max=1) => Math.max(min, Math.min(v, max));
    const themeDefault = {bg:'#f7f8f7', fg:'#152128', ac:'#226692'};
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const maskPhoto = 'assets/garage-mask.webp';
    garage.innerHTML = `
      <div class="ng-feed-section"><div class="ng-camera-wrap">
        <div class="ng-camera-head"><div><span class="ng-kicker" data-ng="camera"></span><h2 data-ng="heading"></h2></div><span class="ng-hud-tag" data-ng="monitor"></span></div>
        <div id="garage-camera">
          <div class="ng-camera-image"><img src="assets/corvette-bay03.webp" width="1672" height="941" alt="" loading="lazy"></div>
          <div class="ng-interference" aria-hidden="true"></div><div class="ng-hud">
            <div class="ng-hud-row"><span class="ng-hud-rec" data-ng="channel"></span><span class="ng-hud-clock"></span></div>
            <div class="ng-hud-row"><span class="ng-hud-motion" data-ng="motion"></span><span data-ng="plate"></span></div>
          </div>
        </div><p class="ng-camera-note"><time>22:00</time><span></span></p>
      </div></div>
      <div id="garage-log" data-bg="#101316" data-fg="#c3c9c7" data-ac="#ca9b67" data-d=".86">
        <div class="ng-stick"><div class="ng-term" id="garage-terminal"><div class="ng-term-title" data-ng="terminal"></div>
          ${logCopy.map((_,i)=>`<div class="ng-line ${i>=13?'ng-red':i>=9?'ng-warn':''} ${i===16?'ng-big':''}"></div>`).join('')}
          <span class="ng-cursor" aria-hidden="true"></span></div></div>
      </div><div id="garage-eyes" data-bg="#0c0c0d" data-fg="#d3ccc3" data-ac="#a54b3a" data-d=".93">
        <div class="ng-stick"><div class="ng-eye-array">
          <svg class="ng-eye-trace" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="ng-eye-bone" x2=".24" y2="1"><stop stop-color="#82715e"/><stop offset=".42" stop-color="#ddd1b6"/><stop offset=".7" stop-color="#c0ac89"/><stop offset="1" stop-color="#71574a"/></linearGradient>
              <radialGradient id="ng-eye-iris"><stop offset=".45" stop-color="#200b0c"/><stop offset=".71" stop-color="#84352b"/><stop offset=".86" stop-color="#a35a43"/><stop offset="1" stop-color="#23100f"/></radialGradient>
            </defs>
            <g fill="none" stroke-linejoin="round">
              <path class="ng-engraving" d="M148 25H15L200 291 385 25H252 M159 25h9m64 0h9"/>
              <path class="ng-engraving-faint" d="M120 18H3l197 280L397 18H280 M34 13h57m218 0h57"/>
              <path class="ng-engraving" d="m190 23 10-6 10 6-10 6z M200 9v6m0 16v9"/>
              <path class="ng-engraving-faint" d="m52 74 8-5m36 67 8-5m36 67 8-5m200-119-8-5m-36 67-8-5m-36 67-8-5"/>
            </g>
          </svg>
          <div class="ng-eye-words"><p data-ng="eye1"></p><p data-ng="eye2"></p><p data-ng="eye3"></p></div>
        </div></div>
      </div><div id="garage-end" data-bg="#040404" data-fg="#cec7bf" data-ac="#be4634" data-d="1">
        <div class="ng-stick"><div class="ng-reflection" aria-hidden="true"><img class="ng-mirror-face" alt="" decoding="async" width="1254" height="1254"></div>
          <p class="ng-end-text" data-ng="rear"></p><p class="ng-after" data-ng="after"></p></div>
      </div>`;
    layers.innerHTML = `<div class="ng-vignette"></div><canvas class="ng-noise" width="320" height="180"></canvas><div class="ng-scan"></div>
      <div id="garage-scare" aria-hidden="true"><div class="ng-scare-stage"><img class="ng-scare-face" alt="" decoding="async" width="1254" height="1254"></div></div>`;
    layers.setAttribute('aria-hidden','true');
    const find = selector => garage.querySelector(selector);
    const camera = find('#garage-camera');
    const cameraNote = find('.ng-camera-note');
    const cameraPhoto = camera.querySelector('img');
    const motion = find('.ng-hud-motion');
    const log = find('#garage-log'), eyeStage = find('#garage-eyes'), end = find('#garage-end');
    const lines = Array.from(log.querySelectorAll('.ng-line'));
    const crowIndex = logCopy.indexOf(crowEntry);
    let crowEntryPassed = false;
    const words = Array.from(eyeStage.querySelectorAll('.ng-eye-words p'));
    const mirror = find('.ng-mirror-face'), rear = find('.ng-end-text'), after = find('.ng-after');
    const noise = layers.querySelector('.ng-noise'), scan = layers.querySelector('.ng-scan'), vignette = layers.querySelector('.ng-vignette');
    const scare = layers.querySelector('#garage-scare');
    const scarePhoto = scare.querySelector('.ng-scare-face');
    let maskState = 'idle';
    function loadMask() {
      if (maskState !== 'idle') return;
      maskState = 'loading';
      mirror.src = scarePhoto.src = maskPhoto;
      Promise.all([mirror.decode(), scarePhoto.decode()]).then(() => {
        maskState = 'ready';
        mirror.parentElement.style.setProperty('--mirror-photo', `url("${maskPhoto}")`);
        requestFrame();
      }, () => {
        maskState = 'unavailable';
        requestFrame();
      });
    }
    const noiseCtx = noise.getContext('2d');
    const pixels = noiseCtx.createImageData(320,180);
    const fontRoot = document.documentElement;
    let dread=0, inside=false, finished=false, visits=0, showAlert=false, hasNightRecord=false, pending=false;
    let lastPointer=null;
    let audioCtx=null, master=null, padGain=null, droneGain=null, noiseGain=null, filter=null, pads=[], noiseBuffer=null, soundFailed=false;
    let soundWanted=true;
    const transientSources=new Set();
    const soundButton=document.querySelector('#sound');
    const finePointer=matchMedia('(any-pointer: fine)');
    const eyeArray=find('.ng-eye-array');
    const eyeContour='M5 25C17 21 29 7 48 7S80 22 91 25C74 29 65 42 47 42S17 30 5 25Z';
    const eyes=[
      [8,12,.08], [92,12,.08],
      [20,36,.28], [80,36,.28],
      [32,60,.48], [68,60,.48],
      [50,88,.68]
    ].map(([x,y,threshold],index)=>{
      const node=document.createElement('span');
      node.className='ng-eye';
      node.setAttribute('aria-hidden','true');
      node.dataset.eyeOrder=index+1;
      node.style.left=x+'%';
      node.style.top=y+'%';
      const lid='ng-eye-lid-'+index;
      node.innerHTML=`<svg viewBox="0 0 96 50" aria-hidden="true">
        <defs><clipPath id="${lid}"><path d="${eyeContour}"/></clipPath></defs>
        <path d="M1 25Q24 23 36 13M60 35Q79 30 95 25" fill="none" stroke="#873d38" stroke-width="1.2"/>
        <path d="M6 25Q46 22 89 25" fill="none" stroke="#b16a57" stroke-width="1"/>
        <g class="ng-eye-aperture">
          <path d="M4 22Q28 0 48 3T93 23M9 30Q37 54 62 44" fill="none" stroke="#893e35" stroke-width="1.5"/>
          <path d="${eyeContour}" fill="url(#ng-eye-bone)" stroke="#deccb0" stroke-width="1.2"/>
          <g clip-path="url(#${lid})"><g class="ng-pupil">
            <circle cx="48" cy="25" r="16.5" fill="url(#ng-eye-iris)" stroke="#402323" stroke-width="1.2"/>
            <circle cx="48" cy="25" r="8.8" fill="#070708"/>
            <circle cx="43.6" cy="19.5" r="1.6" fill="#e6d7ba" opacity=".78"/>
          </g></g>
        </g></svg>`;
      eyeArray.append(node);
      return {node,threshold,aperture:node.querySelector('.ng-eye-aperture')};
    });
    const anchors=Array.from(document.querySelectorAll('[data-d]')).map(el=>({
      el: el===garage ? find('.ng-feed-section') : el,
      values: el.dataset
    }));
    function setKey() {
      document.querySelectorAll('[data-key-status]').forEach(node=>{node.textContent=tr(finished?'key':'keyReady');});
    }
    function setSoundLabel() {
      if(!soundButton) return;
      const state = !soundWanted ? 'off' : soundFailed ? 'unavailable' : audioRunning() ? 'on' : 'pending';
      const label = tr({off:'soundOff',unavailable:'soundFail',on:'soundOn',pending:'soundPending'}[state]);
      const text=soundButton.querySelector('[data-sound-label]');
      if(text) text.textContent=label;
      soundButton.setAttribute('aria-label',label);
      soundButton.setAttribute('aria-pressed',String(soundWanted));
      soundButton.dataset.soundState=state;
    }
    function status() {
      const alert = showAlert || visits>1;
      cameraNote.classList.toggle('is-alert',alert);
      cameraNote.querySelector('time').textContent=alert?'03:14':'22:00';
      cameraNote.querySelector('span').textContent = tr(visits > 1 ? 'keyTag' : showAlert ? 'alert' : 'caption');
      const record=document.querySelector('#inspection [data-night-record]');
      if(record && hasNightRecord) {
        record.hidden=false;
        const text=record.querySelector('[data-night-record-text]');
        if(text) text.textContent=tr('alert');
      }
    }
    function updateLanguage() {
      garage.querySelectorAll('[data-ng]').forEach(el=>{el.textContent=tr(el.dataset.ng);});
      lines.forEach((el,i)=>{el.textContent=logCopy[i][language()];});
      cameraPhoto.alt=tr('alt');
      status(); setSoundLabel(); setKey(); updateTitle(); requestFrame();
    }
    function updateTitle() {
      const mid=innerHeight*.5;
      let key='titleDay';
      if(garage.getBoundingClientRect().top<=mid) {
        key='titleNight';
        if(log.getBoundingClientRect().top<=mid) key='titleGate';
        if(eyeStage.getBoundingClientRect().top<=mid) key='titleEyes';
        if(end.getBoundingClientRect().top<=mid) key=finished?'titleAfter':'titleMirror';
      }
      if(document.hidden && (key!=='titleDay' || finished)) key='titleHidden';
      const title=tr(key);
      if(document.title!==title) document.title=title;
    }
    function mix(a,b,f) {
      const rgb=[1,3,5].map(i=>{
        const x=parseInt(a.slice(i,i+2),16), y=parseInt(b.slice(i,i+2),16);
        return Math.round(x+(y-x)*f).toString(16).padStart(2,'0');
      });
      return '#'+rgb.join('');
    }
    function theme() {
      const i=anchors.findIndex(a=>a.el.getBoundingClientRect().bottom>innerHeight/2);
      const index=i<0?anchors.length-1:i;
      const current=anchors[index], next=anchors[Math.min(index+1,anchors.length-1)];
      const r=current.el.getBoundingClientRect();
      const ratio=clamp(((innerHeight*.5-r.top)/Math.max(1,r.height)-.55)/.45);
      for(const [attr,css] of [['bg','--bg'],['fg','--fg'],['ac','--accent']]) {
        fontRoot.style.setProperty(css,mix(current.values[attr]||themeDefault[attr],next.values[attr]||themeDefault[attr],ratio));
      }
      dread=+current.values.d + (+next.values.d-current.values.d)*ratio;
      fontRoot.style.setProperty('--d',dread.toFixed(3));
      const floor=inside?.12:0;
      noise.style.opacity=Math.max(floor,clamp((dread-.42)*.5,0,.28));
      vignette.style.opacity=Math.max(floor*2,clamp((dread-.3)*1.3));
      scan.style.opacity=clamp((dread-.7)*1.5,0,.5);
    }
    function progress(el) {
      const r=el.getBoundingClientRect();
      return clamp(-r.top/Math.max(1,r.height-innerHeight));
    }
    function updateCamera() {
      const r=camera.getBoundingClientRect();
      const position=clamp((innerHeight-r.top)/(innerHeight+r.height));
      const occupant=visits>1;
      motion.style.opacity=occupant?1:0;
      const alert=occupant || position>.57;
      if(alert!==showAlert){showAlert=alert;hasNightRecord ||= alert;status();}
    }
    let cabinFrame, occupiedShown=false;
    async function prepareCabin() {
      const patch=new Image();
      patch.src='assets/corvette-bay03-occupied.webp';
      await Promise.all([cameraPhoto.decode(),patch.decode()]);
      const canvas=document.createElement('canvas');
      canvas.width=cameraPhoto.naturalWidth;
      canvas.height=cameraPhoto.naturalHeight;
      canvas.setAttribute('aria-hidden','true');
      const context=canvas.getContext('2d');
      if(!context) return null;
      context.drawImage(cameraPhoto,0,0);
      cameraPhoto.after(canvas);
      return {context,patch};
    }
    async function updateCabin() {
      if(occupiedShown) return;
      try {
        cabinFrame ??= prepareCabin();
        const frame=await cabinFrame;
        if(frame && visits>1 && !occupiedShown) {
          // Composite at the source photograph's pixel coordinates before scaling the feed.
          frame.context.drawImage(frame.patch,370,200);
          occupiedShown=true;
        }
      } catch {
        // Keep the original photograph visible and retry on the next visit.
        cabinFrame=null;
      }
    }
    let inView=false;
    new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(entry.intersectionRatio>=.35 && !inView){
          visits++;
          updateCabin();
          if(visits===2) status();
          if(visits>1 && !reduced.matches) {
            const interference=find('.ng-interference');
            interference.style.opacity=.65;
            setTimeout(()=>{interference.style.opacity=0;},120);
          }
          inView=true;
        } else if(!entry.isIntersecting) inView=false;
      }
      requestFrame();
    },{threshold:[0,.35]}).observe(camera);
    function paintEyes(amount) {
      const bounds=eyeArray.getBoundingClientRect();
      const follow=lastPointer && finePointer.matches && bounds.bottom>0 && bounds.top<innerHeight;
      const cursor=follow && new DOMPoint(lastPointer.x+lastPointer.windowX-window.screenX,
        lastPointer.y+lastPointer.windowY-window.screenY);
      eyes.forEach(({node,threshold,aperture})=>{
        const t=clamp((amount-threshold)/.14);
        const open=t*t*(3-2*t);
        node.style.setProperty('--o',open);
        if(!cursor || !open) {
          node.style.removeProperty('--x');node.style.removeProperty('--y');
          return;
        }
        // Work in the aperture's coordinates, including its current vertical compression.
        const target=cursor.matrixTransform(aperture.getScreenCTM().inverse());
        const dx=target.x-48, dy=target.y-25;
        // A single multiplier preserves this ray while confining the pupil to an ellipse.
        const limit=Math.max(3,Math.hypot(dx/16,dy/7));
        node.style.setProperty('--x',dx/limit+'px');
        node.style.setProperty('--y',dy/limit+'px');
      });
      words.forEach((el,i)=>el.classList.toggle('on',amount>.25+i*.22));
    }
    function jumpscare() {
      inside=true;
      if (maskState === 'unavailable') {
        finished=true; setKey(); requestFrame(); return;
      }
      scare.classList.add('on');
      scream();
      setTimeout(()=>{
        scare.classList.remove('on'); finished=true; setKey(); requestFrame();
      },950);
    }
    function frame() {
      pending=false;
      theme();updateCamera();updateTitle();
      const shown=Math.floor(progress(log)*1.25*lines.length);
      lines.forEach((el,i)=>el.classList.toggle('on',i<shown));
      if (!crowEntryPassed && shown > crowIndex && !document.hidden) {
        const bounds = lines[crowIndex].getBoundingClientRect();
        if (bounds.top < innerHeight && bounds.bottom > 0) {
          crowEntryPassed = true;
          if (audioRunning()) playCrows();
        }
      }
      if (eyeStage.getBoundingClientRect().top <= innerHeight) loadMask();
      paintEyes(progress(eyeStage));
      const p=progress(end);
      mirror.style.opacity=inside?0:clamp(p*1.2,0,.73);
      mirror.parentElement.style.setProperty('--mirror-glint', inside ? 0 : clamp((p-.20)*2.2));
      mirror.parentElement.style.setProperty('--mirror-zoom', reduced.matches ? 1 : .88+p*.17);
      rear.style.opacity=inside?0:clamp(1-p*1.6);
      after.style.opacity=finished?1:0;
      // Decoding can finish after the visitor has scrolled away.
      if(p>.72 && !inside && maskState !== 'loading' && !document.hidden &&
          end.getBoundingClientRect().bottom > innerHeight / 2) jumpscare();
      adjustAudio();
    }
    function requestFrame() {
      if(!pending){pending=true;requestAnimationFrame(frame);}
    }
    addEventListener('scroll',requestFrame,{passive:true});
    addEventListener('resize',requestFrame);
    addEventListener('pointermove',event=>{
      if(event.pointerType==='touch' || !finePointer.matches) return;
      lastPointer={x:event.clientX,y:event.clientY,windowX:window.screenX,windowY:window.screenY};
      const box=eyeArray.getBoundingClientRect();
      if(box.bottom>0 && box.top<innerHeight) requestFrame();
    },{passive:true});
    addEventListener('pointerdown',event=>{
      if(event.pointerType==='touch' && lastPointer) {lastPointer=null;requestFrame();}
    },{passive:true});
    reduced.addEventListener('change',requestFrame);
    finePointer.addEventListener('change',requestFrame);
    document.addEventListener('motors:language',updateLanguage);
    document.addEventListener('visibilitychange', () => { updateTitle(); requestFrame(); });
    new MutationObserver(updateLanguage).observe(fontRoot,{attributes:true,attributeFilter:['lang']});
    function clock() {
      find('.ng-hud-clock').textContent=new Date().toLocaleTimeString('en-GB',{hourCycle:'h23'});
    }
    setInterval(clock,1000);
    setInterval(()=>{
      if(document.hidden || reduced.matches || +noise.style.opacity<.01) return;
      for(let i=0;i<pixels.data.length;i+=4){
        const shade=Math.random()*255;
        pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=shade;pixels.data[i+3]=255;
      }
      noiseCtx.putImageData(pixels,0,0);
    },50);
    function audioRunning() {
      return soundWanted && audioCtx?.state === 'running' && master !== null;
    }
    // Discard scheduled one-shots on interruption. Only the ambient bed resumes.
    function transient(source) {
      transientSources.add(source);
      source.addEventListener('ended',()=>transientSources.delete(source),{once:true});
      return source;
    }
    function clearTransients() {
      for(const source of transientSources) {
        source.disconnect();
        source.stop();
      }
      transientSources.clear();
    }
    function oscillator(type, frequency, destination) {
      const osc=audioCtx.createOscillator();
      osc.type=type;osc.frequency.value=frequency;osc.connect(destination);osc.start();
      return osc;
    }
    function gain(initial,destination) {
      const value=audioCtx.createGain();
      value.gain.value=initial;value.connect(destination);return value;
    }
    function buildAudio(ctx) {
      master=gain(.7,ctx.destination);
      filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1800;filter.connect(master);
      padGain=gain(0,filter);
      pads=[261.63,329.63,392,523.25].map(f=>oscillator('triangle',f,gain(.25,padGain)));
      droneGain=gain(0,master);
      const low=ctx.createBiquadFilter();low.type='lowpass';low.frequency.value=140;low.connect(droneGain);
      [41,43.6,61.7].forEach(f=>oscillator('sawtooth',f,low));
      noiseBuffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
      const channel=noiseBuffer.getChannelData(0);
      for(let i=0;i<channel.length;i++) channel[i]=Math.random()*2-1;
      noiseGain=gain(0,master);
      const band=ctx.createBiquadFilter();band.type='bandpass';band.frequency.value=700;band.Q.value=.7;band.connect(noiseGain);
      const source=ctx.createBufferSource();source.buffer=noiseBuffer;source.loop=true;source.connect(band);source.start();
      adjustAudio();
    }
    function stopAudio() {
      const ctx=audioCtx;
      audioCtx=null;
      if(ctx) ctx.onstatechange=null;
      clearTransients();
      if(master) master.disconnect();
      master=null; padGain=null; droneGain=null; noiseGain=null; filter=null; noiseBuffer=null; pads=[];
      if(ctx && ctx.state!=='closed') ctx.close().catch(()=>{});
    }
    function syncAudio(ctx) {
      if(!ctx || ctx!==audioCtx) return;
      if(ctx.state==='running' && soundWanted) {
        try { if(master) adjustAudio(); else buildAudio(ctx); }
        catch {stopAudio();soundFailed=true;}
      } else if(ctx.state==='closed') {
        stopAudio();
      } else if(ctx.state!=='running') {
        clearTransients();
      }
      setSoundLabel();
    }
    function requestAudio() {
      if(!soundWanted || soundFailed || audioRunning()) return;
      try {
        if(!audioCtx || audioCtx.state==='closed') {
          if(audioCtx) stopAudio();
          audioCtx=new (window.AudioContext||window.webkitAudioContext)();
          const created=audioCtx;
          created.onstatechange=()=>syncAudio(created);
        }
        const ctx=audioCtx;
        syncAudio(ctx);
        if(ctx===audioCtx && ctx.state!=='running') {
          // A load-time resume may remain pending until a later trusted gesture.
          // Retry on that gesture without constructing another context or graph.
          ctx.resume().then(()=>syncAudio(ctx),()=>syncAudio(ctx));
        }
      } catch(error) {
        stopAudio();
        soundFailed=error.name!=='NotAllowedError';
      }
      setSoundLabel();
    }
    function adjustAudio() {
      if(!audioRunning()) return;
      const now=audioCtx.currentTime;
      padGain.gain.setTargetAtTime(.05*(1-clamp((dread-.35)*1.5)),now,.6);
      filter.frequency.setTargetAtTime(1800-dread*1500,now,.6);
      pads.forEach((osc,k)=>osc.detune.setTargetAtTime((k-1.5)*dread*dread*90,now,.8));
      droneGain.gain.setTargetAtTime(Math.pow(clamp((dread-.25)/.75),1.6)*.22,now,.8);
      noiseGain.gain.setTargetAtTime(clamp(dread-.55)*.09,now,.8);
    }
    soundButton?.addEventListener('click',()=>{
      soundWanted=!soundWanted;
      soundFailed=false;
      if(soundWanted) requestAudio();
      else stopAudio();
      setSoundLabel();
    });
    function resumeOnGesture(event) {
      if(!event.isTrusted || !soundWanted || soundFailed || audioRunning() || event.composedPath().includes(soundButton)) return;
      if(event.type==='keydown' && (event.repeat || event.isComposing || event.key==='Escape' || event.ctrlKey || event.altKey || event.metaKey)) return;
      if(navigator.userActivation && !navigator.userActivation.isActive) return;
      requestAudio();
    }
    // A tap produces a click. A touch that becomes a scroll should not unlock audio.
    for(const type of ['click','keydown']) {
      document.addEventListener(type,resumeOnGesture,{capture:true,passive:true});
    }
    function playCrows() {
      const ctx = audioCtx;
      const duration = .38;
      const buffer = ctx.createBuffer(1, Math.round(ctx.sampleRate * duration), ctx.sampleRate);
      const samples = buffer.getChannelData(0);
      let phase = 0;
      for (let i = 0; i < samples.length; i++) {
        const t = i / ctx.sampleRate;
        const u = t / duration;
        const pitch = 455 + 160 * Math.sin(u * Math.PI) - 96 * u + 18 * Math.sin(t * 154);
        phase += 2 * Math.PI * pitch / ctx.sampleRate;
        // Pulsed harmonics and a little breath noise give the call its rasp.
        const harmonics = .46 * Math.sin(phase) + .27 * Math.sin(2 * phase) + .16 * Math.sin(3 * phase);
        const pulse = .73 + .27 * Math.sin(t * 2 * Math.PI * 37);
        const attack = Math.min(1, t / .024);
        const decay = Math.pow(Math.sin(Math.PI * u), .65);
        samples[i] = attack * decay * (pulse * harmonics + .14 * (Math.random() * 2 - 1));
      }
      const now = ctx.currentTime;
      for (const call of [
        {delay: 0, level: .17, cutoff: 3000, speed: 1},
        {delay: .61, level: .063, cutoff: 1350, speed: .92}
      ]) {
        const source = transient(ctx.createBufferSource());
        source.buffer = buffer;
        source.playbackRate.value = call.speed;
        const lowpass = ctx.createBiquadFilter();
        lowpass.type = 'lowpass';
        lowpass.frequency.value = call.cutoff;
        source.connect(lowpass);
        lowpass.connect(gain(call.level, master));
        source.start(now + call.delay);
      }
    }
    function beat(time, volume) {
      const env=gain(0,master), osc=transient(audioCtx.createOscillator());osc.type='sine';osc.connect(env);
      osc.frequency.setValueAtTime(70,time);osc.frequency.exponentialRampToValueAtTime(38,time+.18);
      env.gain.setValueAtTime(0,time);env.gain.linearRampToValueAtTime(volume,time+.01);env.gain.exponentialRampToValueAtTime(.001,time+.25);
      osc.start(time);osc.stop(time+.3);
    }
    setInterval(()=>{
      if(!audioRunning() || dread<=.84) return;
      const time=audioCtx.currentTime, volume=inside?.35:.2+dread*.2;
      beat(time,volume);beat(time+.22,volume*.7);
    },850);
    function scream() {
      if(!audioRunning()) return;
      const t=audioCtx.currentTime, distortion=audioCtx.createWaveShaper();
      distortion.curve=Float32Array.from({length:1024},(_,k)=>Math.tanh((k/512-1)*12));
      const env=gain(0,master);distortion.connect(env);
      env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(.55,t+.02);env.gain.exponentialRampToValueAtTime(.001,t+1.6);
      [587,622,880,1244].forEach(f=>{
        const osc=transient(oscillator('sawtooth',f,distortion));osc.frequency.setValueAtTime(f,t);
        osc.frequency.exponentialRampToValueAtTime(f*.45,t+1.4);osc.stop(t+1.6);
      });
      const source=transient(audioCtx.createBufferSource()), noiseEnv=gain(.6,master);
      source.buffer=noiseBuffer;source.connect(noiseEnv);noiseEnv.gain.exponentialRampToValueAtTime(.001,t+1.2);
      source.start(t);source.stop(t+1.3);
    }
    clock();requestAudio();updateLanguage();
    document.fonts?.ready.then(requestFrame);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
