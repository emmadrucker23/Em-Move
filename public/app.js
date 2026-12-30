/* EM-Move v22 · resilient YouTube search and instructor favorites. */
(() => {
  'use strict';
  const KEY='minute-mat-v1', PACE_KEY='pace-strength-v1', LEGACY_KEY='setrhythm-v1', EARLIER_KEY='emma-method-v3', PREVIOUS_KEY='form-lifelong-v2', OLD_KEY='the-long-game-v1';
  const $ = id => document.getElementById(id);
  const $$ = s => [...document.querySelectorAll(s)];
  const TYPES = {squat:'Squat',hinge:'Hinge',push:'Upper push',pull:'Back & posture',core:'Core',unilateral:'Single-leg',cardio:'Cardio',mobility:'Mobility'};
  const FOUNDATION=['squat','hinge','push','pull','core'];
  const POSTURE_IDS=new Set(['prone-w','prone-t','prone-y','wall-slide','band-pullapart','band-external','db-reverse-fly','band-row']);
  const VIDEO_LIBRARY=[
    {"id":"EMU5ERi3gg0","title":"10 Min Beginner Full Body Workout","creator":"MadFit","minutes":10,"type":"strength","gear":"none","level":"beginner","patterns":["squat","push","core"],"desc":"Home-friendly bodyweight foundation for a quick day."},
    {"id":"mVlRIWksyDg","title":"10 Min Full Body HIIT","creator":"MadFit","minutes":10,"type":"cardio","gear":"none","level":"regular","patterns":["cardio","squat","core"],"desc":"A short higher-energy home option. Modify impact when needed."},
    {"id":"j6uyuZYiTGk","title":"15 Min Standing Full Body HIIT","creator":"MadFit","minutes":15,"type":"cardio","gear":"none","level":"regular","patterns":["cardio","squat","core"],"desc":"An all-standing option without extra equipment."},
    {"id":"QNtCo20dD6w","title":"15 Min Full Body Workout","creator":"MadFit","minutes":15,"type":"strength","gear":"none","level":"regular","patterns":["squat","push","core"],"desc":"A challenging bodyweight class at home."},
    {"id":"XoqDtdggZ3I","title":"20 Min Express Mat Pilates","creator":"Move With Nicole","minutes":20,"type":"pilates","gear":"none","level":"all","patterns":["core","squat","mobility"],"desc":"Mat Pilates for control, core strength, and mobility."},
    {"id":"v7AYKMP6rOE","title":"20 Min Yoga for Beginners","creator":"Yoga With Adriene","minutes":20,"type":"recovery","gear":"none","level":"beginner","patterns":["mobility"],"desc":"Gentle mat yoga on active recovery days."},
    {"id":"GViX8riaHX4","title":"30 Min Full Body Dumbbell Workout","creator":"Caroline Girvan","minutes":30,"type":"strength","gear":"dumbbells","level":"regular","patterns":["squat","hinge","push","pull","core"],"desc":"Build full-body strength with your own dumbbells; modify loads as needed."},
    {"id":"TbYkJXqdUP0","title":"30 Min At-Home Beginner Pilates","creator":"Move With Nicole","minutes":30,"type":"pilates","gear":"none","level":"beginner","patterns":["core","squat","mobility"],"desc":"An accessible full-body mat Pilates class."},
    {"id":"2mkR5LPhOC4","title":"30 Min Beginner Pilates Basics","creator":"Move With Nicole","minutes":30,"type":"pilates","gear":"none","level":"beginner","patterns":["core","squat","mobility"],"desc":"Another no-equipment mat session focused on control."},
    {"id":"XpGGKnShbEc","title":"45 Min Total Body Strength","creator":"Heather Robertson","minutes":45,"type":"strength","gear":"dumbbells","level":"regular","patterns":["squat","hinge","push","pull","core"],"desc":"Low-impact dumbbell strength using a mat and 5–20 lb weights."},
    {"id":"n7F9xl4A6Vo","title":"45 Min Full Body Strength","creator":"Heather Robertson","minutes":45,"type":"strength","gear":"dumbbells","level":"regular","patterns":["squat","hinge","push","pull","core"],"desc":"Controlled dumbbell push-and-pull session at home."},
    {"id":"x0UKQEG-mi4","title":"10 Min Back — No Equipment","creator":"Pamela Reif","minutes":10,"type":"posture","gear":"none","level":"all","patterns":["pull"],"desc":"Mat-based back and shoulder work with no weights."},
    {"id":"alvaQZjxY_Y","title":"10 Min Upper Body — No Equipment","creator":"MadFit","minutes":10,"type":"posture","gear":"none","level":"all","patterns":["pull","push"],"desc":"Short bodyweight upper-body session with back and shoulder work."},
    {"id":"tf685ggJv9k","title":"20 Min Back & Biceps — Dumbbells","creator":"Caroline Girvan","minutes":20,"type":"posture","gear":"dumbbells","level":"regular","patterns":["pull"],"desc":"An optional more challenging strength class; use manageable loads and modifications."}
  ];
  const DEFAULT=()=>({version:4,profile:{name:'',equipment:'all',level:'beginner'},dayChoices:{},sessions:[],plan:null,goals:{week:{sessions:2,minutes:50},biweek:{sessions:4,minutes:100},month:{sessions:8,minutes:200}},reviews:{},favoriteInstructors:[],favoriteChanges:{},favoriteChannels:[],channelChanges:{},ratings:{},_changes:{profile:0,plan:0,goals:{week:0,biweek:0,month:0}}});
  const escapeHTML=(v='')=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const number=(v,lo,hi,fallback)=>{let n=Number(v);return Number.isFinite(n)&&n>=lo&&n<=hi?n:fallback;};
  function localDate(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
  function parseDate(k){const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d,12);}
  function startMonday(date){let d=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12);d.setDate(d.getDate()-((d.getDay()+6)%7));return d;}
  function addDays(date,n){let d=new Date(date);d.setDate(d.getDate()+n);return d;}
  const labelDate=(d,more=false)=>d.toLocaleDateString('en-US',{month:'short',day:'numeric',...(more?{year:'numeric'}:{})});
  function readStorage(key){try{return JSON.parse(localStorage.getItem(key));}catch{return null;}}
  function sanitize(raw){const d=DEFAULT();if(!raw||typeof raw!=='object')return d;
    d.profile={...d.profile,...(raw.profile||{})};
    if(typeof raw.profile?.name!=='string')d.profile.name='';d.profile.name=d.profile.name.slice(0,45);
    if(!['none','dumbbells','bands','all'].includes(d.profile.equipment))d.profile.equipment='all';
    if(!['beginner','regular'].includes(d.profile.level))d.profile.level='beginner';
    d.dayChoices=raw.dayChoices&&typeof raw.dayChoices==='object'&&!Array.isArray(raw.dayChoices)?raw.dayChoices:{};
    d.sessions=Array.isArray(raw.sessions)?raw.sessions.filter(s=>s&&/^\d{4}-\d{2}-\d{2}$/.test(s.date)&&Number(s.minutes)>0).map(s=>({...s,patterns:Array.isArray(s.patterns)?s.patterns.filter(x=>TYPES[x]):[]})).slice(-10000):[];
    d.goals={week:{...d.goals.week,...raw.goals?.week},biweek:{...d.goals.biweek,...raw.goals?.biweek},month:{...d.goals.month,...raw.goals?.month}};
    for(const p of Object.keys(d.goals)){d.goals[p].sessions=number(d.goals[p].sessions,1,60,DEFAULT().goals[p].sessions);d.goals[p].minutes=number(d.goals[p].minutes,10,6000,DEFAULT().goals[p].minutes);}
    d.reviews=raw.reviews&&typeof raw.reviews==='object'&&!Array.isArray(raw.reviews)?raw.reviews:{};
    d.favoriteInstructors=Array.isArray(raw.favoriteInstructors)?[...new Set(raw.favoriteInstructors.filter(n=>typeof n==='string').map(n=>n.trim().slice(0,65)).filter(Boolean))].slice(0,24):[];
    d.favoriteChanges={};
    for(const [key,v] of Object.entries(raw.favoriteChanges||{})){
      if(!v||typeof v.name!=='string'||key.length>65)continue;
      d.favoriteChanges[v.name.trim().toLowerCase()]={name:v.name.trim().slice(0,65),active:Boolean(v.active),updatedAt:number(v.updatedAt,0,9e15,0)};
    }
    for(const name of d.favoriteInstructors){const k=name.toLowerCase();if(!d.favoriteChanges[k])d.favoriteChanges[k]={name,active:true,updatedAt:1};}
    d.favoriteInstructors=Object.values(d.favoriteChanges).filter(v=>v.active).sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,24).map(v=>v.name);
    d.channelChanges={};
    for(const [key,v] of Object.entries(raw.channelChanges||{})){
      if(!/^UC[\w-]{22}$/.test(key)||!v||typeof v.name!=='string')continue;
      d.channelChanges[key]={id:key,name:v.name.trim().slice(0,65),active:Boolean(v.active),updatedAt:number(v.updatedAt,0,9e15,0)};
    }
    for(const channel of Array.isArray(raw.favoriteChannels)?raw.favoriteChannels:[]){
      if(!channel||!/^UC[\w-]{22}$/.test(channel.id||'')||typeof channel.name!=='string')continue;
      if(!d.channelChanges[channel.id])d.channelChanges[channel.id]={id:channel.id,name:channel.name.trim().slice(0,65),active:true,updatedAt:1};
    }
    d.favoriteChannels=Object.values(d.channelChanges).filter(v=>v.active&&d.favoriteInstructors.some(n=>sameCreator(n,v.name))).sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,24).map(v=>({id:v.id,name:v.name}));
    d.ratings={};
    for(const [id,r] of Object.entries(raw.ratings||{})){
      if(!/^[\w-]{11}$/.test(id)||!r||!Number.isInteger(Number(r.score))||Number(r.score)<1||Number(r.score)>5)continue;
      d.ratings[id]={score:Number(r.score),title:String(r.title||'Workout').slice(0,160),creator:String(r.creator||'').slice(0,65),type:['strength','posture','pilates','cardio','recovery'].includes(r.type)?r.type:'strength',updatedAt:number(r.updatedAt,0,9e15,0)};
    }
    d._changes={profile:number(raw._changes?.profile,0,9e15,0),plan:number(raw._changes?.plan,0,9e15,0),goals:{week:0,biweek:0,month:0}};
    for(const key of ['week','biweek','month'])d._changes.goals[key]=number(raw._changes?.goals?.[key],0,9e15,0);
    if(raw.plan&&typeof raw.plan==='object'&&Array.isArray(raw.plan.exercises)&&raw.plan.exercises.every(e=>EXERCISES.some(available=>available.id===e.id))&&!['gym'].includes(raw.plan.gear))d.plan=raw.plan;
    return d;
  }
  function migrateOld(raw){let d=DEFAULT();d.profile.name=String(raw.profile?.name||'').slice(0,45);if(['none','dumbbells','bands','all'].includes(raw.builder?.equipment))d.profile.equipment=raw.builder.equipment;
    d.profile.level=raw.builder?.experience==='regular'?'regular':'beginner';d.goals.week.sessions=number(raw.profile?.target,1,5,2);
    if(Array.isArray(raw.sessions))d.sessions=raw.sessions.map(s=>({...s,minutes:Number(s.minutes)||0,patterns:(Array.isArray(s.exercises)?s.exercises.filter(x=>x.done).map(x=>EXERCISES.find(e=>e.id===x.id)?.type).filter(Boolean):[]),source:'previous-version'}));
    return sanitize(d);
  }
  let old=readStorage(OLD_KEY), previous=readStorage(PACE_KEY)||readStorage(LEGACY_KEY)||readStorage(EARLIER_KEY)||readStorage(PREVIOUS_KEY), state=sanitize(readStorage(KEY)||previous||(old?.sessions&&old?.profile?migrateOld(old):null));
  function save(onlyLocal=false){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(err){console.warn('Storage failed',err);let el=$('data-feedback');if(el)el.textContent='Browser storage is unavailable. Export your data before closing.';}if(!onlyLocal)queueCloudSync();}
  let view='today', period='week', classType='all', classQuery='', liveVideos=[], favoriteVideos=[], searchMode='curated', searching=false, searchFeedback='', searchSerial=0, lastPlayerFocus=null;
  const FAVORITE_VIDEO_CACHE='em-move-instructor-class-cache-v1';
  let channelSearchSerial=0, favoriteFetchStarted=new Set();
  let classSearchController=null, channelLookupController=null, lastClassRequest=null;
  const CLASS_SEARCH_CACHE='em-move-class-search-v22';
  const favoriteFetchRetryAt=new Map();

  let cloudClient=null, cloudUser=null, cloudConfigured=false, cloudRevision=null, cloudBusy=false, cloudQueued=false, cloudTimeout=null;
  let cloudStatus='Not connected';
  let ratingTarget=null;
  // Migrate prior brands on the same origin without removing previous saved data.
  if(!readStorage(KEY)&&previous) save(true);
  const today=()=>localDate();
  const weekStart=()=>startMonday(new Date());
  const weekLogs=()=>getSessionsWithin(weekStart(),addDays(weekStart(),7));
  function getSessionsWithin(start,end){const a=localDate(start),b=localDate(end);return state.sessions.filter(s=>s.date>=a&&s.date<b);}
  function currentCoverage(){return new Set(weekLogs().flatMap(s=>s.patterns||[]));}
  function dayChoice(){return state.dayChoices[today()]||null;}
  function isRest(){return dayChoice()?.minutes===0;}
  function gearAllows(e,gear){return e.gear==='none'||gear==='all'||e.gear===gear;}
  function hash(s){let h=2166136261;for(let c of String(s)){h=Math.imul(h^c.charCodeAt(0),16777619);}return h>>>0;}
  function chooseExercise(type,used,gear,level,salt,postureFocus=false){
    let options=EXERCISES.filter(e=>e.type===type&&gearAllows(e,gear)&&(level==='regular'||e.level==='all')&&!used.has(e.id));
    if(type==='pull'){
      const postural=options.filter(e=>POSTURE_IDS.has(e.id));
      // Back & posture days use postural-control movements; regular strength days also keep some rows.
      if(postural.length&&(postureFocus||hash(salt)%4!==0))options=postural;
    }
    if(!options.length)options=EXERCISES.filter(e=>e.type===type&&e.gear==='none'&&!used.has(e.id));
    if(!options.length)return null;
    return options[hash(salt+type)%options.length];
  }
  function makePlan(mode='balanced'){
    const choice=dayChoice();if(!choice||choice.minutes===0)return null;
    const minutes=number(choice.minutes,5,120,20), covered=currentCoverage(), logs=weekLogs(), gear=state.profile.equipment, level=state.profile.level;
    const selected=mode==='balanced'?(FOUNDATION.every(p=>covered.has(p)) && logs.length%3===2?'recovery':'strength'):mode;
    let slots=minutes<=10?2:minutes<=15?3:minutes<=20?4:minutes<=30?5:minutes<=45?6:7;
    let patterns=[];
    if(selected==='strength'){
      const rotate=logs.filter(s=>s.source==='built').length%FOUNDATION.length;
      let ordered=FOUNDATION.slice(rotate).concat(FOUNDATION.slice(0,rotate));
      ordered.sort((a,b)=>Number(covered.has(a))-Number(covered.has(b)));
      patterns=ordered.slice(0,Math.min(slots,5));
      if(slots>=6)patterns.push('unilateral');
      if(slots>=7)patterns.push('mobility');
    }else if(selected==='posture'){
      patterns=['pull','core','pull','mobility','pull','hinge','mobility'].slice(0,slots);
    }else if(selected==='cardio')patterns=['cardio','cardio','core','cardio','mobility','squat','mobility'].slice(0,slots);
    else patterns=['mobility','mobility','core','mobility','mobility','cardio','mobility'].slice(0,slots);
    const used=new Set();const exercises=patterns.map((p,i)=>{let e=chooseExercise(p,used,gear,level,today()+':'+logs.length+':'+i,selected==='posture');if(e)used.add(e.id);return e?{...e,done:false}:null;}).filter(Boolean);
    return {id:'p-'+Date.now(),date:today(),mode:selected,minutes,gear,level,exercises,started:false,planVersion:5};
  }
  function ensurePlan(){const dc=dayChoice();if(!dc||dc.minutes===0){state.plan=null;return;}if(!state.plan||state.plan.date!==today()||state.plan.minutes!==dc.minutes||(!state.plan.started&&!state.plan.exercises?.some(e=>e.done)&&state.plan.planVersion!==5)){state.plan=makePlan();state._changes.plan=Date.now();save();}}
  function openGate(){if(!dayChoice()){$('daily-gate').classList.remove('hidden');document.body.style.overflow='hidden';$('gate-choices').querySelector('button')?.focus();}}
  function closeGate(){$('daily-gate').classList.add('hidden');document.body.style.overflow='';}
  function chooseTime(minutes){
    if(!Number.isFinite(minutes)||minutes<0||minutes>120||(minutes>0&&minutes<5)){$('gate-error').textContent='Choose between 5 and 120 minutes.';return;}
    if(dayChoice()?.minutes===minutes){closeGate();renderToday();return;}
    if(state.plan?.exercises?.some(e=>e.done)&&!confirm('Changing your workout length will replace the exercises you have started. Continue?'))return;
    state.dayChoices[today()]={minutes,answeredAt:Date.now()};state.plan=null;state._changes.plan=Date.now();ensurePlan();save();closeGate();renderAll();navigate('today');
  }
  function showGate(){const d=dayChoice();$('gate-error').textContent='';$('custom-minutes').value='';$('daily-gate').classList.remove('hidden');document.body.style.overflow='hidden';if(d?.minutes>0)document.querySelector(`[data-minutes="${d.minutes}"]`)?.focus();}
  function navigate(where){if(!['today','plan','classes','reviews','settings'].includes(where))return;view=where;$$('.page').forEach(el=>el.classList.toggle('active',el.id==='page-'+where));$$('[data-view]').forEach(el=>{let active=el.dataset.view===where;el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});if(where==='classes')renderVideos();if(where==='reviews')renderReviews();if(where==='settings')renderSettings();if(where==='plan')renderPlan();if(where==='today')renderToday();window.scrollTo(0,0);}
  function renderOverview(){const covered=currentCoverage(),logs=weekLogs(), minutes=logs.reduce((sum,l)=>sum+Number(l.minutes||0),0);
    $('coverage-count').innerHTML=`${FOUNDATION.filter(p=>covered.has(p)).length}<span> / 5</span>`;
    $('coverage-mini').innerHTML=FOUNDATION.map(p=>`<span class="coverage-label ${covered.has(p)?'done':''}">${escapeHTML(TYPES[p])}${covered.has(p)?' ✓':''}</span>`).join('');
    $('plan-sessions').textContent=`${logs.length} / ${state.goals.week.sessions}`;
    $('plan-minutes').textContent=`${minutes} / ${state.goals.week.minutes}`;
    $('plan-dates').textContent=`${labelDate(weekStart())} — ${labelDate(addDays(weekStart(),6))}`;
  }
  function renderToday(){ensurePlan();renderOverview();let dc=dayChoice(),pl=state.plan;
    $('home-selected-time').textContent=dc?.minutes===0?'Rest day':dc?.minutes?`${dc.minutes} min selected`:'Choose a time';
    $$('#home-time-options [data-home-minutes]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.homeMinutes)===dc?.minutes)));
    $('focus-label').textContent=isRest()?'RECOVERY DAY':pl?.mode==='posture'?'BACK & POSTURE':pl?.mode==='recovery'?'MOBILITY & RECOVERY':pl?.mode==='cardio'?'CONDITIONING':'AT-HOME STRENGTH';
    $('session-title').innerHTML=isRest()?'Rest<br>day.':pl?.mode==='posture'?'Back &<br>posture.':pl?.mode==='recovery'?'Mobility &<br>recovery.':pl?.mode==='cardio'?'Cardio<br>session.':'Full-body<br>strength.';
    $('session-tags').innerHTML=(isRest()?['Rest day','Come back tomorrow']:[`${dc?.minutes||20} min`,pl?.gear==='all'?'Home kit':pl?.gear==='dumbbells'?'Dumbbells':pl?.gear==='bands'?'Resistance bands':'Mat only',`${pl?.exercises.length||0} movements`]).map(t=>`<span class="feature-tag">${escapeHTML(t)}</span>`).join('');
    $('view-session').textContent=isRest()?'Change today’s time':'View session';
    $('routine-minutes').textContent=isRest()?'Rest day':`${dc?.minutes||0} minutes reserved`;
    $('training-panel').innerHTML=isRest()?'<div class="training-intro"><div><strong>Rest is on the schedule.</strong><p>Take it easy. Recovery and sleep support your training.</p></div></div>':renderTrainingHTML(pl);
    $('back-focus-now').classList.toggle('hidden',isRest());
    renderSuggestions();renderReviewReminder();
  }
  function renderReviewReminder(){
    const now=new Date();const priorities=['month','biweek','week'];const due=priorities.find(p=>{const range=datesForPeriod(p);const last=localDate(addDays(range.end,-1));return today()===last&&!state.reviews[`${p}:${range.key}`];});
    $('review-reminder').classList.toggle('hidden',!due);
    if(due){$('reminder-heading').textContent=due==='month'?'Your monthly reflection is ready.':due==='biweek'?'Your two-week reflection is ready.':'Your weekly reflection is ready.';
      $('review-reminder').dataset.period=due;}
  }
  function renderTrainingHTML(plan){if(!plan)return '<div class="empty-list">Answer today’s time question to create your workout.</div>';
    const done=plan.exercises.filter(e=>e.done).length; const rounds=plan.mode==='strength'?(plan.minutes>=40?3:2):plan.mode==='posture'?2:1;
    return `<div class="training-intro"><div><strong>${plan.mode==='strength'?'Strength foundations':plan.mode==='posture'?'Back & posture':plan.mode==='cardio'?'Cardio & movement':'Mobility & recovery'}</strong><p>${rounds} ${rounds===1?'round':'rounds'} · Controlled reps · Rest as needed</p></div><span class="fine">${done} / ${plan.exercises.length} complete</span></div><div class="training-steps">${plan.exercises.map((e,i)=>`<div class="exercise-row"><span class="exercise-number">${String(i+1).padStart(2,'0')}</span><div class="exercise-main"><strong>${escapeHTML(e.name)}</strong><p class="exercise-dose">${escapeHTML(e.dose)} · ${escapeHTML(TYPES[e.type])}</p><p>${escapeHTML(e.cue)}</p>${e.gear==='dumbbells'?`<label class="load-label">Dumbbell used (lb, optional) <input aria-label="Weight used for ${escapeHTML(e.name)}" data-load="${i}" type="number" min="0" max="20" step="0.5" placeholder="5–20" value="${e.load??''}"></label>`:''}<label class="done-label"><input type="checkbox" data-exercise="${i}" ${e.done?'checked':''}> Completed</label></div><button type="button" class="exercise-swap" data-swap="${i}" ${e.done?'disabled':''}>Swap</button></div>`).join('')}</div><div class="training-footer"><button type="button" class="black-button" id="toggle-log">${plan.started?'Hide log form':'Finish & log session'} <span aria-hidden="true"></span></button></div><div class="log-form ${plan.started?'':'hidden'}" id="finish-form"><label>MINUTES COMPLETED<input type="number" id="logged-minutes" min="1" max="180" value="${plan.minutes}"></label><label>EFFORT<select id="logged-effort"><option value="steady">Steady</option><option value="easy">Easy</option><option value="challenging">Challenging</option></select></label><button type="button" id="save-session" class="black-button">Save session</button><p class="inline-feedback" id="log-feedback" role="status"></p></div>`;
  }
  function creatorKey(name){return String(name||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');}
  function sameCreator(a,b){return creatorKey(a)===creatorKey(b);}
  function channelFor(name){return state.favoriteChannels.find(c=>sameCreator(c.name,name));}
  function isFavorite(name,id){return Boolean((id&&state.favoriteChannels.some(c=>c.id===id))||state.favoriteInstructors.some(x=>sameCreator(x,name)));}
  function toggleFavorite(name,id){
    name=String(name||'').trim().slice(0,65);if(!name)return;
    id=/^UC[\w-]{22}$/.test(id||'')?id:null;
    const existing=state.favoriteInstructors.find(n=>sameCreator(n,name));
    const active=!isFavorite(name,id),now=Date.now();
    // Reuse the established name to avoid duplicate chips across YouTube capitalization changes.
    if(existing&&existing.toLowerCase()!==name.toLowerCase())state.favoriteChanges[existing.toLowerCase()]={name:existing,active:false,updatedAt:now};
    state.favoriteChanges[name.toLowerCase()]={name,active,updatedAt:now};
    if(id)state.channelChanges[id]={id,name,active,updatedAt:now};
    if(!active){for(const [key,v] of Object.entries(state.channelChanges))if((id&&key===id)||sameCreator(v.name,name))state.channelChanges[key]={...v,active:false,updatedAt:now};}
    rebuildFavorites();save();renderVideos();renderSuggestions();maybeRefreshFavoriteVideos();
  }
  function rebuildFavorites(){
    state.favoriteInstructors=Object.values(state.favoriteChanges).filter(v=>v.active).sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,24).map(v=>v.name);
    state.favoriteChannels=Object.values(state.channelChanges).filter(v=>v.active&&state.favoriteInstructors.some(n=>sameCreator(n,v.name))).sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,24).map(v=>({id:v.id,name:v.name}));
  }
  function favoriteChannel(name,id){
    name=String(name||'').trim().slice(0,65);
    if(!/^UC[\w-]{22}$/.test(id||'')||!name)return;
    const now=Date.now();
    // Replace a name-only favorite when the user chooses the actual YouTube channel.
    const old=state.favoriteInstructors.find(n=>sameCreator(n,name));
    if(old&&old.toLowerCase()!==name.toLowerCase())state.favoriteChanges[old.toLowerCase()]={name:old,active:false,updatedAt:now};
    state.favoriteChanges[name.toLowerCase()]={name,active:true,updatedAt:now};
    state.channelChanges[id]={id,name,active:true,updatedAt:now};
    rebuildFavorites();save();renderVideos();renderSuggestions();
  }
  function renderFavorites(){
    $('favorite-instructors').innerHTML=state.favoriteInstructors.length?state.favoriteInstructors.map((name,i)=>`<span class="favorite-chip"><button type="button" class="favorite-browse" data-browse-favorite="${i}" aria-label="Show workouts from ${escapeHTML(name)}">${escapeHTML(name)}</button><button type="button" data-remove-favorite="${i}" aria-label="Remove ${escapeHTML(name)} from favorites">×</button></span>`).join(''):'<span class="favorites-empty">Find an instructor below, or favorite one from a class.</span>';
  }
  function preferredScore(v){return isFavorite(v.creator,v.channelId)?75:0;}
  // A small on-device results cache reduces repeated YouTube API calls and makes
  // revisiting the same search instant on slow mobile connections.
  function readClassCache(){try{const v=JSON.parse(localStorage.getItem(CLASS_SEARCH_CACHE));return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}catch{return {};}}
  function cachedClasses(key){const x=readClassCache()[key];return x&&Date.now()-x.at<30*60*1000&&Array.isArray(x.videos)?x.videos:null;}
  function saveClassCache(key,videos){try{const cache=readClassCache();cache[key]={at:Date.now(),videos:videos.slice(0,30)};const keys=Object.keys(cache).sort((a,b)=>(cache[b]?.at||0)-(cache[a]?.at||0));for(const k of keys.slice(12))delete cache[k];localStorage.setItem(CLASS_SEARCH_CACHE,JSON.stringify(cache));}catch{}}
  // Network errors and timeouts get one bounded retry. Configuration and quota
  // errors are shown immediately; we never repeatedly hit the YouTube quota.
  async function youtubeRequest(url,{signal=null,retries=1}={}){
    for(let attempt=0;attempt<=retries;attempt++){
      if(signal?.aborted)throw Object.assign(Error('cancelled'),{name:'AbortError'});
      const controller=new AbortController();
      const cancel=()=>controller.abort();
      signal?.addEventListener('abort',cancel,{once:true});
      const timer=setTimeout(()=>controller.abort(),22000);
      try{
        const res=await fetch(url,{signal:controller.signal,headers:{Accept:'application/json'},cache:'no-store'});
        const data=await res.json().catch(()=>({}));
        if(!res.ok){const err=Error(data.error||'http_'+res.status);err.retryable=[502,503,504].includes(res.status)&&data.error!=='not_configured';throw err;}
        if(!data||typeof data!=='object')throw Error('invalid_response');
        return data;
      }catch(err){
        if(signal?.aborted)throw Object.assign(Error('cancelled'),{name:'AbortError'});
        const timedOut=err.name==='AbortError';
        const retryable=timedOut||err.name==='TypeError'||err.retryable;
        if(attempt<retries&&retryable){await new Promise(resolve=>setTimeout(resolve,650));continue;}
        if(timedOut)throw Object.assign(Error('timeout'),{name:'TimeoutError'});
        throw err;
      }finally{clearTimeout(timer);signal?.removeEventListener('abort',cancel);}
    }
  }
  function classSearchError(err){
    if(err?.name==='TimeoutError'||err?.name==='AbortError')return 'The search took too long. Showing saved classes. Try again.';
    if(err?.message==='quota_exceeded')return 'YouTube’s daily search limit was reached. Your saved classes are still available.';
    if(err?.message==='not_configured')return 'Live YouTube search is not configured. Showing saved classes.';
    if(typeof navigator!=='undefined'&&navigator.onLine===false)return 'You appear to be offline. Showing saved classes.';
    return 'YouTube is temporarily unavailable. Your saved classes are still here. Try again.';
  }
  function showClassRetry(visible){const button=$('retry-class-search');if(button)button.classList.toggle('hidden',!visible);}
  function getFavoriteCache(){try{return JSON.parse(localStorage.getItem(FAVORITE_VIDEO_CACHE))||{};}catch{return {};}}
  function refreshFavoriteCacheView(){
    const ids=new Set(state.favoriteChannels.map(c=>c.id)),cache=getFavoriteCache();
    const items=Object.entries(cache).filter(([id,v])=>ids.has(id)&&Array.isArray(v?.videos)).flatMap(([id,v])=>v.videos).filter(v=>/^[\w-]{11}$/.test(v.id||''));
    favoriteVideos=[...new Map(items.map(v=>[v.id,v])).values()].slice(0,50);
  }
  function maybeRefreshFavoriteVideos(){
    refreshFavoriteCacheView();
    const cache=getFavoriteCache(),now=Date.now();
    for(const c of state.favoriteChannels.slice(0,2)){
      if(favoriteFetchStarted.has(c.id)||now-(cache[c.id]?.updatedAt||0)<24*3600*1000||now<(favoriteFetchRetryAt.get(c.id)||0))continue;
      favoriteFetchStarted.add(c.id);
      youtubeRequest('/.netlify/functions/search-classes?channelId='+encodeURIComponent(c.id),{retries:0})
        .then(data=>{if(!Array.isArray(data.videos))return;const next=getFavoriteCache();next[c.id]={updatedAt:Date.now(),videos:data.videos.slice(0,25)};try{localStorage.setItem(FAVORITE_VIDEO_CACHE,JSON.stringify(next));}catch{}refreshFavoriteCacheView();renderSuggestions();})
        .catch(()=>{favoriteFetchRetryAt.set(c.id,Date.now()+10*60*1000);})
        .finally(()=>favoriteFetchStarted.delete(c.id));
    }
  }
  function displayChannelCandidates(channels){
    $('instructor-results').innerHTML=channels.length?channels.map((c,i)=>`<div class="instructor-result"><span>${escapeHTML(c.name)}</span><button type="button" data-select-channel="${i}">Favorite channel</button></div>`).join(''):'<p class="favorites-empty">No matching YouTube channels. Try a more specific instructor name.</p>';
    candidateChannels=channels;
  }
  let candidateChannels=[];
  async function findInstructorChannels(input){
    const q=String(input||'').trim().slice(0,65),serial=++channelSearchSerial;
    channelLookupController?.abort();channelLookupController=new AbortController();
    if(q.length<2){$('instructor-search-status').textContent='Enter an instructor name.';return;}
    $('instructor-search-status').textContent='Searching YouTube channels…';$('instructor-results').replaceChildren();candidateChannels=[];
    $('find-instructor-submit').disabled=true;
    try{
      const data=await youtubeRequest('/.netlify/functions/search-classes?mode=channels&q='+encodeURIComponent(q),{signal:channelLookupController.signal});
      if(serial!==channelSearchSerial)return;
      displayChannelCandidates((data.channels||[]).filter(c=>/^UC[\w-]{22}$/.test(c.id||'')&&typeof c.name==='string').slice(0,8));
      $('instructor-search-status').textContent=candidateChannels.length?'Choose the correct YouTube channel.':'No channels matched. Try the full instructor name.';
    }catch(err){if(serial===channelSearchSerial)$('instructor-search-status').textContent=classSearchError(err)+' Tap Find to retry.';}
    finally{if(serial===channelSearchSerial)$('find-instructor-submit').disabled=false;}
  }
  async function browseInstructor(name,id,{force=false}={}){
    const channel=id||channelFor(name)?.id;
    if(!channel){$('add-instructor').value=name;navigate('classes');await findInstructorChannels(name);return;}
    navigate('classes');classQuery='';classType='all';$('class-query').value='';$('video-duration').value='all';
    classSearchController?.abort();classSearchController=new AbortController();
    const serial=++searchSerial,cacheKey='channel:'+channel;
    lastClassRequest={type:'channel',name,id:channel};
    searching=true;searchMode='curated';searchFeedback='';showClassRetry(false);renderVideoSearchResults();
    try{
      const cached=!force?cachedClasses(cacheKey):null;
      const data=cached?{videos:cached}:await youtubeRequest('/.netlify/functions/search-classes?channelId='+encodeURIComponent(channel),{signal:classSearchController.signal});
      if(!cached&&Array.isArray(data.videos))saveClassCache(cacheKey,data.videos);
      if(serial!==searchSerial)return;
      liveVideos=Array.isArray(data.videos)?data.videos:[];searchMode='live';
      if(liveVideos.length&&state.favoriteChannels.some(c=>c.id===channel)){
        try{const entries=getFavoriteCache();entries[channel]={updatedAt:Date.now(),videos:liveVideos.slice(0,25)};localStorage.setItem(FAVORITE_VIDEO_CACHE,JSON.stringify(entries));refreshFavoriteCacheView();}catch{}
      }
      searchFeedback=liveVideos.length?'Showing workouts from '+name+'.':'No compatible at-home workouts found on this channel.';
    }catch(err){if(serial!==searchSerial)return;
      const saved=favoriteVideos.filter(v=>v.channelId===channel);
      liveVideos=saved;searchMode=saved.length?'live':'curated';
      searchFeedback=saved.length?'Showing previously saved classes. '+classSearchError(err):classSearchError(err);
      showClassRetry(true);
    }
    finally{if(serial===searchSerial){searching=false;renderVideoSearchResults();renderSuggestions();}}
  }
  function ratingBoost(v){
    const own=state.ratings[v.id];let bonus=own?(own.score-3)*22:0;
    const others=Object.values(state.ratings).filter(r=>r.score>=4||r.score<=2);
    const sameCreatorRatings=others.filter(r=>sameCreator(r.creator,v.creator));
    if(sameCreatorRatings.length)bonus+=Math.round(sameCreatorRatings.reduce((a,r)=>a+(r.score-3)*8,0)/sameCreatorRatings.length);
    const sameTypeRatings=others.filter(r=>r.type===v.type);
    if(sameTypeRatings.length)bonus+=Math.round(sameTypeRatings.reduce((a,r)=>a+(r.score-3)*7,0)/sameTypeRatings.length);
    return Math.max(-65,Math.min(65,bonus));
  }
  function openRatingModal(v){
    if(!v||!/^[\w-]{11}$/.test(v.id))return;
    ratingTarget={id:v.id,title:String(v.title||'Workout'),creator:String(v.creator||''),type:v.type||'strength'};
    $('rating-title').textContent=ratingTarget.title;$('rating-feedback').textContent='';
    $('rating-choice').value=String(state.ratings[v.id]?.score||'');
    $('rating-overlay').classList.remove('hidden');$('rating-overlay').setAttribute('aria-hidden','false');$('rating-choice').focus();
  }
  function closeRatingModal(){ratingTarget=null;$('rating-overlay').classList.add('hidden');$('rating-overlay').setAttribute('aria-hidden','true');}
  function submitRating(){if(!ratingTarget)return;const score=Number($('rating-choice').value);if(!Number.isInteger(score)||score<1||score>5){$('rating-feedback').textContent='Choose a rating first.';return;}
    state.ratings[ratingTarget.id]={...ratingTarget,score,updatedAt:Date.now()};
    save();closeRatingModal();renderAll();
  }
  function scoreSuggested(v,mins,gear,preferred){
    if(!gearAllows({gear:v.gear},gear)||(state.profile.level==='beginner'&&v.level==='regular'))return -Infinity;
    let s=110-Math.abs(v.minutes-mins)*4+preferredScore(v)+ratingBoost(v);
    if(preferred&&v.patterns.some(p=>preferred.includes(p)))s+=30;
    if(weekLogs().some(l=>l.title===v.title))s-=12;
    return s;
  }
  function renderSuggestions(){
    const mins=dayChoice()?.minutes||20,gear=state.profile.equipment,covered=currentCoverage();
    const wanted=FOUNDATION.filter(p=>!covered.has(p));
    const videos=[...new Map([...VIDEO_LIBRARY,...favoriteVideos,...liveVideos].map(v=>[v.id,v])).values()];
    const ordered=videos.filter(v=>scoreSuggested(v,mins,gear,wanted)>-Infinity).sort((a,b)=>scoreSuggested(b,mins,gear,wanted)-scoreSuggested(a,mins,gear,wanted));
    const picks=[];
    // Keep suggestions varied rather than allowing a favorite creator to fill every slot.
    for(const v of ordered){if(picks.length===3)break;if(!picks.some(p=>p.type===v.type))picks.push(v);}
    for(const v of ordered)if(picks.length<3&&!picks.some(p=>p.id===v.id))picks.push(v);
    $('suggested-videos').innerHTML=picks.map(renderVideo).join('');
  }
  function renderVideo(v){
    const fav=isFavorite(v.creator,v.channelId), validId=/^[\w-]{11}$/.test(v.id);
    if(!validId)return '';
    const views=Number(v.views)||0;
    const viewsLabel=views>=1e6?`${(views/1e6).toFixed(views>=1e7?0:1).replace(/\.0$/,'')}M views`:views>=1000?`${(views/1000).toFixed(views>=1e5?0:1).replace(/\.0$/,'')}K views`:'';
    return `<article class="video-card"><div class="video-image"><button type="button" class="video-cover" data-play-video="${v.id}" aria-label="Play ${escapeHTML(v.title)} inside EM-Move"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" referrerpolicy="no-referrer"><span class="video-play" aria-hidden="true">▶</span></button><span class="video-length">${v.minutes} MIN</span></div><div class="video-info"><div class="creator-row"><span class="eyebrow">${escapeHTML(v.type.toUpperCase())} / ${escapeHTML(v.creator.toUpperCase())}</span><button type="button" class="favorite-toggle ${fav?'is-favorite':''}" aria-pressed="${fav}" aria-label="${fav?'Remove':'Add'} ${escapeHTML(v.creator)} ${fav?'from':'to'} favorite instructors" data-favorite-creator="${escapeHTML(v.creator)}" data-favorite-channel="${escapeHTML(v.channelId||'')}">${fav?'★ Favorite':'☆ Favorite'}</button></div><h3>${escapeHTML(v.title)}</h3>${state.ratings[v.id]?`<p class="rated-class">${'★'.repeat(state.ratings[v.id].score)}${'☆'.repeat(5-state.ratings[v.id].score)} <span>Your rating</span></p>`:''}${viewsLabel?`<p class="video-popularity">${viewsLabel}</p>`:''}<div class="video-links"><button type="button" class="watch-in-app" data-play-video="${v.id}">Watch class</button><button type="button" data-log-video="${v.id}">Log class</button></div></div></article>`;
  }
  function openVideoPlayer(id){
    const v=[...liveVideos,...favoriteVideos,...VIDEO_LIBRARY].find(x=>x.id===id);
    if(!v||!(/^[\w-]{11}$/).test(v.id))return;
    lastPlayerFocus=document.activeElement;
    $('player-title').textContent=v.title;
    $('player-creator').textContent=v.creator+' · '+v.minutes+' minutes';
    $('player-youtube-link').href='https://www.youtube.com/watch?v='+v.id;
    const iframe=document.createElement('iframe');
    iframe.src='https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&rel=0';
    iframe.title=v.title+' — YouTube player';
    iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen=true;
    iframe.referrerPolicy='strict-origin-when-cross-origin';
    $('player-frame').replaceChildren(iframe);
    const dlg=$('video-player');dlg.classList.remove('hidden');dlg.setAttribute('aria-hidden','false');
    document.body.classList.add('player-open');
    $('close-player').focus();
  }
  function closeVideoPlayer(){
    $('player-frame').replaceChildren();
    const dlg=$('video-player');dlg.classList.add('hidden');dlg.setAttribute('aria-hidden','true');
    document.body.classList.remove('player-open');
    if(lastPlayerFocus?.isConnected)lastPlayerFocus.focus();
  }
  function parseSearch(q){
    const t=q.toLowerCase();
    const rawMinutes=t.match(/(?:under|less than|up to|maximum|within)\s+(\d{1,3})\s*(?:min|minutes)?/)||t.match(/\b(\d{1,3})\s*(?:min|mins|minute|minutes)\b/);
    const minutes=rawMinutes?number(rawMinutes[1],5,120,null):/half.hour/.test(t)?30:/\bquick\b|\bshort\b/.test(t)?15:null;
    let type=null;
    if(/pilates|barre/.test(t))type='pilates';
    else if(/posture|upper back|back workout|back and|back &|rear delt|shoulder blade/.test(t))type='posture';
    else if(/yoga|stretch|recovery|mobility|relax/.test(t))type='recovery';
    else if(/hiit|cardio|dance|sweat|low impact cardio/.test(t))type='cardio';
    else if(/strength|weights|dumbbell|resistance|muscle/.test(t))type='strength';
    const beginner=/beginner|easy|gentle|new to|low intensity/.test(t);
    const lowImpact=/low.impact|no jumping|without jumping|quiet|apartment friendly/.test(t);
    const equipmentNone=/no equipment|bodyweight|mat only|without weights/.test(t);
    const wantsBands=/\bbands?\b/.test(t);
    const wantsDumbbells=/dumbbell|weights|weighted/.test(t);
    const favoriteMention=state.favoriteInstructors.find(name=>creatorKey(t).includes(creatorKey(name)));
    return {minutes,type,beginner,lowImpact,equipmentNone,wantsBands,wantsDumbbells,favoriteMention};
  }
  function scoreSearch(v,q,opts){
    if(!gearAllows({gear:v.gear},state.profile.equipment))return -Infinity;
    if(opts.equipmentNone&&v.gear!=='none')return -Infinity;
    if(opts.wantsBands&&v.gear!=='bands')return -Infinity;
    if(opts.wantsDumbbells&&v.gear!=='dumbbells')return -Infinity;
    if((opts.beginner||state.profile.level==='beginner')&&v.level==='regular'&&searchMode!=='live')return -Infinity;
    if(opts.lowImpact&&v.type==='cardio'&&!/low.impact|standing|no jumping|gentle/i.test(v.title+' '+v.desc))return -Infinity;
    if(opts.type&&v.type!==opts.type&&searchMode!=='live')return -Infinity;
    const tokens=q.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>=3&&!['min','mins','minute','minutes','workout','class','with','that','have','want','from','home','some','for','the'].includes(w));
    const text=(v.title+' '+v.creator+' '+v.type+' '+v.desc+' '+v.gear).toLowerCase();
    let s=100+preferredScore(v)+ratingBoost(v);
    if(opts.minutes)s-=Math.abs(v.minutes-opts.minutes)*5;
    else if(dayChoice()?.minutes)s-=Math.abs(v.minutes-dayChoice().minutes)*0.6;
    for(const token of tokens){if(text.includes(token))s+=14;else if(token==='arms'&&v.patterns.includes('push'))s+=7;else if(token==='back'&&v.patterns.includes('pull'))s+=11;else if(token==='core'&&v.patterns.includes('core'))s+=7;}
    if(opts.favoriteMention&&!sameCreator(opts.favoriteMention,v.creator))s-=180;
    if(opts.lowImpact&&/low.impact|no jumping|gentle/i.test(v.title+' '+v.desc))s+=25;
    if(v.level==='beginner'&&opts.beginner)s+=20;
    return s;
  }
  function rankClassLibrary(){
    const duration=$('video-duration').value,opts=parseSearch(classQuery);
    let all=(searchMode==='live'?liveVideos:[...new Map([...VIDEO_LIBRARY,...favoriteVideos].map(v=>[v.id,v])).values()]);
    let videos=all.filter(v=>classType==='all'||v.type===classType)
      .filter(v=>duration==='all'||(duration==='40'?v.minutes>=38&&v.minutes<=49:Math.abs(v.minutes-Number(duration))<=(Number(duration)>=20?4:2)))
      .map(v=>({v,score:classQuery?scoreSearch(v,classQuery,opts):100+preferredScore(v)+ratingBoost(v)-(dayChoice()?.minutes?Math.abs(v.minutes-dayChoice().minutes):0)}))
      .filter(o=>o.score!==-Infinity).sort((a,b)=>b.score-a.score);
    return videos.map(o=>o.v);
  }
  function renderVideoSearchResults(){
    const videos=rankClassLibrary(),modeLabel=searchMode==='live'?'YOUTUBE RESULTS':'LIBRARY CLASSES';
    $('video-result-count').textContent=`${videos.length} ${modeLabel}`;
    $('video-grid').innerHTML=videos.length?videos.map(renderVideo).join(''):'<div class="empty-list">No exact matches here. Try a broader search or another duration.</div>';
    if(searchMode==='live'&&videos.length===0)searchFeedback='No matches with these filters. Try another time or category.';
    $('class-search-status').textContent=searching?'Searching YouTube…':searchFeedback;
    $$('[data-type]').forEach(b=>b.classList.toggle('selected',b.dataset.type===classType));
    renderFavorites();
  }
  async function runClassSearch({force=false}={}){
    const q=$('class-query').value.trim().slice(0,160);
    classSearchController?.abort();classSearchController=new AbortController();
    const serial=++searchSerial;
    lastClassRequest={type:'query'};classQuery=q;showClassRetry(false);
    if(!q){searchMode='curated';liveVideos=[];searching=false;searchFeedback='';$('class-search-submit').disabled=false;renderVideoSearchResults();renderSuggestions();return;}
    classType='all';$('video-duration').value='all';
    searchMode='curated';liveVideos=[];searching=true;searchFeedback='';renderVideoSearchResults();
    $('class-search-submit').disabled=true;
    try{
      // Previous versions missed this declaration, causing every search to fail.
      const opts=parseSearch(q);
      const favoriteName=opts.favoriteMention,selectedChannel=favoriteName?channelFor(favoriteName):null;
      const term=selectedChannel?q.replace(new RegExp(favoriteName.replace(/[-/\^$*+?.()|[\]{}]/g,'\\$&'),'ig'),'').trim()||'workout':q;
      const url='/.netlify/functions/search-classes?q='+encodeURIComponent(term)+(selectedChannel?'&channelId='+encodeURIComponent(selectedChannel.id):'');
      const cacheKey='search:'+term.toLowerCase()+':'+(selectedChannel?.id||'all');
      const cached=!force?cachedClasses(cacheKey):null;
      const data=cached?{videos:cached}:await youtubeRequest(url,{signal:classSearchController.signal});
      if(!Array.isArray(data.videos))throw Error('invalid_response');
      if(!cached)saveClassCache(cacheKey,data.videos);
      if(serial!==searchSerial)return;
      const safe=data.videos.filter(v=>v&&/^[\w-]{11}$/.test(v.id)&&typeof v.title==='string'&&typeof v.creator==='string'&&Number(v.minutes)>0&&Number(v.minutes)<=90)
        .map(v=>({...v,minutes:Number(v.minutes),views:Number(v.views)||0,patterns:Array.isArray(v.patterns)?v.patterns:[],gear:['none','bands','dumbbells'].includes(v.gear)?v.gear:'none',level:v.level||'all',type:['strength','posture','pilates','cardio','recovery'].includes(v.type)?v.type:'strength',desc:String(v.desc||'').slice(0,200)})).slice(0,30);
      if(safe.length){liveVideos=safe;searchMode='live';searchFeedback='';}
      else{searchFeedback='No new videos for that search. Showing your class library.';}
    }catch(err){
      if(serial!==searchSerial)return;
      searchFeedback=classSearchError(err);showClassRetry(true);
    }finally{
      if(serial===searchSerial){searching=false;$('class-search-submit').disabled=false;renderVideoSearchResults();renderSuggestions();}
    }
  }
  function renderPlan(){renderOverview();const key=today(), monday=weekStart(), dates=new Set(weekLogs().map(s=>s.date));$('week-strip').innerHTML=Array.from({length:7},(_,i)=>{let d=addDays(monday,i),k=localDate(d);return `<div class="week-day ${k===key?'today':''} ${dates.has(k)?'logged':''}"><span>${d.toLocaleDateString('en-US',{weekday:'short'}).toUpperCase()}</span><strong>${d.getDate()}</strong><small>${dates.has(k)?'DONE':k===key?'TODAY':'—'}</small></div>`;}).join('');
    const covered=currentCoverage();$('coverage-grid').innerHTML=FOUNDATION.map(p=>`<div class="coverage-tile ${covered.has(p)?'done':''}"><span>${covered.has(p)?'TRAINED':'UP NEXT'}</span><div>${escapeHTML(TYPES[p])}</div><small>${covered.has(p)?'Completed this week ✓':'Not logged yet'}</small></div>`).join('');

    $('plan-mode').value=state.plan?.mode||'balanced';$('plan-equipment').value=state.profile.equipment;
  }
  function renderVideos(){renderVideoSearchResults();}
  function datesForPeriod(p){let now=new Date(),start,end;
    if(p==='week'){start=startMonday(now);end=addDays(start,7);}else if(p==='biweek'){let monday=startMonday(now),anchor=new Date(2026,0,5,12);let days=(Date.UTC(monday.getFullYear(),monday.getMonth(),monday.getDate())-Date.UTC(2026,0,5))/86400000;start=addDays(anchor,Math.floor(days/14)*14);end=addDays(start,14);}else{start=new Date(now.getFullYear(),now.getMonth(),1,12);end=new Date(now.getFullYear(),now.getMonth()+1,1,12);}return {start,end,key:localDate(start)};
  }
  function renderReviews(){const d=datesForPeriod(period),logs=getSessionsWithin(d.start,d.end),goals=state.goals[period];let min=logs.reduce((a,s)=>a+Number(s.minutes||0),0);$$('[data-period]').forEach(b=>b.classList.toggle('active',b.dataset.period===period));
    $('period-title').textContent=period==='week'?'WEEKLY VIEW':period==='biweek'?'TWO-WEEK VIEW':'MONTHLY VIEW';$('period-range').textContent=`${labelDate(d.start)} — ${labelDate(addDays(d.end,-1),true)}`;
    $('next-review-label').textContent=`Period ends ${labelDate(addDays(d.end,-1),true)}`;
    $('goal-cards').innerHTML=[['TRAINING SESSIONS',logs.length,goals.sessions,'sessions'],['TIME IN MOTION',min,goals.minutes,'minutes']].map(([label,val,target,unit])=>`<div class="goal-card"><span class="tiny-label">${label}</span><div class="goal-score">${val} <small>/ ${target}</small></div><div class="progress-track" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuenow="${Math.min(val,target)}" aria-valuemax="${target}"><div class="progress-fill" style="width:${Math.min(100,val/target*100)}%"></div></div><p>${val>=target?'Goal reached. Keep listening to your body.':`${Math.max(0,target-val)} ${unit} to your target`}</p></div>`).join('');
    $('goal-sessions').value=goals.sessions;$('goal-minutes').value=goals.minutes;
    const saved=state.reviews[`${period}:${d.key}`]||{};
    $('review-energy').value=saved.energy||'';$('review-recovery').value=saved.recovery||'';$('review-win').value=saved.win||'';$('review-adjust').value=saved.adjust||'';
    $('review-feedback').textContent=saved.savedAt?'Check-in saved. You can update it.':'';$('goal-feedback').textContent='';
    $('review-history').innerHTML=Object.values(state.reviews).filter(r=>r&&r.period===period).sort((a,b)=>b.start.localeCompare(a.start)).slice(0,15).map(r=>`<div class="history-row"><div><strong>${labelDate(parseDate(r.start))} / ${period==='month'?'Monthly':period==='week'?'Weekly':'Two weeks'}</strong>${r.win?`<p>Win: ${escapeHTML(r.win)}</p>`:''}${r.adjust?`<p>Next: ${escapeHTML(r.adjust)}</p>`:''}</div><time>${r.savedAt?labelDate(new Date(r.savedAt)):'Saved'}</time></div>`).join('')||'<div class="empty-list">Your saved reflections will appear here.</div>';
    $('session-history').innerHTML=[...state.sessions].sort((a,b)=>(b.created||0)-(a.created||0)).slice(0,40).map(s=>`<div class="history-row"><div><strong>${escapeHTML(String(s.title||'Workout'))}</strong><p>${number(s.minutes,1,180,20)} min · ${escapeHTML(String(s.source||'Workout'))} · ${s.patterns?.map(p=>escapeHTML(TYPES[p]||'')).join(', ')||'Movement session'}</p>${s.videoId?`<button type="button" class="history-rate" data-rate-history="${escapeHTML(s.id)}">${state.ratings[s.videoId]?'★ '+state.ratings[s.videoId].score+'/5 · Edit rating':'☆ Rate this class'}</button>`:''}</div><time>${escapeHTML(s.date)}</time></div>`).join('')||'<div class="empty-list">No workouts logged yet. Your training history starts with one session.</div>';
  }
  function renderSettings(){$('profile-name').value=state.profile.name;$('profile-equipment').value=state.profile.equipment;$('profile-level').value=state.profile.level;}
  function renderAll(){renderToday();renderPlan();renderVideos();renderReviews();renderSettings();maybeRefreshFavoriteVideos();}
  function logVideo(id){let v=[...VIDEO_LIBRARY,...favoriteVideos,...liveVideos].find(x=>x.id===id);if(!v)return;const mins=v.minutes;if(!confirm(`Log ${v.title} as completed today (${mins} minutes)? Only log a class after you’ve done it.`))return;
    state.sessions.push({id:'s'+Date.now()+'-'+Math.random().toString(36).slice(2,7),created:Date.now(),date:today(),title:v.title,videoId:v.id,creator:v.creator,minutes:mins,patterns:v.patterns,source:'YouTube · '+v.creator,type:v.type});state.plan=null;state._changes.plan=Date.now();ensurePlan();save();renderAll();navigate('reviews');openRatingModal(v);}
  function swap(index){const pl=state.plan;if(!pl?.exercises?.[index]||pl.exercises[index].done)return;const prev=pl.exercises[index],used=new Set(pl.exercises.filter((_,i)=>i!==index).map(e=>e.id));const alternatives=EXERCISES.filter(e=>e.type===prev.type&&gearAllows(e,pl.gear)&&(pl.level==='regular'||e.level==='all')&&!used.has(e.id)&&e.id!==prev.id);if(!alternatives.length){alert('No other exercise is available for this movement with your current equipment.');return;}const next=alternatives[hash(Date.now()+index)%alternatives.length];pl.exercises[index]={...next,done:false};state._changes.plan=Date.now();save();renderToday();}
  function finishSession(){let pl=state.plan;if(!pl)return;let completed=pl.exercises.filter(e=>e.done);if(!completed.length){$('log-feedback').textContent='Check off at least one movement you completed before saving.';return;}let minutes=Number($('logged-minutes').value);if(!Number.isInteger(minutes)||minutes<1||minutes>180){$('log-feedback').textContent='Enter an actual session length between 1 and 180 minutes.';return;}
    const effort=$('logged-effort').value;
    state.sessions.push({id:'s'+Date.now()+'-'+Math.random().toString(36).slice(2,7),created:Date.now(),date:today(),title:pl.mode==='strength'?'Strength foundations':pl.mode==='posture'?'Back & posture':pl.mode==='cardio'?'Cardio & movement':'Mobility & recovery',minutes,patterns:[...new Set(completed.map(e=>e.type))],source:'built',type:pl.mode,completed:completed.length,total:pl.exercises.length,effort,movements:completed.map(e=>({id:e.id,name:e.name,dose:e.dose,load:e.load||null}))});state.plan=null;ensurePlan();save();renderAll();navigate('reviews');}
  function exportData(){let blob=new Blob([JSON.stringify({...state,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'});let url=URL.createObjectURL(blob);let a=document.createElement('a');a.href=url;a.download=`em-move-backup-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);$('data-feedback').textContent='Backup created. Keep it in a safe place.';}
  async function importData(file){if(!file)return;try{if(file.size>5e6)throw Error('File is too large.');let raw=JSON.parse(await file.text());if(!raw||!Array.isArray(raw.sessions)||!raw.profile)throw Error('Not a recognized workout backup.');if(!confirm('Importing will replace data on this device. Continue?'))return;state=sanitize([2,3,4].includes(raw.version)?raw:migrateOld(raw));save();renderAll();$('data-feedback').textContent='Backup imported successfully. Your data is now on this device.';}catch(err){$('data-feedback').textContent='Could not import: '+err.message;}}
  // Optional account sync. Local storage remains the primary offline copy.
  function setCloudStatus(text){cloudStatus=text;const el=$('cloud-status');if(el)el.textContent=text;}
  function renderCloudControls(){
    $('cloud-login-area').classList.toggle('hidden',Boolean(cloudUser));
    $('cloud-signed-in').classList.toggle('hidden',!cloudUser);
    $('cloud-account-name').textContent=cloudUser?.email||'';
    $('cloud-sync').disabled=!cloudUser||cloudBusy;
    $('cloud-submit').disabled=!cloudConfigured;
  }
  function cloudMessage(text){const el=$('cloud-feedback');if(el)el.textContent=text;}
  function chooseLatest(a,b,aTime,bTime){return aTime>bTime?a:b;}
  function mergeState(local,remote){
    const a=sanitize(local),b=sanitize(remote),m=DEFAULT();m.version=4;
    m.profile=chooseLatest(a.profile,b.profile,a._changes.profile,b._changes.profile);
    const up={profile:Math.max(a._changes.profile,b._changes.profile),plan:Math.max(a._changes.plan,b._changes.plan),goals:{}};
    m.goals={};for(const p of ['week','biweek','month']){
      m.goals[p]=chooseLatest(a.goals[p],b.goals[p],a._changes.goals[p],b._changes.goals[p]);
      up.goals[p]=Math.max(a._changes.goals[p],b._changes.goals[p]);
    }
    m._changes=up;
    m.plan=chooseLatest(a.plan,b.plan,a._changes.plan,b._changes.plan);
    m.dayChoices={...a.dayChoices};for(const [k,v] of Object.entries(b.dayChoices))if(!m.dayChoices[k]||(Number(v.answeredAt)||0)>=(Number(m.dayChoices[k].answeredAt)||0))m.dayChoices[k]=v;
    m.sessions=[...new Map([...a.sessions,...b.sessions].sort((x,y)=>(x.created||0)-(y.created||0)).map(s=>[String(s.id||s.date+'_'+s.title+'_'+s.created),s])).values()].slice(-10000);
    m.reviews={...a.reviews};for(const [k,v] of Object.entries(b.reviews))if(!m.reviews[k]||(v.savedAt||0)>=(m.reviews[k].savedAt||0))m.reviews[k]=v;
    m.ratings={...a.ratings};for(const [k,v] of Object.entries(b.ratings))if(!m.ratings[k]||v.updatedAt>=m.ratings[k].updatedAt)m.ratings[k]=v;
    m.favoriteChanges={...a.favoriteChanges};for(const [k,v] of Object.entries(b.favoriteChanges))if(!m.favoriteChanges[k]||v.updatedAt>=m.favoriteChanges[k].updatedAt)m.favoriteChanges[k]=v;
    m.favoriteInstructors=Object.values(m.favoriteChanges).filter(v=>v.active).sort((x,y)=>y.updatedAt-x.updatedAt).slice(0,24).map(v=>v.name);
    m.channelChanges={...a.channelChanges};for(const [k,v] of Object.entries(b.channelChanges))if(!m.channelChanges[k]||v.updatedAt>=m.channelChanges[k].updatedAt)m.channelChanges[k]=v;
    m.favoriteChannels=Object.values(m.channelChanges).filter(v=>v.active&&m.favoriteInstructors.some(n=>sameCreator(n,v.name))).sort((x,y)=>y.updatedAt-x.updatedAt).slice(0,24).map(v=>({id:v.id,name:v.name}));
    return sanitize(m);
  }
  function queueCloudSync(){if(!cloudUser||!cloudConfigured)return;clearTimeout(cloudTimeout);cloudTimeout=setTimeout(()=>syncWithCloud(false),1400);setCloudStatus('Saving locally · Cloud sync pending');}
  async function syncWithCloud(showResult=false){
    if(!cloudUser||!cloudClient)return;
    if(cloudBusy){cloudQueued=true;return;}
    clearTimeout(cloudTimeout);cloudBusy=true;renderCloudControls();setCloudStatus('Syncing…');
    const start=JSON.stringify(state);
    try{
      let successful=false;for(let tries=0;tries<4;tries++){
        const {data:remote,error:readError}=await cloudClient.from('em_move_user_state').select('data,revision').eq('user_id',cloudUser.id).maybeSingle();
        if(readError)throw readError;
        const merged=remote?mergeState(state,remote.data):sanitize(state);
        const payload={...merged,version:4};
        const remoteCanon=remote?{...sanitize(remote.data),version:4}:null;
        if(remote && JSON.stringify(payload)===JSON.stringify(remoteCanon)){
          cloudRevision=remote.revision;
          if(start===JSON.stringify(state)){state=sanitize(payload);save(true);renderAll();}
          else cloudQueued=true;
          successful=true;break;
        }
        let result;
        if(remote){
          result=await cloudClient.from('em_move_user_state').update({data:payload,revision:Number(remote.revision)+1}).eq('user_id',cloudUser.id).eq('revision',remote.revision).select('revision').maybeSingle();
        }else{
          result=await cloudClient.from('em_move_user_state').insert({user_id:cloudUser.id,data:payload,revision:1}).select('revision').maybeSingle();
        }
        if(result.error){if(result.error.code==='23505')continue;throw result.error;}
        if(!result.data)continue; // Another device updated first; re-read and merge.
        cloudRevision=result.data.revision;
        if(start===JSON.stringify(state)){
          state=sanitize(payload);save(true);renderAll();
        }else{
          // New local edits happened while syncing. Upload them after this round.
          cloudQueued=true;
        }
        successful=true;break;
      }
      if(!successful)throw Error('Another device updated your workouts. Try syncing again.');
      setCloudStatus('Synced to your account');if(showResult)cloudMessage('Your workouts are up to date.');
    }catch(err){setCloudStatus('Saved on this device · Sync unavailable');cloudMessage('Couldn’t sync: '+String(err.message||'Please retry.').slice(0,150));}
    finally{cloudBusy=false;renderCloudControls();if(cloudQueued){cloudQueued=false;queueCloudSync();}}
  }
  async function initCloud(){
    setCloudStatus('Checking cloud connection…');
    try{
      const res=await fetch('/.netlify/functions/app-config',{cache:'no-store'});
      if(!res.ok)throw Error('No cloud configuration');
      const config=await res.json();
      if(!config.configured){setCloudStatus('Cloud sync not set up yet');renderCloudControls();return;}
      if(!window.supabase?.createClient)throw Error('Sign-in library could not load. Check your connection.');
      cloudClient=window.supabase.createClient(config.url,config.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
      cloudConfigured=true;
      const {data,error}=await cloudClient.auth.getSession();if(error)throw error;
      cloudUser=data?.session?.user||null;
      renderCloudControls();
      setCloudStatus(cloudUser?'Account connected · Syncing…':'Cloud available · Sign in to sync');
      if(cloudUser)await syncWithCloud(false);
      cloudClient.auth.onAuthStateChange((event,session)=>{
        const next=session?.user||null;
        if(next?.id===cloudUser?.id)return;
        cloudUser=next;cloudRevision=null;renderCloudControls();
        if(next){setTimeout(()=>syncWithCloud(false),0);}else setCloudStatus('Signed out · Saved on this device');
      });
    }catch(err){cloudConfigured=false;setCloudStatus('Cloud sync unavailable · Local saving active');cloudMessage(String(err.message||''));renderCloudControls();}
  }
  async function cloudAuthAction(){
    if(!cloudClient)return cloudMessage('Cloud sync needs setup first.');
    const email=$('cloud-email').value.trim(),password=$('cloud-password').value;
    if(!email||password.length<6)return cloudMessage('Enter your email and a password of at least six characters.');
    const register=$('cloud-mode').value==='register';cloudMessage('Connecting…');$('cloud-submit').disabled=true;
    try{
      const response=register?await cloudClient.auth.signUp({email,password,options:{emailRedirectTo:location.origin}}):await cloudClient.auth.signInWithPassword({email,password});
      if(response.error)throw response.error;
      if(response.data.session){cloudUser=response.data.session.user;renderCloudControls();await syncWithCloud(true);cloudMessage('Signed in. Your local history is linked with this account.');}
      else cloudMessage('Check your email to confirm your account, then sign in here.');
      $('cloud-password').value='';
    }catch(err){cloudMessage('Sign-in error: '+String(err.message||'Please try again.').slice(0,160));}
    finally{$('cloud-submit').disabled=!cloudConfigured;}
  }
  async function cloudSignOut(){
    if(!cloudClient)return;
    clearTimeout(cloudTimeout);
    if(cloudBusy){cloudMessage('Finish syncing before signing out.');return;}
    const {error}=await cloudClient.auth.signOut();
    if(error){cloudMessage(error.message);return;}
    cloudUser=null;cloudRevision=null;setCloudStatus('Signed out · Data remains on this device');renderCloudControls();cloudMessage('Signed out. Local workouts remain here.');
  }
  function wire(){
    $$('[data-view]').forEach(btn=>btn.addEventListener('click',()=>navigate(btn.dataset.view)));
    $('home-link').addEventListener('click',e=>{e.preventDefault();navigate('today');});
    $('gate-choices').addEventListener('click',e=>{let btn=e.target.closest('[data-minutes]');if(btn)chooseTime(Number(btn.dataset.minutes));});
    $('rest-today').addEventListener('click',()=>chooseTime(0));
    $('custom-submit').addEventListener('click',()=>{if(!$('custom-minutes').value.trim()){$('gate-error').textContent='Enter your available time in minutes.';return;}chooseTime(Number($('custom-minutes').value));});
    $('custom-minutes').addEventListener('keydown',e=>{if(e.key==='Enter')chooseTime(Number(e.target.value));});
    $('home-time-options').addEventListener('click',e=>{const button=e.target.closest('[data-home-minutes]');if(button)chooseTime(Number(button.dataset.homeMinutes));});
    $('change-time').addEventListener('click',showGate);
    $('back-focus-now').addEventListener('click',()=>{
      if(isRest()){showGate();return;}
      if(state.plan?.exercises?.some(e=>e.done)&&!confirm('Replace today’s partially completed workout?'))return;
      state.plan=makePlan('posture');state._changes.plan=Date.now();save();renderAll();navigate('today');
      $('training-anchor').scrollIntoView({behavior:'smooth',block:'start'});
    });
    $('reminder-open').addEventListener('click',()=>{period=$('review-reminder').dataset.period||'week';navigate('reviews');});
    $('view-session').addEventListener('click',()=>{if(isRest()){showGate();return;}$('training-anchor').scrollIntoView({behavior:'smooth',block:'start'});});
    $('training-panel').addEventListener('click',e=>{let swapButton=e.target.closest('[data-swap]');if(swapButton){swap(Number(swapButton.dataset.swap));return;}if(e.target.closest('#toggle-log')){state.plan.started=!state.plan.started;state._changes.plan=Date.now();save();renderToday();return;}if(e.target.closest('#save-session'))finishSession();});
    $('training-panel').addEventListener('change',e=>{let cb=e.target.closest('[data-exercise]');if(!cb||!state.plan)return;let item=state.plan.exercises[Number(cb.dataset.exercise)];if(item)item.done=cb.checked;state._changes.plan=Date.now();save();renderToday();});
    $('training-panel').addEventListener('input',e=>{const input=e.target.closest('[data-load]');if(!input||!state.plan)return;const item=state.plan.exercises[Number(input.dataset.load)];if(!item)return;const val=input.value.trim();item.load=val===''?'':number(val,0,20,'');state._changes.plan=Date.now();save();});
    $('plan-mode').addEventListener('change',()=>{});
    $('regenerate').addEventListener('click',()=>{if(isRest()){showGate();return;}if(state.plan?.exercises?.some(e=>e.done)&&!confirm('Replace today’s partially completed plan?'))return;state.profile.equipment=$('plan-equipment').value;state.plan=makePlan($('plan-mode').value);state._changes.profile=Date.now();state._changes.plan=Date.now();save();renderAll();navigate('today');});
    $('type-filters').addEventListener('click',e=>{let el=e.target.closest('[data-type]');if(el){classType=el.dataset.type;renderVideos();}});
    $('video-duration').addEventListener('change',renderVideos);
    [$('video-grid'),$('suggested-videos')].forEach(box=>box.addEventListener('click',e=>{
      const favorite=e.target.closest('[data-favorite-creator]');if(favorite){toggleFavorite(favorite.dataset.favoriteCreator,favorite.dataset.favoriteChannel);return;}
      const play=e.target.closest('[data-play-video]');if(play){openVideoPlayer(play.dataset.playVideo);return;}
      const el=e.target.closest('[data-log-video]');if(el)logVideo(el.dataset.logVideo);
    }));
    $('class-search-form').addEventListener('submit',e=>{e.preventDefault();runClassSearch();});
    $('retry-class-search').addEventListener('click',()=>lastClassRequest?.type==='channel'?browseInstructor(lastClassRequest.name,lastClassRequest.id,{force:true}):runClassSearch({force:true}));
    $('clear-class-search').addEventListener('click',()=>{classSearchController?.abort();searchSerial++;searching=false;showClassRetry(false);$('class-search-submit').disabled=false;$('class-query').value='';classQuery='';searchMode='curated';liveVideos=[];searchFeedback='';classType='all';$('video-duration').value='all';renderVideos();renderSuggestions();});
    $('close-player').addEventListener('click',closeVideoPlayer);
    $('video-player').addEventListener('click',e=>{if(e.target===$('video-player'))closeVideoPlayer();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('video-player').classList.contains('hidden'))closeVideoPlayer();});
    $('add-instructor-form').addEventListener('submit',e=>{e.preventDefault();findInstructorChannels($('add-instructor').value);});
    $('instructor-results').addEventListener('click',e=>{const btn=e.target.closest('[data-select-channel]');if(!btn)return;const item=candidateChannels[Number(btn.dataset.selectChannel)];if(!item)return;favoriteChannel(item.name,item.id);$('instructor-results').replaceChildren();$('instructor-search-status').textContent=item.name+' added to favorites.';$('add-instructor').value='';browseInstructor(item.name,item.id);});
    $('favorite-instructors').addEventListener('click',e=>{
      const remove=e.target.closest('[data-remove-favorite]');if(remove){const name=state.favoriteInstructors[Number(remove.dataset.removeFavorite)];if(name)toggleFavorite(name);return;}
      const browse=e.target.closest('[data-browse-favorite]');if(browse){const name=state.favoriteInstructors[Number(browse.dataset.browseFavorite)];if(name)browseInstructor(name);}
    });

    $$('[data-period]').forEach(b=>b.addEventListener('click',()=>{period=b.dataset.period;renderReviews();}));
    $('goal-form').addEventListener('submit',e=>{e.preventDefault();let sessions=Number($('goal-sessions').value),min=Number($('goal-minutes').value);if(!Number.isInteger(sessions)||sessions<1||sessions>60||!Number.isInteger(min)||min<10||min>6000){$('goal-feedback').textContent='Please enter valid goals.';return;}state.goals[period]={sessions,minutes:min};state._changes.goals[period]=Date.now();save();renderReviews();$('goal-feedback').textContent='Goals updated.';});
    $('review-form').addEventListener('submit',e=>{e.preventDefault();let dates=datesForPeriod(period);state.reviews[`${period}:${dates.key}`]={period,start:dates.key,energy:$('review-energy').value,recovery:$('review-recovery').value,win:$('review-win').value.trim().slice(0,600),adjust:$('review-adjust').value.trim().slice(0,600),savedAt:Date.now()};save();renderReviews();$('review-feedback').textContent='Your check-in has been saved.';});
    $('preferences-form').addEventListener('submit',e=>{e.preventDefault();state.profile.name=$('profile-name').value.trim().slice(0,45);state.profile.equipment=$('profile-equipment').value;state.profile.level=$('profile-level').value;state.plan=null;state._changes.profile=Date.now();ensurePlan();save();renderAll();if($('pref-feedback')) $('pref-feedback').textContent='Preferences saved.';});
    $('rating-form').addEventListener('submit',e=>{e.preventDefault();submitRating();});
    $('rating-skip').addEventListener('click',closeRatingModal);
    $('rating-overlay').addEventListener('click',e=>{if(e.target===$('rating-overlay'))closeRatingModal();});
    $('session-history').addEventListener('click',e=>{const btn=e.target.closest('[data-rate-history]');if(!btn)return;const entry=state.sessions.find(s=>s.id===btn.dataset.rateHistory);if(entry?.videoId)openRatingModal({id:entry.videoId,title:entry.title,creator:entry.creator||String(entry.source||'').replace('YouTube · ',''),type:entry.type});});
    $('cloud-auth-form').addEventListener('submit',async e=>{e.preventDefault();await cloudAuthAction();});
    $('cloud-mode').addEventListener('change',()=>{$('cloud-submit').textContent=$('cloud-mode').value==='register'?'Create account':'Sign in';});
    $('cloud-signout').addEventListener('click',cloudSignOut);
    $('cloud-sync').addEventListener('click',()=>syncWithCloud(true));
    $('export-data').addEventListener('click',exportData);
    $('import-file').addEventListener('change',async e=>{await importData(e.target.files?.[0]);e.target.value='';});
    $('delete-data').addEventListener('click',()=>{if(cloudUser){alert('Sign out of cloud sync before clearing local data. Your cloud account will remain available.');return;}if(!confirm('Permanently delete your local workout history and check-ins? Export a backup first if you want to keep them.'))return;if(!confirm('This cannot be undone unless you have a backup. Delete?'))return;state=DEFAULT();save();renderAll();openGate();$('data-feedback').textContent='Local data cleared.';});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){renderAll();if(!dayChoice())openGate();if(cloudUser)syncWithCloud(false);}});
  }
  wire();renderAll();openGate();initCloud();
  if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
