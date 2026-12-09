
(function(){
'use strict';

/* ================= Sport definitions ================= */
const SPORTS = {
  football:{
    name:'Football', ctx:'Sunday league vs. Rovers, played 60 minutes…', ask:'How did football go',
    types:['Match','Training','Casual game'], statQ:'Roughly how many passes went astray, and how many chances did you create?',
    skills:['Passing','First touch','Dribbling','Shooting','Positioning','Defending','Fitness','Decision-making','Communication'],
    positions:['Goalkeeper','Centre-back','Full-back','Defensive midfielder','Central midfielder','Attacking midfielder','Winger','Striker'],
    stats:[{key:'goals',label:'Goals'},{key:'assists',label:'Assists'},{key:'shots',label:'Shots on target'}],
    camera:[
      ['Film from high and to the side','Level with the halfway line, as high as you can get: a stand, a wall, or a tripod on a bench.'],
      ['Go side-on for one skill','For passing or shooting, set the phone 5 to 10 metres away so your whole body and the ball stay in frame.'],
      ['Keep it short','Landscape, 60 fps if your phone allows, under a minute.']
    ]
  },
  badminton:{
    name:'Badminton', ctx:'Doubles at the club, lost 21–18 in the third…', ask:'How did badminton go',
    types:['Match','Training','Casual game'], statQ:'Roughly how many smashes won you the point, and how many shots went into the net?',
    skills:['Smash','Clears','Drop shots','Net play','Serve','Footwork','Defence','Consistency','Stamina'],
    positions:['Singles','Doubles, front court','Doubles, back court','Mixed doubles'],
    stats:[{key:'smashWinners',label:'Smash winners'},{key:'unforced',label:'Unforced errors'},{key:'netErrors',label:'Shots into the net'}],
    camera:[
      ['Film from behind the baseline','Raise the phone to about head height so the whole court and your footwork are in view.'],
      ['Go side-on for smashes and clears','A view from near the net post shows your contact point and racket arm best.'],
      ['Keep it short','Landscape, 60 fps or higher, under a minute.']
    ]
  },
  volleyball:{
    name:'Volleyball', ctx:'League match, played two of three sets…', ask:'How did volleyball go',
    types:['Match','Training','Casual game'], statQ:'How many serves did you miss, and how did your passing hold up under pressure?',
    skills:['Serve','Passing','Setting','Attacking','Blocking','Digging','Positioning','Communication'],
    positions:['Setter','Outside hitter','Opposite','Middle blocker','Libero','Defensive specialist'],
    stats:[{key:'aces',label:'Aces'},{key:'kills',label:'Kills'},{key:'serveErrors',label:'Serve errors'}],
    camera:[
      ['Film from behind the end line','Raised high, so rotations and court coverage are easy to read.'],
      ['Go side-on for your approach','From the sideline you can see timing, jump and arm swing on a serve or attack.'],
      ['Keep it short','Landscape, 60 fps if possible, under a minute.']
    ]
  },
  gym:{
    name:'Gym', ctx:'Legs, about an hour, felt flat after badminton…', ask:'How was the gym',
    types:['Strength','Conditioning','Mobility','Mixed'], noResult:true,
    statQ:'What was your top set or best effort today, and how did it feel?',
    labels:{pos:'Main training focus',pos2:'Also training for',format:'How you split your training',context:'What you trained'},
    skills:['Upper body strength','Lower body strength','Power','Core','Mobility','Conditioning','Technique','Recovery'],
    positions:['Strength','Muscle building','Athletic performance','General fitness','Rehab and prehab'],
    stats:[{key:'topSet',label:'Top set (kg)',step:2.5},{key:'sets',label:'Working sets'},{key:'minutes',label:'Minutes',step:5}],
    camera:[
      ['Film side-on at hip height','For squats, deadlifts and presses, side-on shows depth, bar path and back angle.'],
      ['Get your whole body in','Step the phone back so your feet and the bar stay in frame for every rep.'],
      ['One set per clip','Record a single working set, under a minute.']
    ]
  }
};
const SPORT_KEYS=['football','badminton','volleyball','gym'];
const SPORT_DOT={football:'#2FA05A',badminton:'#3D6FE0',volleyball:'#F2802E',gym:'#9B6BF2'};
const ATHLETIC=['Jumping','Speed','Agility','Strength','Endurance','Mobility','Balance'];
const lab=(sport,k,d)=>(SPORTS[sport].labels||{})[k]||d;
const RATING_WORDS=['','Rough day','Rough day','Below par','Below par','Okay','Decent','Good','Very good','Brilliant','Best ever'];
const RESULT_LETTER={'Won':'W','Lost':'L','Drew':'D'};
const PF={
  football:{formats:['11-a-side','7-a-side','5-a-side','Futsal'],styles:['Box-to-box','Playmaker','Ball-winner','Pacey runner','Dribbler','Target player','Organiser','Finisher'],side:['Stronger foot',['Right','Left','Both']],model:'e.g. Kevin De Bruyne'},
  badminton:{formats:['Singles','Doubles','Mixed doubles','A mix of all'],styles:['Attacker','Defender','Net player','Rallier','Deceptive','Fast hands','All-rounder'],side:['Playing hand',['Right','Left']],model:'e.g. Viktor Axelsen'},
  volleyball:{formats:['Indoor 6s','Beach 2s','Grass or park','Indoor and beach'],styles:['Power hitter','Shot maker','Floor defender','Big blocker','Tough server','Quick setter','Vocal leader'],side:['Hitting arm',['Right','Left']],model:'e.g. Earvin N’Gapeth'},
  gym:{formats:['Full body','Upper and lower','Push, pull, legs','Sport-specific','Classes or circuits'],styles:['Heavy lifter','High volume','Explosive','Endurance','Mobility first','Bodyweight'],side:['Weaker side',['Left','Right','Fairly even']],model:'e.g. a coach or athlete you follow'}
};
const PFC={
  levels:['Casual, for fun','Regular, weekly games','Club or league','Competitive'],
  years:['Under a year','1 to 3 years','3 to 10 years','10+ years'],
  freq:['A few times a month','Once a week','2 to 3 times a week','4+ times a week'],
  age:['18 to 24','25 to 34','35 to 44','45+'],
  fitness:['Building up','Average','Fit','Very fit'],
  tone:['Encouraging','Balanced','Straight-talking']
};
const ABBR={
  football:{'Passing':'PAS','First touch':'TCH','Dribbling':'DRI','Shooting':'SHO','Positioning':'POS','Defending':'DEF','Fitness':'FIT','Decision-making':'DEC','Communication':'COM'},
  badminton:{'Smash':'SMA','Clears':'CLR','Drop shots':'DRP','Net play':'NET','Serve':'SRV','Footwork':'FTW','Defence':'DEF','Consistency':'CON','Stamina':'STA'},
  volleyball:{'Serve':'SRV','Passing':'PAS','Setting':'SET','Attacking':'ATK','Blocking':'BLK','Digging':'DIG','Positioning':'POS','Communication':'COM'},
  gym:{'Upper body strength':'UPP','Lower body strength':'LOW','Power':'PWR','Core':'COR','Mobility':'MOB','Conditioning':'CON','Technique':'TEC','Recovery':'REC'}
};
const POS_AB={'Goalkeeper':'GK','Centre-back':'CB','Full-back':'FB','Defensive midfielder':'CDM','Central midfielder':'CM','Attacking midfielder':'CAM','Winger':'W','Striker':'ST',
  'Singles':'SGL','Doubles, front court':'FRT','Doubles, back court':'BCK','Mixed doubles':'MXD',
  'Setter':'S','Outside hitter':'OH','Opposite':'OPP','Middle blocker':'MB','Libero':'L','Defensive specialist':'DS',
  'Strength':'STR','Muscle building':'HYP','Athletic performance':'ATH','General fitness':'FIT','Rehab and prehab':'RHB'};
const LOOKS=[['classic','Classic'],['team','Team'],['spot','Spotlight'],['half','Halftone']];
const PF_STEPS=[
  ['About you','A little about you, so advice and drills fit your body and your week. This part is shared across all your sports and the gym.'],
  ['Your game','Where and how you play.'],
  ['Your style','Your style shapes the questions I ask and the drills I suggest.'],
  ['Your baseline','Rate where each skill is today. It’s your starting point, and your debriefs will show how it moves.'],
  ['Your goals','What you’re aiming for, and how you like to be coached.'],
  ['Your card','Add a photo and pick a look. Your skill ratings fill the bottom half of the card.']
];

/* ================= Helpers ================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const rmq=matchMedia('(prefers-reduced-motion: reduce)');
const CHECK_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const COURTS={
  all:'<rect x="40" y="70" width="310" height="700" rx="2"/><line x1="40" y1="420" x2="350" y2="420"/><circle cx="195" cy="420" r="62"/><rect x="110" y="70" width="170" height="110"/><rect x="150" y="70" width="90" height="40"/><rect x="110" y="660" width="170" height="110"/><rect x="150" y="730" width="90" height="40"/><path d="M150 180 A50 50 0 0 0 240 180"/><path d="M150 660 A50 50 0 0 1 240 660"/>',
  badminton:'<rect x="70" y="80" width="250" height="680"/><line x1="88" y1="80" x2="88" y2="760"/><line x1="302" y1="80" x2="302" y2="760"/><line x1="70" y1="118" x2="320" y2="118"/><line x1="70" y1="722" x2="320" y2="722"/><line x1="70" y1="335" x2="320" y2="335"/><line x1="70" y1="505" x2="320" y2="505"/><line x1="195" y1="80" x2="195" y2="335"/><line x1="195" y1="505" x2="195" y2="760"/><line x1="50" y1="420" x2="340" y2="420" stroke-width="3" stroke-dasharray="6 6"/>',
  volleyball:'<rect x="55" y="70" width="280" height="700"/><line x1="35" y1="420" x2="355" y2="420" stroke-width="3.5"/><line x1="55" y1="305" x2="335" y2="305"/><line x1="55" y1="535" x2="335" y2="535"/><line x1="40" y1="305" x2="55" y2="305" stroke-dasharray="4 4"/><line x1="335" y1="535" x2="350" y2="535" stroke-dasharray="4 4"/><circle cx="35" cy="420" r="4"/><circle cx="355" cy="420" r="4"/>',
  gym:'<path d="M0 640 H390 M0 700 H390 M0 760 H390"/><rect x="120" y="640" width="150" height="180"/><line x1="40" y1="120" x2="40" y2="640"/><line x1="350" y1="120" x2="350" y2="640"/><path d="M28 300 h24 M338 300 h24 M28 360 h24 M338 360 h24"/><line x1="20" y1="420" x2="370" y2="420"/><rect x="60" y="380" width="22" height="80" rx="4"/><rect x="86" y="392" width="16" height="56" rx="4"/><rect x="308" y="380" width="22" height="80" rx="4"/><rect x="288" y="392" width="16" height="56" rx="4"/>'
};
COURTS.football=COURTS.all;
function renderBg(key){
  if(ui._bgKey===key)return;ui._bgKey=key;
  $('#bgfx').innerHTML=`<div class="glow"></div><div class="glow b"></div><svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="1.4" vector-effect="non-scaling-stroke">${COURTS[key]||COURTS.all}</svg>`;
}
const NAV_ORDER=['home','notes','debrief','trends','video','rewards','profile','settings'];
function autoDir(a,b){
  if(!a)return 'fade';
  if(a.focus!==b.focus)return b.focus?'up':'down';
  if(a.tab!==b.tab){const i=NAV_ORDER.indexOf(a.tab),j=NAV_ORDER.indexOf(b.tab);return j>i?'left':'right';}
  if(a.sport!==b.sport){const i=SPORT_KEYS.indexOf(a.sport),j=SPORT_KEYS.indexOf(b.sport);return j>i?'left':'right';}
  return 'fade';
}
function ghostOut(dir){
  if(rmq.matches)return;
  const v=document.getElementById('view');if(!v||!v.offsetHeight)return;
  const r=v.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const g=v.cloneNode(true);g.removeAttribute('id');g.className='view ghost out-'+dir;g.setAttribute('aria-hidden','true');g.inert=true;
  g.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  const oc=v.querySelectorAll('canvas'),gc=g.querySelectorAll('canvas');
  gc.forEach((c,i)=>{try{const o=oc[i];if(!o||!o.width)return;c.width=o.width;c.height=o.height;c.getContext('2d').drawImage(o,0,0);}catch(e){}});
  Object.assign(g.style,{position:'fixed',top:r.top+'px',left:r.left+'px',width:r.width+'px',margin:'0',pointerEvents:'none',zIndex:'15'});
  document.body.appendChild(g);setTimeout(()=>g.remove(),360);
}
function countUp(root){
  if(rmq.matches)return;
  root.querySelectorAll('.sb-num,.sc-ovl b,.sc-row b,.tile b,.fc-ov,.pc-ov b,.sh-ov b,.sh-stats b,.hl b').forEach(el=>{
    const txt=el.textContent.trim();if(!/^\d+$/.test(txt))return;const to=+txt;if(to<2)return;
    const t0=performance.now(),dur=700;el.textContent='0';
    const step=now=>{const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=k<1?Math.round(to*e):txt;if(k<1)requestAnimationFrame(step);};
    requestAnimationFrame(step);
  });
}
function placeSegInd(instant){
  const seg=document.querySelector('.seg2');if(!seg)return;
  let ind=seg.querySelector('.seg-ind');if(!ind){ind=document.createElement('span');ind.className='seg-ind';seg.prepend(ind);instant=true;}
  const b=seg.querySelector('button[aria-pressed="true"]');if(!b||!b.offsetWidth)return;
  if(instant||!ind.dataset.ready)ind.classList.add('no-anim');
  ind.style.width=b.offsetWidth+'px';ind.style.transform=`translateX(${b.offsetLeft}px) skewX(-9deg)`;
  if(ind.classList.contains('no-anim')){void ind.offsetWidth;ind.classList.remove('no-anim');}
  ind.dataset.ready='1';
}
window.addEventListener('resize',()=>placeSegInd(true));
function burst(x,y){
  if(rmq.matches)return;
  const cv=document.createElement('canvas');cv.className='burst';document.body.appendChild(cv);
  const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;
  const ctx=cv.getContext('2d');ctx.scale(dpr,dpr);
  const cs=getComputedStyle(document.body),acc=cs.getPropertyValue('--accent').trim()||'#1E7A3C';
  const cols=[acc,SPORT_DOT[ui.sport],'#FFD23F','#FFFFFF','#FF6B8A',acc];
  const P=Array.from({length:70},()=>{const a=-Math.PI/2+(Math.random()-.5)*Math.PI*.95,v=7+Math.random()*9;return {x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,w:5+Math.random()*6,h:3+Math.random()*4,c:cols[(Math.random()*cols.length)|0]};});
  const t0=performance.now();
  const step=now=>{const t=(now-t0)/1000;ctx.clearRect(0,0,W,H);
    P.forEach(p=>{p.vy+=.38;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;ctx.save();ctx.globalAlpha=Math.max(0,1-t/1.4);ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();});
    if(t<1.4)requestAnimationFrame(step);else cv.remove();};
  requestAnimationFrame(step);
}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const trunc=(s,n)=>{s=String(s||'');return s.length>n?s.slice(0,n-1)+'…':s;};
const fmtDate=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short'});
const fmtLong=t=>new Date(t).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});
const uid=p=>p+'_'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function lsGet(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
let toastTimer;
function toast(msg){const t=$('#toast');const ok=/saved|done|added|deleted|discarded|marked|moved/i.test(msg);t.innerHTML=(ok?CHECK_SVG:'')+'<span></span>';t.lastChild.textContent=msg;t.classList.remove('show');void t.offsetWidth;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3000);}
function mdLite(text){return esc(text).split(/\n{2,}/).map(p=>'<p>'+p.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>')+'</p>').join('');}
const MIC_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const STOP_SVG='<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>';

function askConfirm(msg,okLabel){
  return new Promise(res=>{
    const d=$('#confirmDlg');
    $('#confirmMsg').textContent=msg; $('#confirmOk').textContent=okLabel||'Delete';
    d.returnValue='';
    const done=()=>{d.removeEventListener('close',done);res(d.returnValue==='ok');};
    d.addEventListener('close',done);
    if(typeof d.showModal==='function') d.showModal(); else d.setAttribute('open','');
  });
}

/* ================= Storage ================= */
const LS_ITEMS='debrief.items.v1';
const store={
  items:lsGet(LS_ITEMS,{}), col:null,
  save(){lsSet(LS_ITEMS,this.items);},
  put(e){
    e.updated=Date.now();
    if(e.kind!=='athlete'&&e.pid==null)e.pid=(typeof ui!=='undefined'&&ui.pid)||'main';
    if(typeof boardSoon==='function')boardSoon();
    this.items[e.id]=Object.assign({},e,{_synced:false}); this.save();
    if(this.col){
      const body=JSON.parse(JSON.stringify(e)); delete body._synced;
      this.col.doc(e.id).set(body).then(()=>{if(this.items[e.id]){this.items[e.id]._synced=true;this.save();}})
        .catch(()=>toast('Saved on this device. It will sync when you’re back online.'));
    }
    render();
  },
  remove(id){delete this.items[id];this.save();if(this.col){const dl=lsGet('debrief.dels',[]);dl.push(id);lsSet('debrief.dels',dl.slice(-300));this.col.doc(id).delete().then(()=>lsSet('debrief.dels',lsGet('debrief.dels',[]).filter(x=>x!==id))).catch(()=>{});}render();},
  all(kind,sport,pid){const P=pid||ui.pid||'main';return Object.values(this.items).filter(e=>e.kind===kind&&(!sport||e.sport===sport)&&(kind==='athlete'||(e.pid||'main')===P)).sort((a,b)=>(b.at||0)-(a.at||0));},
  get(id){return this.items[id];}
};
function pk(id,pid){const P=pid||ui.pid||'main';return P==='main'?id:P+'__'+id;}
function profile(sport){return store.get(pk('profile_'+sport))||{id:pk('profile_'+sport),kind:'profile',sport};}
function meProfile(pid){return store.get(pk('profile_me',pid))||{id:pk('profile_me',pid),kind:'me'};}
function photoSrc(pid){const ph=store.get(pk('photo_me',pid));return (ph&&ph.src)||'';}
function pids(){return ['main',...store.all('athlete').sort((a,b)=>(a.at||0)-(b.at||0)).map(a=>a.id)];}
function pname(pid){const m=meProfile(pid);if(m.name)return m.name;const a=store.get(pid);return (a&&a.name)||(pid==='main'?'You':'Athlete');}
const PCOL=['#1E7A3C','#1F4FB8','#E0561B','#6D3FD8','#0E7C86','#B42363'];
function pcolor(pid){const i=pids().indexOf(pid);return PCOL[(i<0?0:i)%PCOL.length];}
function avatarHTML(pid,name){const ph=photoSrc(pid),n=name||pname(pid);return `<span class="pav" style="background:${pcolor(pid)}" aria-hidden="true">${ph?`<img src="${ph}" alt="">`:esc((n.trim().charAt(0)||'?').toUpperCase())}</span>`;}
function isProfiled(p){return !!(p.position||(p.styles&&p.styles.length)||(p.baseline&&Object.keys(p.baseline).length));}
function playerText(sport){
  const p=profile(sport),me=meProfile(),O=PF[sport],L=[];
  if(me.name)L.push(`Name: ${me.name}`);
  if(me.age)L.push(`Age: ${me.age}`);
  if(me.fitness)L.push(`General fitness: ${me.fitness}`);
  if(me.limits)L.push(`Injuries or limits to work around: ${trunc(me.limits,200)}`);
  L.push(`Position: ${p.position||'not set'}${p.position2?`, also plays ${p.position2}`:''}`);
  if(p.format)L.push(`Format: ${p.format}`);
  L.push(`Level: ${p.level||'not set'}`);
  if(p.years)L.push(`Playing for: ${p.years}`);
  if(p.freq)L.push(`Plays: ${p.freq}`);
  if(p.styles&&p.styles.length)L.push(`Style: ${p.styles.join(', ')}`);
  if(p.side)L.push(`${O.side[0]}: ${p.side}`);
  if(p.roleModel)L.push(`Models their game on: ${p.roleModel}`);
  if(p.baseline&&Object.keys(p.baseline).length)L.push(`Self-rated baseline (1 to 5): ${Object.entries(p.baseline).map(([k,v])=>k+'='+v).join(', ')}`);
  if(p.goals)L.push(`Their goals: ${trunc(p.goals,400)}`);
  if(p.event)L.push(`Building towards: ${trunc(p.event,120)}`);
  if(p.tone)L.push(`Coaching tone they want: ${p.tone}`);
  return L.join('\n');
}

/* ================= Runtime capabilities ================= */
const C=(window.claude&&typeof window.claude.use==='function')?window.claude:null;
const caps={sample:null,dict:null,tts:null,imgMax:0};
let dictTargetId=null, dictState='idle';
if(C){
  C.use('sample').then(s=>{caps.sample=s;if(s&&s.limits){s.limits().then(l=>{caps.imgMax=(l&&l.images&&l.images.maxCount)||0;render();}).catch(()=>{});}render();});
  C.use('dictation').then(d=>{caps.dict=d;if(d)wireDictation(d);render();});
  C.use('tts').then(t=>{caps.tts=t;render();});
  C.use('downloads').then(d=>{caps.dl=d;});
  Promise.all([C.use('db'),C.use('user')]).then(async([db,user])=>{
    if(!db||!user)return;
    const id=await user.id(); if(!id)return;
    store.col=db.collection('data/users/'+id);
    boardDb=db;myUid=id;userNs=user;
    try{const meU=await user.me();if(meU&&meU.name)ui.loginName=meU.name;}catch(e){}
    db.collection('board').onSnapshot(snap=>{
      ui.board=snap.docs.map(d=>({id:d.id,v:d.data()||{}}));
      if(ui.home||ui.tab==='rewards')render();
    },()=>{});
    setTimeout(boardSoon,1500);
    let first=true;
    store.col.onSnapshot(snap=>{
      if(snap.metadata.fromCache&&first)return;
      const remote={};
      const dels=new Set(lsGet('debrief.dels',[]));
      snap.docs.forEach(d=>{const v=d.data();if(v&&!dels.has(d.id))remote[d.id]=Object.assign({},v,{_synced:true});});
      if(first){
        first=false;
        Object.values(store.items).forEach(it=>{
          if(!remote[it.id]&&!it._synced){const body=Object.assign({},it);delete body._synced;store.col.doc(it.id).set(body).catch(()=>{});remote[it.id]=Object.assign({},it,{_synced:true});}
        });
      } else {
        Object.values(store.items).forEach(it=>{if(!remote[it.id]&&!it._synced)remote[it.id]=it;});
      }
      store.items=remote; store.save(); render();
    },()=>{});
  });
}
function wireDictation(d){
  d.onPartial(({text})=>{const live=dictTargetId&&document.getElementById(dictTargetId+'-live');if(live)live.textContent=text;});
  d.onFinal(({text})=>{
    const el=dictTargetId&&document.getElementById(dictTargetId); if(!el)return;
    el.value=el.value.trim()===''?text.replace(/^\s+/,''):el.value+text;
    el.dispatchEvent(new Event('input',{bubbles:true}));
    const live=document.getElementById(dictTargetId+'-live'); if(live)live.textContent='';
  });
  d.onState(({state,reason})=>{
    dictState=state;
    if(state==='idle'){
      if(reason==='not_granted')toast('The microphone is off for this page. Type your answer instead.');
      else if(reason==='rate_limited')toast('The microphone is busy. Try again in a moment.');
      else if(reason==='upstream_error')toast('The microphone stopped. Tap it to try again.');
    }
    updateMics();
  });
}
function updateMics(){
  $$('[data-mic]').forEach(b=>{
    const on=dictState!=='idle'&&b.dataset.mic===dictTargetId;
    b.classList.toggle('on',on);
    b.setAttribute('aria-pressed',on?'true':'false');
    b.setAttribute('aria-label',on?'Stop listening':'Speak your answer');
    if(b.classList.contains('bigmic')){
      b.innerHTML=on?STOP_SVG:MIC_SVG;
      const lab=document.getElementById(b.dataset.mic+'-talk'); if(lab) lab.textContent=on?(dictState==='connecting'?'Starting…':'Listening. Tap to stop.'):'Tap to talk';
    }
  });
}
function micBtn(id){return caps.dict?`<button type="button" class="mic" data-mic="${id}" aria-label="Speak your answer" aria-pressed="false">${MIC_SVG}</button>`:'';}
function composeField(id,value,placeholder){
  return `<div class="compose"><textarea id="${id}" placeholder="${esc(placeholder)}">${esc(value)}</textarea>${micBtn(id)}</div><div class="live" id="${id}-live"></div>${caps.dict?'':'<p class="muted small" style="margin-top:6px">Tip: tap the mic on your keyboard to speak instead of typing.</p>'}`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-mic]'); if(!b||!caps.dict)return;
  const id=b.dataset.mic;
  if(dictState!=='idle'&&dictTargetId===id){caps.dict.stop().catch(()=>{});return;}
  if(dictState!=='idle'&&dictTargetId!==id)caps.dict.stop().catch(()=>{});
  dictTargetId=id;
  caps.dict.start().catch(err=>{
    if(err&&err.code==='unavailable'){caps.dict=null;render();toast('Voice input isn’t available here. Type your answer instead.');}
    else if(err&&err.code==='not_granted')toast('The microphone is off for this page. Type your answer instead.');
  });
  updateMics();
});
function stopListening(){if(caps.dict&&dictState!=='idle')return caps.dict.stop().catch(()=>{});return Promise.resolve();}
function speakText(text){if(!caps.tts||!ui.readAloud)return;caps.tts.speak(text).catch(err=>{if(err&&err.code==='not_granted'){caps.tts=null;render();}});}

/* ================= Trends maths ================= */
function sessions(sport){return store.all('match',sport);}
function trends(sport,n=10){
  const ms=sessions(sport).slice(0,n).reverse();
  return SPORTS[sport].skills.map(sk=>{
    const vals=ms.map(m=>{const r=m.report&&m.report.skillRatings;return r&&typeof r[sk]==='number'?r[sk]:null;});
    const nums=vals.filter(v=>v!=null);
    const avg=nums.length?nums.reduce((a,b)=>a+b,0)/nums.length:null;
    const low=nums.filter(v=>v<=2).length;
    let delta=null;
    if(nums.length>=3){const k=Math.min(3,Math.floor(nums.length/2));const recent=nums.slice(-k),before=nums.slice(0,nums.length-k);delta=recent.reduce((a,b)=>a+b,0)/recent.length-before.reduce((a,b)=>a+b,0)/before.length;}
    return {skill:sk,vals,avg,count:nums.length,low,delta};
  });
}
function focusAreas(sport){return trends(sport).filter(t=>t.avg!=null&&t.avg<3.5).sort((a,b)=>(a.avg-b.avg)||(b.low-a.low)).slice(0,3);}
function strengths(sport){return trends(sport).filter(t=>t.avg!=null&&t.avg>=4&&t.count>=2).sort((a,b)=>b.avg-a.avg).slice(0,3);}
function trendText(sport){
  const t=trends(sport).filter(x=>x.count>0);
  if(!t.length)return 'No skill ratings yet.';
  return t.map(x=>`${x.skill}: average ${x.avg.toFixed(1)}/5 over ${x.count} session${x.count>1?'s':''}, rated 2 or lower in ${x.low}`).join('\n');
}
function hasAny(o){return !!o&&Object.values(o).some(v=>typeof v==='number'&&v>0);}
function avgRatings(sport,excludeId){
  const ms=sessions(sport).filter(m=>m.id!==excludeId).slice(0,10),out={};
  SPORTS[sport].skills.forEach(sk=>{const v=ms.map(m=>m.report&&m.report.skillRatings&&m.report.skillRatings[sk]).filter(x=>typeof x==='number');out[sk]=v.length?v.reduce((a,b)=>a+b,0)/v.length:null;});
  return out;
}
const listJoin=a=>a.length<=1?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];

/* ================= Cross-sport ================= */
function athleticTrends(n){
  const ms=allSessions().slice(0,n||40);
  return ATHLETIC.map(q=>{
    const rows=ms.map(m=>({sport:m.sport,v:m.report&&m.report.athleticRatings&&m.report.athleticRatings[q]})).filter(x=>typeof x.v==='number');
    const avg=rows.length?rows.reduce((a,b)=>a+b.v,0)/rows.length:null;
    const low={};rows.filter(x=>x.v<=2).forEach(x=>{low[x.sport]=(low[x.sport]||0)+1;});
    const sports=[...new Set(rows.map(x=>x.sport))];
    return {q,avg,count:rows.length,low,sports};
  });
}
function linkedInsights(){
  const out=[];
  athleticTrends().forEach(t=>{
    const ls=Object.keys(t.low);
    if(ls.length>=2)out.push(`${t.q} has come up low in ${listJoin(ls.map(k=>`${SPORTS[k].name.toLowerCase()} (${t.low[k]})`))}. Work on it once and it pays off in both.`);
    else if(t.avg!=null&&t.avg<2.8&&t.sports.length>=2)out.push(`${t.q} is averaging ${t.avg.toFixed(1)} out of 5 across ${listJoin(t.sports.map(k=>SPORTS[k].name.toLowerCase()))}.`);
  });
  const latest=allSessions().filter(m=>m.report&&m.report.crossSport&&m.report.crossSport.length&&m.at>Date.now()-10*864e5)[0];
  if(latest)latest.report.crossSport.slice(0,2).forEach(x=>out.push(`From your ${SPORTS[latest.sport].name.toLowerCase()} debrief ${dayWord(sessionKey(latest))}: ${x}`));
  return out.slice(0,4);
}
function athleticText(){
  const t=athleticTrends().filter(x=>x.count>0);
  if(!t.length)return 'No athletic quality ratings yet.';
  return t.map(x=>`${x.q}: average ${x.avg.toFixed(1)}/5 over ${x.count} session(s) in ${x.sports.map(k=>SPORTS[k].name.toLowerCase()).join(', ')}${Object.keys(x.low).length?`, low in ${Object.entries(x.low).map(([k,v])=>SPORTS[k].name.toLowerCase()+' '+v+'x').join(', ')}`:''}`).join('\n');
}
function crossContext(sport){
  const L=[];
  L.push(`\nAthletic qualities (shared across every sport and the gym; use these exact names): ${ATHLETIC.join(', ')}`);
  L.push(`Athletic quality trends across all sports:\n${athleticText()}`);
  L.push(`\nTheir other sports and gym work. This is the same person, so link patterns across them (load, fatigue, shared weaknesses like jumping or footwork):`);
  SPORT_KEYS.filter(k=>k!==sport).forEach(k=>{
    const pk=profile(k),ms=sessions(k).slice(0,4),S2=SPORTS[k];
    L.push(`${S2.name}${pk.position?` (${pk.position})`:''}: ${ms.length?'':'nothing logged yet'}`);
    ms.forEach(m=>{const r=m.report||{},st=m.setup||{};const ar=r.athleticRatings&&Object.keys(r.athleticRatings).length?` Athletic: ${Object.entries(r.athleticRatings).map(([a,v])=>a+'='+v).join(', ')}.`:'';
      L.push(`  - ${fromKey(sessionKey(m)).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})}: ${st.type||'Session'}${st.result?', '+st.result:''}, ${st.rating}/10. ${trunc(r.headline||'',90)}${r.toWorkOn&&r.toWorkOn.length?` To work on: ${r.toWorkOn.slice(0,2).map(x=>trunc(x,70)).join('; ')}.`:''}${ar}`);});
  });
  const on=SPORT_KEYS.filter(k=>k!==sport).flatMap(k=>store.all('note',k).filter(n=>n.status!=='done').slice(0,3).map(n=>`  - [${SPORTS[k].name}] ${n.title?n.title+': ':''}${trunc(n.text,160)}`));
  if(on.length){L.push('Open notes from their other sports:');L.push(...on);}
  const wk=allSessions().filter(m=>m.at>Date.now()-7*864e5);
  L.push(`\nTraining load, last 7 days: ${wk.length?SPORT_KEYS.map(k=>{const c=wk.filter(m=>m.sport===k).length;return c?`${c} ${SPORTS[k].name.toLowerCase()}`:'';}).filter(Boolean).join(', '):'nothing logged'}.`);
  return L.join('\n');
}

/* ================= Context for Claude ================= */
function contextFor(sport){
  const S=SPORTS[sport],p=profile(sport),ms=sessions(sport).slice(0,10);
  const notes=store.all('note',sport).filter(n=>n.status!=='done').slice(0,15);
  const L=[];
  L.push(`Sport: ${S.name}`);L.push(playerText(sport));
  L.push(`\nSkill list (use these exact names): ${S.skills.join(', ')}`);
  L.push(`\nSkill trends from the last ${ms.length} session(s):\n${trendText(sport)}`);
  L.push(`\nRecent sessions, newest first:`);
  if(!ms.length)L.push('None yet. This is their first logged session.');
  ms.forEach(m=>{
    const r=m.report||{},s=m.setup||{};
    const rat=r.skillRatings?Object.entries(r.skillRatings).map(([k,v])=>k+'='+v).join(', '):'';
    const st=Object.entries(s.stats||{}).filter(([,v])=>v!==''&&v!=null).map(([k,v])=>{const d=S.stats.find(x=>x.key===k);return (d?d.label:k)+' '+v;}).join(', ');
    L.push(`- ${fmtDate(m.at)}: ${s.type||'Session'}${s.result?', '+s.result:''}, self-rating ${s.rating}/10${s.context?', '+trunc(s.context,60):''}.`
      +(r.wentWell&&r.wentWell.length?` Went well: ${r.wentWell.map(x=>trunc(x,90)).join('; ')}.`:'')
      +(r.toWorkOn&&r.toWorkOn.length?` To work on: ${r.toWorkOn.map(x=>trunc(x,90)).join('; ')}.`:'')
      +(rat?` Ratings: ${rat}.`:'')+(r.athleticRatings&&Object.keys(r.athleticRatings).length?` Athletic: ${Object.entries(r.athleticRatings).map(([a,v])=>a+'='+v).join(', ')}.`:'')+(st?` Stats: ${st}.`:'')
      +(r.followUps&&r.followUps.length?` Planned follow-ups: ${r.followUps.map(x=>trunc(x,90)).join('; ')}.`:''));
  });
  L.push(`\nOpen notes and feedback from other players:`);
  if(!notes.length)L.push('None.');
  notes.forEach(n=>L.push(`- [${n.source==='feedback'?'Feedback from '+(n.from||'another player'):n.source==='video'?'Video review':n.source==='plan'?'Planned drill':'Own note'}${n.skill?', '+n.skill:''}, ${n.status==='working'?'working on it':'open'}] ${n.title?n.title+': ':''}${trunc(n.text,240)}`));
  L.push(crossContext(sport));
  return L.join('\n');
}
function todayText(sport,setup){
  const S=SPORTS[sport];
  const st=S.stats.filter(x=>setup.stats&&setup.stats[x.key]!==''&&setup.stats[x.key]!=null).map(x=>sl(x)+' '+setup.stats[x.key]).join(', ');
  const dk=(ui.d&&ui.d.date)||ui.date;
  return `This session (${dk===todayKey()?'today':fromKey(dk).toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'short'})}): ${SPORTS[sport].name}, ${setup.type}${setup.result?', result '+setup.result:''}, self-rating ${setup.rating}/10${setup.context?', context: '+setup.context:''}${st?', stats entered: '+st:''}.`;
}
function errCopy(e){
  const c=e&&e.code;
  if(c==='not_granted')return 'The AI coach is switched off, so these are built-in questions.';
  if(c==='rate_limited')return 'You’ve reached today’s AI limit, so these are built-in questions.';
  return 'The AI coach couldn’t be reached, so these are built-in questions.';
}

/* ================= UI state ================= */
const ui={
  sport:lsGet('debrief.sport','football'), tab:lsGet('debrief.tab','debrief'), readAloud:lsGet('debrief.readAloud',true),
  d:null, note:{text:'',source:'me',from:'',skill:''}, noteFilter:'open',
  summary:{text:'',busy:false},
  video:{file:null,url:'',focus:'General',question:'',frames:[],out:'',busy:false,error:''}
};
if(!SPORTS[ui.sport])ui.sport='football';
ui.date=todayKey();
ui.home=lsGet('debrief.home',true);
ui.osum={text:'',busy:false};
ui.fb={type:'Idea',text:''};
if(!['debrief','notes','trends','video','profile','rewards','settings'].includes(ui.tab))ui.tab='debrief';
ui.pid=lsGet('debrief.pid','main');if(ui.pid!=='main'&&!store.get(ui.pid))ui.pid='main';
ui.rseg='rewards';ui.rw=null;ui.lb={period:'week',sport:'all'};ui.board=[];ui.boardNote='';
function dkey(t){const d=t instanceof Date?t:new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function fromKey(k){const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d);}
function todayKey(){return dkey(new Date());}
function sessionKey(m){return m.date||dkey(m.at);}
function dayWord(k){const t=todayKey();if(k===t)return 'today';const y=dkey(new Date(Date.now()-864e5));if(k===y)return 'yesterday';return 'on '+fromKey(k).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});}
function allSessions(){return store.all('match');}
function newDebrief(){return {step:'setup',setup:{type:SPORTS[ui.sport].types[0],result:'',rating:6,context:'',stats:{}},questions:[],answers:[],i:0,report:null,ratings:{},notice:'',ctl:null,aiUsed:false};}
ui.d=newDebrief();

/* ================= Render ================= */
/* After-DOM queue: work that needs the new screen (scrolling, focusing) waits for it */
let pendingVT=false;const afterQ=[];
function afterDom(cb){if(pendingVT)afterQ.push(cb);else cb();}
function flushAfter(){afterQ.splice(0).forEach(f=>{try{f();}catch(e){}});}
const canVT=()=>typeof document.startViewTransition==='function'&&!rmq.matches&&!document.hidden;
function render(){
  if(pendingVT)return;
  const home=ui.home,sport=ui.sport;
  const focus=!home&&((ui.tab==='debrief'&&['asking','thinking','review'].includes(ui.d.step))||(ui.tab==='profile'&&!!ui.pf));
  const vk=[home?'home':ui.tab,home?'':sport,!home&&ui.tab==='debrief'?ui.d.step+(ui.d.step==='asking'?ui.d.i:''):'',!home&&ui.pf?'pf'+ui.pf.step:''].join('|');
  const vparts={home,tab:home?'home':ui.tab,sport,focus};
  if(vk===ui._vk||ui._vk===undefined){const first=ui._vk===undefined;ui._vk=vk;ui._vp=vparts;ui.navDir=null;paint(first?'fade':null,false);return;}
  const dir=ui.navDir||autoDir(ui._vp,vparts);ui.navDir=null;ui._vk=vk;ui._vp=vparts;
  if(!canVT()){paint(dir,false);return;}
  // shared element: the tapped sport card's 3D object flies into the sport screen
  const hero=ui._heroFrom;ui._heroFrom=null;
  if(hero&&hero.isConnected)hero.style.viewTransitionName='hero3d';
  document.documentElement.dataset.vt=dir;
  pendingVT=true;
  let tr;
  try{
    tr=document.startViewTransition(()=>{
      pendingVT=false;
      paint(dir,true);
      if(home){const c=document.querySelector(`.scard[data-enter="${ui._lastSport||sport}"] canvas.obj3d`);if(c&&!document.querySelector('.h3d .obj3d,.think .obj3d,.rh3d .obj3d'))c.style.viewTransitionName='hero3d';}
      flushAfter();
    });
  }catch(e){pendingVT=false;paint(dir,false);flushAfter();return;}
  const done=()=>{delete document.documentElement.dataset.vt;document.querySelectorAll('canvas.obj3d[style*="view-transition-name"]').forEach(c=>c.style.viewTransitionName='');};
  tr.finished.then(done,done);
  if(tr.ready)tr.ready.catch(()=>{});
}
function paint(enterDir,viaVT){
  const act=document.activeElement,actId=act&&act.id,sel=(act&&'selectionStart' in act&&act.selectionStart!=null)?[act.selectionStart,act.selectionEnd]:null;
  const sport=ui.sport,S=SPORTS[sport],p=profile(sport),home=ui.home;
  const focus=!home&&((ui.tab==='debrief'&&['asking','thinking','review'].includes(ui.d.step))||(ui.tab==='profile'&&!!ui.pf));
  if(enterDir&&!viaVT&&ui._painted)ghostOut(enterDir);
  ui._painted=true;if(!home)ui._lastSport=sport;
  const dateChanged=ui._lastDate!==undefined&&ui._lastDate!==ui.date&&!enterDir;ui._lastDate=ui.date;
  const B=document.body;
  const theme=home?'all':(ui.tab==='rewards'&&!focus?'rewards':sport);
  B.dataset.sport=theme;
  renderBg(theme);
  applySettings();Obj3D.setAthlete(buddyCfg());
  {const rs=reminders(),bb=$('#bellBtn'),bd=$('#bellBdg');bb.hidden=focus;bd.hidden=!rs.length;bd.textContent=rs.length;bb.setAttribute('aria-label',rs.length?`Reminders, ${rs.length} new`:'Reminders');}
  B.classList.toggle('home',home);B.classList.toggle('focus',focus);
  ['debrief','notes','trends','video','profile','rewards','settings'].forEach(t=>B.classList.toggle('tab-'+t,!home&&ui.tab===t));
  $$('.sport-switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sport===sport?'true':'false'));
  placeSegInd(!!enterDir&&viaVT);
  const cur=home?'home':ui.tab;
  $$('.tabs button').forEach(b=>{if(b.dataset.tab===cur)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  const me=meProfile(),ph=photoSrc();
  $('#closeBtn').hidden=!focus;
  $('#abTitle').innerHTML=home?'<span class="wm">Debrief</span>':focus?`<span class="dot" style="background:${SPORT_DOT[sport]}"></span>${esc(ui.pf?`${S.name} profile`:`${S.name} debrief`)}`:`<span class="dot" style="background:${SPORT_DOT[sport]}"></span>${esc(ui.tab==='profile'?'Profile':S.name)}`;
  if(!home&&!focus&&ui.tab==='rewards')$('#abTitle').innerHTML='<span class="wm">Rewards</span>';
  if(!home&&!focus&&ui.tab==='settings')$('#abTitle').innerHTML='<span class="wm">Settings</span>';
  const pb=$('#profileBtn');pb.innerHTML=ph?`<img src="${ph}" alt="">`:me.name?esc(me.name.trim().charAt(0).toUpperCase()):'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  pb.setAttribute('aria-label',me.name?`${me.name}, your profile`:'Build your profile');
  const hr=new Date().getHours();
  $('#greet').textContent=`${hr<12?'Good morning':hr<17?'Good afternoon':'Good evening'}${me.name?`, ${me.name}`:''}`;
  $('#greetSub').textContent=new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'});
  renderCal();
  if(home)renderHomeBoard();else renderScoreboard();
  const main=$('#main');
  main.innerHTML=home?viewHome():ui.tab==='settings'?viewSettings():ui.tab==='rewards'?viewRewards():ui.tab==='debrief'?viewDebrief():ui.tab==='notes'?viewNotes():ui.tab==='trends'?viewTrends():ui.tab==='profile'?viewProfile():viewVideo();
  updateMics();
  Obj3D.scan();
  if(enterDir&&!rmq.matches){const v=$('#view');v.classList.remove('in-left','in-right','in-up','in-down','in-fade','in-vt');void v.offsetWidth;v.classList.add(viaVT?'in-vt':'in-'+enterDir);clearTimeout(ui._vt);ui._vt=setTimeout(()=>v.classList.remove('in-vt','in-'+enterDir),900);countUp(v);}
  if(dateChanged&&!rmq.matches){const dy=main.querySelector('.day');if(dy)dy.classList.add('swap');}
  requestAnimationFrame(()=>placeSegInd(false));
  if(actId){const el=document.getElementById(actId);if(el&&el!==document.activeElement){el.focus({preventScroll:true});if(sel&&'setSelectionRange' in el){try{el.setSelectionRange(sel[0],sel[1]);}catch(e){}}}}
}
const CHEV_L='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const CHEV_R='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
function renderCal(){
  const sel=fromKey(ui.date),dow=(sel.getDay()+6)%7,start=new Date(sel.getFullYear(),sel.getMonth(),sel.getDate()-dow);
  const byDay={};allSessions().forEach(m=>{(byDay[sessionKey(m)]=byDay[sessionKey(m)]||[]).push(m);});
  const today=todayKey();let days='',months=new Set();
  for(let i=0;i<7;i++){
    const d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i),k=dkey(d),list=byDay[k]||[];
    months.add(d.toLocaleDateString(undefined,{month:'long',year:'numeric'}));
    const names=[...new Set(list.map(m=>SPORTS[m.sport].name.toLowerCase()))];
    days+=`<button type="button" class="cal-day${k===today?' today':''}${k>today?' future':''}" data-date="${k}" aria-pressed="${k===ui.date}" aria-label="${esc(d.toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'}))}${list.length?`, ${list.length} session${list.length>1?'s':''}: ${names.join(', ')}`:', nothing logged'}"><span class="cd-w">${esc(d.toLocaleDateString(undefined,{weekday:'narrow'}))}</span><span class="cd-n">${d.getDate()}</span><span class="cd-dots">${list.slice(0,4).map(m=>`<i style="background:${SPORT_DOT[m.sport]}"></i>`).join('')}</span></button>`;
  }
  const sk=dkey(start),wdir=ui._calStart&&ui._calStart!==sk?(sk>ui._calStart?'wk-next':'wk-prev'):'';ui._calStart=sk;
  $('#cal').innerHTML=`<div class="cal-head"><span class="cal-month">${esc(months.size>1?(()=>{const e=new Date(start.getFullYear(),start.getMonth(),start.getDate()+6),a=start.toLocaleDateString(undefined,{month:'short'}),b=e.toLocaleDateString(undefined,{month:'short'});return start.getFullYear()===e.getFullYear()?`${a} to ${b} ${e.getFullYear()}`:`${a} ${start.getFullYear()} to ${b} ${e.getFullYear()}`;})():[...months][0])}</span><div class="cal-nav"><button type="button" data-cal="-1" aria-label="Previous week">${CHEV_L}</button>${ui.date!==today?'<button type="button" data-cal="today">Today</button>':''}<button type="button" data-cal="1" aria-label="Next week">${CHEV_R}</button></div></div><div class="cal-days ${wdir}" role="group" aria-label="Choose a day">${days}</div>`;
}
const SPORT_ICON={
  football:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8.3l3.3 2.4-1.3 3.9h-4l-1.3-3.9z"/><path d="M12 3v5.3M20.6 9.6l-5.3 1.1M17.4 19.3l-3.4-4.7M6.6 19.3l3.4-4.7M3.4 9.6l5.3 1.1"/></svg>',
  badminton:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M7 3h10l-3 10h-4z"/><path d="M10.5 3.2l.6 9.6M13.5 3.2l-.6 9.6"/><path d="M10 13h4v2.5a2 2 0 0 1-4 0z"/></svg>',
  volleyball:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 3c-1.4 4 0 8.2 3.6 10.4M3.6 15.4c4.2-.6 7.4-2.9 8.6-6.6M20.4 15.6c-4.1 1.1-8 .1-10.6-2.6"/></svg>',
  gym:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/></svg>'
};
const IC={
  flame:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.4-1.6 5.2-1.6 7.6 0 1.4.9 2.3 2 2.3 1.6 0 2.4-1.6 1.7-3.6 2.8 1.6 4.4 4.3 4.4 7A6.5 6.5 0 0 1 12 22a6.5 6.5 0 0 1-6.5-6.5c0-4.6 4.2-6.5 6.5-13.5z"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 2.8 1.1-6.1L3.2 9.4l6.1-.8z"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17l6-6 4 4 6-7"/><path d="M15 8h5v5"/></svg>'
};
function weekKey(t){const d=new Date(t),day=(d.getDay()+6)%7;return dkey(new Date(d.getFullYear(),d.getMonth(),d.getDate()-day));}
function weekStreak(){
  const set=new Set(allSessions().map(m=>weekKey(fromKey(sessionKey(m)))));
  const d=new Date();if(!set.has(weekKey(d)))d.setDate(d.getDate()-7);
  let n=0;while(set.has(weekKey(d))&&n<520){n++;d.setDate(d.getDate()-7);}
  return n;
}
function pulseStats(){
  const all=allSessions(),wk=all.filter(m=>m.at>Date.now()-7*864e5);
  const F={'A few times a month':.75,'Once a week':1,'2 to 3 times a week':2.5,'4+ times a week':4};
  let target=Math.round(SPORT_KEYS.reduce((a,k)=>a+(F[profile(k).freq]||0),0));const fromProfile=target>0;if(!target)target=3;const G=settings().goal;if(G>0)target=G;
  const rated=wk.map(m=>Number(m.setup&&m.setup.rating)).filter(x=>x>0),form=rated.length?rated.reduce((a,b)=>a+b,0)/rated.length:0;
  const notes=SPORT_KEYS.flatMap(k=>store.all('note',k)),doneWk=notes.filter(n=>n.status==='done'&&(n.updated||n.at)>Date.now()-7*864e5).length,working=notes.filter(n=>n.status==='working').length;
  return {
    rings:[
      {c:'#3CC4B6',v:wk.length,max:target,txt:`${wk.length}<small>/${target}</small>`,label:G>0?'Sessions vs your weekly goal':fromProfile?'Sessions vs your usual week':'Sessions this week'},
      {c:'#FFB020',v:form,max:10,txt:rated.length?`${form.toFixed(1)}<small>/10</small>`:'–',label:'Average self-rating'},
      {c:'#7C9DF2',v:doneWk,max:Math.max(1,doneWk+working),txt:doneWk+working?`${doneWk}<small>/${doneWk+working}</small>`:'–',label:'Drills done'}
    ]
  };
}
function renderPulse(){
  const all=allSessions(),st=pulseStats(),streak=weekStreak();
  const R=[60,45,30];
  const rings=st.rings.map((r,i)=>{const pct=r.max?Math.min(100,r.v/r.max*100):0;return `<circle class="tr" cx="74" cy="74" r="${R[i]}" stroke="${r.c}"/><circle class="pr" cx="74" cy="74" r="${R[i]}" stroke="${r.c}" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${(100-pct).toFixed(1)}" style="${pct<=0?'opacity:0':''}"/>`;}).join('');
  const m30=all.filter(m=>m.at>Date.now()-30*864e5),most=SPORT_KEYS.map(k=>[k,m30.filter(m=>m.sport===k).length]).sort((a,b)=>b[1]-a[1])[0];
  const weak=athleticTrends().filter(x=>x.avg!=null&&x.avg<3.5).sort((a,b)=>a.avg-b.avg)[0];
  // highlights, only from real data
  const hl=[];
  if(streak>=1)hl.push({c:'#FF8A3D',ic:IC.flame,b:String(streak),s:`week${streak>1?'s':''} in a row with a session`});
  const now=new Date(),mStart=new Date(now.getFullYear(),now.getMonth(),1).getTime(),month=all.filter(m=>m.at>=mStart);
  if(month.length)hl.push({c:'#3CC4B6',ic:IC.cal,b:String(month.length),s:`session${month.length>1?'s':''} in ${now.toLocaleDateString(undefined,{month:'long'})}`});
  const best=m30.filter(m=>m.setup&&m.setup.rating).sort((a,b)=>b.setup.rating-a.setup.rating)[0];
  const nr=rewardsList().filter(r=>r.state==='active').sort((a,b)=>(a.target-a.done)-(b.target-b.done))[0];
  if(nr)hl.unshift({c:'#C98A00',ic:IC.star,b:`${nr.target-nr.done} to go`,s:`for ${trunc(nr.reward,40)}`});
  const rk=myRank();if(rk&&rk.of>1)hl.push({c:'#1F4FB8',ic:IC.up,b:`#${rk.rank}`,s:`of ${rk.of} on this week’s leaderboard`});
  if(best)hl.push({c:SPORT_DOT[best.sport],ic:IC.star,b:`${best.setup.rating}/10`,s:`Best ${SPORTS[best.sport].name.toLowerCase()} session, ${dayWord(sessionKey(best)).replace(/^on /,'')}`});
  let imp=null;SPORT_KEYS.forEach(k=>trends(k).forEach(t=>{if(t.delta!=null&&t.delta>=.5&&(!imp||t.delta>imp.d))imp={k,skill:t.skill,d:t.delta};}));
  if(imp)hl.push({c:'#1E8E4E',ic:IC.up,b:`+${imp.d.toFixed(1)}`,s:`${imp.skill} in ${SPORTS[imp.k].name.toLowerCase()}, recent sessions`});
  $('#pulse').innerHTML=`<section class="pulse" aria-label="Your week">
    <div class="pl-head"><h2>Your week</h2>${streak?`<span class="streak">${IC.flame}${streak}-week streak</span>`:''}</div>
    <div class="pl-body">
      <svg class="rings" viewBox="0 0 148 148" role="img" aria-label="${esc(st.rings.map(r=>`${r.label}: ${r.txt.replace(/<[^>]+>/g,'')}`).join('. '))}">${rings}</svg>
      <ul class="pl-legend">${st.rings.map(r=>`<li style="--rc:${r.c}"><i></i><b>${r.txt}</b><span>${esc(r.label)}</span></li>`).join('')}</ul>
    </div>
    ${all.length?`<div class="pl-foot"><span>Most played <b>${most&&most[1]?esc(SPORTS[most[0]].name):'–'}</b></span><span>Watch across sports <b>${weak?esc(weak.q):'Nothing flagged'}</b></span></div>`:'<div class="pl-foot"><span>Log your first session and your week fills in here.</span></div>'}
  </section>${hl.length?`<div class="hls" role="list" aria-label="Highlights">${hl.map(h=>`<div class="hl" role="listitem" style="--c:${h.c}"><span class="hl-ic">${h.ic}</span><b>${esc(h.b)}</b><span>${esc(h.s)}</span></div>`).join('')}</div>`:''}`;
}
function renderHomeBoard(){
  renderPulse();$('#scoreboard').innerHTML='';return;
  const all=allSessions(),wk=all.filter(m=>m.at>Date.now()-7*864e5),m30=all.filter(m=>m.at>Date.now()-30*864e5);
  const most=SPORT_KEYS.map(k=>[k,m30.filter(m=>m.sport===k).length]).sort((a,b)=>b[1]-a[1])[0];
  const weak=athleticTrends().filter(x=>x.avg!=null&&x.avg<3.5).sort((a,b)=>a.avg-b.avg)[0];
  $('#scoreboard').innerHTML=`
    <div class="sb-cell"><span class="sb-label">This week</span><span class="sb-num">${wk.length}</span></div>
    <div class="sb-cell"><span class="sb-label">30 days</span><span class="sb-num">${m30.length}</span></div>
    <div class="sb-cell form-cell"><span class="sb-label">Most played</span><span class="sb-focus">${most&&most[1]?esc(SPORTS[most[0]].name):'–'}</span></div>
    <div class="sb-cell"><span class="sb-label">Watch across sports</span><span class="sb-focus">${weak?esc(weak.q):(all.length?'Nothing flagged':'Log a session')}</span></div>`;
}
function renderScoreboard(){
  const sport=ui.sport,ms=sessions(sport),f=focusAreas(sport),last5=ms.slice(0,5).reverse();
  {
    const S=SPORTS[sport],p=profile(sport),ov=overallFor(sport,p),wk=ms.filter(m=>m.at>Date.now()-7*864e5).length;
    const rated=ms.slice(0,10).map(m=>Number(m.setup&&m.setup.rating)).filter(x=>x>0),avg=rated.length?(rated.reduce((a,b)=>a+b,0)/rated.length).toFixed(1):'–';
    let third;
    if(sport==='gym'){const mins=ms.filter(m=>m.at>Date.now()-30*864e5).reduce((a,m)=>a+(Number(m.setup&&m.setup.stats&&m.setup.stats.minutes)||0),0);third=[mins?String(mins):'–','Minutes, 30 days'];}
    else{const dec=ms.filter(m=>m.setup&&['Won','Lost','Drew'].includes(m.setup.result)),w=dec.filter(m=>m.setup.result==='Won').length;third=[dec.length?Math.round(w/dec.length*100)+'%':'–','Win rate'];}
    const form=last5.length?last5.map(m=>{const l=RESULT_LETTER[m.setup&&m.setup.result]||(sport==='gym'?'✓':'–');return `<span class="${l==='✓'?'G':l}" title="${esc(m.setup&&m.setup.result||'No result')} on ${fmtDate(m.at)}">${l}</span>`;}).join(''):'<span>–</span><span>–</span><span>–</span>';
    const el=$('#scoreboard');el.className='sb-inner solo';
    el.innerHTML=`<section class="shero" style="--c:${SPORT_DOT[sport]}" aria-label="Your ${esc(S.name.toLowerCase())} numbers">
      <div class="sh-top"><span>Your ${esc(S.name.toLowerCase())}</span><span>${wk} this week</span></div>
      <div class="sh-main"><div class="sh-ov"><b>${ov==null?'–':ov}</b><span>Overall</span></div>
        <div class="sh-stats"><div><b>${ms.length}</b><span>Sessions</span></div><div><b>${avg}</b><span>Avg rating</span></div><div><b>${third[0]}</b><span>${third[1]}</span></div></div></div>
      <div class="sh-bottom"><div class="form" aria-label="Last ${last5.length} results">${form}</div><span class="sh-focus">${f[0]?`Working on <b>${esc(f[0].skill)}</b>`:(ms.length?'Nothing flagged':'Log a session to start')}</span></div>
      <button type="button" class="sh-video" data-goto="video"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>Video review</button>
    </section>`;
    return;
  }
  const form=last5.length?last5.map(m=>{const l=RESULT_LETTER[m.setup&&m.setup.result]||(sport==='gym'?'✓':'–');return `<span class="${l==='✓'?'G':l}" title="${esc(m.setup&&m.setup.result||'No result')} on ${fmtDate(m.at)}">${l}</span>`;}).join(''):'<span>–</span><span>–</span><span>–</span>';
  $('#scoreboard').innerHTML=`
    <div class="sb-cell"><span class="sb-label">This week</span><span class="sb-num">${allSessions().filter(m=>m.at>Date.now()-7*864e5).length}</span></div>
    <div class="sb-cell"><span class="sb-label">${esc(SPORTS[sport].name)}</span><span class="sb-num">${ms.length}</span></div>
    <div class="sb-cell form-cell"><span class="sb-label">${sport==='gym'?'Last 5':'Form'}</span><div class="form" aria-label="Last ${last5.length} results">${form}</div></div>
    <div class="sb-cell"><span class="sb-label">Working on</span><span class="sb-focus">${f[0]?esc(f[0].skill):(ms.length?'Nothing flagged':'Log a session')}</span></div>`;
}

/* ----- Debrief ----- */
function viewDebrief(){
  const d=ui.d,S=SPORTS[ui.sport];
  if(d.step==='setup'){
    const ms=sessions(ui.sport),f=focusAreas(ui.sport);
    const openNotes=store.all('note',ui.sport).filter(x=>x.status!=='done').length;
    const hint=ms.length
      ?`I’ll ask about the session and check in on ${f[0]?f[0].skill.toLowerCase():'what came up last time'}${openNotes?` and your ${openNotes} open note${openNotes>1?'s':''}`:''}.`
      :'Five quick questions, then a report. After a few sessions I’ll start spotting patterns.';
    const st=d.setup,future=ui.date>todayKey();
    const dayList=allSessions().filter(m=>sessionKey(m)===ui.date&&m.sport===ui.sport);
    const dayPanel=dayList.length?`<div class="block"><h3>Already logged ${esc(dayWord(ui.date))}</h3>${dayList.map(sessionRow).join('')}</div>`:'';
    if(future)return `<div class="block"><h2>${esc(S.name)} ${esc(dayWord(ui.date))}</h2><p class="muted">This day hasn’t happened yet. Pick today or an earlier day in the calendar.</p></div>${coachCard()}`;
    return `${dayPanel}
    <div class="block" id="setupBlock">
      <div class="h3d"><div><h2>${esc(S.ask)} ${esc(dayWord(ui.date))}?</h2>
      <p class="lede" style="margin-bottom:0">${esc(hint)}</p></div><canvas class="obj3d" data-obj="${ui.sport}" data-key="head-${ui.sport}" data-drag="1" aria-hidden="true" title="Drag to spin"></canvas></div>
      <div style="height:20px"></div>
      ${d.notice?`<p class="notice">${esc(d.notice)}</p>`:''}
      <div class="sheet">
        <div class="field"><span class="label">Session</span><div class="seg" data-group="type">${S.types.map(t=>`<button type="button" data-val="${t}" aria-pressed="${st.type===t}">${t}</button>`).join('')}</div></div>
        ${S.noResult?'':`<div class="field"><span class="label">Result</span><div class="results" data-group="result">
          ${[['Won','W'],['Lost','L'],['Drew','D'],['No result','–']].map(([v,l])=>`<button type="button" data-val="${v}" aria-pressed="${st.result===v}"><b>${l}</b>${v}</button>`).join('')}</div></div>`}
        <div class="field"><label class="label" for="dRating">${S.noResult?'How the session went':'Your own game'}</label>
          <div class="rating"><span class="big" id="dRatingOut">${st.rating}</span><div><span class="word" id="dRatingWord">${RATING_WORDS[st.rating]}</span><input type="range" id="dRating" min="1" max="10" value="${st.rating}" aria-describedby="dRatingWord"></div></div></div>
        <div class="field"><label class="label" for="dContext">${esc(lab(ui.sport,'context','Opponent or context'))} <span class="opt">(optional)</span></label><input type="text" id="dContext" value="${esc(st.context)}" placeholder="${esc(S.ctx)}"></div>
        <div class="field"><span class="label">Numbers <span class="opt">(optional, rough is fine)</span></span>
          <div class="steppers">${S.stats.map(x=>{const v=st.stats[x.key];return `<div class="stepper"><span>${esc(sl(x))}</span><div class="ctl"><button type="button" data-step="${x.key}" data-d="-1" aria-label="Fewer ${x.label.toLowerCase()}">−</button><output aria-live="polite" class="${v===''||v==null?'unset':''}">${v===''||v==null?0:v}</output><button type="button" data-step="${x.key}" data-d="1" aria-label="More ${x.label.toLowerCase()}">+</button></div></div>`;}).join('')}</div></div>
      </div>
      ${caps.tts?`<label class="toggle" style="margin-top:16px"><input type="checkbox" id="readAloud" ${ui.readAloud?'checked':''}>Read questions aloud</label>`:''}
      <div class="cta-sticky"><button class="btn wide" type="button" id="startDebrief">${MIC_SVG}Start debrief</button></div>
    </div>
    ${coachCard()}`;
  }
  if(d.step==='thinking'){
    return `<div class="block think" role="status"><canvas class="obj3d" data-obj="${ui.sport}" data-key="think" data-speed="3.2" aria-hidden="true"></canvas><h2>${esc(d.thinkingTitle||'One moment')}</h2><p class="muted" style="margin:0">${esc(d.thinkingMsg||'Thinking…')}</p>
      <div class="skel" aria-hidden="true"><i></i><i style="width:72%"></i><i style="width:80%"></i></div>
      <div class="actions" style="justify-content:center"><button class="btn secondary" type="button" id="stopThinking">Stop</button></div></div>`;
  }
  if(d.step==='asking'){
    const q=d.questions[d.i],last=d.i===d.questions.length-1;
    return `
    <div class="block">
      <div class="stage-top"><span class="qcount">Question ${d.i+1} of ${d.questions.length}${d.isFollow&&d.isFollow[d.i]?'<span class="fu">Follow-up</span>':''}</span><div class="ticks" aria-hidden="true">${d.questions.map((_,i)=>`<span class="${i<=d.i?'on':''}"></span>`).join('')}</div></div>
      <p class="question">${esc(q)}</p>
      ${caps.tts?'<button type="button" class="linkbtn" id="replayQ">Hear it again</button>':''}
      ${d.notice&&d.i===0?`<p class="notice" style="margin-top:14px">${esc(d.notice)}</p>`:''}
      ${caps.dict?`<div class="talk"><button type="button" class="bigmic" data-mic="ans" aria-pressed="false" aria-label="Speak your answer">${MIC_SVG}</button><div class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><span class="talk-label" id="ans-talk">Tap to talk</span><div class="live" id="ans-live"></div></div>`:'<div style="height:18px"></div>'}
      <div class="field"><label class="label answer-label" for="ans">Your answer <span class="opt">${caps.dict?'edit if needed':'type it, or use your keyboard’s mic'}</span></label>
        <textarea id="ans" placeholder="${caps.dict?'Your words appear here as you talk':'Say what happened'}">${esc(d.answers[d.i]||'')}</textarea></div>
      <div class="actions split">
        <div style="display:flex;gap:4px">${d.i>0?'<button class="btn ghost" type="button" id="prevQ">Back</button>':''}<button class="btn ghost" type="button" id="skipQ">Skip</button></div>
        <button class="btn" type="button" id="nextQ">${last?'Write my report':'Next question'}</button>
      </div>
    </div>`;
  }
  if(d.step==='review'||d.step==='done')return viewReport(d);
  return '';
}
function viewReport(d){
  const r=d.report||{},S=SPORTS[ui.sport],editable=d.step==='review',st=d.setup;
  const list=(title,arr,cls)=>arr&&arr.length?`<div><h3>${title}</h3><ul class="marks ${cls||''}">${arr.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:'';
  const stats=Object.assign({},Object.fromEntries(S.stats.filter(x=>st.stats[x.key]!==''&&st.stats[x.key]!=null).map(x=>[sl(x),st.stats[x.key]])),r.stats||{});
  const L=RESULT_LETTER[st.result];
  const ratingRows=S.skills.map(sk=>{
    const v=d.ratings[sk]||0;
    if(!editable&&!v)return '';
    return `<span>${esc(sk)}</span><div class="dots" role="group" aria-label="${esc(sk)} rating">${[1,2,3,4,5].map(i=>editable
      ?`<button type="button" class="${i<=v?'f':''}" data-rate="${esc(sk)}" data-v="${i}" aria-label="${esc(sk)} ${i} out of 5" aria-pressed="${i===v}"></button>`
      :`<button type="button" tabindex="-1" disabled class="${i<=v?'f':''}" aria-hidden="true"></button>`).join('')}</div>`;
  }).join('');
  const hasWell=r.wentWell&&r.wentWell.length, hasWork=r.toWorkOn&&r.toWorkOn.length;
  const ar=d.aratings||{};
  const athRows=ATHLETIC.map(q=>{const v=ar[q]||0;if(!editable&&!v)return '';return `<span>${esc(q)}</span><div class="dots" role="group" aria-label="${esc(q)} rating">${[1,2,3,4,5].map(i=>editable?`<button type="button" class="${i<=v?'f':''}" data-arate="${esc(q)}" data-v="${i}" aria-label="${esc(q)} ${i} out of 5" aria-pressed="${i===v}"></button>`:`<button type="button" tabindex="-1" disabled class="${i<=v?'f':''}" aria-hidden="true"></button>`).join('')}</div>`;}).join('');
  return `
  <div class="block${d.reveal?' reveal':''}">
    <div class="report-head rh3d"><div>
      <div class="meta"><span>${esc(fromKey(d.date||ui.date).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'}))}</span><span class="pill"><span class="sdot" style="background:${SPORT_DOT[ui.sport]}"></span>${esc(S.name)}</span><span class="pill">${esc(st.type)}</span>${st.result?`<span class="pill ${L||''}">${esc(st.result)}</span>`:''}<span class="pill">${st.rating}/10</span></div>
      <p class="headline">${esc(r.headline||'Session logged')}</p>
    </div><canvas class="obj3d" data-obj="${ui.sport}" data-key="rep-${ui.sport}" data-drag="1" aria-hidden="true"></canvas></div>
    ${d.notice?`<p class="notice">${esc(d.notice)}</p>`:''}
    ${r.nextFocus?`<div class="focusbox"><h3>Before next time</h3><p>${esc(r.nextFocus)}</p></div>`:''}
    ${hasWell||hasWork?`<div class="two">${list('What went well',r.wentWell)}${list('What to work on',r.toWorkOn,'minus')}</div>`:''}
    ${list('Across your sessions',r.patterns,'plain')}
    ${list('Linked to your other sports',r.crossSport,'plain')}
    ${Object.keys(stats).length?`<h3>Numbers</h3><div class="tiles">${Object.entries(stats).map(([k,v])=>`<div class="tile"><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('')}</div>`:''}
    <div class="sheet">
      <h3>Skill ratings</h3>
      ${editable?`<p class="muted small">${d.aiUsed?'I rated the skills you talked about. Tap to adjust, or tap a rating again to clear it.':'Rate the skills that came up today. These build your trends.'}</p>`:''}
      ${hasAny(d.ratings)?radar(ui.sport,d.ratings,avgRatings(ui.sport,d.savedId),['Today','Your average']):''}
      <div class="skillgrid" style="margin-top:14px">${ratingRows||'<span class="muted">No ratings</span>'}</div>
      ${athRows?`<h3 style="margin-top:24px">Athletic qualities</h3><p class="muted small">Shared across all your sports and the gym, so patterns like jumping or speed link up.</p><div class="skillgrid">${athRows}</div>`:''}
    </div>
    ${r.followUps&&r.followUps.length?`<div style="margin-top:26px">${list('I’ll ask about these next time',r.followUps,'plain')}</div>`:''}
    <div class="actions split">
      ${editable?'<button class="btn secondary" type="button" id="discardSession">Discard</button><button class="btn" type="button" id="saveSession">Save session</button>'
                :'<button class="btn secondary" type="button" data-goto="trends">See trends</button><button class="btn secondary" type="button" data-share="'+esc(d.savedId)+'">Share</button><button class="btn" type="button" id="newDebrief">New debrief</button>'}
    </div>
  </div>`;
}

/* ----- Coach card ----- */
function dayKey(t){const d=new Date(t);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();}
function coachCard(){
  const sport=ui.sport,S=SPORTS[sport],p=profile(sport),ms=sessions(sport),notes=store.all('note',sport);
  const drills=notes.filter(n=>n.status==='working').slice(0,4);
  const lr=(ms[0]&&ms[0].report)||{};
  const now=new Date(),byDay={};
  ms.forEach(m=>{const k=dayKey(m.at);(byDay[k]=byDay[k]||{s:[],n:0}).s.push(m);});
  notes.forEach(n=>{const k=dayKey(n.at);(byDay[k]=byDay[k]||{s:[],n:0}).n++;});
  let week='';
  for(let i=6;i>=0;i--){
    const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i),e=byDay[dayKey(d)],m=e&&e.s[0];
    const letter=m?(RESULT_LETTER[m.setup&&m.setup.result]||'✓'):'';
    const what=m?`${e.s.length} session${e.s.length>1?'s':''}`:(e&&e.n?`${e.n} note${e.n>1?'s':''}`:'Nothing logged');
    week+=`<div class="${i===0?'today':''}"><span class="${m?'has':(e&&e.n?'note':'')}" title="${esc(d.toLocaleDateString(undefined,{weekday:'long'}))}: ${what}">${letter}</span>${esc(d.toLocaleDateString(undefined,{weekday:'narrow'}))}</div>`;
  }
  const wk=allSessions().filter(m=>m.at>Date.now()-7*864e5);
  const sub=wk.length?`${wk.length} session${wk.length>1?'s':''} in the last 7 days: ${SPORT_KEYS.map(k=>{const c=wk.filter(m=>m.sport===k).length;return c?`${c} ${SPORTS[k].name.toLowerCase()}`:'';}).filter(Boolean).join(', ')}`:'Nothing logged in the last 7 days.';
  const links=linkedInsights();
  const drillRows=drills.map(n=>`<div class="drill"><input type="checkbox" id="dr_${n.id}" data-drill="${n.id}"><label for="dr_${n.id}"><b>${esc(n.title||trunc(n.text,70))}</b>${n.title?`<small>${esc(n.text)}</small>`:(n.skill?`<small>${esc(n.skill)}</small>`:'')}</label></div>`).join('');
  return `<section class="coach" aria-label="This week">
    <div class="coach-top"><div><h3>Coach’s corner</h3><p>${esc(sub)}</p></div></div>
    ${links.length?`<div class="coach-sec"><h4>Across your sports</h4><ul class="marks plain" style="margin:0">${links.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
    ${lr.nextFocus?`<div class="coach-sec"><h4>${esc(S.name)} focus from your last session</h4><p>${esc(lr.nextFocus)}</p></div>`:''}
    <div class="coach-sec"><h4>${drills.length?`Your ${esc(S.name.toLowerCase())} drills`:'Drills'}</h4>
      ${drills.length?drillRows:`<p class="muted small">${caps.sample?'Get three short drills built around your weak spots and notes.':'Move a note to “Working on” and it shows up here as a drill to tick off.'}</p>`}
      ${caps.sample?`<div class="actions"><button class="btn ${drills.length?'secondary':''}" type="button" id="planWeek" ${ui.planBusy?'disabled':''}>${ui.planBusy?'Planning…':(drills.length?'Plan new drills':'Plan this week’s drills')}</button></div>`:''}
    </div>
    ${isProfiled(p)?'':`<div class="coach-sec"><p class="small">Build your player profile so the questions and drills fit how you play. <button type="button" class="linkbtn" id="openProfile">Build profile</button></p></div>`}
  </section>`;
}
async function planWeek(){
  if(!caps.sample||ui.planBusy)return;
  ui.planBusy=true;render();
  const sport=ui.sport,S=SPORTS[sport];
  try{
    const res=await caps.sample.json(`You are a ${S.name.toLowerCase()} coach planning one week of practice for an amateur player.

${contextFor(sport)}

Plan 3 drills for the next 7 days that target their weakest skills and open notes. Each drill must be doable alone or with one friend, with minimal kit, in 10 to 25 minutes. Work around any injuries or limits they mention. A drill can come from the gym or another of their sports when a weakness spans sports (e.g. jump training that helps both badminton and volleyball), and keep their weekly load across sports in mind. With no history, base it on their position and goals, or on fundamentals.
Reply with only JSON: {"drills":[{"title":"short name, at most 6 words","how":"one or two sentences: what to do and how to tell it's working","skill":"exact skill name from the list","minutes":15}]}`,{cache:false,modelTier:'default'});
    const ds=(res&&Array.isArray(res.drills)?res.drills:[]).filter(d=>d&&d.title).slice(0,3);
    if(!ds.length)throw {code:'bad_output'};
    store.all('note',sport).filter(n=>n.source==='plan'&&n.status==='working').forEach(n=>store.put(Object.assign({},n,{status:'open'})));
    const t0=Date.now();
    ds.forEach((d,i)=>{const sk=S.skills.find(s=>s.toLowerCase()===String(d.skill||'').toLowerCase())||'';const mins=Math.round(Number(d.minutes));
      store.put({id:uid('n'),kind:'note',sport,at:t0+(ds.length-i),title:trunc(String(d.title),60),text:(String(d.how||'').trim()+(mins>0?` About ${mins} minutes.`:'')).trim(),source:'plan',from:'',skill:sk,status:'working'});});
    toast('Drills added. Tick them off as you go.');
  }catch(e){
    toast(e&&e.code==='rate_limited'?'You’ve reached today’s AI limit.':'Drills couldn’t be planned. Try again in a bit.');
    if(e&&e.code==='not_granted')caps.sample=null;
  }
  ui.planBusy=false;render();
}
async function followUp(d){
  const sport=ui.sport,ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),7000);
  try{
    const res=await caps.sample.json(`You are a ${SPORTS[sport].name.toLowerCase()} coach in a quick spoken debrief.
Their skill trends:
${trendText(sport)}

You asked: ${d.questions[d.i]}
They answered: ${d.answers[d.i]}
Still to ask: ${d.questions.slice(d.i+1).join(' | ')||'nothing'}

If one short follow-up would uncover something useful (the cause of a problem, a specific moment, or whether it's a pattern) and the remaining questions don't already cover it, write it in at most 20 words, second person. Otherwise return an empty string. Most answers don't need one.
Reply with only JSON: {"followUp":""}`,{modelTier:'quick',signal:ctl.signal,cache:false});
    const q=String((res&&res.followUp)||'').trim();
    return q.length>8?q:'';
  }catch(e){return '';}
  finally{clearTimeout(timer);}
}

/* ----- Player profile ----- */
function getPath(o,path){return path.startsWith('me.')?(o.me||{})[path.slice(3)]:o[path];}
function setPath(o,path,v){if(path.startsWith('me.')){o.me=o.me||{};o.me[path.slice(3)]=v;}else o[path]=v;}
function pfChips(path,opts,cur,max){
  const multi=!!max;
  return `<div class="seg">${opts.map(o=>{const on=multi?(cur||[]).includes(o):cur===o;return `<button type="button" data-pf="${path}" data-val="${esc(o)}"${multi?` data-multi="${max}"`:''} aria-pressed="${on}">${esc(o)}</button>`;}).join('')}</div>`;
}
function startBuilder(step){
  const p=JSON.parse(JSON.stringify(profile(ui.sport))),me=JSON.parse(JSON.stringify(meProfile()));
  delete p._synced;delete me._synced;delete p.scout;
  p.card=Object.assign({style:'classic',x:50,y:30,z:1},p.card||{});
  ui.pf={step:step||0,draft:Object.assign(p,{me}),photo:photoSrc(),photoChanged:false};
}
function cardStats(sport,p){
  const avg=avgRatings(sport),hist=hasAny(avg),src=hist?avg:(p.baseline||{});
  return SPORTS[sport].skills.map(sk=>{const v=src[sk];return {abbr:ABBR[sport][sk]||sk.slice(0,3).toUpperCase(),skill:sk,val:typeof v==='number'&&v>0?Math.round(v/5*99):null};});
}
function playerCard(sport,p,me,src,editable){
  const S=SPORTS[sport],c=Object.assign({style:'classic',x:50,y:30,z:1},p.card||{}),ov=overallFor(sport,p),stats=cardStats(sport,p);
  const img=src?`<img src="${src}" alt="" draggable="false" style="object-position:${c.x}% ${c.y}%;transform:scale(${c.z});transform-origin:${c.x}% ${c.y}%">`
    :`<div class="fc-ph"><svg viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="8" r="4.5"/><path d="M3 22c1.6-5 5-7.5 9-7.5s7.4 2.5 9 7.5z"/></svg></div>`;
  const label=`${me.name||'Player'} card: overall ${ov==null?'not rated':ov}, ${stats.map(x=>`${x.skill} ${x.val==null?'not rated':x.val}`).join(', ')}`;
  return `<div class="fcard look-${esc(c.style)}${editable?' edit':''}" role="img" aria-label="${esc(label)}">
    <div class="fc-photo"${editable&&src?' id="cardPhoto"':''}>${img}<span class="fc-tint"></span><span class="fc-dots"></span></div>
    <div class="fc-top"><span class="fc-ov">${ov==null?'–':ov}</span><span class="fc-posab">${esc(POS_AB[p.position]||'')}</span></div>
    <span class="fc-sport">${esc(S.name)}</span>
    <div class="fc-name">${esc(me.name||'You')}</div>
    <div class="fc-stats">${stats.map(x=>`<div class="${x.val==null?'na':''}"><b>${x.val==null?'–':x.val}</b><span>${esc(x.abbr)}</span></div>`).join('')}</div>
    ${editable?'':'<span class="fc-holo"></span>'}
  </div>`;
}
function cardBack(sport,p,me){
  const vals=Object.fromEntries(cardStats(sport,p).filter(x=>x.val!=null).map(x=>[x.skill,x.val/99*5]));
  return `<div class="fback" aria-hidden="true"><div class="fb-head"><span>${esc(SPORTS[sport].name)}</span><b>${esc(me.name||'You')}</b></div>${radar(sport,vals,null,null)}<div class="fb-meta">${esc([p.position,p.level].filter(Boolean).join(', ')||'Skill shape')}</div></div>`;
}
async function loadPhoto(file){
  const url=URL.createObjectURL(file);
  try{
    const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('load'));i.src=url;});
    let max=720,q=0.85,out='';
    for(let k=0;k<5;k++){
      const sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
      const cv=document.createElement('canvas');cv.width=Math.round(img.naturalWidth*sc);cv.height=Math.round(img.naturalHeight*sc);
      cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
      out=cv.toDataURL('image/jpeg',q);
      if(out.length<180000)break;
      max=Math.round(max*0.8);q=Math.max(0.6,q-0.07);
    }
    return out;
  } finally{URL.revokeObjectURL(url);}
}
function overallFor(sport,p){
  const avg=Object.values(avgRatings(sport)).filter(v=>v!=null);
  const base=avg.length?avg:Object.values(p.baseline||{}).filter(v=>v>0);
  return base.length?Math.round(base.reduce((a,b)=>a+b,0)/base.length/5*99):null;
}
function viewBuilder(){
  const sport=ui.sport,S=SPORTS[sport],O=PF[sport],st=ui.pf.step,dr=ui.pf.draft,me=dr.me||{};
  let body='';
  if(st===0)body=`
    <div class="field"><label class="label" for="pf_name">What should I call you? <span class="opt">(optional)</span></label><input type="text" id="pf_name" data-pft="me.name" value="${esc(me.name||'')}" placeholder="First name or nickname"></div>
    <div class="field"><span class="label">Age</span>${pfChips('me.age',PFC.age,me.age)}</div>
    <div class="field"><span class="label">General fitness</span>${pfChips('me.fitness',PFC.fitness,me.fitness)}</div>
    <div class="field"><label class="label" for="pf_limits">Injuries or anything to work around <span class="opt">(optional)</span></label><input type="text" id="pf_limits" data-pft="me.limits" value="${esc(me.limits||'')}" placeholder="Dodgy left knee, can’t sprint flat out…"></div>`;
  if(st===1)body=`
    <div class="field"><span class="label">${esc(lab(sport,'pos','Main position'))}</span>${pfChips('position',S.positions,dr.position)}</div>
    <div class="field"><span class="label">${esc(lab(sport,'pos2','Also play'))} <span class="opt">(optional)</span></span>${pfChips('position2',S.positions.filter(x=>x!==dr.position),dr.position2)}</div>
    <div class="field"><span class="label">${esc(lab(sport,'format','Format you play most'))}</span>${pfChips('format',O.formats,dr.format)}</div>
    <div class="field"><span class="label">Level</span>${pfChips('level',PFC.levels,dr.level)}</div>
    <div class="field"><span class="label">How long you’ve played</span>${pfChips('years',PFC.years,dr.years)}</div>
    <div class="field"><span class="label">How often you play or train</span>${pfChips('freq',PFC.freq,dr.freq)}</div>`;
  if(st===2)body=`
    <div class="field"><span class="label">${sport==='gym'?'How you train':'How you play'} <span class="opt">(pick up to 3)</span></span>${pfChips('styles',O.styles,dr.styles,3)}</div>
    <div class="field"><span class="label">${esc(O.side[0])}</span>${pfChips('side',O.side[1],dr.side)}</div>
    <div class="field"><label class="label" for="pf_model">A player you model your game on <span class="opt">(optional)</span></label><input type="text" id="pf_model" data-pft="roleModel" value="${esc(dr.roleModel||'')}" placeholder="${esc(O.model)}"></div>`;
  if(st===3){
    const bl=dr.baseline||{};
    body=`<div class="bl-grid">${S.skills.map(sk=>{const v=bl[sk]||0;return `<span>${esc(sk)}</span><div class="dots" role="group" aria-label="${esc(sk)} baseline">${[1,2,3,4,5].map(i=>`<button type="button" class="${i<=v?'f':''}" data-bl="${esc(sk)}" data-v="${i}" aria-label="${esc(sk)} ${i} out of 5" aria-pressed="${i===v}"></button>`).join('')}</div>`;}).join('')}</div>
      <p class="pf-hint">1 is a real weakness, 3 is solid, 5 is a standout. Skip any you’re unsure of.</p>
      ${Object.keys(bl).length>=3?`<div style="margin-top:18px">${radar(sport,bl,null,null)}</div>`:''}`;
  }
  if(st===5){
    const src=ui.pf.photo,c=dr.card;
    body=`<div class="card-build">
      <div>${playerCard(sport,dr,me,src,true)}</div>
      <div>
        <label class="drop" for="pf_photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/></svg><b>${src?'Change photo':'Add a photo'}</b><span class="muted small">${src?'Take a new one or pick from your gallery':'A clear shot of you, ideally in kit, works best'}</span><input type="file" id="pf_photo" accept="image/*"></label>
        ${src?`<div class="field" style="margin-top:22px"><span class="label">Look</span><div class="looks">${LOOKS.map(([id,name])=>`<button type="button" data-look="${id}" aria-pressed="${c.style===id}"><span class="lthumb look-${id}"><img src="${src}" alt="" style="object-position:${c.x}% ${c.y}%"><span class="fc-tint"></span><span class="fc-dots"></span></span>${name}</button>`).join('')}</div></div>
        <div class="field"><label class="label" for="pf_zoom">Zoom</label><input type="range" id="pf_zoom" min="1" max="2.5" step="0.05" value="${c.z}" style="width:100%;accent-color:var(--accent)"></div>
        <p class="pf-hint">Drag the photo on the card to frame yourself.</p>
        <button class="btn danger" type="button" id="pfRemovePhoto" style="margin-top:10px">Remove photo</button>`:'<p class="pf-hint" style="margin-top:14px">Your photo stays private to your account.</p>'}
      </div>
    </div>`;
  }
  if(st===4)body=`
    <div class="field"><label class="label" for="pf_goals">What you want to get better at</label>
      <div class="compose"><textarea id="pf_goals" data-pft="goals" placeholder="In your own words. Tap the mic to say it.">${esc(dr.goals||'')}</textarea>${micBtn('pf_goals')}</div><div class="live" id="pf_goals-live"></div></div>
    <div class="field"><label class="label" for="pf_event">Building towards something? <span class="opt">(optional)</span></label><input type="text" id="pf_event" data-pft="event" value="${esc(dr.event||'')}" placeholder="League final in March, club trials…"></div>
    <div class="field"><span class="label">How you like to be coached</span>${pfChips('tone',PFC.tone,dr.tone)}</div>`;
  return `
  <div class="block">
    <div class="stage-top"><span class="qcount">Step ${st+1} of ${PF_STEPS.length}</span><div class="ticks" aria-hidden="true">${PF_STEPS.map((_,i)=>`<span class="${i<=st?'on':''}"></span>`).join('')}</div></div>
    <h2>${esc(PF_STEPS[st][0])}</h2>
    <p class="lede">${esc(PF_STEPS[st][1])}</p>
    <div class="sheet">${body}</div>
    <div class="actions split">
      <div style="display:flex;gap:4px">${st>0?'<button class="btn ghost" type="button" id="pfBack">Back</button>':''}<button class="btn ghost" type="button" id="pfCancel">Cancel</button></div>
      <button class="btn" type="button" id="pfNext">${st<PF_STEPS.length-1?'Next':'Save profile'}</button>
    </div>
  </div>`;
}
function sportsRow(){
  const built=SPORT_KEYS.filter(k=>isProfiled(profile(k))).map(k=>SPORTS[k].name);
  return `<p class="muted small" style="margin:0 0 22px">${built.length?`Profiles built: ${esc(listJoin(built))}. `:''}Your name, age, fitness and injuries are shared. Each sport keeps its own description, and the coach reads them all together.</p>`;
}
function viewProfile(){
  if(ui.pf)return viewBuilder();
  return sportsRow()+viewProfileInner()+athleteBlock();
}
function viewProfileInner(){
  const sport=ui.sport,S=SPORTS[sport],p=profile(sport),me=meProfile(),O=PF[sport];
  if(!isProfiled(p))return `
  <div class="block">
    <h2>Your ${esc(S.name.toLowerCase())} profile</h2>
    <p class="lede">Five short steps: about you, your game, your style, a skill baseline and your goals. Every question, report and drill gets built around it.</p>
    <button class="btn wide" type="button" id="pfStart">Build my ${esc(S.name.toLowerCase())} profile</button>
    ${me.name||me.age?'<p class="muted small" style="margin-top:12px">Your “About you” answers carry over from your other sports.</p>':''}
  </div>`;
  const ov=overallFor(sport,p),avg=avgRatings(sport),hist=hasAny(avg);
  const facts=[['Level',p.level],['Playing for',p.years],['Plays',p.freq],['Format',p.format],[O.side[0],p.side],['Models game on',p.roleModel]].filter(x=>x[1]);
  const about=[['Age',me.age],['Fitness',me.fitness],['Work around',me.limits]].filter(x=>x[1]);
  const scoutText=ui.scoutBusy?ui.scoutText:(p.scout&&p.scout.text);
  return `
  <div class="block pgrid">
    <div><div class="card3d" id="card3d" tabindex="0" role="button" aria-label="Player card. Press to flip and see your skill shape." aria-pressed="false"><div class="card3d-in">${playerCard(sport,p,me,photoSrc(),false)}${cardBack(sport,p,me)}</div></div>
      <p class="flip-hint">Tilt to catch the shine. Tap to flip to your skill shape.</p>
      <div class="actions" style="justify-content:center;margin-top:16px"><button class="btn secondary" type="button" id="pfCard">${photoSrc()?'Change card':'Add your photo'}</button></div></div>
    <div>
      <h2 style="margin-bottom:4px">${esc(me.name||'Your profile')}</h2>
      <p class="muted" style="margin:0 0 16px">${esc([p.position,p.position2].filter(Boolean).join(' and ')||'Position not set')}</p>
      ${p.styles&&p.styles.length?`<div class="tags">${p.styles.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}
      ${facts.length?`<dl class="facts">${facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`:''}
      ${ov!=null?`<p class="muted small" style="margin-top:18px">Card ratings are out of 99, from ${hist?'your recent debriefs':'your baseline'}. They update as you log sessions.</p>`:''}
    </div>
  </div>
  ${caps.sample||scoutText?`<div class="block"><div class="sheet"><h3>Scouting report</h3>
    <div class="out" id="scoutOut">${scoutText?mdLite(scoutText):(ui.scoutBusy?'<div class="thinking"><span class="spinner"></span><span>Writing your report…</span></div>':'<p class="muted small">A short read on how you play, what’s holding you back and your next priority.</p>')}</div>
    ${caps.sample?`<div class="actions" style="margin-top:16px"><button class="btn ${scoutText?'secondary':''}" type="button" id="scoutBtn" ${ui.scoutBusy?'disabled':''}>${ui.scoutBusy?'Writing…':(scoutText?'Write a fresh report':'Write my scouting report')}</button></div>`:''}
  </div></div>`:''}
  <div class="block"><div class="sheet"><h3>Skill profile</h3>
    <p class="muted small">${hist?'Your current debrief average, with your starting baseline dashed.':'Your starting baseline. Debriefs will add your real form on top.'}</p>
    ${radar(sport,hist?avg:(p.baseline||{}),hist?(p.baseline||{}):null,hist?['Current average','Baseline']:null)}</div></div>
  <div class="block"><h3>Goals</h3>
    ${p.goals?`<p style="max-width:60ch">${esc(p.goals)}</p>`:'<p class="muted">No goals yet.</p>'}
    ${p.event||p.tone?`<dl class="facts" style="margin-top:14px">${p.event?`<div><dt>Building towards</dt><dd>${esc(p.event)}</dd></div>`:''}${p.tone?`<div><dt>Coaching style</dt><dd>${esc(p.tone)}</dd></div>`:''}</dl>`:''}
  </div>
  ${about.length?`<div class="block"><h3>About you</h3><dl class="facts">${about.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>`:''}
  <div class="actions"><button class="btn secondary" type="button" id="pfEdit">Edit profile</button></div>`;
}
async function savePf(){
  await stopListening();
  {const b=$('#pfNext');if(b){const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);}}
  const sport=ui.sport,dr=ui.pf.draft,now=Date.now();
  const me=Object.assign({},meProfile(),dr.me||{},{id:pk('profile_me'),kind:'me',at:now});
  const p=Object.assign({},profile(sport),dr,{id:pk('profile_'+sport),kind:'profile',sport,at:now});delete p.me;
  const ph=ui.pf.photoChanged?ui.pf.photo:null,phChanged=ui.pf.photoChanged;
  ui.pf=null;
  store.put(me);store.put(p);
  if(phChanged){if(ph)store.put({id:pk('photo_me'),kind:'photo',src:ph,at:now});else if(store.get(pk('photo_me')))store.remove(pk('photo_me'));}
  toast('Profile saved');
  toMain();
  if(caps.sample)writeScout();
}
async function writeScout(){
  if(!caps.sample||ui.scoutBusy)return;
  ui.scoutBusy=true;ui.scoutText='';render();
  const sport=ui.sport,me=meProfile();
  try{
    const text=await caps.sample(`You are a scout writing a short profile of an amateur ${SPORTS[sport].name.toLowerCase()} player, for the player to read.

${contextFor(sport)}

Write three short paragraphs, under 140 words in total: how they play (position, style and strengths), what's holding them back, and the single development priority for the next month. Speak to them as "you"${me.name?', and use their name once':''}. Match the coaching tone they asked for, if set. If there's little to go on, keep it short and say what would sharpen the picture. Plain text, no headings or lists.`,{cache:false,onText:({text})=>{ui.scoutText=text;const o=$('#scoutOut');if(o&&ui.tab==='profile')o.innerHTML=mdLite(text);}});
    const final=String((typeof text==='string'&&text)||ui.scoutText||'').trim();
    ui.scoutBusy=false;
    if(final){const cur=profile(sport);store.put(Object.assign({},cur,{scout:{text:final,at:Date.now()}}));}
  }catch(e){
    toast(e&&e.code==='rate_limited'?'You’ve reached today’s AI limit.':'The scouting report couldn’t be written. Try again in a bit.');
    if(e&&e.code==='not_granted')caps.sample=null;
  }
  ui.scoutBusy=false;ui.scoutText='';render();
}

/* ----- Profiles & logins ----- */
let boardDb=null,myUid=null,userNs=null;
function sessionsOf(pid){return Object.values(store.items).filter(e=>e.kind==='match'&&(e.pid||'main')===pid);}
function countsOf(pid){
  const ms=sessionsOf(pid),now=Date.now(),w=now-7*864e5,mo=now-30*864e5;
  const c=list=>({w:list.filter(m=>m.at>w).length,m:list.filter(m=>m.at>mo).length,t:list.length});
  const sports={};SPORT_KEYS.forEach(k=>sports[k]=c(ms.filter(m=>m.sport===k)));
  return Object.assign(c(ms),{sports});
}
function openAcct(){
  const d=$('#acctDlg');renderAcct();
  if(!d.open){if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');}
}
function renderAcct(){
  const list=pids();
  $('#acctBody').innerHTML=`<h2 id="acctTitle">Profiles</h2>
    <p class="acct-me">${ui.loginName?`Signed in as <b>${esc(ui.loginName)}</b>.`:'Profiles on this account.'} Each person who signs in with their own account gets their own private profiles.</p>
    <div class="plist" role="group" aria-label="Choose a profile">${list.map(pid=>{const n=pname(pid),c=countsOf(pid);return `<button type="button" class="prow" data-pid="${esc(pid)}" aria-pressed="${pid===ui.pid}">${avatarHTML(pid,n)}<span style="min-width:0"><b>${esc(n)}</b><small>${c.t} session${c.t===1?'':'s'}, ${c.w} this week</small></span>${pid===ui.pid?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':''}</button>`;}).join('')}</div>
    <form class="padd" id="addPf"><label class="sr" for="newPf">New profile name</label><input type="text" id="newPf" maxlength="40" placeholder="Add a profile, e.g. a teammate" autocomplete="off"><button class="btn" type="submit">Add</button></form>
    <div class="acct-links"><button type="button" class="linkbtn" id="acctEdit">${pname(ui.pid)==='You'?'Edit your profile':`Edit ${esc(pname(ui.pid))}’s profile`}</button>${ui.pid!=='main'?`<button type="button" class="linkbtn" id="acctDel" style="color:var(--danger)">Remove this profile</button>`:''}<button type="button" class="linkbtn" id="acctSettings">Settings and help</button><button type="button" class="linkbtn" id="acctClose">Close</button></div>`;
}
function switchProfile(pid){
  if(pid===ui.pid)return;
  stopListening();if(ui.d&&ui.d.ctl)ui.d.ctl.abort();
  ui.pid=pid;lsSet('debrief.pid',pid);ui.d=newDebrief();ui.pf=null;ui.rw=null;ui.summary={text:'',busy:false};ui.osum={text:'',busy:false};
  ui.navDir='fade';ui._vk='switch';render();toast(pname(pid)==='You'?'Switched to your profile':`Switched to ${pname(pid)}`);
}
$('#acctDlg').addEventListener('click',async e=>{
  const d=$('#acctDlg');
  if(e.target===d){d.close();return;}
  const row=e.target.closest('[data-pid]');
  if(row){switchProfile(row.dataset.pid);renderAcct();setTimeout(()=>d.close(),180);return;}
  const id=e.target.closest('button')&&e.target.closest('button').id;
  if(id==='acctClose')d.close();
  else if(id==='acctSettings'){d.close();ui.home=false;lsSet('debrief.home',false);goTab('settings');}
  else if(id==='acctEdit'){d.close();ui.home=false;lsSet('debrief.home',false);goTab('profile');}
  else if(id==='acctDel'){
    d.close();const pid=ui.pid,n=pname(pid);
    if(!(await askConfirm(`Remove ${n}? Their sessions, notes and rewards are deleted too.`,'Remove profile')))return;
    Object.values(store.items).filter(x=>x.pid===pid||x.id===pid||String(x.id).startsWith(pid+'__')).forEach(x=>{delete store.items[x.id];if(store.col)store.col.doc(x.id).delete().catch(()=>{});});
    store.save();ui.pid='main';lsSet('debrief.pid','main');ui.d=newDebrief();render();toast(`${n} removed`);
  }
});
$('#acctDlg').addEventListener('submit',e=>{
  e.preventDefault();const inp=$('#newPf'),name=inp.value.trim();
  if(!name){inp.focus();return;}
  const id=uid('ath');store.put({id,kind:'athlete',name:trunc(name,40),at:Date.now()});
  store.put({id:id+'__profile_me',kind:'me',pid:id,name:trunc(name,40),at:Date.now()});
  switchProfile(id);renderAcct();setTimeout(()=>$('#acctDlg').close(),220);
});

/* ----- Leaderboard sync ----- */
let boardT=0,boardLast='';
function boardSoon(){clearTimeout(boardT);boardT=setTimeout(syncBoard,1400);}
function syncBoard(){
  if(!boardDb||!myUid)return;
  const prof={};
  pids().forEach(pid=>{if(meProfile(pid).board){const c=countsOf(pid);prof[pid]={name:trunc(pname(pid),40),w:c.w,m:c.m,t:c.t,sports:c.sports};}});
  const has=Object.keys(prof).length,body=JSON.stringify(prof);
  if(body===boardLast)return;
  const ref=boardDb.doc('board/'+myUid);
  const p=has?ref.set({profiles:prof,at:Date.now()}):ref.delete();
  p.then(()=>{boardLast=body;if(ui.boardNote){ui.boardNote='';if(ui.tab==='rewards')render();}}).catch(err=>{
    ui.boardNote=(err&&(err.code==='not_granted'||err.code==='permission_denied'))?'Your counts are saved here but couldn’t be shared yet.':'The leaderboard couldn’t update. It will try again after your next session.';
    if(ui.tab==='rewards')render();
  });
}
function boardRows(period,sport){
  const key=period==='week'?'w':period==='month'?'m':'t',num=v=>{const n=Math.floor(Number(v));return isFinite(n)&&n>=0&&n<100000?n:0;};
  const rows=[];
  pids().forEach(pid=>{const c=countsOf(pid);rows.push({pid,mine:true,name:pname(pid),n:sport==='all'?c[key]:c.sports[sport][key],shared:!!meProfile(pid).board});});
  (ui.board||[]).forEach(d=>{
    if(d.id===myUid||!d.v||typeof d.v.profiles!=='object'||!d.v.profiles)return;
    Object.entries(d.v.profiles).slice(0,12).forEach(([k,p],i)=>{
      if(!p||typeof p!=='object')return;
      const sp=p.sports&&typeof p.sports==='object'&&p.sports[sport]&&typeof p.sports[sport]==='object'?p.sports[sport]:null;
      rows.push({pid:'o'+d.id+i,mine:false,name:trunc(String(p.name||'Athlete'),40)||'Athlete',n:num(sport==='all'?p[key]:(sp?sp[key]:0))});
    });
  });
  rows.sort((a,b)=>b.n-a.n||(a.mine===b.mine?a.name.localeCompare(b.name):a.mine?-1:1));
  let last=-1,rank=0;rows.forEach((r,i)=>{if(r.n!==last){rank=i+1;last=r.n;}r.rank=rank;});
  return rows;
}
function myRank(){const rows=boardRows('week','all');if(rows.filter(r=>!r.mine).length===0)return null;const me=rows.find(r=>r.pid===ui.pid);return me?{rank:me.rank,of:rows.length}:null;}

/* ----- Rewards ----- */
const TROPHY='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v3M8.5 20h7M10 17h4v3h-4z"/></svg>';
function addDays(k,n){const d=fromKey(k);d.setDate(d.getDate()+n);return dkey(d);}
function rewardsList(){
  const t=todayKey();
  return store.all('reward').map(r=>{
    const done=allSessions().filter(m=>(r.activity==='any'||m.sport===r.activity)&&sessionKey(m)>=r.start&&sessionKey(m)<=r.by).length;
    const state=r.status==='claimed'?'claimed':done>=r.target?'ready':t>r.by?'missed':'active';
    const daysLeft=Math.round((fromKey(r.by)-fromKey(t))/864e5);
    return Object.assign({},r,{done:Math.min(done,r.target),raw:done,state,daysLeft});
  });
}
function actName(a){return a==='any'?'Any sport':SPORTS[a].name;}
function actDot(a){return a==='any'?'var(--accent)':SPORT_DOT[a];}
function rewardCard(r){
  const pct=Math.round(r.done/r.target*100),left=r.target-r.done;
  const weeks=Math.max(1,r.daysLeft/7),pace=left>0&&r.daysLeft>=0?Math.ceil(left/weeks):0;
  const when=r.state==='missed'?`Ended ${fromKey(r.by).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})}`:`By ${fromKey(r.by).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'})}, ${r.daysLeft===0?'today':r.daysLeft===1?'1 day left':r.daysLeft+' days left'}`;
  return `<article class="rcard ${r.state}" style="--c:${actDot(r.activity)}">
    <div class="rc-top"><div style="min-width:0"><span class="rc-what"><span class="sdot" style="background:${actDot(r.activity)}"></span>${esc(actName(r.activity))}, ${r.target} session${r.target>1?'s':''}</span>
      <p class="rc-prize">${esc(r.reward)}</p></div><span class="rc-trophy" aria-hidden="true">${TROPHY}</span></div>
    <div class="bar" role="progressbar" aria-label="Progress towards ${esc(r.reward)}" aria-valuemin="0" aria-valuemax="${r.target}" aria-valuenow="${r.done}"><i style="width:${pct}%"></i></div>
    <div class="rc-nums"><span><b>${r.done}</b>of ${r.target} done</span><span>${esc(when)}</span></div>
    ${r.state==='active'?`<p class="rc-pace">${left===1?'One more session earns it.':`${left} to go. About ${pace} a week keeps you on track.`}</p>`:''}
    ${r.state==='ready'?`<p class="rc-pace"><b>Target hit.</b> You earned this one.</p>`:''}
    ${r.state==='missed'?`<p class="rc-pace">${left} short of the target. Give yourself more time or start fresh.</p>`:''}
    <div class="rc-acts">
      ${r.state==='ready'?`<button class="btn" type="button" data-claim="${r.id}">${TROPHY}Claim reward</button>`:''}
      ${r.state==='missed'?`<button class="btn" type="button" data-extend="${r.id}">Extend 2 weeks</button>`:''}
      <button class="btn danger" type="button" data-delrw="${r.id}">Remove</button>
    </div>
  </article>`;
}
function newRw(){return {activity:'any',target:10,by:addDays(todayKey(),30),reward:'',err:''};}
function viewRewardForm(){
  const f=ui.rw,t=todayKey();
  return `<form class="sheet rform" id="rwForm" novalidate>
    <h3>New reward</h3>
    <div class="field"><span class="label">Activity</span><div class="seg" data-group="rwact">${['any',...SPORT_KEYS].map(a=>`<button type="button" data-val="${a}" aria-pressed="${f.activity===a}">${esc(actName(a))}</button>`).join('')}</div></div>
    <div class="field"><span class="label">Sessions to hit</span>
      <div class="target"><button type="button" data-rwt="-1" aria-label="Fewer sessions">−</button><output id="rwTarget" aria-live="polite">${f.target}</output><button type="button" data-rwt="1" aria-label="More sessions">+</button></div>
      <div class="presets">${[5,10,20,30,50].map(n=>`<button type="button" data-rwset="${n}">${n}</button>`).join('')}</div></div>
    <div class="field"><label class="label" for="rwBy">Milestone date</label><input type="date" id="rwBy" min="${addDays(t,1)}" value="${f.by}">
      <div class="presets">${[[14,'2 weeks'],[30,'1 month'],[90,'3 months'],[182,'6 months']].map(([n,l])=>`<button type="button" data-rwby="${n}">${l}</button>`).join('')}</div></div>
    <div class="field"><label class="label" for="rwText">Your reward</label><input type="text" id="rwText" maxlength="80" value="${esc(f.reward)}" placeholder="What will you treat yourself to?">
      <div class="presets">${['New boots','Sports massage','New racket','Dinner out','A rest day'].map(x=>`<button type="button" data-rwtxt="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>
    ${f.err?`<p class="ferr" role="alert">${esc(f.err)}</p>`:''}
    <div class="actions"><button class="btn" type="submit">Add reward</button><button class="btn ghost" type="button" id="rwCancel">Cancel</button></div>
  </form>`;
}
function viewRewards(){
  const seg=`<div class="rtabs" role="group" aria-label="Rewards view"><button type="button" data-rseg="rewards" aria-pressed="${ui.rseg==='rewards'}">Rewards</button><button type="button" data-rseg="progress" aria-pressed="${ui.rseg==='progress'}">Progress</button><button type="button" data-rseg="board" aria-pressed="${ui.rseg==='board'}">Leaderboard</button></div>`;
  if(ui.rseg==='progress')return `<div class="block"><h2>Progress</h2><p class="lede">Your streaks, milestones and personal records.</p>${seg}</div>${viewProgress()}`;
  if(ui.rseg==='board')return `<div class="block"><h2>Leaderboard</h2><p class="lede">Session counts for your profiles and everyone else who has joined.</p>${seg}${viewBoard()}</div>`;
  const all=rewardsList(),ready=all.filter(r=>r.state==='ready'),active=all.filter(r=>r.state==='active').sort((a,b)=>a.by.localeCompare(b.by)),missed=all.filter(r=>r.state==='missed'),claimed=all.filter(r=>r.state==='claimed').sort((a,b)=>(b.claimedAt||0)-(a.claimedAt||0));
  return `<div class="block"><h2>Rewards</h2><p class="lede">Pick an activity, a number of sessions and a date. Hit it and claim what you promised yourself.</p>${seg}
    ${ui.rw?viewRewardForm():`<button class="btn wide" type="button" id="rwNew">${TROPHY}Set a new reward</button>`}</div>
    ${ready.length?`<div class="block"><h3>Ready to claim</h3>${ready.map(rewardCard).join('')}</div>`:''}
    ${active.length?`<div class="block"><h3>In progress</h3>${active.map(rewardCard).join('')}</div>`:(!ready.length&&!ui.rw?`<div class="block empty"><h3>No rewards yet</h3><p style="margin:0">Try 10 sessions of anything in the next month, and a new pair of boots when you get there.</p></div>`:'')}
    ${missed.length?`<div class="block"><h3>Missed</h3>${missed.map(rewardCard).join('')}</div>`:''}
    ${claimed.length?`<div class="block"><h3>Claimed</h3><div class="sheet" style="padding:6px 18px">${claimed.map(r=>`<div class="claimed"><b>${esc(r.reward)}</b><span>${esc(actName(r.activity))}, ${r.target} sessions, ${r.claimedAt?new Date(r.claimedAt).toLocaleDateString(undefined,{day:'numeric',month:'short'}):''}</span></div>`).join('')}</div></div>`:''}`;
}
function viewBoard(){
  const L=ui.lb,rows=boardRows(L.period,L.sport),others=rows.filter(r=>!r.mine).length,me=meProfile(ui.pid),pl=L.period==='week'?'this week':L.period==='month'?'in 30 days':'all time';
  const top=rows.slice(0,3),podOrder=[top[1],top[0],top[2]],H=[88,118,68];
  const podium=rows.length>=2?`<div class="podium" aria-label="Top three">${podOrder.map((r,i)=>r?`<div class="pod">${avatarHTML(r.mine?r.pid:'x',r.name).replace('background:'+pcolor('x'),'background:'+(r.mine?pcolor(r.pid):'#56626C'))}<b>${esc(r.name)}</b><div class="blk" style="height:${H[i]}px;background:${['#8A96A3','#C98A00','#A8673A'][i]}"><span>${r.n}<em>#${r.rank}</em></span></div></div>`:'<div></div>').join('')}</div>`:'';
  return `<div class="lb-filters"><div class="seg" data-group="lbper">${[['week','This week'],['month','30 days'],['all','All time']].map(([v,l])=>`<button type="button" data-val="${v}" aria-pressed="${L.period===v}">${l}</button>`).join('')}</div></div>
    <div class="lb-filters"><div class="seg" data-group="lbsport">${['all',...SPORT_KEYS].map(k=>`<button type="button" data-val="${k}" aria-pressed="${L.sport===k}">${k==='all'?'All sports':esc(SPORTS[k].name)}</button>`).join('')}</div></div>
    ${podium}
    <div class="sheet" style="padding:8px 12px">${rows.map(r=>`<div class="lbrow${r.mine?' mine':''}"><span class="rk">${r.rank}</span>${r.mine?avatarHTML(r.pid,r.name):`<span class="pav" style="background:#56626C" aria-hidden="true">${esc((r.name.charAt(0)||'?').toUpperCase())}</span>`}<span style="min-width:0"><b>${esc(r.name)}</b><small>${r.mine?(r.shared?'You, on the shared board':'You, only you can see this'):'Another login'}</small></span><span class="n">${r.n}<small>session${r.n===1?'':'s'}</small></span></div>`).join('')}</div>
    ${others?'':`<p class="muted small" style="margin-top:12px">${boardDb?'No one else has joined yet. When people you share Debrief with join, they appear here.':'Connect to compare with other people.'}</p>`}
    ${boardDb?`<div class="sheet join" style="margin-top:16px"><p>${me.board?`<b>${esc(pname(ui.pid))}</b> is on the shared board. Others see this name and session counts, nothing else.`:`Show <b>${esc(pname(ui.pid))}</b> to others? They see this name and session counts, nothing else.`}</p><button class="btn ${me.board?'secondary':''}" type="button" id="lbJoin">${me.board?'Leave the board':'Join the board'}</button></div>`:''}
    ${ui.boardNote?`<p class="notice" style="margin-top:12px">${esc(ui.boardNote)}</p>`:''}
    <p class="muted small" style="margin-top:14px">Ranked by sessions ${esc(pl)}.</p>`;
}
function checkRewardUnlocks(){
  rewardsList().filter(r=>r.state==='ready'&&!r.notified).forEach(r=>{const o=store.get(r.id);if(o){store.put(Object.assign({},o,{notified:true}));setTimeout(()=>toast(`Reward unlocked: ${trunc(r.reward,40)}`),900);}});
}

/* ----- Settings ----- */
const SET_DEF={units:'kg',goal:0,theme:'system',haptics:true,fx3d:true,cheer:true,rem:{on:true,rewards:true,streak:true,drills:true,usual:true}};
function settings(){const s=store.get('settings')||{};return Object.assign({},SET_DEF,s,{rem:Object.assign({},SET_DEF.rem,s.rem||{})});}
function setSetting(patch){const c=settings();delete c._synced;store.put(Object.assign(c,patch,{id:'settings',kind:'settings',pid:'main'}));}
const ROOT=document.documentElement,THEME0=ROOT.getAttribute('data-theme');
function applySettings(){
  const s=settings();
  if(s.theme==='light'||s.theme==='dark')ROOT.setAttribute('data-theme',s.theme);
  else if(THEME0)ROOT.setAttribute('data-theme',THEME0);else ROOT.removeAttribute('data-theme');
  ROOT.classList.toggle('fx-off',!s.fx3d);
}
function unitLb(){return settings().units==='lb';}
function sl(x){return x.key==='topSet'?`Top set (${unitLb()?'lb':'kg'})`:x.label;}
function sv(x,v){return x.key==='topSet'&&unitLb()?Math.round(v*2.20462):v;}

/* ----- Offline and sync ----- */
let online=navigator.onLine!==false;
function flushSync(){
  if(!store.col)return;
  Object.values(store.items).forEach(it=>{
    if(it._synced!==false)return;
    const body=JSON.parse(JSON.stringify(it));delete body._synced;
    store.col.doc(it.id).set(body).then(()=>{if(store.items[it.id]){store.items[it.id]._synced=true;store.save();}}).catch(()=>{});
  });
  lsGet('debrief.dels',[]).forEach(id=>store.col.doc(id).delete().then(()=>lsSet('debrief.dels',lsGet('debrief.dels',[]).filter(x=>x!==id))).catch(()=>{}));
}
function netUI(){$('#offline').hidden=online;if(ui.tab==='settings'&&!ui.home)render();}
window.addEventListener('online',()=>{online=true;netUI();flushSync();toast('Back online. Syncing your changes.');});
window.addEventListener('offline',()=>{online=false;netUI();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&online)flushSync();});
function syncInfo(){
  const un=Object.values(store.items).filter(i=>i._synced===false).length+lsGet('debrief.dels',[]).length,ch=`${un} change${un===1?'':'s'}`;
  if(!store.col)return {c:'off',t:'Saved on this device',d:'Connect and your logs sync to your account.'};
  if(!online)return {c:'off',t:'Offline',d:`${ch} saved on this device, waiting for a connection.`};
  if(un)return {c:'wait',t:'Syncing',d:`${ch} on the way to your account.`};
  return {c:'',t:'All changes synced',d:'Your logs are stored in your account and appear on every device you sign in on.'};
}
async function backup(){
  const items=Object.values(store.items).map(i=>{const c=Object.assign({},i);delete c._synced;return c;});
  const data=JSON.stringify({app:'debrief',v:1,at:Date.now(),items});
  if(caps.dl){
    try{await caps.dl.save({filename:`debrief-backup-${todayKey()}.json`,data});toast('Backup saved');}
    catch(e){if(!(e&&e.code==='declined'))toast('The backup couldn’t be saved in this view.');}
    return;
  }
  try{await navigator.clipboard.writeText(data);toast('Backup copied. Paste it somewhere safe.');}
  catch(e){toast('The backup couldn’t be saved here.');}
}
function restoreBackup(file){
  if(!file)return;
  const fr=new FileReader();
  fr.onload=()=>{
    try{
      const j=JSON.parse(fr.result),arr=Array.isArray(j)?j:j.items;if(!Array.isArray(arr))throw 0;
      let n=0;
      arr.slice(0,5000).forEach(it=>{
        if(!it||typeof it!=='object'||typeof it.id!=='string'||typeof it.kind!=='string'||!/^[A-Za-z0-9_\-]{1,120}$/.test(it.id))return;
        if(it.kind==='photo'&&!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(String(it.src||'')))return;
        if(it.pid!=null&&!/^[A-Za-z0-9_\-]{1,60}$/.test(String(it.pid)))return;
        const cur=store.items[it.id];
        if(!cur||(Number(it.updated)||0)>(cur.updated||0)){store.items[it.id]=Object.assign({},it,{_synced:false});n++;}
      });
      store.save();flushSync();render();
      toast(n?`Restored ${n} item${n>1?'s':''}`:'Everything in that backup is already here');
    }catch(e){toast('That file isn’t a Debrief backup.');}
  };
  fr.onerror=()=>toast('That file couldn’t be read.');
  fr.readAsText(file);
}

/* ----- Reminders ----- */
function reminders(){
  const S=settings();if(!S.rem.on)return [];
  const out=[],t=todayKey(),now=new Date(),dow=(now.getDay()+6)%7,wk=weekKey(now),all=allSessions();
  const thisWk=all.filter(m=>weekKey(fromKey(sessionKey(m)))===wk).length;
  if(S.rem.rewards)rewardsList().forEach(r=>{
    if(r.state==='ready')out.push({id:'rwready-'+r.id,go:'rewards',title:`Claim your reward: ${trunc(r.reward,40)}`,text:'You hit the target.'});
    else if(r.state==='active'&&r.daysLeft<=7){const left=r.target-r.done;out.push({id:'rw-'+r.id+'-'+t,go:'rewards',title:`${left} session${left>1?'s':''} to go for ${trunc(r.reward,40)}`,text:r.daysLeft===0?'The milestone date is today.':`${r.daysLeft} day${r.daysLeft>1?'s':''} left.`});}
  });
  if(S.rem.streak){
    const streak=weekStreak(),left=6-dow;
    if(streak>=1&&thisWk===0&&dow>=3)out.push({id:'streak-'+wk,go:'home',title:`Your ${streak}-week streak ends on Sunday`,text:'One session this week keeps it going.'});
    else if(S.goal>0&&thisWk>0&&thisWk<S.goal&&dow>=3)out.push({id:'goal-'+wk+'-'+thisWk,go:'home',title:`${S.goal-thisWk} more to hit your weekly goal`,text:`${thisWk} of ${S.goal} done, ${left===0?'last day of the week':left+' day'+(left>1?'s':'')+' left'}.`});
  }
  if(S.rem.drills){
    const old=SPORT_KEYS.flatMap(k=>store.all('note',k)).filter(n=>n.status==='working'&&Date.now()-(n.updated||n.at)>5*864e5).sort((a,b)=>(a.updated||a.at)-(b.updated||b.at))[0];
    if(old)out.push({id:'drill-'+old.id+'-'+wk,go:'home',title:`“${trunc(old.title||old.text,40)}” is still on your list`,text:`${Math.floor((Date.now()-(old.updated||old.at))/864e5)} days waiting, ${SPORTS[old.sport].name.toLowerCase()}. Tick it off when it’s done.`});
  }
  if(S.rem.usual&&now.getHours()>=17){
    const dayName=now.toLocaleDateString(undefined,{weekday:'long'});
    SPORT_KEYS.forEach(k=>{
      const ms=sessions(k);if(ms.some(m=>sessionKey(m)===t))return;
      let hits=0;for(let i=1;i<=4;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-7*i);if(ms.some(m=>sessionKey(m)===dkey(d)))hits++;}
      if(hits>=2)out.push({id:'usual-'+k+'-'+t,go:'pick:'+k,title:`${SPORTS[k].name} today?`,text:`You usually log ${SPORTS[k].name.toLowerCase()} on ${dayName}s. Debrief while it’s fresh.`});
    });
  }
  const dis=lsGet('debrief.remDis',[]);
  return out.filter(r=>!dis.includes(r.id)).slice(0,4);
}
function renderNotif(){
  const rs=reminders(),S=settings();
  $('#notifBody').innerHTML=`<h2 id="notifTitle">Reminders</h2>
    ${rs.length?`<div>${rs.map(r=>`<div class="nrow"><button type="button" class="ngo" data-rgo="${esc(r.go)}"><b>${esc(r.title)}</b><small>${esc(r.text)}</small></button><button type="button" class="iconbtn" data-rdis="${esc(r.id)}" aria-label="Dismiss: ${esc(r.title)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`).join('')}</div>`
      :`<p class="muted" style="margin:6px 0 0">${S.rem.on?'Nothing needs you right now. Reminders appear here for reward deadlines, streaks, your weekly goal and drills.':'Reminders are switched off.'}</p>`}
    <div class="acct-links"><button type="button" class="linkbtn" id="notifSet">Reminder settings</button><button type="button" class="linkbtn" id="notifClose">Close</button></div>`;
}
$('#bellBtn').addEventListener('click',()=>{renderNotif();const d=$('#notifDlg');if(!d.open){if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');}});
$('#notifDlg').addEventListener('click',e=>{
  const d=$('#notifDlg');if(e.target===d){d.close();return;}
  const dis=e.target.closest('[data-rdis]');
  if(dis){const l=lsGet('debrief.remDis',[]);l.push(dis.dataset.rdis);lsSet('debrief.remDis',l.slice(-80));renderNotif();render();return;}
  const go=e.target.closest('[data-rgo]');
  if(go){d.close();const g=go.dataset.rgo;
    if(g==='rewards'){ui.home=false;lsSet('debrief.home',false);ui.rseg='rewards';goTab('rewards');}
    else if(g.startsWith('pick:')&&SPORTS[g.slice(5)])enterSport(g.slice(5),'debrief');
    else goHome();
    return;}
  const id=e.target.closest('button')&&e.target.closest('button').id;
  if(id==='notifClose')d.close();
  else if(id==='notifSet'){d.close();ui.home=false;lsSet('debrief.home',false);goTab('settings');afterDom(()=>setTimeout(()=>{const el=$('#remGroup');if(el)el.scrollIntoView({behavior:'smooth',block:'start'});},400));}
});

/* ----- Progress: streaks, milestones, records ----- */
function weekOf(m){return weekKey(fromKey(sessionKey(m)));}
function longestStreak(){const w=[...new Set(allSessions().map(weekOf))].sort();let best=0,run=0,prev=null;w.forEach(k=>{run=prev&&Math.round((fromKey(k)-fromKey(prev))/864e5)===7?run+1:1;best=Math.max(best,run);prev=k;});return best;}
function mostInWeek(){const c={};allSessions().forEach(m=>{const k=weekOf(m);c[k]=(c[k]||0)+1;});return Math.max(0,...Object.values(c));}
function badges(){
  const all=allSessions(),n=all.length,ls=longestStreak(),per={};
  all.forEach(m=>{const k=weekOf(m);(per[k]=per[k]||new Set()).add(m.sport);});
  const kinds=Math.max(0,...Object.values(per).map(x=>x.size)),claimed=store.all('reward').filter(r=>r.status==='claimed').length,B=[];
  [[1,'First whistle'],[5,'Warmed up'],[10,'Double figures'],[25,'Regular'],[50,'Half century'],[100,'Centurion']].forEach(([t,name])=>B.push({name,desc:t===1?'Log your first session':`Log ${t} sessions`,got:n>=t,have:Math.min(n,t),need:t}));
  [[2,'Back to back'],[4,'Month strong'],[8,'Unbroken']].forEach(([t,name])=>B.push({name,desc:`A session every week for ${t} weeks`,got:ls>=t,have:Math.min(ls,t),need:t}));
  B.push({name:'All-rounder',desc:'Football, badminton, volleyball and gym in one week',got:kinds>=4,have:Math.min(kinds,4),need:4});
  B.push({name:'Paid up',desc:'Claim your first reward',got:claimed>0,have:Math.min(claimed,1),need:1});
  return B;
}
function records(){
  const out=[],ls=longestStreak(),mw=mostInWeek();
  if(ls)out.push(['Longest streak',`${ls} week${ls>1?'s':''}`,'A session every week']);
  if(mw)out.push(['Most sessions in a week',String(mw),'Across all sports']);
  const skip=['sets','minutes','unforced','netErrors','serveErrors'];
  SPORT_KEYS.forEach(k=>{
    const ms=sessions(k);if(!ms.length)return;
    const b=ms.filter(m=>m.setup&&m.setup.rating).sort((x,y)=>y.setup.rating-x.setup.rating||y.at-x.at)[0];
    if(b)out.push([`Best ${SPORTS[k].name.toLowerCase()} rating`,`${b.setup.rating}/10`,fmtDate(b.at)]);
    SPORTS[k].stats.forEach(x=>{
      if(skip.includes(x.key))return;
      const top=ms.map(m=>[Number(m.setup&&m.setup.stats&&m.setup.stats[x.key]),m]).filter(v=>v[0]>0).sort((p,q)=>q[0]-p[0])[0];
      if(top)out.push([x.key==='topSet'?'Heaviest top set':`Most ${x.label.toLowerCase()} in a session`,x.key==='topSet'?`${sv(x,top[0])} ${unitLb()?'lb':'kg'}`:String(top[0]),`${SPORTS[k].name}, ${fmtDate(top[1].at)}`]);
    });
  });
  return out;
}
function viewProgress(){
  const B=badges(),got=B.filter(b=>b.got).length,st=weekStreak(),rec=records(),n=allSessions().length;
  return `<div class="block"><div class="sheet">
      <div class="srow"><span><b>Current streak</b><small>Weeks in a row with at least one session</small></span><span class="rv">${st} week${st===1?'':'s'}</span></div>
      <div class="srow"><span><b>Sessions logged</b><small>Every sport and the gym</small></span><span class="rv">${n}</span></div>
      <div class="srow"><span><b>Milestones</b><small>Earned so far</small></span><span class="rv">${got} of ${B.length}</span></div>
    </div>
    ${n?`<div class="actions"><button class="btn secondary" type="button" id="shareProgress">Share my progress</button></div>`:''}</div>
  <div class="block"><h3>Milestones</h3><div class="badges">${B.map(b=>`<div class="bdgc${b.got?' got':''}"><span class="md" aria-hidden="true">${TROPHY}</span><b>${esc(b.name)}</b><small>${esc(b.desc)}</small><span class="have">${b.got?'Earned':`${b.have} of ${b.need}`}</span></div>`).join('')}</div></div>
  <div class="block"><h3>Personal records</h3>${rec.length?`<div class="sheet">${rec.map(r=>`<div class="srow"><span><b>${esc(r[0])}</b><small>${esc(r[2])}</small></span><span class="rv">${esc(r[1])}</span></div>`).join('')}</div>`:'<div class="empty"><p style="margin:0">Your records appear here after your first session.</p></div>'}</div>`;
}

/* ----- Share cards ----- */
let shareBlob=null,shareUrl='',shareText='',shareFile='debrief.png';
const FD=px=>`italic 800 ${px}px "Barlow Condensed","Arial Narrow",sans-serif`,FB=(px,w)=>`${w||600} ${px}px Barlow,system-ui,sans-serif`;
function wrapLines(ctx,text,maxW,maxLines){
  const words=String(text).split(/\s+/).filter(Boolean),lines=[];let cur='',cut=false;
  for(const w of words){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){if(lines.length===maxLines-1){cut=true;break;}lines.push(cur);cur=w;}else cur=t;}
  lines.push(cut?cur+'…':cur);return lines;
}
function cardBase(col){
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const ctx=cv.getContext('2d');
  ctx.fillStyle='#101A22';ctx.fillRect(0,0,1080,1350);
  const g=ctx.createRadialGradient(1080,0,0,1080,0,1250);g.addColorStop(0,col);g.addColorStop(1,'rgba(16,26,34,0)');ctx.globalAlpha=.75;ctx.fillStyle=g;ctx.fillRect(0,0,1080,1350);ctx.globalAlpha=1;
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(110,1318);ctx.lineTo(1080,1318);ctx.lineTo(1080,1350);ctx.lineTo(100,1350);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff';ctx.textBaseline='alphabetic';ctx.font=FD(64);ctx.fillText('Debrief',72,128);
  return {cv,ctx};
}
function drawSession(m){
  if(!m||!SPORTS[m.sport])return null;
  const S=SPORTS[m.sport],col=SPORT_DOT[m.sport],st=m.setup||{},r=m.report||{},{cv,ctx}=cardBase(col);
  const date=fromKey(sessionKey(m)).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  ctx.font=FB(38,700);ctx.fillStyle='rgba(255,255,255,.82)';ctx.fillText(`${S.name}, ${String(st.type||'session').toLowerCase()}`,72,232);
  ctx.textAlign='right';ctx.fillText(date,1008,128);ctx.textAlign='left';
  ctx.fillStyle='#fff';ctx.font=FD(118);
  wrapLines(ctx,r.headline||'Session logged',936,4).forEach((ln,i)=>ctx.fillText(ln,72,420+i*122));
  ctx.font=FD(340);ctx.fillStyle=col;const rt=String(st.rating||'–');ctx.fillText(rt,60,1180);
  const w=ctx.measureText(rt).width;ctx.font=FD(120);ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillText('/10',76+w,1180);
  ctx.textAlign='right';ctx.fillStyle='#fff';ctx.font=FD(96);if(st.result&&st.result!=='No result')ctx.fillText(st.result,1008,1180);
  ctx.font=FB(36,600);ctx.fillStyle='rgba(255,255,255,.75)';const sk=weekStreak();if(sk>1)ctx.fillText(`${sk}-week streak`,1008,1268);
  ctx.textAlign='left';ctx.fillText(pname(ui.pid)==='You'?'My session':pname(ui.pid),72,1268);
  shareText=`${S.name} ${String(st.type||'session').toLowerCase()}: ${r.headline||'session logged'}. Rated ${st.rating}/10.`;shareFile=`debrief-${m.sport}-${sessionKey(m)}.png`;
  return cv;
}
function drawProgress(){
  const col='#F2B53C',{cv,ctx}=cardBase(col),B=badges(),got=B.filter(b=>b.got),n=allSessions().length,sk=weekStreak(),name=pname(ui.pid);
  ctx.font=FD(130);ctx.fillStyle='#fff';wrapLines(ctx,name==='You'?'My progress':`${name}’s progress`,936,2).forEach((ln,i)=>ctx.fillText(ln,72,330+i*130));
  [[String(n),`session${n===1?'':'s'} logged`],[String(sk),`week${sk===1?'':'s'} in a row`],[`${got.length}/${B.length}`,'milestones earned']].forEach(([v,l],i)=>{
    const y=720+i*200;ctx.font=FD(190);ctx.fillStyle=col;ctx.fillText(v,64,y);const w=ctx.measureText(v).width;ctx.font=FB(44,600);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillText(l,96+w,y-28);
  });
  if(got.length){ctx.font=FB(34,600);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillText(wrapLines(ctx,'Latest: '+got.slice(-3).map(b=>b.name).join(', '),936,1)[0],72,1268);}
  shareText=`${n} session${n===1?'':'s'} logged, ${sk} week${sk===1?'':'s'} in a row and ${got.length} of ${B.length} milestones.`;shareFile=`debrief-progress-${todayKey()}.png`;
  return cv;
}
async function openShare(kind,id){
  try{await Promise.all([document.fonts.load('italic 800 100px "Barlow Condensed"'),document.fonts.load('600 40px Barlow')]);}catch(e){}
  let cv=null;try{cv=kind==='session'?drawSession(store.get(id)):drawProgress();}catch(e){cv=null;}
  if(!cv){toast('That couldn’t be turned into a picture.');return;}
  cv.toBlob(b=>{
    if(!b){toast('That couldn’t be turned into a picture.');return;}
    if(shareUrl)URL.revokeObjectURL(shareUrl);shareBlob=b;shareUrl=URL.createObjectURL(b);
    $('#shareBody').innerHTML=`<h2 id="shareTitle">Share</h2><img class="sharepv" src="${shareUrl}" alt="Picture of your ${kind==='session'?'session':'progress'} to share">
      <p class="muted small" style="margin:8px 0 0">${caps.dl?'Save the picture, then post it anywhere.':'Press and hold the picture to save it, then post it anywhere.'}</p>
      <div class="actions">${caps.dl?'<button class="btn" type="button" id="shareSave">Save picture</button>':''}<button class="btn secondary" type="button" id="shareCopy">Copy caption</button><button class="btn ghost" type="button" id="shareClose">Close</button></div>`;
    const d=$('#shareDlg');if(!d.open){if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');}
  },'image/png');
}
$('#shareDlg').addEventListener('click',e=>{
  const d=$('#shareDlg');if(e.target===d){d.close();return;}
  const id=e.target.closest('button')&&e.target.closest('button').id;
  if(id==='shareClose')d.close();
  else if(id==='shareCopy')navigator.clipboard.writeText(shareText).then(()=>toast('Caption copied')).catch(()=>toast('Copying isn’t allowed here.'));
  else if(id==='shareSave'&&caps.dl&&shareBlob)caps.dl.save({filename:shareFile,data:shareBlob}).then(()=>toast('Picture saved')).catch(err=>{if(!(err&&err.code==='declined'))toast('The picture couldn’t be saved here. Press and hold it instead.');});
});

/* ----- Your athlete (editable 3D model) ----- */
const BUD={
  skin:[['#F6D3B3','Fair'],['#E8B98F','Light'],['#D09A6B','Tan'],['#A9714A','Brown'],['#7A4B2C','Deep brown'],['#4E2F1C','Dark']],
  kit:[['#D7263D','Red'],['#E0561B','Orange'],['#F2B53C','Yellow'],['#1E7A3C','Green'],['#0E7C86','Teal'],['#1F4FB8','Blue'],['#6D3FD8','Purple'],['#B42363','Pink'],['#15202B','Black'],['#F4F4F0','White']],
  shorts:[['#15202B','Black'],['#F4F4F0','White'],['#1F4FB8','Blue'],['#D7263D','Red'],['#1E7A3C','Green']],
  shoes:[['#1D2228','Black'],['#F4F4F0','White'],['#D7263D','Red'],['#F2B53C','Yellow'],['#1F4FB8','Blue']],
  hair:[['#16110D','Black'],['#3B2416','Dark brown'],['#7A4A21','Brown'],['#C9A24B','Blonde'],['#B5462A','Red'],['#9AA0A6','Grey']],
  style:[['short','Short'],['spiky','Spiky'],['bun','Bun'],['long','Long'],['none','Shaved']],
  extra:[['none','None'],['headband','Headband'],['cap','Cap']]
};
function buddyCfg(){
  const b=store.get(pk('buddy'))||{},hex=v=>typeof v==='string'&&/^#[0-9a-fA-F]{6}$/.test(v),one=(k,d)=>BUD[k].some(o=>o[0]===b[k])?b[k]:d;
  return {skin:hex(b.skin)?b.skin:'#D09A6B',kit:hex(b.kit)?b.kit:pcolor(ui.pid),shorts:hex(b.shorts)?b.shorts:'#15202B',shoes:hex(b.shoes)?b.shoes:'#1D2228',hair:hex(b.hair)?b.hair:'#16110D',style:one('style','short'),extra:one('extra','none')};
}
const BUD_NODES=[['hair','Hair colour','t'],['style','Hair','l y1'],['extra','Headwear','r y1'],['kit','Shirt','l y2'],['skin','Skin','r y2'],['shorts','Shorts','l y3'],['shoes','Shoes','r y3']];
function athleteBlock(){
  const c=buddyCfg(),sel=BUD_NODES.some(n=>n[0]===ui.budSel)?ui.budSel:'kit',isCol=typeof c[sel]==='string'&&c[sel][0]==='#';
  let opts=BUD[sel];
  if(isCol&&!opts.some(o=>o[0].toLowerCase()===c[sel].toLowerCase()))opts=[[c[sel],'From your photo']].concat(opts);
  const nameOf=k=>{const o=BUD[k].find(o=>o[0].toLowerCase()===String(c[k]).toLowerCase());return o?o[1]:'Custom';};
  const nodes=BUD_NODES.map(([k,l,cls])=>`<button type="button" class="hnode ${cls}" data-budsel="${k}" aria-pressed="${sel===k}"><small>${l}</small><b>${esc(nameOf(k))}</b></button>`).join('');
  const title=BUD_NODES.find(n=>n[0]===sel)[1];
  const choices=isCol?opts.map(([v,n])=>`<button type="button" class="sw" data-bud="${sel}" data-v="${esc(v)}" style="background:${esc(v)}" aria-label="${esc(n)}" aria-pressed="${c[sel].toLowerCase()===v.toLowerCase()}"></button>`).join('')
    :opts.map(([v,n])=>`<button type="button" class="hpill" data-bud="${sel}" data-v="${v}" aria-pressed="${c[sel]===v}">${n}</button>`).join('');
  const can=caps.sample&&caps.imgMax>0;
  return `<div class="block"><h2>Your athlete</h2><p class="lede">Build them from a photo or by hand. They celebrate every time you save a session or a note.</p>
    <div class="holo">
      <div class="holo-stage${ui.budBusy?' scan':''}">
        <div class="holo-cone" aria-hidden="true"></div><div class="holo-ring2" aria-hidden="true"></div><div class="holo-ring" aria-hidden="true"></div>
        <canvas class="obj3d" data-obj="athlete" data-key="editor" data-speed="0" data-drag="1" role="img" aria-label="Your holographic 3D athlete. Drag to turn."></canvas>
        <div class="holo-lines" aria-hidden="true"></div><div class="holo-sweep" aria-hidden="true"></div>
        ${nodes}
        <p class="holo-hint" role="status">${ui.budBusy?'Scanning your photo…':'Drag to turn'}</p>
      </div>
      <div class="holo-tray">
        <h3>${title}</h3>
        <div class="sws" role="group" aria-label="${title}">${choices}</div>
        <div class="holo-acts">
          ${can?`<label class="hbtn pri filebtn" aria-disabled="${ui.budBusy?'true':'false'}">${ui.budBusy?'Scanning…':'Build from a photo'}<input type="file" id="budPhoto" accept="image/*" aria-label="Upload a full-body photo to build your athlete" ${ui.budBusy?'disabled':''}></label>`:''}
          <button class="hbtn" type="button" id="budCheer">Celebrate</button>
        </div>
        <p class="holo-note">${can?'Upload a full-body photo and your athlete takes on your skin tone, hair, kit colours and headwear. The photo is read once to build the model and isn’t saved.':'Switch on the AI coach to build your athlete from a photo.'}</p>
      </div>
    </div></div>`;
}
async function buildFromPhoto(file){
  if(!file||ui.budBusy)return;
  if(!/^image\//.test(file.type||'')){toast('Choose a photo.');return;}
  if(!(caps.sample&&caps.imgMax>0)){toast('Switch on the AI coach to build from a photo.');return;}
  ui.budBusy=true;render();
  const url=URL.createObjectURL(file);
  try{
    const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('load'));i.src=url;});
    const sc=Math.min(1,1024/Math.max(img.naturalWidth,img.naturalHeight)),cv=document.createElement('canvas');
    cv.width=Math.max(1,Math.round(img.naturalWidth*sc));cv.height=Math.max(1,Math.round(img.naturalHeight*sc));
    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
    const blob=await new Promise(res=>cv.toBlob(res,'image/jpeg',.85));if(!blob)throw new Error('load');
    const r=await caps.sample.json(`This photo is of the app's user. They want a simple cartoon avatar that matches how they look in it. Describe only what is visible; do not identify anyone.
Reply with only JSON: {"person":true or false,"skin":"#RRGGBB","hair":"#RRGGBB","style":"short"|"spiky"|"bun"|"long"|"none","kit":"#RRGGBB","shorts":"#RRGGBB","shoes":"#RRGGBB","extra":"none"|"headband"|"cap"}
"kit" is the main colour of the top, "shorts" the main colour of the bottoms, "style" the closest hair shape ("none" for shaved or bald), "extra" any headwear. Set "person" to false if no person is clearly visible.`,{images:[blob],cache:false});
    if(!r||r.person===false){toast('I couldn’t see a person in that photo. Try a clear full-body shot.');return;}
    const hex=v=>typeof v==='string'&&/^#[0-9a-fA-F]{6}$/.test(v),cur=Object.assign({},store.get(pk('buddy'))||{});delete cur._synced;
    let n=0;['skin','hair','kit','shorts','shoes'].forEach(k=>{if(hex(r[k])){cur[k]=r[k].toUpperCase();n++;}});
    ['style','extra'].forEach(k=>{if(BUD[k].some(o=>o[0]===r[k])){cur[k]=r[k];n++;}});
    if(!n){toast('That photo couldn’t be read. Try another one.');return;}
    store.put(Object.assign(cur,{id:pk('buddy'),kind:'buddy'}));
    toast('Your athlete is built. Adjust anything you like.');setTimeout(cheer,400);
  }catch(e){
    if(e&&e.code==='not_granted')caps.sample=null;
    toast(e&&e.code==='rate_limited'?'You’ve reached today’s AI limit.':e&&e.message==='load'?'That photo couldn’t be opened. Try a JPG or PNG.':'The photo couldn’t be scanned. Try again in a bit.');
  }finally{URL.revokeObjectURL(url);ui.budBusy=false;render();}
}
let cheerT=0;
function cheer(){
  if(!settings().cheer)return;
  Obj3D.celebrate();
  const c=$('#cheer');c.classList.add('on');clearTimeout(cheerT);cheerT=setTimeout(()=>c.classList.remove('on'),3300);
}

/* ----- Settings and help screen ----- */
function viewSettings(){
  const S=settings(),sy=syncInfo(),fbs=store.all('feedback');
  const tog=(key,label,desc,on)=>`<div class="srow"><span><b>${label}</b>${desc?`<small>${desc}</small>`:''}</span><label class="toggle"><input type="checkbox" data-set="${key}" aria-label="${label}" ${on?'checked':''}></label></div>`;
  const seg=(group,opts,cur)=>`<div class="seg" data-group="${group}">${opts.map(([v,l])=>`<button type="button" data-val="${v}" aria-pressed="${cur===v}">${l}</button>`).join('')}</div>`;
  return `<div class="block"><h2>Settings</h2><p class="lede">Preferences apply to every profile on this account.</p></div>
  <section class="sgroup"><h3>Account and data</h3><div class="sheet">
    <p style="margin:0 0 14px">${ui.loginName?`Signed in as <b>${esc(ui.loginName)}</b>. `:''}Your logs are kept in your own account and only you can open them.</p>
    <div class="sync ${sy.c}"><i aria-hidden="true"></i><p><b>${sy.t}</b><br><span class="muted small">${esc(sy.d)}</span></p></div>
    <div class="actions"><button class="btn secondary" type="button" id="syncNow">Sync now</button><button class="btn secondary" type="button" id="backupBtn">${caps.dl?'Download backup':'Copy backup'}</button><label class="btn secondary filebtn">Restore backup<input type="file" id="restoreFile" accept=".json,application/json" aria-label="Restore from a backup file"></label></div>
    <div class="actions" style="margin-top:12px"><button class="btn ghost" type="button" id="setProfiles">Manage profiles</button><button class="btn ghost" type="button" id="signOut">Sign out</button><button class="btn ghost" type="button" id="delAccount">Delete account</button></div>
    ${ui.delAcct?`<div class="field" style="margin-top:12px"><label class="label" for="delPw">Type your password to delete your account and all its logs for good</label><input type="password" id="delPw" autocomplete="current-password"><div class="actions"><button class="btn danger" type="button" id="delGo">Delete everything</button><button class="btn secondary" type="button" id="delNo">Keep my account</button></div></div>`:''}
  </div></section>
  <section class="sgroup"><h3>Goals</h3><div class="sheet">
    <div class="srow"><span><b>Weekly session goal</b><small>${S.goal?'Your Home ring fills against this.':'Automatic: based on how often your sport profiles say you play.'}</small></span>
      <div class="goalctl"><button type="button" data-goal="-1" aria-label="Lower weekly goal">−</button><output aria-live="polite">${S.goal||'Auto'}</output><button type="button" data-goal="1" aria-label="Raise weekly goal">+</button></div></div>
  </div></section>
  <section class="sgroup"><h3>Units</h3><div class="sheet">
    <div class="srow"><span><b>Weights</b><small>Used for gym top sets and records.</small></span>${seg('setunits',[['kg','Kilograms'],['lb','Pounds']],S.units)}</div>
  </div></section>
  <section class="sgroup"><h3>Look and feel</h3><div class="sheet">
    <div class="srow" style="flex-wrap:wrap"><span><b>Appearance</b><small>System follows your device.</small></span>${seg('settheme',[['system','System'],['light','Light'],['dark','Dark']],S.theme)}</div>
    ${tog('fx3d','3D models','Sport objects and your athlete.',S.fx3d)}
    ${tog('cheer','Celebrations','Your athlete cheers when you save a log.',S.cheer)}
    ${tog('haptics','Vibration','Light taps on Android phones.',S.haptics)}
    ${tog('readAloud','Read questions aloud','When voice is available in your browser.',ui.readAloud)}
  </div></section>
  <section class="sgroup" id="remGroup"><h3>Reminders</h3><div class="sheet">
    ${tog('rem.on','Reminders','Shown in the bell when you open Debrief.',S.rem.on)}
    ${S.rem.on?tog('rem.rewards','Reward deadlines','In the last 7 days before a milestone date.',S.rem.rewards)+tog('rem.streak','Streak and weekly goal','From Thursday, if the week is at risk.',S.rem.streak)+tog('rem.drills','Drills waiting','When a drill sits untouched for 5 days.',S.rem.drills)+tog('rem.usual','Your usual days','In the evening on days you normally play.',S.rem.usual):''}
    <p class="muted small" style="margin:12px 0 0">Debrief can’t send notifications while it’s closed. Each reminder shows once, and dismissing it clears it.</p>
  </div></section>
  <section class="sgroup"><h3>Help</h3><div class="sheet faq">
    <details><summary>How do I log a session?</summary><p>Tap the round Debrief button, pick the sport, fill in the result and your rating, then answer the questions by voice or typing. Save the report at the end.</p></details>
    <details><summary>Can I log a day I missed?</summary><p>Yes. Tap that day in the calendar on Home, then choose the sport. The session is saved on that date.</p></details>
    <details><summary>Does it work without a connection?</summary><p>Yes, once you’ve opened it online at least once. New logs save on your device and sync when you reconnect. Voice input and the AI coach need a connection.</p></details>
    <details><summary>Who can see my data?</summary><p>Only you. Each account has its own private logs. The leaderboard shows a profile name and session counts, and only for profiles you add to it.</p></details>
    <details><summary>How do profiles and logins work?</summary><p>Tap your avatar to add or switch profiles on this account. Anyone you share Debrief with creates their own account and gets their own separate data.</p></details>
    <details><summary>How do rewards work?</summary><p>In Rewards, pick an activity, a number of sessions, a date and a reward. Sessions logged from that day count. When you hit the target, claim it.</p></details>
    <details><summary>How do I change my athlete?</summary><p>Open your profile from the avatar, then scroll to Your athlete. Tap Build from a photo and upload a full-body shot, or tap any floating option to change it by hand. Drag to turn them around.</p></details>
  </div></section>
  <section class="sgroup"><h3>Feedback</h3><div class="sheet">
    <p class="muted small" style="margin:0 0 12px">Note what you’d change. Feedback is saved in your account. Copy all lets you paste it into a message.</p>
    <div class="field">${seg('fbtype',[['Idea','Idea'],['Problem','Problem'],['Other','Other']],ui.fb.type)}</div>
    <div class="field"><label class="label" for="fbText">Your feedback</label><textarea id="fbText" maxlength="1000" placeholder="What should change?">${esc(ui.fb.text)}</textarea></div>
    <div class="actions" style="margin-top:0"><button class="btn" type="button" id="fbSave">Save feedback</button>${fbs.length?'<button class="btn secondary" type="button" id="fbCopy">Copy all</button>':''}</div>
    ${fbs.length?`<div style="margin-top:14px">${fbs.map(f=>`<div class="srow"><span><b>${esc(f.text)}</b><small>${esc(f.type)}, ${fmtDate(f.at)}</small></span><button class="btn danger" type="button" data-delfb="${esc(f.id)}">Remove</button></div>`).join('')}</div>`:''}
  </div></section>`;
}

/* ----- Radar ----- */
function radar(sport,main,cmp,labels){
  main=main||{};
  const skills=Array.isArray(sport)?sport:SPORTS[sport].skills,n=skills.length,W=400,H=300,cx=200,cy=150,R=90;
  const a=i=>-Math.PI/2+i*2*Math.PI/n;
  const P=(i,r)=>[(cx+Math.cos(a(i))*r).toFixed(1),(cy+Math.sin(a(i))*r).toFixed(1)];
  const ringPts=r=>skills.map((_,i)=>P(i,r).join(',')).join(' ');
  const val=(o,sk)=>typeof o[sk]==='number'&&o[sk]>0?o[sk]:0;
  const shape=(o,cls)=>`<polygon class="${cls}" points="${skills.map((sk,i)=>P(i,R*val(o,sk)/5).join(',')).join(' ')}"/>`;
  const showCmp=hasAny(cmp);
  let g='';
  for(let k=1;k<=5;k++)g+=`<polygon class="ring${k===5?' outer':''}" points="${ringPts(R*k/5)}"/>`;
  skills.forEach((_,i)=>{const [x,y]=P(i,R);g+=`<line class="axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`;});
  if(showCmp)g+=shape(cmp,'r-cmp');
  if(hasAny(main))g+=shape(main,'r-main');
  skills.forEach((sk,i)=>{const v=val(main,sk);if(v){const [x,y]=P(i,R*v/5);g+=`<circle cx="${x}" cy="${y}" r="3.5"/>`;}});
  skills.forEach((sk,i)=>{
    const c=Math.cos(a(i)),s=Math.sin(a(i)),[x,y]=P(i,R+14);
    const anchor=c>0.3?'start':c<-0.3?'end':'middle',dy=s>0.3?'0.9em':s<-0.3?'-0.2em':'0.35em';
    g+=`<text x="${x}" y="${y}" dy="${dy}" text-anchor="${anchor}" class="${val(main,sk)?'':'off'}">${esc(sk)}</text>`;
  });
  const desc=skills.map(sk=>`${sk} ${val(main,sk)?val(main,sk).toFixed(1):'not rated'}`).join(', ');
  const legend=labels?`<div class="legend"><span><i></i>${esc(labels[0])}</span>${showCmp?`<span><i class="cmp"></i>${esc(labels[1])}</span>`:''}</div>`:'';
  return `<svg class="radar" viewBox="0 0 ${W} ${H}" role="img" aria-label="Skill radar out of 5: ${esc(desc)}">${g}</svg>${legend}`;
}

/* ----- Notes ----- */
function viewNotes(){
  const S=SPORTS[ui.sport],n=ui.note,notes=store.all('note',ui.sport);
  const counts={open:0,working:0,done:0};notes.forEach(x=>counts[x.status||'open']++);
  if(!notes.some(x=>(x.status||'open')===ui.noteFilter)&&notes.length){ui.noteFilter=counts.working?'working':counts.open?'open':'done';}
  const shown=notes.filter(x=>(x.status||'open')===ui.noteFilter);
  return `
  <div class="block">
    <h2>Notes</h2>
    <p class="lede">Anything you’ve noticed about your ${esc(S.name.toLowerCase())}, no match needed. Open notes come up in your next debrief.</p>
    <div class="sheet">
      <div class="field"><div class="seg" data-group="nsource">
        <button type="button" data-val="me" aria-pressed="${n.source==='me'}">My own note</button>
        <button type="button" data-val="feedback" aria-pressed="${n.source==='feedback'}">Feedback from someone</button></div></div>
      ${n.source==='feedback'?`<div class="field"><label class="label" for="nFrom">Who said it?</label><input type="text" id="nFrom" value="${esc(n.from)}" placeholder="Coach, a stronger teammate…"></div>`:''}
      <div class="field">${composeField('nText',n.text,n.source==='feedback'?'What did they tell you?':'e.g. My weaker foot needs work on long passes')}</div>
      <div class="field"><span class="label">Skill <span class="opt">(optional${caps.sample?'. Leave it and I’ll pick one':''})</span></span>
        <div class="seg" data-group="nskill">${S.skills.map(sk=>`<button type="button" class="chip" data-val="${esc(sk)}" aria-pressed="${n.skill===sk}">${esc(sk)}</button>`).join('')}</div></div>
      <div class="actions" style="margin-top:4px"><button class="btn" type="button" id="saveNote">Save note</button></div>
    </div>
  </div>
  <div class="block">
    ${notes.length?`<div class="filters" role="group" aria-label="Filter notes">${[['open','Open'],['working','Working on'],['done','Done']].map(([v,l])=>`<button type="button" class="chip" data-nfilter="${v}" aria-pressed="${ui.noteFilter===v}">${l}<span class="n">${counts[v]}</span></button>`).join('')}</div>
      <div>${shown.length?shown.map(noteRow).join(''):`<p class="muted" style="padding:16px 0">Nothing here.</p>`}</div>`
    :`<div class="empty"><h3>No notes yet</h3><p style="margin:0">Try something you spotted at training, or a tip someone gave you.</p></div>`}
  </div>`;
}
function noteRow(x){
  const src=x.source==='feedback'?`<span class="src">From ${esc(x.from||'another player')}</span>`:x.source==='video'?'<span class="src">Video review</span>':x.source==='plan'?'<span class="src">Drill</span>':'<span class="src me">My note</span>';
  return `<div class="note"><p>${x.title?`<b>${esc(x.title)}</b><br>`:''}${esc(x.text)}</p><div class="nmeta">${src}${x.skill?`<span class="pill">${esc(x.skill)}</span>`:''}<span>${fmtDate(x.at)}</span>
    <select data-status="${x.id}" aria-label="Status">${[['open','Open'],['working','Working on'],['done','Done']].map(([v,l])=>`<option value="${v}" ${(x.status||'open')===v?'selected':''}>${l}</option>`).join('')}</select>
    <button class="btn danger" type="button" data-delnote="${x.id}">Delete</button></div></div>`;
}

/* ----- Trends ----- */
function spark(vals,max){
  const w=110,h=30,n=vals.length;
  if(!vals.some(v=>v!=null))return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><line x1="0" y1="${h/2}" x2="${w}" y2="${h/2}"/></svg>`;
  const step=n>1?(w-8)/(n-1):0,y=v=>h-4-(max?v/max:0)*(h-8);
  let d='',pen=false,dots='';
  vals.forEach((v,i)=>{if(v==null){pen=false;return;}const X=4+i*step,Y=y(v);d+=(pen?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1)+' ';pen=true;dots+=`<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="2.6"/>`;});
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true" preserveAspectRatio="none"><path d="${d}"/>${dots}</svg>`;
}
function deltaCell(d){
  if(d==null)return '<span class="delta flat">–</span>';
  if(Math.abs(d)<0.25)return '<span class="delta flat">Steady</span>';
  return `<span class="delta ${d>0?'up':'down'}">${d>0?'▲':'▼'} ${Math.abs(d).toFixed(1)}</span>`;
}
function crossBlock(){
  const all=allSessions();if(!all.length)return '';
  const m30=all.filter(m=>m.at>Date.now()-30*864e5),at=athleticTrends(),rated=at.filter(x=>x.count>0);
  return `<div class="block">
    <h2>All your sports</h2>
    <div class="load">${SPORT_KEYS.map(k=>`<span><span class="sdot" style="background:${SPORT_DOT[k]}"></span><b>${m30.filter(m=>m.sport===k).length}</b>${esc(SPORTS[k].name.toLowerCase())}</span>`).join('')}<span class="muted">in the last 30 days</span></div>
    ${rated.length?`<div class="sheet"><h3>Athletic qualities</h3><p class="muted small">Rated from every sport and gym debrief, so shared strengths and weak spots show up in one place.</p>
      ${radar(ATHLETIC,Object.fromEntries(at.map(x=>[x.q,x.avg])),null,null)}
      <table class="table" style="margin-top:12px"><thead><tr><th>Quality</th><th>Came up low in</th><th class="num">Avg</th></tr></thead><tbody>
      ${[...rated].sort((a,b)=>a.avg-b.avg).map(x=>`<tr><td class="skill">${esc(x.q)}</td><td class="small">${Object.keys(x.low).length?Object.entries(x.low).map(([k,v])=>`<span class="sdot" style="background:${SPORT_DOT[k]}"></span>${esc(SPORTS[k].name)} ${v}×`).join(', '):'<span class="muted">Nowhere</span>'}</td><td class="num avg">${x.avg.toFixed(1)}</td></tr>`).join('')}</tbody></table></div>`
    :'<p class="muted small">Athletic qualities like jumping, speed and strength will chart here once your debriefs mention them.</p>'}
  </div>`;
}
const ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
function sportCard(k){
  const S=SPORTS[k],ms=sessions(k),p=profile(k),f=focusAreas(k),ov=overallFor(k,p),m30=ms.filter(m=>m.at>Date.now()-30*864e5).length,last=ms[0];
  const lastTxt=last?`<span>${esc((w=>w.charAt(0).toUpperCase()+w.slice(1))(dayWord(sessionKey(last)).replace(/^on /,'')))}:</span> ${esc(trunc((last.report&&last.report.headline)||'Session logged',70))}`:`<span>No sessions yet.</span>`;
  return `<button type="button" class="scard" data-enter="${k}" style="--sc:${SPORT_DOT[k]}">
    <canvas class="obj3d" data-obj="${k}" data-key="card-${k}" aria-hidden="true"></canvas>
    <div class="sc-top"><span class="sc-name">${esc(S.name)}</span>${ov!=null?`<span class="sc-ovl"><b>${ov}</b>overall</span>`:''}</div>
    <div class="sc-row"><span><b>${m30}</b>last 30 days</span><span><b>${ms.length}</b>total</span><span style="min-width:0"><b style="font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f[0]?esc(f[0].skill):'–'}</b>working on</span></div>
    <div class="sc-last">${lastTxt}</div>
    <span class="sc-open">Open ${esc(S.name.toLowerCase())}${ARROW}</span>
  </button>`;
}
function loadChart(){
  const byDay={};allSessions().forEach(m=>{(byDay[sessionKey(m)]=byDay[sessionKey(m)]||[]).push(m);});
  const now=new Date(),t=todayKey();let cols='';
  for(let i=13;i>=0;i--){
    const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i),k=dkey(d),list=(byDay[k]||[]).slice(0,5);
    cols+=`<div class="lc${k===t?' today':''}" title="${esc(d.toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'short'}))}: ${list.length?list.map(m=>SPORTS[m.sport].name).join(', '):'rest day'}"><div class="lc-bar">${list.length?list.map(m=>`<i style="background:${SPORT_DOT[m.sport]}"></i>`).join(''):'<i class="zero"></i>'}</div><span>${esc(d.toLocaleDateString(undefined,{weekday:'narrow'}))}</span></div>`;
  }
  return `<div class="lchart" role="img" aria-label="Sessions per day over the last 14 days">${cols}</div><div class="legend2">${SPORT_KEYS.map(k=>`<span><span class="sdot" style="background:${SPORT_DOT[k]}"></span>${esc(SPORTS[k].name)}</span>`).join('')}</div>`;
}
function viewHome(){
  const all=allSessions(),dayList=all.filter(m=>sessionKey(m)===ui.date),future=ui.date>todayKey();
  const dayTitle=fromKey(ui.date).toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'});
  const links=linkedInsights(),drills=SPORT_KEYS.flatMap(k=>store.all('note',k).filter(n=>n.status==='working').slice(0,3));
  const at=athleticTrends(),rated=at.filter(x=>x.count>0),recent=all.slice(0,6);
  return `
  <section class="day" aria-label="Selected day">
    <div class="day-head"><h2>${ui.date===todayKey()?'Today':esc(dayTitle)}</h2><span class="muted">${dayList.length?`${dayList.length} session${dayList.length>1?'s':''} logged`:'Nothing logged yet'}</span></div>
    ${dayList.length?`<div class="day-sessions">${dayList.map(sessionRow).join('')}</div>`:''}
    ${future?'<p class="muted">This day hasn’t happened yet. Pick today or an earlier day to debrief.</p>':`<span class="label">${dayList.length?'Add another':'What did you do'} ${esc(dayWord(ui.date))}?</span>
    <div class="sportpick" role="group" aria-label="Choose the sport to debrief">${SPORT_KEYS.map(k=>{const c=dayList.filter(m=>m.sport===k).length;return `<button type="button" data-pick="${k}"><span class="spk" style="--c:${SPORT_DOT[k]}"><i></i></span><span class="spk-t"><b>${esc(SPORTS[k].name)}</b><small>${c?`${c} logged`:'Debrief'}</small></span></button>`;}).join('')}</div>`}
  </section>

  <div class="block"><h2>Your sports</h2><p class="lede">Tap a sport to go into its debriefs, notes, trends and video.</p><div class="scards">${SPORT_KEYS.map(sportCard).join('')}</div></div>

  <div class="block"><div class="sheet"><h3>Last 14 days</h3><p class="muted small">Every session across your sports, so you can see your load at a glance.</p>${loadChart()}</div></div>

  ${links.length?`<div class="block"><section class="coach" style="margin:0"><div class="coach-top"><div><h3>Across your sports</h3><p>Patterns that show up in more than one sport.</p></div></div><div class="coach-sec"><ul class="marks plain" style="margin:0">${links.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></section></div>`:''}

  <div class="block"><div class="sheet"><h3>Athletic qualities</h3>
    ${rated.length?`<p class="muted small">Rated from every sport and gym debrief, on one shared scale.</p>
    ${radar(ATHLETIC,Object.fromEntries(at.map(x=>[x.q,x.avg])),null,null)}
    <table class="table" style="margin-top:12px"><thead><tr><th>Quality</th><th>Came up low in</th><th class="num">Avg</th></tr></thead><tbody>
    ${[...rated].sort((a,b)=>a.avg-b.avg).map(x=>`<tr><td class="skill">${esc(x.q)}</td><td class="small">${Object.keys(x.low).length?Object.entries(x.low).map(([k,v])=>`<span class="sdot" style="background:${SPORT_DOT[k]}"></span>${esc(SPORTS[k].name)} ${v}×`).join(', '):'<span class="muted">Nowhere</span>'}</td><td class="num avg">${x.avg.toFixed(1)}</td></tr>`).join('')}</tbody></table>`
    :'<p class="muted small" style="margin:0">Jumping, speed, agility, strength, endurance, mobility and balance will chart here once your debriefs mention them.</p>'}
  </div></div>

  ${drills.length?`<div class="block"><div class="sheet"><h3>Drills you’re working on</h3>${drills.map(n=>`<div class="drill"><input type="checkbox" id="dr_${n.id}" data-drill="${n.id}"><label for="dr_${n.id}"><b><span class="sdot" style="background:${SPORT_DOT[n.sport]}"></span>${esc(n.title||trunc(n.text,70))}</b><small>${esc(SPORTS[n.sport].name)}${n.title?`. ${esc(n.text)}`:''}</small></label></div>`).join('')}</div></div>`:''}

  ${caps.sample&&all.length?`<div class="block"><div class="sheet"><h3>Coach’s overall read</h3>
    ${ui.osum.text?`<div class="out" id="osumOut">${mdLite(ui.osum.text)}</div>`:'<p class="muted small" id="osumOut">How your sports fit together, what links them, and how to balance the next two weeks.</p>'}
    <div class="actions" style="margin-top:16px"><button class="btn ${ui.osum.text?'secondary':''}" type="button" id="getOverall" ${ui.osum.busy?'disabled':''}>${ui.osum.busy?'Writing…':(ui.osum.text?'Write a fresh read':'Get my overall read')}</button></div></div></div>`:''}

  ${recent.length?`<div class="block"><h3>Recent sessions</h3>${recent.map(sessionRow).join('')}</div>`:''}`;
}
async function getOverall(){
  if(!caps.sample||ui.osum.busy)return;
  ui.osum={text:'',busy:true};render();
  const me=meProfile();
  const prof=SPORT_KEYS.map(k=>{const p=profile(k);return `${SPORTS[k].name}: ${p.position||'no profile'}${p.level?', '+p.level:''}${p.goals?`. Goals: ${trunc(p.goals,150)}`:''}\n  Skill trends: ${trendText(k).replace(/\n/g,'; ')}`;}).join('\n');
  try{
    await caps.sample(`You are a multi-sport coach for one amateur athlete who plays football, badminton and volleyball and trains in the gym.

${me.name?`Name: ${me.name}\n`:''}${me.age?`Age: ${me.age}\n`:''}${me.fitness?`General fitness: ${me.fitness}\n`:''}${me.limits?`Injuries or limits: ${me.limits}\n`:''}
Sport profiles and skill trends:
${prof}
${crossContext(null)}

Write under 200 words in 3 short paragraphs: how their overall athletic picture looks across the sports, the one or two patterns that span sports (with counts), and a plan for the next two weeks that balances load across the sports and the gym. Match the coaching tone they asked for in any profile, if set. Plain text, no headings or lists.`,{cache:false,onText:({text})=>{ui.osum.text=text;const o=$('#osumOut');if(o&&ui.home)o.outerHTML=`<div class="out" id="osumOut">${mdLite(text)}</div>`;}});
  }catch(e){
    if(!ui.osum.text)toast(e&&e.code==='rate_limited'?'You’ve reached today’s AI limit.':'The overall read couldn’t be written. Try again in a bit.');
    if(e&&e.code==='not_granted')caps.sample=null;
  }
  ui.osum.busy=false;render();
}
function viewTrends(){
  const sport=ui.sport,S=SPORTS[sport],ms=sessions(sport);
  if(!ms.length)return `<div class="block"><h2>${esc(S.name)} trends</h2><div class="empty"><h3>Nothing to chart yet</h3><p>Your strengths and weak spots show up here after your first debrief.</p><button class="btn" type="button" data-goto="debrief">${MIC_SVG}Start a debrief</button></div></div>`;
  const t=trends(sport),f=focusAreas(sport),s=strengths(sport),last10=ms.slice(0,10).reverse(),n=Math.min(ms.length,10);
  let line='';
  if(f.length&&s.length)line=`Work on ${listJoin(f.slice(0,2).map(x=>x.skill.toLowerCase()))}. ${s[0].skill} is your strongest skill.`;
  else if(f.length)line=`Work on ${listJoin(f.slice(0,2).map(x=>x.skill.toLowerCase()))}.${f[0].count===1?' It’s one session so far, so it could be an off day.':''}`;
  else if(s.length)line=`Nothing is consistently low. ${s[0].skill} is your strongest skill.`;
  else line='Keep logging. Patterns need a few sessions to show.';
  const ranked=[...t].sort((a,b)=>(a.avg==null)-(b.avg==null)||(b.avg||0)-(a.avg||0));
  const statRows=S.stats.map(x=>{
    const vals=last10.map(m=>{const v=m.setup&&m.setup.stats&&m.setup.stats[x.key];return v===''||v==null?null:sv(x,Number(v));});
    const nums=vals.filter(v=>v!=null&&!isNaN(v));if(!nums.length)return '';
    const avg=nums.reduce((a,b)=>a+b,0)/nums.length;
    return `<tr><td class="skill">${esc(sl(x))}</td><td class="spark-cell">${spark(vals,Math.max(...nums,1))}</td><td class="num avg">${avg.toFixed(1)}</td></tr>`;
  }).join('');
  let rank=0;
  return `
  <div class="block">
    <h2>${esc(S.name)} trends</h2>
    <p class="lede" style="margin-bottom:10px">Your last ${n} ${esc(S.name.toLowerCase())} session${n>1?'s':''}.</p>
    <p class="summary-line">${esc(line)}</p>
    <div class="sheet">
      ${radar(sport,Object.fromEntries(t.map(x=>[x.skill,x.avg])),ms.length>1?(ms[0].report&&ms[0].report.skillRatings)||{}:null,['Average','Latest session'])}
    </div>
  </div>
  <div class="block">
    <h3>Skill table</h3>
    <p class="muted small">Ranked by average rating out of 5. The change compares your latest sessions with the ones before.</p>
    <table class="table">
      <thead><tr><th class="rank"><span class="sr">Rank</span></th><th>Skill</th><th class="spark-cell">Form</th><th class="num">Avg</th><th class="num">Change</th></tr></thead>
      <tbody>${ranked.map(x=>{const r=x.avg!=null?++rank:'';return `<tr class="${x.avg==null?'unrated':''}"><td class="rank">${r}</td><td class="skill">${esc(x.skill)}</td><td class="spark-cell">${spark(x.vals,5)}</td><td class="num avg">${x.avg!=null?x.avg.toFixed(1):'–'}</td><td class="num">${deltaCell(x.delta)}</td></tr>`;}).join('')}</tbody>
    </table>
  </div>
  ${statRows?`<div class="block"><h3>Numbers</h3><table class="table"><thead><tr><th>Stat</th><th class="spark-cell">Form</th><th class="num">Avg</th></tr></thead><tbody>${statRows}</tbody></table></div>`:''}
  ${caps.sample?`<div class="block"><div class="sheet"><h3>Coach’s summary</h3>
    ${ui.summary.text?`<div class="out">${mdLite(ui.summary.text)}</div>`:'<p class="muted small">A plain-language read of where your game is heading, from your sessions and notes.</p>'}
    <div class="actions" style="margin-top:16px"><button class="btn ${ui.summary.text?'secondary':''}" type="button" id="getSummary" ${ui.summary.busy?'disabled':''}>${ui.summary.busy?'Writing…':(ui.summary.text?'Write a fresh summary':'Write my summary')}</button></div></div></div>`:''}
  <div class="block">
    <h3>Session log</h3>
    ${ms.map(sessionRow).join('')}
  </div>`;
}
function sessionRow(m){
  const r=m.report||{},s=m.setup||{},L=RESULT_LETTER[s.result]||(m.sport==='gym'?'✓':'–');
  const list=(t,a,cls)=>a&&a.length?`<h3>${t}</h3><ul class="marks ${cls||''}">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
  const rat=r.skillRatings?Object.entries(r.skillRatings):[];
  const topSk=rat.length?rat.sort((a,b)=>b[1]-a[1])[0]:null;
  return `<details class="session" style="--c:${SPORT_DOT[m.sport]}"><summary><span class="s-ico" aria-hidden="true">${SPORT_ICON[m.sport]}</span><span style="min-width:0"><span class="s-title">${esc(trunc(r.headline||'Session logged',80))}</span><span class="s-sub"><span class="sdot" style="background:${SPORT_DOT[m.sport]}"></span>${esc(SPORTS[m.sport].name)}, ${esc((s.type||'session').toLowerCase())}, ${esc(fromKey(sessionKey(m)).toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'}))}</span></span><span class="s-rate">${s.rating}<small>/10</small></span><span class="s-strip"><span>Result<b class="${L}">${esc(s.result||(m.sport==='gym'?'Done':'None'))}</b></span><span>Type<b>${esc(s.type||'Session')}</b></span><span>Top skill<b>${topSk?`${esc(topSk[0])} ${topSk[1]}/5`:'–'}</b></span></span></summary>
    <div class="sbody">
      ${r.nextFocus?`<div class="focusbox"><h3>Focus set</h3><p>${esc(r.nextFocus)}</p></div>`:''}
      ${list('What went well',r.wentWell)}${list('What to work on',r.toWorkOn,'minus')}${list('Across your sessions',r.patterns,'plain')}${list('Linked to your other sports',r.crossSport,'plain')}
      ${r.athleticRatings&&Object.keys(r.athleticRatings).length?`<p class="small muted">Athletic: ${Object.entries(r.athleticRatings).map(([a,v])=>`${esc(a)} ${v}/5`).join(', ')}</p>`:''}
      ${rat.length?`<h3>Ratings</h3>${radar(m.sport,r.skillRatings,null,null)}`:''}
      ${m.qa&&m.qa.length?`<h3 style="margin-top:16px">What you said</h3><dl class="qa">${m.qa.map(x=>`<dt>${esc(x.q)}</dt><dd>${esc(x.a||'Skipped')}</dd>`).join('')}</dl>`:''}
      <div class="actions" style="margin-top:8px"><button class="btn secondary" type="button" data-share="${esc(m.id)}">Share</button><button class="btn danger" type="button" data-delsession="${esc(m.id)}">Delete session</button></div>
    </div></details>`;
}

/* ----- Video ----- */
function viewVideo(){
  const S=SPORTS[ui.sport],v=ui.video,can=caps.sample&&caps.imgMax>0,nf=Math.min(6,caps.imgMax||6);
  return `
  <div class="block">
    <h2>Video review</h2>
    <p class="lede">Pick a short clip of one skill. I’ll take ${nf} still frames from it and give you technique feedback. It sees snapshots, not full motion.</p>
    ${can?`<div class="sheet">
      <label class="drop" for="vFile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg><b>${v.file?esc(trunc(v.file.name,40)):'Choose a clip'}</b><span class="muted small">${v.file?'Tap to choose a different one':'MP4 or MOV, under a minute'}</span><input type="file" id="vFile" accept="video/*"></label>
      ${v.url?`<video class="preview" src="${v.url}" controls playsinline muted></video>`:''}
      <div class="field" style="margin-top:20px"><label class="label" for="vFocus">What should I look at?</label><select id="vFocus"><option>General</option>${S.skills.map(sk=>`<option ${v.focus===sk?'selected':''}>${esc(sk)}</option>`).join('')}</select></div>
      <div class="field"><label class="label" for="vQ">Anything specific? <span class="opt">(optional)</span></label><input type="text" id="vQ" value="${esc(v.question)}" placeholder="Is my racket arm too low on the smash?"></div>
      <div class="actions" style="margin-top:4px"><button class="btn" type="button" id="analyse" ${(!v.file||v.busy)?'disabled':''}>${v.busy?'Looking…':'Analyse clip'}</button></div>
      ${v.error?`<p class="small" style="color:var(--danger);margin:12px 0 0">${esc(v.error)}</p>`:''}
    </div>`:`<div class="empty"><h3>Video review needs the AI coach</h3><p style="margin:0">${caps.sample?'Image analysis isn’t switched on.':'Switch on the AI coach to use it.'}</p></div>`}
  </div>
  ${v.frames.length?`<div class="block"><div class="sheet"><div class="frames">${v.frames.map(fr=>`<img src="${fr.url}" alt="Frame at ${fr.t.toFixed(1)} seconds">`).join('')}</div>
    <div class="out">${v.out?mdLite(v.out):'<div class="thinking"><span class="spinner"></span><span>Studying the frames…</span></div>'}</div>
    ${v.out&&!v.busy?'<div class="actions"><button class="btn secondary" type="button" id="saveVideoNote">Save as a note</button></div>':''}</div></div>`:''}
  <div class="block">
    <h3>Filming ${esc(S.name.toLowerCase())}</h3>
    <ul class="tips">${S.camera.map(([t,d])=>`<li><b>${esc(t)}</b><span class="muted">${esc(d)}</span></li>`).join('')}</ul>
  </div>`;
}

/* ================= Debrief flow ================= */
function localQuestions(sport,setup){
  const f=focusAreas(sport),p=profile(sport),notes=store.all('note',sport).filter(n=>n.status!=='done'),last=sessions(sport)[0];
  const q=[sport==='gym'?'How did the session feel overall, and what stood out?':`How did the ${setup.type.toLowerCase()} feel overall, and what moment stood out?`];
  if(f[0])q.push(`${f[0].skill} has averaged ${f[0].avg.toFixed(1)} out of 5 lately. How was it today: an off day, or the same pattern?`);
  else if(last&&last.report&&last.report.followUps&&last.report.followUps[0])q.push(`Last time I said I’d check in on this: ${last.report.followUps[0]} How did it go?`);
  if(notes[0])q.push(`You noted: “${trunc(notes[0].text,80)}”. Did that come up today?`);
  q.push(SPORTS[sport].statQ);
  q.push(sport==='gym'?'Did anything feel off, tight or sore, especially with your other sports this week?':p.position?`As a ${p.position.toLowerCase()}, what part of your role went best, and what went worst?`:'What part of your game went best, and what went worst?');
  q.push('If you replayed it tomorrow, what’s the one thing you’d do differently?');
  return q.slice(0,5);
}
async function startDebrief(){
  const d=ui.d,sport=ui.sport;d.notice='';d.date=ui.date;
  if(caps.sample){
    d.step='thinking';d.thinkingTitle='Getting your questions ready';d.thinkingMsg='Reading your recent sessions…';render();toMain();
    d.ctl=new AbortController();
    const prompt=`You are a sports coach running a short spoken debrief with an amateur player right after a session.

${contextFor(sport)}

${todayText(sport,d.setup)}

Write 5 questions to ask, in order. Rules:
- Conversational, second person, at most 25 words each, one thing per question. They will be read aloud and answered by voice.
- Fit the questions to their position, format and playing style, and match the coaching tone they asked for, if set.
- Start broad (how it felt, the key moment), then get specific to their position or format.
- If they have history, at least one question must name a pattern with its count (e.g. "Passing was off in 4 of your last 6 games. Was today the same, or did something change?") so you can tell an off day from a real pattern. With no history, ask what they most want to track.
- If there are open notes or outside feedback, ask about at least one of them.
- If something from their other sports or gym connects to today (a weakness that showed up elsewhere, or heavy load the day before), ask about it once.
- Include one question that gets a rough number relevant to ${SPORTS[sport].name.toLowerCase()} (e.g. smashes that won the point, misplaced passes, missed serves).
Reply with only JSON: {"questions": ["...", "..."]}`;
    try{
      const res=await caps.sample.json(prompt,{signal:d.ctl.signal,cache:false});
      const qs=(res&&Array.isArray(res.questions)?res.questions:[]).map(x=>String(x).trim()).filter(Boolean).slice(0,6);
      if(qs.length<2)throw {code:'bad_output'};
      d.questions=qs;d.aiUsed=true;
    }catch(e){
      if(e&&e.code==='cancelled'){d.step='setup';render();return;}
      d.questions=localQuestions(sport,d.setup);d.notice=errCopy(e);d.aiUsed=false;
      if(e&&e.code==='not_granted')caps.sample=null;
    }
  } else {d.questions=localQuestions(sport,d.setup);d.aiUsed=false;}
  d.answers=new Array(d.questions.length).fill('');d.isFollow=new Array(d.questions.length).fill(false);d.follows=0;d.checkedQ={};d.i=0;d.step='asking';render();
  toMain();
  speakText(d.questions[0]);
}
async function nextQuestion(dir){
  await stopListening();
  const d=ui.d,el=$('#ans');if(el)d.answers[d.i]=el.value.trim();
  if(caps.tts)caps.tts.stop().catch(()=>{});
  if(dir<0){d.i=Math.max(0,d.i-1);ui.navDir='right';render();return;}
  const curQ=d.questions[d.i];
  if(caps.sample&&d.aiUsed&&(d.follows||0)<2&&!(d.isFollow&&d.isFollow[d.i])&&!(d.checkedQ&&d.checkedQ[curQ])&&(d.answers[d.i]||'').length>=12){
    d.checkedQ=d.checkedQ||{};d.checkedQ[curQ]=true;
    const nb=$('#nextQ');if(nb){nb.disabled=true;nb.textContent='One moment…';}
    const fu=await followUp(d);
    if(ui.d!==d||d.step!=='asking')return;
    if(fu){d.questions.splice(d.i+1,0,fu);d.answers.splice(d.i+1,0,'');d.isFollow=d.isFollow||[];d.isFollow.splice(d.i+1,0,true);d.follows=(d.follows||0)+1;}
  }
  if(d.i<d.questions.length-1){d.i++;ui.navDir='left';render();speakText(d.questions[d.i]);return;}
  await writeReport();
}
function cleanReport(raw,sport){
  const S=SPORTS[sport],arr=a=>Array.isArray(a)?a.map(x=>String(x).trim()).filter(Boolean).slice(0,6):[];
  const ratings={};
  if(raw&&raw.skillRatings&&typeof raw.skillRatings==='object'){
    Object.entries(raw.skillRatings).forEach(([k,v])=>{const sk=S.skills.find(s=>s.toLowerCase()===String(k).toLowerCase());const n=Math.round(Number(v));if(sk&&n>=1&&n<=5)ratings[sk]=n;});
  }
  const stats={};
  if(raw&&raw.stats&&typeof raw.stats==='object')Object.entries(raw.stats).slice(0,8).forEach(([k,v])=>{if(v!==''&&v!=null)stats[trunc(k,40)]=typeof v==='number'?v:trunc(String(v),20);});
  const aratings={};
  if(raw&&raw.athleticRatings&&typeof raw.athleticRatings==='object')Object.entries(raw.athleticRatings).forEach(([k,v])=>{const q=ATHLETIC.find(a=>a.toLowerCase()===String(k).toLowerCase());const n=Math.round(Number(v));if(q&&n>=1&&n<=5)aratings[q]=n;});
  return {athleticRatings:aratings,crossSport:arr(raw&&raw.crossSport).slice(0,2),headline:trunc(String((raw&&raw.headline)||'Session logged'),140),wentWell:arr(raw&&raw.wentWell),toWorkOn:arr(raw&&raw.toWorkOn),patterns:arr(raw&&raw.patterns),stats,nextFocus:trunc(String((raw&&raw.nextFocus)||''),400),followUps:arr(raw&&raw.followUps).slice(0,3),skillRatings:ratings};
}
async function writeReport(){
  const d=ui.d,sport=ui.sport;
  const qa=d.questions.map((q,i)=>`Q${i+1}: ${q}\nA${i+1}: ${d.answers[i]||'(skipped)'}`).join('\n\n');
  d.notice='';
  if(caps.sample){
    d.step='thinking';d.thinkingTitle='Writing your report';d.thinkingMsg='Comparing today with your history…';render();
    d.ctl=new AbortController();
    const prompt=`You are this player's coach. Write a debrief report from today's answers, using their history to spot patterns.

${contextFor(sport)}

${todayText(sport,d.setup)}

Today's debrief:
${qa}

Rules:
- Base everything on what they said. Don't invent events. Plain, direct language, short sentences. Match the coaching tone they asked for if set, otherwise encouraging.
- headline: one punchy sentence, under 12 words, like a match report headline about their own performance.
- skillRatings: rate 1 to 5 only the skills they actually talked about today (1 poor, 3 okay, 5 excellent), using the exact names from the skill list.
- patterns: compare today with earlier sessions and notes. Say whether something looks like an off day or a recurring pattern, with counts. Empty list if there's no history.
- stats: numbers they mentioned in their answers, as short label to number.
- nextFocus: one specific thing to work on before the next session, with a simple drill.
- followUps: 1 to 3 things to check on in the next debrief.
- athleticRatings: rate 1 to 5 only the athletic qualities they actually talked about today, using the exact names from the athletic list.
- crossSport: 0 to 2 short suggestions that link today to their other sports or gym work, e.g. a jumping weakness showing up in both badminton and volleyball, with one concrete action. Empty list if nothing genuinely links.
Reply with only JSON in this shape:
{"headline":"...","wentWell":["..."],"toWorkOn":["..."],"skillRatings":{"${SPORTS[sport].skills[0]}":3},"patterns":["..."],"stats":{"label":0},"nextFocus":"...","followUps":["..."],"athleticRatings":{"Jumping":3},"crossSport":["..."]}`;
    try{
      const raw=await caps.sample.json(prompt,{signal:d.ctl.signal,cache:false,modelTier:'default'});
      d.report=cleanReport(raw,sport);d.aiUsed=true;
    }catch(e){
      if(e&&e.code==='cancelled'){d.step='asking';render();return;}
      d.report=cleanReport({headline:'Session logged'},sport);d.aiUsed=false;
      d.notice=e&&e.code==='rate_limited'?'You’ve reached today’s AI limit, so rate today yourself below.':'The coach couldn’t write the report, so rate today yourself below.';
    }
  } else {d.report=cleanReport({headline:'Session logged'},sport);d.aiUsed=false;}
  d.ratings=Object.assign({},d.report.skillRatings);d.aratings=Object.assign({},d.report.athleticRatings);
  d.step='review';d.reveal=true;render();d.reveal=false;toMain();
}
function saveSession(){
  const sb=$('#saveSession');if(sb){const r=sb.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);}
  const d=ui.d,sport=ui.sport,stats={};
  SPORTS[sport].stats.forEach(x=>{const v=d.setup.stats[x.key];if(v!==''&&v!=null)stats[x.key]=x.key==='topSet'&&unitLb()?Math.round(Number(v)/2.20462*10)/10:Number(v);});
  const report=Object.assign({},d.report,{skillRatings:Object.assign({},d.ratings),athleticRatings:Object.assign({},d.aratings||{})});
  const date=d.date||ui.date,now=new Date(),at=date===todayKey()?now.getTime():fromKey(date).getTime()+(18*3600+now.getMinutes()*60+now.getSeconds())*1000;
  const entry={id:uid('m'),kind:'match',sport,date,at,setup:Object.assign({},d.setup,{stats}),qa:d.questions.map((q,i)=>({q,a:d.answers[i]||''})),report};
  d.step='done';d.savedId=entry.id;d.savedAt=entry.at;d.notice='';
  const b0=badges().filter(b=>b.got).map(b=>b.name),prev=sessions(sport),pb0=Math.max(0,...prev.map(m=>Number(m.setup&&m.setup.rating)||0));
  store.put(entry);toast('Session saved');checkRewardUnlocks();setTimeout(cheer,500);
  const nb=badges().filter(b=>b.got&&!b0.includes(b.name))[0];if(nb)setTimeout(()=>toast(`Milestone unlocked: ${nb.name}`),2200);
  if(prev.length&&Number(entry.setup.rating)>pb0)setTimeout(()=>toast(`New personal best: ${entry.setup.rating}/10 in ${SPORTS[sport].name.toLowerCase()}`),nb?5200:2600);
}

/* ================= Notes ================= */
async function saveNote(){
  await stopListening();
  const n=ui.note,el=$('#nText');if(el)n.text=el.value;
  const text=n.text.trim();if(!text){toast('Write or say the note first.');return;}
  const sport=ui.sport;
  const entry={id:uid('n'),kind:'note',sport,at:Date.now(),text,source:n.source,from:n.source==='feedback'?n.from.trim():'',skill:n.skill||'',status:'open'};
  ui.note={text:'',source:n.source,from:n.from,skill:''};ui.noteFilter='open';
  store.put(entry);toast('Note saved');setTimeout(cheer,300);
  if(!entry.skill&&caps.sample){
    const S=SPORTS[sport];
    caps.sample.json(`Which one skill from this list does the ${S.name.toLowerCase()} note below mostly concern? List: ${S.skills.join(', ')}. If none fits, use "".\nNote: ${trunc(text,500)}\nReply with only JSON: {"skill":"..."}`,{modelTier:'quick'})
      .then(r=>{const sk=S.skills.find(s=>s.toLowerCase()===String(r&&r.skill||'').toLowerCase());const cur=store.get(entry.id);if(sk&&cur)store.put(Object.assign({},cur,{skill:sk}));}).catch(()=>{});
  }
}

/* ================= Coach summary ================= */
async function getSummary(){
  if(!caps.sample||ui.summary.busy)return;
  ui.summary.busy=true;ui.summary.text='';render();
  const sport=ui.sport;
  try{
    await caps.sample(`You are an encouraging, honest ${SPORTS[sport].name.toLowerCase()} coach. Read this player's log and write a short summary for them.

${contextFor(sport)}

Write under 180 words in 3 short paragraphs: where their game is strongest, the one or two patterns holding them back (say if something might just be off days, with counts), and a concrete plan for the next two weeks. Point out anything that links to their other sports or gym work. Plain text, no headings, no lists.`,{cache:false,onText:({text})=>{ui.summary.text=text;const out=$('#main .out');if(out&&ui.tab==='trends')out.innerHTML=mdLite(text);else if(ui.tab==='trends')render();}});
  }catch(e){
    if(!ui.summary.text)toast(e&&e.code==='rate_limited'?'You’ve reached today’s AI limit.':'The summary couldn’t be written. Try again in a bit.');
    if(e&&e.code==='not_granted')caps.sample=null;
  }
  ui.summary.busy=false;render();
}

/* ================= Video ================= */
function seek(v,t){return new Promise(res=>{const h=()=>{v.removeEventListener('seeked',h);res();};v.addEventListener('seeked',h);v.currentTime=t;});}
async function extractFrames(file,count){
  const url=URL.createObjectURL(file),v=document.createElement('video');
  v.muted=true;v.playsInline=true;v.preload='auto';v.src=url;
  await new Promise((res,rej)=>{v.onloadeddata=res;v.onerror=()=>rej(new Error('load'));setTimeout(()=>rej(new Error('timeout')),15000);});
  const dur=v.duration;if(!isFinite(dur)||dur<=0)throw new Error('duration');
  const scale=Math.min(1,768/(v.videoWidth||768)),cv=document.createElement('canvas');
  cv.width=Math.round((v.videoWidth||768)*scale);cv.height=Math.round((v.videoHeight||432)*scale);
  const ctx=cv.getContext('2d'),frames=[];
  for(let i=0;i<count;i++){
    const t=Math.min(dur*(i+0.5)/count,Math.max(0,dur-0.05));
    await seek(v,t);ctx.drawImage(v,0,0,cv.width,cv.height);
    const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',0.82));
    if(blob)frames.push({blob,t,url:URL.createObjectURL(blob)});
  }
  URL.revokeObjectURL(url);return {frames,dur};
}
async function analyse(){
  const v=ui.video,sport=ui.sport,S=SPORTS[sport],p=profile(sport);
  if(!v.file||v.busy||!caps.sample)return;
  v.busy=true;v.error='';v.out='';v.frames.forEach(f=>URL.revokeObjectURL(f.url));v.frames=[];render();
  let dur=0;
  try{const r=await extractFrames(v.file,Math.min(6,caps.imgMax||6));v.frames=r.frames;dur=r.dur;}
  catch(e){v.busy=false;v.error='That clip couldn’t be read. Try an MP4 or MOV under a minute long.';render();return;}
  if(!v.frames.length){v.busy=false;v.error='No frames could be taken from that clip. Try a different file.';render();return;}
  render();
  try{
    await caps.sample(`You are a ${S.name.toLowerCase()} coach. These ${v.frames.length} still frames are in order, taken evenly from a ${dur.toFixed(0)}-second clip of an amateur player${p.position?` (${p.position.toLowerCase()})`:''}.
Focus: ${v.focus}.${v.question?`\nTheir question: ${v.question}`:''}
Give technique feedback based only on what you can see: what looks good, what to fix (body shape, footwork, contact point, spacing, positioning), and one drill. If the player is hard to see or the frames don't show the skill clearly, say so and suggest how to film it better. Under 200 words, short paragraphs, plain text.`,
      {images:v.frames.map(f=>f.blob),cache:false,onText:({text})=>{v.out=text;const out=$('#main .out');if(out&&ui.tab==='video')out.innerHTML=mdLite(text);}});
  }catch(e){
    if(!v.out){v.error=e&&e.code==='rate_limited'?'You’ve reached today’s AI limit.':e&&e.code==='images_unavailable'?'Image analysis isn’t available right now.':'The clip couldn’t be analysed. Try again in a bit.';v.frames=[];}
  }
  v.busy=false;render();
}

/* ================= 3D objects (three.js, built in code) ================= */
const Obj3D=(()=>{
  const SIZE=320,rm=matchMedia('(prefers-reduced-motion: reduce)');
  let T=null,R=null,cam=null,ok=false,failed=false,raf=0,last=0,athCfg=null,athKey='',celA=0,celB=0;
  const scenes={},st={},vis=new Set();
  const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)vis.add(e.target);else vis.delete(e.target);});kick();}):null;
  function load(){
    if(window.THREE){T=window.THREE;try{init();}catch(e){fail();}return;}
    const sc=document.createElement('script');sc.src='/legacy/three.min.js';sc.async=true;
    sc.onload=()=>{T=window.THREE;try{init();scan();}catch(e){fail();}};sc.onerror=fail;document.head.appendChild(sc);
  }
  function fail(){failed=true;document.documentElement.classList.add('no3d');}
  function init(){
    R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
    R.setPixelRatio(1);R.setSize(SIZE,SIZE);R.setClearColor(0x000000,0);
    if('outputEncoding' in R)R.outputEncoding=T.sRGBEncoding;
    cam=new T.PerspectiveCamera(30,1,.1,50);cam.position.set(0,0,5.6);
    ['football','badminton','volleyball','gym'].forEach(k=>{scenes[k]=build(k);});
    if(athCfg)scenes.athlete=buildAthlete(athCfg);
    ok=true;
  }
  function lit(scene){
    scene.add(new T.HemisphereLight(0xffffff,0x3a4450,0.95));
    const k=new T.DirectionalLight(0xffffff,1.0);k.position.set(2.5,3.2,4);scene.add(k);
    const r=new T.DirectionalLight(0xbfd4ff,0.45);r.position.set(-3,-1.5,-2.5);scene.add(r);
  }
  const col=h=>new T.Color(h);
  function paintSphere(seg,fn){
    const g=new T.SphereGeometry(1,seg,Math.round(seg*.75)),pos=g.attributes.position,c=new Float32Array(pos.count*3),v=new T.Vector3();
    for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).normalize();const cc=fn(v);c[i*3]=cc.r;c[i*3+1]=cc.g;c[i*3+2]=cc.b;}
    g.setAttribute('color',new T.BufferAttribute(c,3));return g;
  }
  function build(k){
    const scene=new T.Scene();lit(scene);const grp=new T.Group();scene.add(grp);
    if(k==='football'){
      const ico=new T.IcosahedronGeometry(1,0).attributes.position,pts=[];
      for(let i=0;i<ico.count;i++){const v=new T.Vector3().fromBufferAttribute(ico,i).normalize();if(!pts.some(q=>q.distanceTo(v)<1e-3))pts.push(v);}
      const frames=pts.map(c=>{const n=pts.filter(q=>q!==c).sort((a,b)=>c.distanceTo(a)-c.distanceTo(b))[0];const u=n.clone().sub(c.clone().multiplyScalar(c.dot(n))).normalize();return {c,u,w:new T.Vector3().crossVectors(c,u)};});
      const white=col('#F6F6F1'),black=col('#1B2026'),seam=col('#B9BCC0'),R0=0.375,ap=Math.cos(Math.PI/5);
      const geo=paintSphere(96,p=>{
        let best=null,bd=9;frames.forEach(f=>{const d=Math.acos(Math.min(1,p.dot(f.c)));if(d<bd){bd=d;best=f;}});
        const phi=Math.atan2(p.dot(best.w),p.dot(best.u)),seg=2*Math.PI/5,m=((phi%seg)+seg)%seg-seg/2,lim=R0*ap/Math.cos(m);
        if(bd<lim)return black;
        if(Math.abs(bd-lim)<0.022)return seam;
        return white;
      });
      grp.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:0})));
      grp.userData={tilt:.35};
    }
    if(k==='volleyball'){
      const C=[col('#F4C21B'),col('#1F4FB8'),col('#F5F5EF')],seam=col('#9AA0A6');
      const geo=paintSphere(128,p=>{
        const a=[Math.abs(p.x),Math.abs(p.y),Math.abs(p.z)],ax=a.indexOf(Math.max(...a)),sorted=[...a].sort((x,y)=>y-x);
        if(sorted[0]-sorted[1]<0.018)return seam;
        const b=(ax+1)%3,u=[p.x,p.y,p.z][b]/a[ax],band=u<-1/3?0:u>1/3?2:1;
        if(Math.abs(Math.abs(u)-1/3)<0.025)return seam;
        const base=C[ax];return band===1?base.clone().lerp(new T.Color('#ffffff'),.18):base;
      });
      grp.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.45})));
      grp.userData={tilt:.45};
    }
    if(k==='badminton'){
      const cork=new T.Mesh(new T.SphereGeometry(.38,40,20,0,Math.PI*2,Math.PI/2,Math.PI/2),new T.MeshStandardMaterial({color:'#EFE6D4',roughness:.8}));
      cork.position.y=-.62;grp.add(cork);
      const band=new T.Mesh(new T.CylinderGeometry(.385,.385,.16,40),new T.MeshStandardMaterial({color:'#2457C5',roughness:.5}));band.position.y=-.55;grp.add(band);
      const skirt=new T.Mesh(new T.CylinderGeometry(.86,.36,1.3,48,1,true),new T.MeshStandardMaterial({color:'#FBFBF8',roughness:.6,side:T.DoubleSide,transparent:true,opacity:.94}));
      skirt.position.y=.17;grp.add(skirt);
      const ribM=new T.MeshStandardMaterial({color:'#D6D8DB',roughness:.6});
      for(let i=0;i<16;i++){const t=i/16*Math.PI*2,a=new T.Vector3(Math.cos(t)*.37,-.48,Math.sin(t)*.37),b=new T.Vector3(Math.cos(t)*.87,.82,Math.sin(t)*.87);
        const len=a.distanceTo(b),rib=new T.Mesh(new T.CylinderGeometry(.012,.012,len,5),ribM);rib.position.copy(a).add(b).multiplyScalar(.5);rib.lookAt(b);rib.rotateX(Math.PI/2);grp.add(rib);}
      [[.62,'#2457C5'],[.31,'#2457C5']].forEach(([r,c],i)=>{const ring=new T.Mesh(new T.TorusGeometry(r,.018,8,64),new T.MeshStandardMaterial({color:c}));ring.rotation.x=Math.PI/2;ring.position.y=i?-.32:.15;grp.add(ring);});
      grp.scale.setScalar(.86);grp.position.y=.04;grp.userData={tilt:.5,roll:.25,lift:.06};
    }
    if(k==='gym'){
      const dark=new T.MeshStandardMaterial({color:'#24272D',roughness:.7}),steel=new T.MeshStandardMaterial({color:'#C8CDD3',roughness:.28,metalness:.55}),acc=new T.MeshStandardMaterial({color:'#7C4DEB',roughness:.4});
      const handle=new T.Mesh(new T.CylinderGeometry(.1,.1,1.25,24),steel);handle.rotation.z=Math.PI/2;grp.add(handle);
      [-1,1].forEach(sgn=>{
        const head=new T.Mesh(new T.CylinderGeometry(.44,.44,.42,6),dark);head.rotation.z=Math.PI/2;head.position.x=sgn*.86;grp.add(head);
        const cap=new T.Mesh(new T.CylinderGeometry(.2,.2,.44,24),acc);cap.rotation.z=Math.PI/2;cap.position.x=sgn*.86;grp.add(cap);
        const collar=new T.Mesh(new T.CylinderGeometry(.16,.16,.1,24),steel);collar.rotation.z=Math.PI/2;collar.position.x=sgn*.6;grp.add(collar);
      });
      grp.scale.setScalar(1.08);grp.userData={tilt:.55,roll:-.35};
    }
    return {scene,grp};
  }
  function draw(cv){
    const key=cv.dataset.key,s=st[key]||(st[key]={ang:cv.dataset.obj==='athlete'?-.35:Math.random()*6,vel:0,born:performance.now()}),sc=scenes[cv.dataset.obj];if(!sc)return;
    const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
    const dpr=Math.min(2,window.devicePixelRatio||1),pw=Math.round(w*dpr),ph=Math.round(h*dpr);
    if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph;}
    const g=sc.grp,u=g.userData||{},t=performance.now()/1000;
    if(u.ath)pose(g,u,s,t);
    else{g.rotation.set(u.tilt||.3,s.ang,(u.roll||0)+Math.sin(t*.9+s.ang)*.04);
    g.position.y=(u.lift||0)+(rm.matches?0:Math.sin(t*1.4+s.ang)*.05);}
    R.render(sc.scene,cam);
    const ctx=cv.getContext('2d');ctx.clearRect(0,0,pw,ph);ctx.drawImage(R.domElement,0,0,pw,ph);
  }
  function frame(ts){
    raf=0;if(!ok)return;
    const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;
    let any=false;
    vis.forEach(cv=>{
      if(!cv.isConnected){vis.delete(cv);return;}
      const s=st[cv.dataset.key]||(st[cv.dataset.key]={ang:0,vel:0});
      if(!s.drag){s.ang+=(Number(cv.dataset.speed||0.55)+s.vel)*dt;s.vel*=Math.pow(.04,dt);}
      draw(cv);any=true;
    });
    if(any&&!document.hidden&&!rm.matches)raf=requestAnimationFrame(frame);
  }
  function kick(){if(ok&&!raf&&!rm.matches){last=0;raf=requestAnimationFrame(frame);}}
  function scan(){
    if(failed)return;
    if(!ok){if(!T&&!scan._loading){scan._loading=true;load();}return;}
    vis.forEach(cv=>{if(!cv.isConnected)vis.delete(cv);});
    document.querySelectorAll('canvas.obj3d:not([data-seen])').forEach(cv=>{
      cv.dataset.seen='1';draw(cv);
      if(io)io.observe(cv);else vis.add(cv);
      if(cv.dataset.drag){
        let lx=0,lt=0;
        cv.addEventListener('pointerdown',e=>{const s=st[cv.dataset.key];s.drag=true;lx=e.clientX;lt=performance.now();cv.setPointerCapture(e.pointerId);});
        cv.addEventListener('pointermove',e=>{const s=st[cv.dataset.key];if(!s||!s.drag)return;const dx=e.clientX-lx,now=performance.now();s.ang+=dx*.014;s.vel=dx*.014/Math.max(.008,(now-lt)/1000);lx=e.clientX;lt=now;if(rm.matches)draw(cv);});
        const end=()=>{const s=st[cv.dataset.key];if(s){s.drag=false;s.vel=Math.max(-14,Math.min(14,s.vel));}kick();};
        cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
      }
    });
    kick();
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick();});
  function buildAthlete(c){
    const scene=new T.Scene();lit(scene);const g=new T.Group();scene.add(g);
    const M=(col,r)=>new T.MeshStandardMaterial({color:col,roughness:r||.6,transparent:true,opacity:.9,emissive:new T.Color(col).lerp(new T.Color('#5CF2FF'),.3).multiplyScalar(.2)});
    const skin=M(c.skin,.7),kit=M(c.kit,.55),sh=M(c.shorts,.6),hair=M(c.hair,.85),dark=M('#1d2228',.5),white=M('#f4f4f0',.5),shoe=M(c.shoes||'#1d2228',.5);
    const trim=M(c.kit.toLowerCase()==='#f4f4f0'?'#15202b':'#f4f4f0',.5);
    const add=(geo,mat,x,y,z,par)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);(par||g).add(m);return m;};
    [-1,1].forEach(sg=>{
      add(new T.CylinderGeometry(.11,.1,.5,16),skin,sg*.16,-.55,0);
      add(new T.CylinderGeometry(.105,.1,.2,16),white,sg*.16,-.72,0);
      add(new T.SphereGeometry(.15,16,12),shoe,sg*.16,-.85,.06).scale.set(1,.6,1.5);
    });
    add(new T.CylinderGeometry(.3,.28,.32,24),sh,0,-.2,0);
    add(new T.CylinderGeometry(.33,.3,.62,24),kit,0,.24,0);
    add(new T.SphereGeometry(.33,24,12,0,Math.PI*2,0,Math.PI/2),kit,0,.55,0).scale.set(1,.42,1);
    add(new T.CylinderGeometry(.334,.326,.09,24),trim,0,.3,0);
    add(new T.CylinderGeometry(.1,.1,.12,12),skin,0,.72,0);
    add(new T.SphereGeometry(.4,32,24),skin,0,1.1,0);
    [-1,1].forEach(sg=>add(new T.SphereGeometry(.045,12,8),dark,sg*.14,1.15,.37));
    const smile=add(new T.TorusGeometry(.11,.02,8,16,Math.PI),dark,0,1.04,.36);smile.rotation.z=Math.PI;smile.rotation.x=.2;
    if(c.style!=='none'){
      const cap=add(new T.SphereGeometry(.425,32,16,0,Math.PI*2,0,1.5),hair,0,1.1,0);cap.rotation.x=-.42;
      if(c.style==='spiky')[[0,0],[-.2,-.04],[.2,-.04],[-.1,-.2],[.1,-.2],[0,.16]].forEach(([x,z])=>{const k=add(new T.ConeGeometry(.09,.24,8),hair,x,1.56-Math.abs(x)*.25,z);k.rotation.z=-x*1.1;k.rotation.x=z*1.2;});
      if(c.style==='bun')add(new T.SphereGeometry(.17,16,12),hair,0,1.5,-.2);
      if(c.style==='long'){const back=add(new T.SphereGeometry(.44,32,16,0,Math.PI*2,0,1.75),hair,0,1.06,-.03);back.rotation.x=-1.15;}
    }
    if(c.extra==='headband'){const hb=add(new T.TorusGeometry(.412,.04,10,40),trim,0,1.24,0);hb.rotation.x=Math.PI/2-.12;}
    if(c.extra==='cap'){add(new T.SphereGeometry(.44,32,16,0,Math.PI*2,0,Math.PI/2),kit,0,1.17,0);add(new T.BoxGeometry(.46,.035,.3),kit,0,1.2,.5).rotation.x=.12;}
    const arm=sg=>{const p=new T.Group();p.position.set(sg*.38,.5,0);g.add(p);
      add(new T.CylinderGeometry(.1,.095,.22,12),kit,0,-.1,0,p);add(new T.CylinderGeometry(.08,.07,.36,12),skin,0,-.36,0,p);add(new T.SphereGeometry(.09,12,10),skin,0,-.58,0,p);return p;};
    g.userData={ath:true,armL:arm(-1),armR:arm(1),lift:-.3};
    g.scale.setScalar(.92);
    return {scene,grp:g};
  }
  function pose(g,u,s,t){
    const now=performance.now(),cel=now<celB,p=cel?(now-celA)/(celB-celA):0,still=rm.matches;
    const jump=cel&&!still?Math.abs(Math.sin(p*Math.PI*4))*.3*(1-p*.25):0;
    const arm=cel?2.5+(still?0:Math.sin(t*15)*.22):.14+(still?0:Math.sin(t*1.6)*.05);
    u.armL.rotation.z=-arm;u.armR.rotation.z=arm;
    const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,spin=cel&&!still?e*Math.PI*2:0;
    g.rotation.set(.06,s.ang+spin,cel&&!still?Math.sin(t*9)*.05:0);
    g.position.y=u.lift+jump+(cel||still?0:Math.sin(t*1.5)*.012);
  }
  function redrawAth(){if(ok)document.querySelectorAll('canvas.obj3d[data-obj="athlete"]').forEach(cv=>{if(cv.dataset.seen)draw(cv);});}
  function setAthlete(cfg){
    const k=JSON.stringify(cfg);if(k===athKey)return;athKey=k;athCfg=cfg;
    if(ok){try{scenes.athlete=buildAthlete(cfg);redrawAth();}catch(e){}}
  }
  function celebrate(){
    celA=performance.now();celB=celA+2900;
    if(rm.matches){redrawAth();setTimeout(redrawAth,3000);}else kick();
  }
  return {scan,setAthlete,celebrate};
})();

/* ================= Events ================= */
async function switchSport(k){
  if(k===ui.sport)return true;
  if(ui.d.step==='asking'||ui.d.step==='review'){if(!(await askConfirm('Leave this debrief? Your answers won’t be saved.','Leave')))return false;}
  await stopListening();
  if(ui.d.ctl)ui.d.ctl.abort();
  ui.sport=k;lsSet('debrief.sport',ui.sport);
  ui.d=newDebrief();ui.summary={text:'',busy:false};ui.note.skill='';ui.noteFilter='open';ui.pf=null;
  ui.video.out='';ui.video.frames=[];ui.video.focus='General';ui.video.error='';
  render();return true;
}
function buzz(){if(!settings().haptics)return;try{navigator.vibrate&&navigator.vibrate(8);}catch(e){}}
document.addEventListener('click',e=>{if(e.target.closest('[data-rate],[data-arate],[data-bl],.seg2 button,#saveSession,.tabs .fab,[data-pick]'))buzz();},true);
function toMain(){afterDom(toMainNow);}
function toMainNow(){if(document.body.classList.contains('focus')){window.scrollTo({top:0});return;}const bar=(document.querySelector('.appbar').offsetHeight||56)+(document.querySelector('.sportbar').offsetHeight||0);const top=$('#main').getBoundingClientRect().top+window.scrollY-bar-8;if(window.scrollY>top||true)window.scrollTo({top:Math.max(0,top)});}
function goHome(){stopListening();ui.home=true;lsSet('debrief.home',true);render();afterDom(()=>window.scrollTo({top:0}));}
async function enterSport(k,tab){
  const was=ui.home;
  ui.home=false;lsSet('debrief.home',false);
  if(tab){ui.tab=tab;lsSet('debrief.tab',tab);}
  else if(was||ui.tab==='profile'){ui.tab='debrief';lsSet('debrief.tab','debrief');}
  const ok=await switchSport(k);
  if(!ok){ui.home=was;}
  render();
  afterDom(()=>window.scrollTo({top:0}));
  return ok;
}
$$('.sport-switch button').forEach(b=>b.addEventListener('click',()=>enterSport(b.dataset.sport,ui.tab==='profile'?'profile':null)));
$('#cal').addEventListener('click',async e=>{
  const nav=e.target.closest('[data-cal]');
  if(nav){
    const v=nav.dataset.cal;
    if(v==='today'){ui.date=todayKey();}
    else{const d=fromKey(ui.date);d.setDate(d.getDate()+Number(v)*7);ui.date=dkey(d);}
    if(ui.d.step==='done')ui.d=newDebrief();
    render();return;
  }
  const day=e.target.closest('[data-date]');if(!day)return;
  if(ui.d.step==='asking'||ui.d.step==='review'||ui.d.step==='thinking'){toast('Finish or discard this debrief first.');return;}
  ui.date=day.dataset.date;if(ui.d.step==='done')ui.d=newDebrief();
  if(!ui.home&&ui.tab!=='debrief'){ui.tab='debrief';lsSet('debrief.tab','debrief');}
  render();
});
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>{
  const t=b.dataset.tab;
  if(t==='home'){goHome();return;}
  if(ui.home){ui.home=false;lsSet('debrief.home',false);}
  goTab(t);
}));
$('#closeBtn').addEventListener('click',async()=>{
  if(ui.pf){stopListening();ui.pf=null;render();return;}
  const st=ui.d.step;
  if(st==='thinking'){if(ui.d.ctl)ui.d.ctl.abort();return;}
  if(!(await askConfirm('Leave this debrief? Your answers won’t be saved.','Leave')))return;
  await stopListening();if(caps.tts)caps.tts.stop().catch(()=>{});
  ui.d=newDebrief();render();afterDom(()=>window.scrollTo({top:0}));
});
let scrolledFlag=false;
window.addEventListener('scroll',()=>{const v=window.scrollY>4;if(v!==scrolledFlag){scrolledFlag=v;document.body.classList.toggle('scrolled',v);}},{passive:true});
function goTab(t){stopListening();const same=ui.tab===t;ui.tab=t;lsSet('debrief.tab',t);render();afterDom(()=>window.scrollTo({top:0,behavior:same?'smooth':'auto'}));}

const main=$('#main');
main.addEventListener('click',e=>{
  const t=e.target;
  const pfb=t.closest('[data-pf]');
  if(pfb&&ui.pf){
    const path=pfb.dataset.pf,val=pfb.dataset.val,dr=ui.pf.draft;
    if(pfb.dataset.multi){const cur=(getPath(dr,path)||[]).slice(),ix=cur.indexOf(val);if(ix>=0)cur.splice(ix,1);else{if(cur.length>=Number(pfb.dataset.multi)){toast(`Pick up to ${pfb.dataset.multi}.`);return;}cur.push(val);}setPath(dr,path,cur);}
    else{setPath(dr,path,getPath(dr,path)===val?'':val);if(path==='position'&&dr.position2===val)dr.position2='';}
    render();return;
  }
  const shB=t.closest('[data-share]');if(shB){openShare('session',shB.dataset.share);return;}
  if(t.closest('#shareProgress')){openShare('progress');return;}
  const bsel=t.closest('[data-budsel]');if(bsel){ui.budSel=bsel.dataset.budsel;render();return;}
  const bud=t.closest('[data-bud]');
  if(bud){const c=Object.assign({},store.get(pk('buddy'))||{});delete c._synced;c[bud.dataset.bud]=bud.dataset.v;store.put(Object.assign(c,{id:pk('buddy'),kind:'buddy'}));return;}
  if(t.closest('#budCheer')){cheer();return;}
  if(ui.tab==='settings'&&!ui.home){
    const g=t.closest('[data-group] button');
    if(g){const gn=g.parentElement.dataset.group,v=g.dataset.val;
      if(gn==='setunits'){setSetting({units:v});return;}
      if(gn==='settheme'){setSetting({theme:v});return;}
      if(gn==='fbtype'){ui.fb.type=v;render();return;}}
    const gs=t.closest('[data-goal]');if(gs){setSetting({goal:Math.max(0,Math.min(21,settings().goal+Number(gs.dataset.goal)))});return;}
    const sb=t.closest('button'),sid=sb&&sb.id;
    if(sid==='syncNow'){flushSync();toast(online?'Syncing your changes':'You’re offline. Changes are safe on this device.');setTimeout(render,1600);return;}
    if(sid==='backupBtn'){backup();return;}
    if(sid==='setProfiles'){openAcct();return;}
    if(sid==='signOut'){
      const un=Object.values(store.items).filter(i=>i._synced===false).length;
      (un?askConfirm(`${un} change${un===1?'':'s'} haven’t synced yet and will be lost if you sign out now.`,'Sign out anyway'):Promise.resolve(true)).then(ok=>{if(ok&&window.debriefAuth)window.debriefAuth.logout();});return;}
    if(sid==='delAccount'){ui.delAcct=true;render();return;}
    if(sid==='delNo'){ui.delAcct=false;render();return;}
    if(sid==='delGo'){const pw=($('#delPw')||{}).value||'';if(!pw){toast('Type your password first.');return;}
      window.debriefAuth.remove(pw).catch(e=>toast(e&&e.code==='bad_login'?'That password is wrong.':'The account couldn’t be deleted. Try again.'));return;}
    if(sid==='fbSave'){const tx=ui.fb.text.trim();if(!tx){toast('Write your feedback first.');return;}store.put({id:uid('fb'),kind:'feedback',type:ui.fb.type,text:trunc(tx,1000),at:Date.now()});ui.fb.text='';toast('Feedback saved');return;}
    if(sid==='fbCopy'){const tx=store.all('feedback').map(f=>`[${f.type}] ${f.text}`).join('\n');navigator.clipboard.writeText('Debrief feedback:\n'+tx).then(()=>toast('Copied.')).catch(()=>toast('Copying isn’t allowed here. Select the text instead.'));return;}
    const fd=t.closest('[data-delfb]');if(fd){store.remove(fd.dataset.delfb);return;}
  }
  const rsegB=t.closest('[data-rseg]');if(rsegB){ui.rseg=rsegB.dataset.rseg;ui.navDir='fade';ui._vk='rseg'+ui.rseg;render();return;}
  if(ui.tab==='rewards'&&!ui.home){
    const grp=t.closest('[data-group] button');
    if(grp){const g=grp.parentElement.dataset.group,v=grp.dataset.val;
      if(g==='rwact'&&ui.rw){ui.rw.activity=v;render();return;}
      if(g==='lbper'){ui.lb.period=v==='all'?'all':v;render();return;}
      if(g==='lbsport'){ui.lb.sport=v;render();return;}}
    const tb=t.closest('[data-rwt],[data-rwset],[data-rwby],[data-rwtxt]');
    if(tb&&ui.rw){const f=ui.rw,ti=$('#rwText'),bi=$('#rwBy');if(ti)f.reward=ti.value;if(bi&&bi.value)f.by=bi.value;
      if(tb.dataset.rwt)f.target=Math.max(1,Math.min(500,f.target+Number(tb.dataset.rwt)));
      if(tb.dataset.rwset)f.target=Number(tb.dataset.rwset);
      if(tb.dataset.rwby)f.by=addDays(todayKey(),Number(tb.dataset.rwby));
      if(tb.dataset.rwtxt)f.reward=tb.dataset.rwtxt;
      f.err='';render();return;}
    const bid=t.closest('button')&&t.closest('button').id;
    if(bid==='rwNew'){ui.rw=newRw();render();setTimeout(()=>{const f=$('#rwForm');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});},60);return;}
    if(bid==='rwCancel'){ui.rw=null;render();return;}
    if(bid==='lbJoin'){const m=meProfile(ui.pid);store.put(Object.assign({},m,{board:!m.board}));toast(m.board?'Left the board':'Joined the board');boardSoon();return;}
    const cl=t.closest('[data-claim]');
    if(cl){const o=store.get(cl.dataset.claim);if(o){const r=cl.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);store.put(Object.assign({},o,{status:'claimed',claimedAt:Date.now()}));toast('Reward claimed. Enjoy it.');setTimeout(cheer,300);}return;}
    const ex=t.closest('[data-extend]');
    if(ex){const o=store.get(ex.dataset.extend);if(o){store.put(Object.assign({},o,{by:addDays(todayKey(),14)}));toast('Extended by 2 weeks');}return;}
    const dr=t.closest('[data-delrw]');
    if(dr){const rid=dr.dataset.delrw;askConfirm('Remove this reward?','Remove').then(ok=>{if(ok){store.remove(rid);toast('Reward removed');}});return;}
  }
  const ent=t.closest('[data-enter]');
  if(ent){ui._heroFrom=ent.querySelector('canvas.obj3d');enterSport(ent.dataset.enter);return;}
  if(t.closest('#getOverall')){getOverall();return;}
  const pick=t.closest('[data-pick]');
  if(pick&&ui.home){enterSport(pick.dataset.pick,'debrief').then(ok=>{if(ok)afterDom(()=>setTimeout(()=>{const sb=$('#setupBlock');if(sb)sb.scrollIntoView({behavior:'smooth',block:'start'});},380));});return;}
  if(pick){switchSport(pick.dataset.pick).then(ok=>{if(ok&&ui.tab==='debrief')afterDom(()=>{const sb=$('#setupBlock');if(sb)sb.scrollIntoView({behavior:'smooth',block:'start'});});});return;}
  const arb=t.closest('[data-arate]');
  if(arb){const q=arb.dataset.arate,v=Number(arb.dataset.v);ui.d.aratings=Object.assign({},ui.d.aratings);if(ui.d.aratings[q]===v)delete ui.d.aratings[q];else ui.d.aratings[q]=v;render();return;}
  const lk=t.closest('[data-look]');
  if(lk&&ui.pf){ui.pf.draft.card.style=lk.dataset.look;render();return;}
  const blb=t.closest('[data-bl]');
  if(blb&&ui.pf){const dr=ui.pf.draft,sk=blb.dataset.bl,v=Number(blb.dataset.v);dr.baseline=Object.assign({},dr.baseline);if(dr.baseline[sk]===v)delete dr.baseline[sk];else dr.baseline[sk]=v;render();return;}
  const seg=t.closest('[data-group] button');
  if(seg){
    const grp=seg.parentElement.dataset.group,val=seg.dataset.val;
    if(grp==='type')ui.d.setup.type=val;
    else if(grp==='result')ui.d.setup.result=ui.d.setup.result===val?'':val;
    else if(grp==='nsource'){const el=$('#nText');if(el)ui.note.text=el.value;ui.note.source=val;}
    else if(grp==='nskill'){const el=$('#nText');if(el)ui.note.text=el.value;ui.note.skill=ui.note.skill===val?'':val;}
    render();return;
  }
  const stp=t.closest('[data-step]');
  if(stp){const k=stp.dataset.step,def=SPORTS[ui.sport].stats.find(x=>x.key===k),inc=(def&&def.key==='topSet'&&unitLb())?5:((def&&def.step)||1),d=Number(stp.dataset.d)*inc,cur=ui.d.setup.stats[k];let v=(cur===''||cur==null)?(d>0?0:null):Number(cur);if(v!=null)v=Math.round((v+d)*10)/10;ui.d.setup.stats[k]=(v==null||v<0)?'':v;render();return;}
  const nf=t.closest('[data-nfilter]');if(nf){ui.noteFilter=nf.dataset.nfilter;render();return;}
  const go=t.closest('[data-goto]');if(go){goTab(go.dataset.goto);return;}
  const rate=t.closest('[data-rate]');
  if(rate){const sk=rate.dataset.rate,v=Number(rate.dataset.v);if(ui.d.ratings[sk]===v)delete ui.d.ratings[sk];else ui.d.ratings[sk]=v;render();return;}
  const dn=t.closest('[data-delnote]');if(dn){const nid=dn.dataset.delnote;askConfirm('Delete this note?','Delete note').then(ok=>{if(ok){store.remove(nid);toast('Note deleted');}});return;}
  const ds=t.closest('[data-delsession]');if(ds){const sid=ds.dataset.delsession;askConfirm('Delete this session? Its ratings will drop out of your trends.','Delete session').then(ok=>{if(ok){store.remove(sid);toast('Session deleted');}});return;}
  const btn=t.closest('button'),id=btn&&btn.id;
  if(id==='startDebrief')startDebrief();
  else if(id==='stopThinking'){if(ui.d.ctl)ui.d.ctl.abort();}
  else if(id==='nextQ')nextQuestion(1);
  else if(id==='prevQ')nextQuestion(-1);
  else if(id==='skipQ'){const el=$('#ans');if(el)el.value='';nextQuestion(1);}
  else if(id==='replayQ'){if(caps.tts)caps.tts.speak(ui.d.questions[ui.d.i]).catch(()=>{});}
  else if(id==='saveSession')saveSession();
  else if(id==='discardSession'){askConfirm('Discard this debrief? Your answers won’t be saved.','Discard').then(ok=>{if(ok){ui.d=newDebrief();render();toast('Debrief discarded');}});}
  else if(id==='newDebrief'){ui.d=newDebrief();render();}
  else if(id==='saveNote')saveNote();
  else if(id==='getSummary')getSummary();
  else if(id==='planWeek')planWeek();
  else if(id==='openProfile'){goTab('profile');}
  else if(id==='pfStart'||id==='pfEdit'){startBuilder(0);render();toMain();}
  else if(id==='pfNext'){stopListening();if(ui.pf.step<PF_STEPS.length-1){ui.pf.step++;ui.navDir='left';render();toMain();}else savePf();}
  else if(id==='pfBack'){stopListening();ui.pf.step=Math.max(0,ui.pf.step-1);ui.navDir='right';render();toMain();}
  else if(id==='pfCancel'){stopListening();ui.pf=null;render();}
  else if(id==='scoutBtn')writeScout();
  else if(id==='pfCard'){startBuilder(5);render();toMain();}
  else if(id==='pfRemovePhoto'){ui.pf.photo='';ui.pf.photoChanged=true;render();}
  else if(id==='analyse')analyse();
  else if(id==='saveVideoNote'){store.put({id:uid('n'),kind:'note',sport:ui.sport,at:Date.now(),text:ui.video.out.trim(),source:'video',from:'',skill:ui.video.focus==='General'?'':ui.video.focus,status:'open'});toast('Saved to your notes');}
});
main.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='fbText'){ui.fb.text=t.value;return;}
  if(t.dataset.pft&&ui.pf){setPath(ui.pf.draft,t.dataset.pft,t.value);return;}
  if(t.id==='pf_zoom'&&ui.pf){const c=ui.pf.draft.card;c.z=Number(t.value);const im=$('#cardPhoto img');if(im)im.style.transform=`scale(${c.z})`;return;}
  if(t.id==='dRating'){ui.d.setup.rating=Number(t.value);const o=$('#dRatingOut');if(o)o.textContent=t.value;const w=$('#dRatingWord');if(w)w.textContent=RATING_WORDS[t.value];}
  else if(t.id==='dContext')ui.d.setup.context=t.value;
  else if(t.id==='ans')ui.d.answers[ui.d.i]=t.value;
  else if(t.id==='nText')ui.note.text=t.value;
  else if(t.id==='nFrom')ui.note.from=t.value;
  else if(t.id==='vQ')ui.video.question=t.value;
});
main.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.set){const k=t.dataset.set;
    if(k==='readAloud'){ui.readAloud=t.checked;lsSet('debrief.readAloud',t.checked);}
    else if(k.startsWith('rem.')){const r=Object.assign({},settings().rem);r[k.slice(4)]=t.checked;setSetting({rem:r});}
    else setSetting({[k]:t.checked});
    return;}
  if(t.id==='budPhoto'){buildFromPhoto(t.files&&t.files[0]);t.value='';return;}
  if(t.id==='restoreFile'){restoreBackup(t.files&&t.files[0]);t.value='';return;}
  if(t.id==='readAloud'){ui.readAloud=t.checked;lsSet('debrief.readAloud',t.checked);}
  else if(t.dataset.status){const it=store.get(t.dataset.status);if(it){store.put(Object.assign({},it,{status:t.value}));toast(t.value==='done'?'Marked as done':t.value==='working'?'Moved to working on':'Moved to open');}}
  else if(t.dataset.drill){const it=store.get(t.dataset.drill);if(it&&t.checked){setTimeout(()=>{store.put(Object.assign({},it,{status:'done'}));toast('Drill done. Nice work.');},350);}}
  else if(t.id==='vFocus')ui.video.focus=t.value;
  else if(t.id==='pf_photo'&&ui.pf){
    const f=t.files&&t.files[0];if(!f)return;
    loadPhoto(f).then(src=>{if(!ui.pf)return;ui.pf.photo=src;ui.pf.photoChanged=true;Object.assign(ui.pf.draft.card,{x:50,y:30,z:1});render();})
      .catch(()=>toast('That photo couldn’t be read. Try a JPG or PNG.'));
  }
  else if(t.id==='vFile'){
    const f=t.files&&t.files[0];
    if(ui.video.url)URL.revokeObjectURL(ui.video.url);
    ui.video.file=f||null;ui.video.url=f?URL.createObjectURL(f):'';ui.video.out='';ui.video.frames=[];ui.video.error='';
    render();
  }
});
main.addEventListener('submit',e=>{
  if(e.target.id!=='rwForm'||!ui.rw)return;e.preventDefault();
  const f=ui.rw;f.reward=($('#rwText').value||'').trim();f.by=$('#rwBy').value||f.by;
  const t=todayKey();
  if(!f.reward)f.err='Add the reward you’re working towards.';
  else if(!f.by||f.by<=t)f.err='Pick a milestone date after today.';
  else f.err='';
  if(f.err){render();const el=f.reward?$('#rwBy'):$('#rwText');if(el)el.focus();return;}
  store.put({id:uid('rw'),kind:'reward',activity:f.activity,target:f.target,start:t,by:f.by,reward:trunc(f.reward,80),status:'active',at:Date.now()});
  ui.rw=null;render();toast('Reward added');
});
main.addEventListener('keydown',e=>{if(e.target.id==='ans'&&e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();nextQuestion(1);}});

/* Rating dots fill in sequence after a tap */
main.addEventListener('click',e=>{
  const b=e.target.closest('[data-rate],[data-arate],[data-bl]');if(!b||rmq.matches)return;
  const attr=b.hasAttribute('data-rate')?'data-rate':b.hasAttribute('data-arate')?'data-arate':'data-bl';
  const nb=main.querySelector(`[${attr}="${CSS.escape(b.getAttribute(attr))}"][data-v="${b.dataset.v}"]`);if(!nb)return;
  nb.parentElement.querySelectorAll('.f').forEach((x,i)=>{x.style.animationDelay=(i*40)+'ms';x.classList.add('pop');});
});

/* 3D player card: tilt, holo shine and flip */
main.addEventListener('pointermove',e=>{
  const c=e.target.closest('#card3d');if(!c||e.pointerType==='touch'&&!c.classList.contains('tilting'))return;
  const r=c.getBoundingClientRect(),px=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),py=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
  c.classList.add('tilting');
  c.style.setProperty('--ry',((px-.5)*22).toFixed(1)+'deg');c.style.setProperty('--rx',(-(py-.5)*16).toFixed(1)+'deg');
  c.style.setProperty('--mx',(px*100).toFixed(0)+'%');c.style.setProperty('--my',(py*100).toFixed(0)+'%');
});
main.addEventListener('pointerdown',e=>{const c=e.target.closest('#card3d');if(c&&e.pointerType==='touch')c.classList.add('tilting');});
const untilt=e=>{const c=e.target.closest&&e.target.closest('#card3d');if(!c)return;c.classList.remove('tilting');['--rx','--ry'].forEach(v=>c.style.removeProperty(v));};
main.addEventListener('pointerleave',untilt,true);main.addEventListener('pointerup',e=>{if(e.pointerType==='touch')untilt(e);},true);
const flip=c=>{c.classList.toggle('flipped');c.setAttribute('aria-pressed',c.classList.contains('flipped'));buzz();};
main.addEventListener('click',e=>{const c=e.target.closest('#card3d');if(c)flip(c);});
main.addEventListener('keydown',e=>{const c=e.target.closest&&e.target.closest('#card3d');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flip(c);}});

/* Swipe left or right to change sport */
let sw=null;
main.addEventListener('touchstart',e=>{if(ui.home||ui.tab==='rewards'||ui.tab==='settings'||document.body.classList.contains('focus')||e.touches.length>1)return;if(e.target.closest('input,textarea,select,#card3d,.drop,canvas,.card-build,.frames,table'))return;sw={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()};},{passive:true});
main.addEventListener('touchend',e=>{if(!sw)return;const t=e.changedTouches[0],dx=t.clientX-sw.x,dy=t.clientY-sw.y,dt=Date.now()-sw.t;sw=null;
  if(Math.abs(dx)>80&&Math.abs(dy)<45&&dt<650){const i=SPORT_KEYS.indexOf(ui.sport),j=(i+(dx<0?1:-1)+SPORT_KEYS.length)%SPORT_KEYS.length;buzz();enterSport(SPORT_KEYS[j],ui.tab);}},{passive:true});

/* Drag to frame the card photo */
let drag=null;
main.addEventListener('pointerdown',e=>{
  const ph=e.target.closest('#cardPhoto');if(!ph||!ui.pf)return;
  const r=ph.getBoundingClientRect(),c=ui.pf.draft.card;
  drag={x0:e.clientX,y0:e.clientY,cx:c.x,cy:c.y,w:r.width,h:r.height,el:ph};
  ph.setPointerCapture(e.pointerId);e.preventDefault();
});
main.addEventListener('pointermove',e=>{
  if(!drag||!ui.pf)return;
  const c=ui.pf.draft.card,k=100/Math.max(1,c.z);
  c.x=Math.max(0,Math.min(100,drag.cx-(e.clientX-drag.x0)/drag.w*k));
  c.y=Math.max(0,Math.min(100,drag.cy-(e.clientY-drag.y0)/drag.h*k));
  const im=drag.el.querySelector('img');if(im){im.style.objectPosition=`${c.x}% ${c.y}%`;im.style.transformOrigin=`${c.x}% ${c.y}%`;}
});
const endDrag=()=>{if(drag){drag=null;render();}};
main.addEventListener('pointerup',endDrag);main.addEventListener('pointercancel',endDrag);

/* Profile */
$('#profileBtn').addEventListener('click',openAcct);

render();
})();
