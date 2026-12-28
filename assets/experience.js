
'use strict';
const $=s=>document.querySelector(s);
const ns='http://www.w3.org/2000/svg';
function shape(root,node,attrs){const x=document.createElementNS(ns,node);for(let key in attrs)x.setAttribute(key,attrs[key]);root.append(x)}
for(let j=0;j<19;j++)shape($('#rings'),'ellipse',{rx:289+j*5.5,ry:170+j*7.6,transform:'rotate('+(-j*1.9)+')',opacity:.57-.029*j,'stroke-width':1.05});
for(let i=0;i<10;i++){
let r=312+i*8.4;
shape($('#track'),'circle',{r,opacity:.18+.045*i,'stroke-width':1.1});
shape($('#track'),'circle',{r,opacity:.65,'stroke-width':i%3?1.4:3.8,'stroke-dasharray':(21+i*8)+' 2700',transform:'rotate('+(i*113)+')'});
}
for(let i=0;i<96;i++)shape($('#track'),'path',{d:'M0 -300v'+(i%8===0?10:4),transform:'rotate('+i*3.75+')',opacity:i%8===0?.85:.48,'stroke-width':1.25});
// Keep the line work still. Only the five lights get a new transform each frame.
const stage=$('.stage'), motion=$('.motion'), engine=$('.engine'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const lights=[],tracks=[...document.querySelectorAll('.rim')];
for(let [i,phase,radius] of [[0,0.7,378],[0,2.86,345],[0,5.2,362],[1,4.64,353],[1,1.4,387]]){
 const dot=document.createElement('i');dot.className='spark';tracks[i].append(dot);
 lights.push({dot,i,phase,radius});
}
let paused=false,inside=true,raf=0,angle=0,last=0,scale=[];
function paint(){
 for(const l of lights){
 const a=l.phase+(l.i?-0.72:1)*angle,d=l.radius*scale[l.i];
 l.dot.style.transform='translate3d('+(d*Math.cos(a)-4.5)+'px,'+(d*Math.sin(a)-4.5)+'px,0) rotate('+(a+Math.PI/2)+'rad)';
 }
}
function resize(){scale=tracks.map(t=>t.offsetWidth/800);paint()}
function frame(now){if(last) angle+=Math.min(64,now-last)*.00031;last=now;paint();raf=requestAnimationFrame(frame)}
function sync(){
 cancelAnimationFrame(raf);last=0;
 stage.classList.toggle('stillGalaxy',paused||!inside||reduced.matches||document.hidden||stage.classList.contains('ready'));
 if(!paused&&inside&&!reduced.matches&&!document.hidden&&!stage.classList.contains('ready'))raf=requestAnimationFrame(frame);
}
motion.onclick=()=>{paused=!paused;motion.title=paused?'Play motion':'Pause motion';motion.setAttribute('aria-label',motion.title);motion.querySelector('path').setAttribute('d',paused?'M7 4v16l12-8z':'M8 5v14M16 5v14');sync()};
resize();sync();
window.addEventListener('resize',resize);
reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{inside=e.isIntersecting;sync()}).observe(stage);
// Fictional example from the five-shopper concept. Fixed scores, no requests.
const shoppers=[
 ['Marcus','2022 Porsche 911','4 min ago','Just looking for now. Any more pictures?','Cold 20','Looking for now. Asked for photos.'],
 ['Tanya','2021 BMW M340i','38 min ago','Can I stop by this afternoon? I would like to finance.','Hot 90','Wants to visit today and asked about financing.'],
 ['Luis','2020 Mercedes-Benz GLE','2 hr ago','Could I test drive it sometime next week?','Warm 55','He wants a test drive next week.'],
 ['Erin','2018 Toyota 4Runner','3 hr ago','Does it come with two keys?','Warm 45','Asked about the keys. No timing yet.'],
 ['Chris','2021 Ford F-150','Yesterday','I have a trade and want to buy this week.','Hot 80','Has a trade and wants to buy this week.']
];
// Original side profiles, drawn for this demo. No external vehicle assets.
const profiles={
 sedan:['M19 102L28 80Q38 72 105 65Q153 30 184 29L240 29Q262 30 304 58L359 67Q372 70 375 81L379 103L367 112L327 119H58L22 109Z','M118 65Q154 35 186 34L236 34Q259 36 293 58L279 62Z','M207 33L204 64M249 36L270 62','M121 66Q117 81 123 110M205 64L201 110M277 63L257 100'],
 coupe:['M18 104L27 86Q41 73 103 67Q159 29 200 31Q242 31 300 56Q319 64 360 64L373 76L379 104L365 113L310 119H57L21 110Z','M119 66Q161 35 197 36Q226 35 273 57L264 60Z','M217 36L229 64','M127 67Q124 93 135 110M233 63L222 105'],
 suv:['M20 102L23 69Q24 62 40 60L102 54L145 22Q153 17 169 17L318 17L343 15L360 42L370 55L378 96L373 109L347 116H55L22 109Z','M114 54L151 25Q158 22 178 22L325 22L346 48L302 53Z','M204 19L201 56M275 19L277 55M325 22L339 49','M116 57Q113 80 121 108M202 56L201 108M277 55L263 101'],
 truck:['M18 106L21 64L36 57L110 53L145 22Q154 16 165 16H237L244 21L248 57H372L375 91L380 95V106L349 113H62L22 111Z','M120 53L150 27Q156 22 168 22H233L237 54Z','M190 21L190 56','M119 56V107M190 56V107M241 54V105M249 60V106']
};
const coats=[['Cobalt','#8bc8ff','#5475fc','#172a88','#070c3b'],['Pearl','#ffffff','#e0f2ff','#95accc','#273957'],['Midnight','#93a5ce','#304473','#101539','#030126']];
function wheel(x,large){
 const spokes=Array.from({length:10},(_,j)=>`<path transform="rotate(${36*j})" d="M-2-3L-4-18L1-19L2-14L1-4Z" fill="url(#rimG)" stroke="#bedeff" stroke-width=".38"/>`).join('');
 return `<g transform="translate(${x} 107) scale(${large?1.07:1})"><circle r="28.5" fill="#03051b" stroke="#1b2850" stroke-width="2"/><circle r="24" stroke="#374059" fill="#080b1f"/><circle r="20" stroke="url(#rimG)" stroke-width="2.5" fill="#152043"/><circle r="13" fill="#4e5b7e" stroke="#0b0e28" stroke-width="3"/><path fill="#5475fc" d="M11 -10Q19 0 11 10L7 5V-5Z"/>${spokes}<circle r="5.4" fill="#080d29" stroke="#c9dfff" stroke-width="1.3"/><circle r="1.8" fill="#849dc9"/></g>`;
}
function car(shape,color){
 const [body,glass,pillars,doors]=profiles[shape],tall=shape==='truck'||shape==='suv', [,hi,mid,lo,ink]=coats[color];
 return `<svg class="auto" viewBox="0 0 400 150" aria-hidden="true" focusable="false">
 <defs>
 <linearGradient id="paintG" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${hi}"/><stop offset=".09" stop-color="${mid}"/><stop offset=".34" stop-color="${lo}"/><stop offset=".45" stop-color="${hi}"/><stop offset=".55" stop-color="${mid}"/><stop offset=".73" stop-color="${lo}"/><stop offset=".89" stop-color="${mid}"/><stop offset=".92" stop-color="${ink}"/><stop offset="1" stop-color="#050925"/></linearGradient>
 <linearGradient id="paneG" x2=".3" y2="1"><stop stop-color="#77b6fb"/><stop offset=".25" stop-color="#334a7c"/><stop offset=".7" stop-color="#071632"/><stop offset="1" stop-color="#04041d"/></linearGradient>
 <linearGradient id="rimG" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="white"/><stop offset=".55" stop-color="#526a8f"/><stop offset="1" stop-color="#b6cbe1"/></linearGradient>
 <radialGradient id="floorG"><stop stop-color="#030126" stop-opacity=".95"/><stop offset="1" stop-color="#030126" stop-opacity="0"/></radialGradient>
 <clipPath id="bodyClip"><path d="${body}"/></clipPath><clipPath id="glassClip"><path d="${glass}"/></clipPath>
 </defs>
 <ellipse fill="url(#floorG)" cx="200" cy="133" rx="199" ry="12"/>
 <path d="${body}" fill="url(#paintG)" stroke="${hi}" stroke-width=".95"/>
 <g clip-path="url(#bodyClip)">
 <path d="M10 91Q35 66 97 68L356 60L381 68Q331 62 244 68L117 73Q61 66 10 91" fill="white" opacity=".47"/>
 <path d="M28 99L98 78L312 70L357 78L275 77Q188 90 132 91Z" fill="${ink}" opacity=".28"/>
 <path d="M110 104Q239 99 276 84L268 99L258 104Z" fill="${hi}" opacity=".46"/>
 <path d="M107 110L272 107L266 111L110 114Z" fill="${ink}"/>
 <path d="${doors}" fill="none" stroke="${ink}" stroke-width=".9" opacity=".7"/>
 <path d="M11 95L42 91L37 105H14M350 96L390 91V105L353 106Z" fill="#0a1231"/>
 <path d="M26 83L57 78L48 86L26 88Z" fill="#061134" stroke="${lo}"/><path d="M25 84L53 80L46 85L26 86Z" fill="white" stroke="#aec4ff" stroke-width="1.2"/>
 <path d="M338 67L382 70V81L355 77Z" fill="#0c1438"/><path d="M346 70L376 72" stroke="#aec4ff" stroke-width="2"/>
 <path d="M${shape==='coupe'?'207 72h13':'166 72h11 M221 70h11'}" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M44 120V104a35 35 0 0 1 70 0V122M275 120V104a35 35 0 0 1 70 0V120" fill="#02031d" stroke="${lo}" stroke-width="2"/>
 <path d="M44 103Q50 64 84 69M276 103Q282 64 317 69" stroke="${hi}" fill="none" opacity=".7"/>
 </g>
 <path d="${glass}" fill="url(#paneG)" stroke="#c4e8ff" stroke-width="1.25"/>
 <g clip-path="url(#glassClip)"><path d="M188 16L148 70H162L203 16M276 11L240 66H278L319 11" fill="#b1d1ff" opacity=".14"/>
 <path d="${pillars}" fill="none" stroke="#060d25" stroke-width="6"/></g>
 <path transform="translate(129 ${tall?54:65})" d="M-5 1L-12-4Q-12-10 2-8L5-3L1 1Z" fill="${mid}" stroke="${ink}" stroke-width="1.4"/>
 ${wheel(79,tall)}${wheel(310,tall)}
 </svg>`
}

const order=[1,4,2,3,0];
const pathNames=['Choose a shopper','Work the lead','Edit a text','Set a visit','Visit brief','Follow up','Manage recon'];
const clients=[
 ['coupe','911','Offer more photos','I can send more photos of the 911. Which angles would help?', 'Walk around the car','I can show you the 911 in person. Would a quick walk-around help?', 'Tomorrow','Can I see it tomorrow after 2?'],
 ['sedan','M340i','Invite her for a test drive','The M340i is here. Want to take it for a drive this afternoon? We can go over financing too.', 'Talk about financing first','We can go over financing on the M340i when you stop by. What time works this afternoon?', 'Today','I can be there after 2 today. What time works?'],
 ['suv','GLE','Offer a test drive','I can get the GLE ready for a test drive next week. Would Tuesday work?', 'Ask about timing','Which afternoon next week works for you to drive the GLE?', 'Next Tuesday','Next Tuesday after 2 works for me.'],
 ['suv','4Runner','Check the keys','I’ll check both keys on the 4Runner before you come by. Would tomorrow afternoon work?', 'Invite her to see it','Let’s check the keys together and take the 4Runner for a drive. Are you free tomorrow?', 'Tomorrow','Thanks. Can I stop by tomorrow after 2?'],
 ['truck','F-150','Ask about the trade','What are you trading in? Bring it by this afternoon and we can look at it while you drive the F-150.', 'Offer a test drive','Want to try the F-150 this afternoon? We can look at your trade while you’re here.', 'Today','I can bring my trade today after 2.']
];
const miles=[['18,410','22,160','31,240'],['32,810','25,470','41,920'],['46,570','38,920','51,850'],['64,820','72,490','58,200'],['41,220','32,060','26,340']];
const paths={
 right:'M4 12h16m-6-6 6 6-6 6',left:'M20 12H4m6-6-6 6 6 6',tick:'M4 12l5 5 11-11',drop:'M6 9l6 6 6-6',chev:'M9 5l7 7-7 7',
 redo:'M3 4v6h6M3 10a9 9 0 1 1 2 8',send:'M3 3l18 9-18 9 3-9-3-9Zm3 9h15',calendar:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4m-7 8 2 2 4-4',
 clock:'M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18Zm0 4v5l4 2',spark:'M10 4Q10 13 2 13 10 13 10 22 10 13 18 13 10 13 10 4ZM19 2v6m-3-3h6',map:'M5 6h14M5 12h14M5 18h14'
};
const icon=k=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const escapeText=t=>String(t).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const title=t=>`<h2 id="heading" tabindex="-1">${t}</h2>`;
const hint=t=>`<p class="guide">${t}</p>`;
const cmd=(k,t,c='primary',extra='')=>`<button type="button" class="${c}" data-action="${k}" ${extra}>${t}</button>`;
const agree=()=>icon('tick');
const action=(k,label,arrow='right')=>cmd(k,label+(arrow?icon(arrow):''));
const back=()=>cmd('back',icon('left'),'prev','aria-label="Go back"');
const controls=(next,prepend=back())=>`<div class="actions">${prepend}${next}</div>`;
const bubble=(txt,kind='')=>`<div class="bubble ${kind}">${escapeText(txt)}</div>`;
const screenEl=$('#screen'),stepsButton=$('#steps'),bar=$('.rail');
let S,step,menu,finalPage;
function initCustomer(id=1){
 return {id,plan:0,via:1,date:0,draft:null,sent:null,time:1,booked:false,car:0,matched:false,clock:0,logged:{},stage:0};
}
function resetTour(){S=initCustomer();S.pick=null;step=1;menu=false;finalPage=false;paintStep(0,true)}
const nameOf=()=>shoppers[S.id][0], info=()=>clients[S.id], day=()=>days()[S.date];
const at=()=>times[S.time];
const draft=()=>S.draft??('Hi '+nameOf()+'! '+info()[3+2*S.plan]);
const chosen=()=>coats[S.car][0]+' '+info()[1];
const slot=()=>day()+' · '+at();
function cover(shape,color,model,line,mark=''){
 return `<div class="cover"><div class="coverLine"><div><b>${model}</b><small>${line}</small></div>${mark?'<span>'+mark+'</span>':''}</div>${car(shape,color)}<div class="road"></div></div>`;
}
function choice(key,value,label,active,sub=''){
 return cmd(key+'-'+value,`<span>${label}${sub?'<small>'+sub+'</small>':''}</span><i class="radio">${active?agree():''}</i>`,'choice','aria-pressed="'+active+'"');
}
function choices(){
 if(S.pick===null)return title('Who do you call first?')+hint('Pick a shopper to see Sterzo’s ranking. All five shoppers and their scores are made up.')+
 `<div class="leads">${shoppers.map(([n,v,t,m],i)=>cmd('pick-'+i,`<span class="vehicle"><b>${n}</b> ${v}</span><span class="when">${t}</span><span class="reply">${m}</span>${icon('chev')}`,'lead')).join('')}</div>`;
 const pick=shoppers[S.pick][0],first=S.pick===1;
 return title('Sterzo puts Tanya first.')+`<div class="compare"><span>${first?'You picked Tanya too.':'You picked '+pick+' (#'+(order.indexOf(S.pick)+1)+').'} </span>${cmd('again',icon('redo')+'Pick again','again')}</div>
 <ol class="ranks">${order.map((id,i)=>{
 let [n,,,,score,why]=shoppers[id];
 return `<li class="rank ${S.pick===id?'picked':''}"><span class="pos">${i+1}</span><b>${n}<span class="pick">${agree()} Your pick</span></b><span class="heat">${score}</span><span class="reply">${why}</span></li>`
 }).join('')}</ol>`+controls(action('work-1',first?'Work Tanya’s lead':'Go with Tanya'),first?'':cmd('work-'+S.pick,'Go with '+pick,'outline'));
}

const channels=['Call','Text','Email'];
const times=['10:00 AM','2:30 PM','3:30 PM','4:30 PM'];
const days=()=>[...new Set([info()[6],'Tomorrow','Friday','Next Tuesday','Today'])].slice(0,3);
const baseDraft=()=> 'Hi '+nameOf()+'! '+info()[3+2*S.plan];
const tabs=(kind,items,current)=>'<div class="switcher">'+items.map((name,j)=>cmd(kind+'-'+j,name,'seg','aria-pressed="'+(current===j)+'"')).join('')+'</div>';
function work(){
 const [n,v,t,msg,score]=shoppers[S.id];
 return title(n+'’s lead')+hint(v+' · '+t+' · '+score)+bubble(msg)+
 '<div class="formTitle">How would you reach '+n+'?</div>'+tabs('via',channels,S.via)+
 '<div class="formTitle">What would you lead with?</div><div class="choiceList">'+[0,1].map(i=>choice('plan',i,info()[2+i*2],i===S.plan)).join('')+'</div>'+
 controls(action('text',['Plan the call','Review the draft','Draft an email'][S.via]));
}
function texting(){
 const n=nameOf(),call=S.via===0,txt=S.via===1;
 if(S.sent!==null){
 const follow=txt&&S.sent===baseDraft()&&S.id===1&&S.plan===0;
 return title(call?'Call notes':txt?'Text preview':'Email preview')+hint('Practice only. '+(call?'No call was placed.':'Nothing was sent.'))+
 '<div class="thread"><div class="whoLine">'+(call?'Your talking points':'Your message to '+n)+'</div>'+bubble(S.sent,'out')+
 (follow?'<div class="whoLine">Tanya · Sample reply</div>'+bubble(info()[7]):'<div class="separate"><b>Next example</b><p>Suppose '+n+' wants to visit. Pick a time and see how you’d track the appointment.</p></div>')+'</div>'+
 controls(action('schedule','Plan a visit'),cmd('revise','Edit','outline'));
 }
 const caption=call?'Call notes':txt?'AI draft':'Email draft';
 return title(channels[S.via]+' '+n)+hint(call?'Edit your talking points. No call will be placed.':txt?'Edit the sample AI draft before you send it.':'Edit this sample email. Nothing will be sent.')+bubble(shoppers[S.id][3])+
 `<div class="editor"><div class="editTop"><label for="message">${txt?icon('spark'):''} ${caption}</label>${cmd('restore','Reset','simple')}</div><textarea id="message" rows="4" maxlength="260" autocomplete="off" spellcheck="false" aria-describedby="count">${escapeText(draft())}</textarea><small id="count">${draft().length} / 260</small></div>`+
 controls(cmd('send',call?'Review call notes':'Simulate send'+icon('send'),'primary',draft().trim()?'':'disabled'));
}
function schedule(){
 return title(S.booked?'Visit scheduled.':'Set a visit')+hint(nameOf()+' · '+shoppers[S.id][1])+
 '<div class="dayPanel"><div class="dayTop">'+icon('calendar')+'Test drive<small>Sample dates</small></div>'+tabs('date',days(),S.date)+
 '<div class="formTitle">Choose a time</div><div class="timeGrid">'+times.map((v,i)=>cmd('time-'+i,v,'slot','aria-pressed="'+(S.time===i)+'"')).join('')+'</div></div>'+
 `<div class="notice ${S.booked?'set':''}">${icon(S.booked?'tick':'clock')}<div><b>${slot()}</b><small>${S.booked?'Saved in the demo only.':'Choose a day and time, then confirm.'}</small></div></div>`+
 controls(S.booked?action('inventory','View visit brief'):action('confirm','Set appointment','tick'));
}
const wants=[['under 25,000 mi',25000],['under 30,000 mi',30000],['under 40,000 mi',40000],['under 60,000 mi',60000],['under 35,000 mi',35000]];
const fits=i=>Number(miles[S.id][i].replace(',',''))<wants[S.id][1];
function inventory(){return visitSummary()}
function clockData(){
 const hour=S.time===0?10:S.time+1;
 const t=d=>(hour+d)+(S.time===0?':00 AM':':30 PM');
 return [[t(-1),'Before the visit','Confirm the appointment and get the '+chosen()+' ready for '+nameOf()+'.'],
 [at(),'Visit due','Has '+nameOf()+' arrived? Check the appointment and log the visit.'],
 [t(1),'After the test drive','Call '+nameOf()+' about the '+info()[1]+'. What questions came up on the drive?'],
 ['9:00 AM',S.logged[3]?'Follow-up complete':S.logged[2]?'Next morning':'Overdue call',S.logged[3]?'Today’s follow-up is done.':S.logged[2]?'Check in with '+nameOf()+' and agree on a next step.':'No call logged after the drive. Call '+nameOf()+' now before the lead goes cold.']][S.clock];
}

function taskText(){
 const [,kind,detail]=clockData();
 return `<div class="taskWhen">${kind}</div><p>${detail}</p>`;
}
const logActions=['Mark confirmed','Log visit','Log call','Mark follow-up done'];
function clockControls(){
 const [when]=clockData();
 $('#hour').textContent=when;$('#clockDay').textContent=S.clock===3?'Next day':day();
 $('#slider').style.setProperty('--level',100*S.clock/3+'%');$('#slider').setAttribute('aria-valuetext',$('#clockDay').textContent+', '+when);
 $('#task').classList.toggle('late',S.clock===3&&!S.logged[2]&&!S.logged[3]);$('#task').innerHTML=taskText();$('#log').setAttribute('aria-pressed',String(!!S.logged[S.clock]));
 $('#log').innerHTML=S.logged[S.clock]?agree()+' Done · Undo':logActions[S.clock];
 document.querySelectorAll('.tickLabel').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===S.clock)));
}
function follow(){
 return title('What needs attention?')+hint(nameOf()+' · '+chosen()+' · '+at())+
 `<div class="clockFace"><div class="watch">${icon('clock')}<span id="hour"></span><small id="clockDay"></small></div>
 <input aria-label="Simulated time" type="range" min="0" max="3" step="1" value="${S.clock}" id="slider">
 <div class="ticks">${['Before','Visit','After','Next day'].map((x,i)=>cmd('tick-'+i,x,'tickLabel')).join('')}</div></div>
 <div class="taskBox"><div id="task" aria-live="polite"></div><button type="button" id="log" class="log" data-action="log"></button></div>
 <p class="micro">Skip the call and try “Next day” to see what’s overdue.</p>`+
 controls(action('recon','Try Sterzo Recon'));
}
const stages=['Check-in','Detail','Photos','On lot'],jobs=['Waiting on a VIN scan and damage check.','Interior cleaning is holding up photos.','Still needs interior photos before it goes on the lot.','Prep is complete. The car is ready to show.'];
function recon(){
 return title(S.stage===3?'Ready for the lot.':'Move a car through recon')+hint('Another trade-in just arrived. Who has it now?')+
 cover('coupe',1,'2022 Porsche 911','Pearl · Stock 582',stages[S.stage])+
 `<div class="reconGrid">${stages.map((s,i)=>cmd('stage-'+i,`<i>${i<S.stage?agree():i+1}</i><span>${s}</span>`,'milestone','aria-label="Move car to '+s+'" aria-pressed="'+(i===S.stage)+'" data-past="'+(i<S.stage)+'"')).join('')}</div>
 <div class="notice"><div><b>${['Mia · Intake','Alex · Detail','Jay · Photography','Sam · Sales'][S.stage]}</b><small>${jobs[S.stage]}</small></div></div>`+
 controls(action(S.stage===3?'finish':'move',['Send to detail','Send to photos','Move to lot','Finish tour'][S.stage]));
}
function finish(){
 const items=[[nameOf(),S.sent?['Call notes','Text preview','Email preview'][S.via]:'Sample shopper'],[slot(),S.booked?'Visit scheduled':'Example visit'],[chosen(),S.matched?(fits(S.car)?'Matched':'Backup'):'Example car'],['Follow-up',S.logged[3]?'Complete':S.logged[2]?'Call logged':'Call pending'],['Sterzo Recon · Stock 582','On lot']];
 return title('Want to see this at your dealership?')+hint('Walk through Sterzo Sales and Sterzo Recon with us. We’ll show you how they fit your sales and recon process.')+
 '<div class="recap">'+items.map(([a,b])=>'<div><strong>'+a+'</strong><span>'+b+'</span></div>').join('')+'</div>'+
 cmd('booking','Book a demo '+icon('right'),'finishCta')+
 '<div class="otherWay">'+cmd('restart','Start over','')+cmd('done','Back to galaxy','')+'</div>';
}
function jump(){
 return title('Explore the demo')+hint('Choose any step. Skipped steps use sample details.')+`<div class="jumpList">${pathNames.map((n,i)=>cmd('jump-'+(i+1),`<i>0${i+1}</i>${n}${icon('chev')}`,'jump','aria-current="'+(i+1===step?'step':'false')+'"')).join('')}</div>`+controls(cmd('return','Resume demo','primary'),cmd('restart','Start over','outline'));
}

function paintStep(dir=1,silent=false,focusKey=''){
 const quiet=silent||reduced.matches||paused;
 for(const a of screenEl.getAnimations())a.cancel();
 document.querySelectorAll('.depart').forEach(el=>el.remove());
 if(!quiet&&screenEl.childNodes.length&&dir!==0){
   const old=screenEl.cloneNode(true);
   old.removeAttribute('id');old.querySelectorAll('[id]').forEach(e=>{e.id='prev-'+e.id});
   old.querySelectorAll('[fill],[stroke]').forEach(e=>{for(const attr of ['fill','stroke']){const v=e.getAttribute(attr);if(v?.startsWith('url(#'))e.setAttribute(attr,v.replace('#','#prev-'))}});
   old.querySelectorAll('label[for]').forEach(e=>e.removeAttribute('for'));
   old.querySelectorAll('[data-action]').forEach(e=>e.removeAttribute('data-action'));
   old.classList.add('depart');old.inert=true;old.setAttribute('aria-hidden','true');old.style.height=screenEl.offsetHeight+'px';
   $('.paperBody').append(old);
   old.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+(-dir*19)+'px)'}],{duration:150,fill:'forwards',easing:'ease-out'}).onfinish=()=>old.remove();
 }
 $('#appname').textContent=menu||finalPage?'Sterzo':step===7?'Sterzo Recon':'Sterzo Sales';
 stepsButton.innerHTML=(menu?'Close':'Step '+step+' / 7')+icon('drop');
 stepsButton.setAttribute('aria-expanded',String(menu));
 stepsButton.setAttribute('aria-label',menu?'Close step menu':'Step '+step+' of 7. Choose another step');
 bar.style.setProperty('--progress',step/7*100+'%');
 screenEl.innerHTML=(menu?jump:finalPage?finish:[null,choices,work,texting,schedule,inventory,follow,recon][step])();
 if($('#slider')){$('#slider').oninput=e=>{S.clock=+e.target.value;clockControls()};clockControls()}
 if($('#message'))$('#message').oninput=e=>{S.draft=e.target.value;$('#count').textContent=S.draft.length+' / 260';$('[data-action="send"]').disabled=!S.draft.trim()};
 bookVisible();if(silent)return;
 const element=focusKey?screenEl.querySelector('[data-action="'+focusKey+'"]'):null;
 (element||$('#heading')).focus({preventScroll:true});
 if(!quiet){
  if(dir!==0)screenEl.animate([{opacity:0,transform:'translateX('+(dir*34)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:245,delay:54,fill:'backwards',easing:'cubic-bezier(.18,.78,.2,1)'});
  if(!dir&&focusKey.startsWith('car-'))$('#screen .auto').animate([{opacity:.55,transform:'translateX(10px)'},{opacity:1,transform:'translateX(0)'}],{duration:240,easing:'ease-out'});
  if(!dir&&focusKey.startsWith('stage-'))$('#screen .notice').animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:210});
 }
 layoutVars();
 const box=paper.getBoundingClientRect();
 if(dir!==0&&(box.top<4||box.top>innerHeight-180||box.bottom>innerHeight-6)){
   const goal=Math.max(10,Math.min(innerHeight-box.height-16,box.top>4?box.top:12));
   scrollBy({top:box.top-goal,behavior:quiet?'instant':'smooth'});
 }
}
function go(n){if(n===5||n===6&&!S.matched)chooseForVisit();const dir=n<step?-1:1;step=n;menu=false;finalPage=false;paintStep(dir)}
function handle(key){
 const [act,num]=key.split('-'),i=Number(num);
 switch(act){
 case 'pick':S.pick=i;return paintStep();
 case 'again':S.pick=null;return paintStep(-1);
 case 'work':if(i!==S.id)S={...initCustomer(i),pick:S.pick,stage:S.stage};return go(2);
 case 'plan':if(i===S.plan)return;S.plan=i;S.draft=S.sent=null;return paintStep(0,false,key);
 case 'text':S.sent=null;return go(3);
 case 'restore':S.draft=null;paintStep(0);$('#message').focus({preventScroll:true});return;
 case 'send':if(!draft().trim())return;S.sent=draft().trim();return paintStep();
 case 'revise':S.sent=null;return paintStep(-1);
 case 'schedule':return go(4);
 case 'via':if(i===S.via)return;S.via=i;S.sent=S.draft=null;return paintStep(0,false,key);
 case 'date':case 'time':if(S[act]!==i){S[act]=i;S.booked=false;S.logged={};S.clock=0;return paintStep(0,false,key)}return;
 case 'confirm':S.booked=true;return paintStep();
 case 'inventory':return go(5);
 case 'match':S.matched=true;return go(6);
 case 'tick':S.clock=i;$('#slider').value=i;clockControls();return;
 case 'log':S.logged[S.clock]=!S.logged[S.clock];clockControls();return;
 case 'recon':return go(7);
 case 'move':case 'stage':S.stage=act==='move'?Math.min(3,S.stage+1):i;return paintStep(0,false,'stage-'+S.stage);
 case 'finish':finalPage=true;return paintStep();
 case 'back':return go(Math.max(1,step-1));
 case 'jump':return go(i);
 case 'return':menu=false;return paintStep(-1);
 case 'restart':S=initCustomer();S.pick=null;return go(1);
 case 'booking':return openBooking();
 case 'done':return reveal(false,null);
 }
}
screenEl.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!changing&&b&&!b.disabled)handle(b.dataset.action)});
stepsButton.onclick=()=>{if(changing)return;menu=!menu;paintStep(menu?1:-1)};

const featureDialog=$('#info');let moreTrigger;
const dialog=$('#booking');
document.addEventListener('sterzo:booking',()=>{
 if(featureDialog.open){featureDialog.close();if(moreTrigger?.isConnected)moreTrigger.focus({preventScroll:true})}
 if(watching)pauseFilm();
 stopWatch();
});
const copyButton=$('#copy');
if(navigator.clipboard?.writeText){
 copyButton.hidden=false;
 copyButton.onclick=async()=>{
  try{await navigator.clipboard.writeText($('#addr').textContent);copyButton.textContent='Copied'}
  catch{copyButton.textContent='Select address to copy'}
  setTimeout(()=>{copyButton.textContent='Copy address'},2600);
 };
}
function bookVisible(){
 const rect=$('.copy .book').getBoundingClientRect();
 const show=rect.top<0||rect.bottom>innerHeight;
 paper.classList.toggle('needBook',show&&(!finalPage||menu));
}
addEventListener('scroll',()=>{if(isOpen||changing)bookVisible()},{passive:true});addEventListener('resize',bookVisible);


const portal=$('.portal'),paper=$('.paper'),closeDemo=$('.x');
const clamp=x=>Math.max(0,Math.min(1,x)), ease=x=>x*x*(3-2*x), out=x=>1-(1-x)**3;
let savedY=null,autoY=null,progress=0,isOpen=false,changing=false,tween=0,returnTo=portal;
const mediaPhone=()=>matchMedia("(max-width:699px), (max-width:760px) and (min-height:601px)").matches;
const set=(k,v)=>stage.style.setProperty('--'+k,v);

const fullWidth=matchMedia('(max-height:560px) and (min-width:520px)');
function focusFilm(){
 const full=watching&&fullWidth.matches;
 for(const el of document.querySelectorAll('.hero header,.copy,#journey,footer,.skip'))el.inert=full;
}
fullWidth.addEventListener('change',focusFilm);
const movie=$('#cinema'),viewport=$('.storyWindow'),playButton=$('#playMovie');
const mileageValue=(id,i)=>Number(miles[id][i].replace(',',''));
function candidates(id){
 return [0,1,2].filter(i=>mileageValue(id,i)<wants[id][1]).sort((x,y)=>mileageValue(id,x)-mileageValue(id,y));
}
function chooseForVisit(){
 const eligible=candidates(S.id);
 S.car=eligible[0]??0;S.matched=eligible.length>0;
}
function visitSummary(){
 const make=info()[1],n=nameOf(),v=chosen(), count=candidates(S.id).length;
 return title(n+'’s test drive')+hint(slot())+
 cover(info()[0],S.car,shoppers[S.id][1],coats[S.car][0]+' · Stock '+(410+S.id*3+S.car),miles[S.id][S.car]+' mi')+
 '<div class="visitBrief"><b>'+n+'’s request · '+make+' '+wants[S.id][0]+'.</b><p>'+(count===1?'One vehicle fits.':count+' vehicles fit. The '+v+' has the lowest mileage.')+'</p></div>'+
 '<div class="notice"><div><b>Before the visit</b><small>Confirm the appointment and have the keys ready.</small></div></div>'+
 controls(action('match','See the follow-up'));
}
const pickTruck=candidates(4)[0];
const rig=(shape='truck',paint=pickTruck)=>'<div class="ride"><div class="lane"></div>'+car(shape,paint)+'</div>';
const portrait='<span class="portrait">C</span>';
const demoLine=(label,more)=>'<div class="stamp"><b>'+label+'</b><span>'+more+'</span></div>';
const board=(isDone)=>'<div class="checks">'+['Intake','Detail','Photos','On lot'].map((name,i)=>'<span class="'+(i===0||isDone?'filled':'')+'"><i>'+(i===0||isDone?agree():i+1)+'</i>'+name+'</span>').join('')+'</div>';
const poster=(prefix)=>{
 const suv=car('suv',1).replaceAll('id="','id="'+prefix).replaceAll('url(#','url(#'+prefix);
 return `<div class="keyArt" aria-hidden="true">
   <div class="ridge far"></div><div class="ridge near"></div><div class="tarmac"></div>
   <div class="typeLock"><small>2018 TOYOTA 4RUNNER</small><strong>Weekend<br>ready.</strong></div>
   <div class="heroSUV">${suv}</div><div class="glint"></div>
 </div>`
};
const stripArt=()=>'<div class="cutBar"><span>01</span><div></div><div></div><div></div><div></div><i></i><span>03</span></div>';
const badge=(a,b)=>'<div class="ft"><b>'+a+'</b><span>'+b+'</span></div>';
const tickF='<i class="markF">'+icon('tick')+'</i>';
const barF=(label,sub='')=>'<div class="barF rise">'+tickF+label+'<span>'+sub+'</span></div>';
const slipF=(a,b,rows)=>'<div class="ticketF">'+badge(a,b)+rows.map(i=>barF(...i)).join('')+'</div>';
const carF=(s,clr)=>'<div class="carF"><div class="asphalt"></div>'+car(s,clr)+'</div>';
const roadF=(a,b,m,c,caption)=>badge(a,b)+carF(m,c)+'<div class="lowF rise">'+caption+'</div>';
const stillF=(p)=>'<div class="artF">'+poster(p)+'</div>';
const reelF=[
 ['Sterzo','Who gets the first call?','Lead alerts and rankings for independent dealers.',
 '<div class="ticketF queueF">'+badge('New lead','Hot 80')+'<div class="quoteF"><b>Chris · F-150</b><br>“I have a trade and want to buy this week.”</div></div><div class="stripF rise">Erin · 4Runner<span>Warm 45</span></div>'],
 ['Sterzo','Find the right truck.','Match the wanted list to daily inventory imports.',
 roadF('Ford F-150','Under 35,000 mi','truck',0,tickF+'Match · 26,340 mi')],
 ['Sterzo','AI drafts. You send.','Calls, texts and email stay with the lead.',
 '<div class="ticketF">'+badge('Text draft','Chris')+'<div class="quoteF">“Bring your trade and try the F-150 Friday at 10?”</div><div class="approvalF rise">'+tickF+'Text consent recorded</div></div>'],
 ['Sterzo','Own the follow-up.','Set appointments and track the next call.',
 '<div class="ticketF timeF">'+badge('Friday','Chris')+'<div class="apptF"><b>10:00</b> Test drive</div><div class="apptF rise"><b>11:00</b> Follow-up call</div></div>'],
 ['Sterzo Recon','Trade in. Check in.','VIN scan, damage photos and recon job requests.',
 badge('Toyota 4Runner','Chris’s trade')+carF('suv',1)+'<div class="stopsF">'+['Intake','Detail','Photos','On lot'].map(t=>'<span class="rise">'+tickF+t+'</span>').join('')+'</div>'],
 ['Sterzo','Marketplace Helper','Prepare and track listings. You post on Facebook.',
 '<div class="ticketF listingF">'+badge('Marketplace','Listing draft')+carF('suv',1)+'<div class="approvalF rise">'+tickF+'4Runner · Ready to post</div></div>'],
 ['Sterzo Studio','From lot to screen.','Turn vehicle photos into videos and social graphics.',
 stillF('filmA')+stripArt()],
 ['Social media','Plan organic posts.','Review and schedule Facebook and Instagram posts.',
 '<div class="postF">'+badge('Organic post','Draft')+stillF('filmB')+'<div class="postText rise">Where would you take this 4Runner?</div></div>'],
 ['Meta ads','Manage paid ads.','Choose who sees the ad and approve the budget.',
 '<div class="adsF">'+stillF('filmC')+'<div><b>Meta campaign</b><span class="rise">Local shoppers</span><span class="rise">Budget review</span><strong class="rise">Approval needed</strong></div></div>'],
 ['Sterzo Appraisals','Value the trade.','Appraisals for trade-ins and purchases.',
 roadF('Next buyer’s trade','Sedan','sedan',2,'Appraisal · 64,820 mi')],
 ['Desking','Compare payments.','See how a trade changes the deal.',
 '<div class="ticketF dealF">'+badge('Deal options','4Runner')+'<div class="choicesF"><span class="rise">With trade</span><span class="rise">No trade</span></div><div class="downF rise">Down payment  &nbsp; / &nbsp;  Loan term</div></div>'],
 ['Sterzo Service','Run the service lane.','From repair order to customer approval.',
 slipF('Repair order','4Runner',[['Inspection','Technician'],['Approval','Customer']])],
 ['Sterzo Systems','One platform for the whole dealership.','Book a demo','<div class="endF">sterzo.app</div>']
].map((a,i)=>[a[0]+(i===12?'':' · '+(i<6?'Live':i<9?'Planned':'In development')),a[1],a[2],a[3],3000]);

const scenes=reelF;
let filmStep=0,playing=false,watching=false,elapsed=0,showRAF=0,lastTick=null,swipe=null;
const segmentBox=$('.segments');
segmentBox.innerHTML=scenes.map(()=>'<span><i></i></span>').join('');
const strips=[...segmentBox.querySelectorAll('i')];
function updateStrips(){
 strips.forEach((el,i)=>{el.style.transform='scaleX('+(i<filmStep?1:i===filmStep?Math.max(.045,Math.min(1,elapsed/scenes[i][4])):0)+')'});
}
function transport(){
 const ended=filmStep===scenes.length-1&&elapsed>=scenes.at(-1)[4];
 playButton.innerHTML=ended?icon('redo')+'Replay':playing?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="3.5"/></svg>Pause':'<svg viewBox="0 0 24 24"><path d="M6 4l13 8-13 8Z" fill="currentColor"/></svg>Play';
 $('#rewind').disabled=filmStep===0;$('#forward').disabled=filmStep===scenes.length-1;
}
function showScene(j,dir=1){
 const [tag,head,desc,art]=scenes[j];
 filmStep=j;elapsed=0;lastTick=null;
 $('#countdown').textContent=(j+1)+' / '+scenes.length;
 movie.classList.toggle('future',j>=6 && j<12);
 $('#sourceName').textContent=j<6?'Live':j===12?'Sterzo':'Roadmap';
 viewport.querySelectorAll('.gone').forEach(el=>el.remove());
 const prev=viewport.firstElementChild;
 const move=dir!==0&&!reduced.matches&&!paused;
 if(prev){
  if(!move)prev.remove();
  else{
   prev.getAnimations({subtree:true}).forEach(a=>a.cancel());prev.classList.add('gone');prev.setAttribute('aria-hidden','true');prev.inert=true;
   for(const el of prev.querySelectorAll('[id]'))el.id='old-'+el.id;
   for(const el of prev.querySelectorAll('[fill],[stroke],[clip-path]'))for(const k of ['fill','stroke','clip-path'])if(el.getAttribute(k)?.startsWith('url(#'))el.setAttribute(k,el.getAttribute(k).replace('#','#old-'));
   prev.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX('+(-dir*100)+'%)',opacity:.2}],{duration:440,easing:'cubic-bezier(.6,0,.23,1)',fill:'forwards'}).onfinish=()=>prev.remove();
  }
 }
 const item=document.createElement('div');item.className='movieScene s'+j;
 item.innerHTML='<div class="filmCopy"><div class="filmTag">'+(j<6?tag.split(' · ')[0]:tag)+'</div><h2>'+head+'</h2><p>'+(j===12?'See Sterzo Sales and Sterzo Recon in action.':desc)+'</p></div><div class="filmVisual F">'+art+'</div>';
 viewport.appendChild(item);
 if(move){
  item.animate([{transform:'translateX('+dir*100+'%)',opacity:.45},{transform:'none',opacity:1}],{duration:440,easing:'cubic-bezier(.6,0,.23,1)'});
  if(playing){
  const fly=(sel,from,duration,delay)=>item.querySelector(sel)?.animate([from,{transform:'none',opacity:1}],{duration,delay,fill:'backwards',easing:'cubic-bezier(.19,.76,.22,1)'});
  fly('.carF .auto,.heroSUV',{transform:'translateX(18%)',opacity:.2},720,70);
  fly('.ticketF,.postF',{transform:'scale(.93)',opacity:.4},520,60);
  fly('.typeLock',{transform:'translateY(22%)',opacity:.1},460,230);
  item.querySelectorAll('.rise').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:315,delay:400+i*260,fill:'backwards',easing:'ease-out'}));
  item.querySelector('.glint')?.animate([{transform:'translateX(-160%) skewX(-22deg)'},{transform:'translateX(650%) skewX(-22deg)'}],{duration:1100,delay:590,fill:'backwards'});
  item.querySelector('.cutBar i')?.animate([{left:'9%'},{left:'91%'}],{duration:2400,delay:360,fill:'backwards'});
  }
 }
 viewport.setAttribute('aria-label',tag+'. '+head+' '+desc);
 updateStrips();transport();
}
document.addEventListener('visibilitychange',()=>{lastTick=null});
function runClock(now){
 if(!playing||!watching)return;
 if(!changing&&!document.hidden&&!dialog.open&&(inside||fullWidth.matches)){
   if(lastTick!==null)elapsed+=Math.max(0,now-lastTick);
   lastTick=now;
   if(elapsed>=scenes[filmStep][4]){
     if(filmStep===scenes.length-1){elapsed=scenes.at(-1)[4];pauseFilm();updateStrips();return}
     const carry=elapsed-scenes[filmStep][4];showScene(filmStep+1);elapsed=carry;lastTick=now;
   }
   updateStrips();
 }else lastTick=null;
 showRAF=requestAnimationFrame(runClock);
}
function pauseFilm(){
 playing=false;cancelAnimationFrame(showRAF);lastTick=null;
 // Settle the slide on its destination before pausing, including during rotation.
 viewport.querySelectorAll('.gone').forEach(node=>node.remove());
 viewport.getAnimations({subtree:true}).forEach(a=>a.cancel());
 transport();
}
function startFilm(){
 cancelAnimationFrame(showRAF);
 if(filmStep===scenes.length-1&&elapsed>=scenes.at(-1)[4])showScene(0,-1);
 playing=true;lastTick=null;transport();showRAF=requestAnimationFrame(runClock);
}
function toggleFilm(){playing?pauseFilm():startFilm()}
function moveFilm(by){
 const j=filmStep+by;
 if(j>=0&&j<scenes.length)showScene(j,by);
}
function setFilm(active,firstScene=0){
 watching=active;focusFilm();paper.classList.toggle('watching',active);movie.hidden=!active;
 paper.setAttribute('aria-labelledby',active?'sourceName':'heading');
 if(active){stopWatch();showScene(firstScene,0);if(!reduced.matches&&!paused)startFilm();else pauseFilm()}
 else{pauseFilm();viewport.replaceChildren()}
 layoutVars();
}
function enterFilm(e){
 if(changing)return;
 setFilm(true);reveal(true,portal,e.detail===0);
}
$('#exitMovie').onclick=e=>reveal(false,null,e.detail===0);
$('#showBook').onclick=()=>{pauseFilm();openBooking()};
$('#myTurn').onclick=()=>{setFilm(false);resetTour();layoutVars();bookVisible();$('#heading').focus({preventScroll:true});if(paper.getBoundingClientRect().bottom>innerHeight)paper.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'})};
$('#rewind').onclick=()=>moveFilm(-1);$('#forward').onclick=()=>moveFilm(1);playButton.onclick=toggleFilm;
viewport.addEventListener('pointerdown',e=>{if(e.isPrimary)swipe=[e.clientX,e.clientY]});
viewport.addEventListener('pointercancel',()=>swipe=null);
viewport.addEventListener('pointerup',e=>{
 if(!swipe||!e.isPrimary)return;
 const x=e.clientX-swipe[0],y=e.clientY-swipe[1];swipe=null;
 if(Math.abs(x)>42&&Math.abs(x)>Math.abs(y))moveFilm(x<0?1:-1);
 else if(Math.hypot(x,y)<10)toggleFilm();
});
movie.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();moveFilm(e.key==='ArrowLeft'?-1:1)}else if(e.key===' '&&e.target===viewport){e.preventDefault();toggleFilm()}};


function layoutVars(){
 const rest=stage.getBoundingClientRect().height-parseFloat(stage.style.getPropertyValue('--expand')||0);
 stage.dataset.grow=Math.max(0,paper.offsetHeight-rest);
 drawOpening(progress);
}
function drawOpening(x){
 progress=x;
 const p=ease(x),a=out(clamp((x-.38)/.62));
 const rad=portal.offsetWidth/2,dx=Math.max(0,paper.offsetWidth/2-rad),dy=Math.max(0,paper.offsetHeight/2-rad);
 const v=clamp((x-.09)/.91),q=1-(1-v)**3*(1+3*v);
 set('expand',(Number(stage.dataset.grow||0)*p)+'px');set('p',p);set('core-scale',1-.06*Math.sin(Math.PI*clamp(x*3))+.22*p);
 set('fade',1-ease(clamp((x-.12)/.24)));set('opened',ease(clamp((x-.14)/.22)));
 set('arrival',a);set('lift',(1-a)*19+'px');set('shine',Math.sin(Math.PI*x)*.77);
 set('cut',[(1-q)*dy,(1-q)*dx,(1-q)*dy,(1-q)*dx].map(z=>z.toFixed(2)+'px').join(' '));
 set('radius',(rad*(1-q)+(mediaPhone()?15:20)*q)+'px');set('tint',(1-ease(clamp((x-.21)/.45)))*.96);
 set('ring',.91+.09*p+.065*Math.sin(Math.PI*x));set('travel',(-7*(1-p))+'deg');
}
function animate(ms,tick,done){
 let begin=performance.now(),id=0,stopped=false;
 function go(now){if(stopped)return;let x=ms?clamp((now-begin)/ms):1;tick(x);if(x<1)id=requestAnimationFrame(go);else done()}
 go(begin);return ()=>{stopped=true;cancelAnimationFrame(id)};
}
function reveal(open,source,keyboard=false){
 if(open===isOpen&&!changing&&open){paper.scrollIntoView({block:'center',behavior:'instant'});(watching?viewport:closeDemo).focus({preventScroll:true});return}
 if(open===isOpen)return;
 if(tween)tween();isOpen=open;if(!open&&watching)pauseFilm();
 if(open){returnTo=source||portal;layoutVars()}
 const quiet=keyboard||reduced.matches||paused;

 const from=progress,beginY=scrollY;
 // Compute the end geometry before painting the first frame.
 drawOpening(Number(open));
 const rect=paper.getBoundingClientRect();
 let targetTop=Math.max(14,(innerHeight-rect.height)/2);
 if(mediaPhone())targetTop=Math.max(12,(innerHeight-rect.height)/2);
 if(watching&&innerHeight<=560&&innerWidth>=520)targetTop=0;
 let toY=beginY;
 if(open){
   savedY=source===portal?beginY:null;autoY=null;
   if(rect.bottom>innerHeight-24||rect.top<10||source!==portal)toY=Math.max(0,beginY+rect.top-targetTop);
 }else if(savedY!==null&&autoY!==null&&Math.abs(autoY-beginY)<5)toY=savedY;
 drawOpening(from);
 if(watching&&innerHeight<=560&&innerWidth>=520)toY=beginY;if(open&&Math.abs(toY-beginY)>innerHeight*.75)scrollTo(0,toY);
 const sy=scrollY;
 changing=true;stage.classList.add('moving');stage.classList.remove('ready');
 portal.inert=open;paper.inert=!open;
 let cancelScroll=false;const hand=()=>cancelScroll=true;window.addEventListener('wheel',hand,{once:true,passive:true});window.addEventListener('touchmove',hand,{once:true,passive:true});
 const clean=()=>{window.removeEventListener('wheel',hand);window.removeEventListener('touchmove',hand)};
 const cancel=animate(quiet?0:(open?570:420)*Math.abs(Number(open)-from),t=>{
   drawOpening(from+(Number(open)-from)*t);
   if(!cancelScroll&&toY!==sy)window.scrollTo(0,sy+(toY-sy)*ease(t));
 },()=>{
   clean();if(open&&!cancelScroll)autoY=window.scrollY;changing=false;stage.classList.remove('moving');stage.classList.toggle('ready',open);sync();
   if(!open){if(watching)setFilm(false);resetTour();if(returnTo!==portal&&returnTo?.isConnected&&!cancelScroll){returnTo.scrollIntoView({block:'center',behavior:'instant'})}}bookVisible();let focusEl=open?(watching?viewport:$('#heading')):(returnTo.offsetParent?returnTo:portal);
   if(!open&&focusEl!==portal){let bb=focusEl.getBoundingClientRect();if(bb.top<0||bb.bottom>innerHeight)focusEl=portal}
   if(!cancelScroll)focusEl.focus({preventScroll:true});
 });
 tween=()=>{clean();cancel()};
}
const filmDialog=$('#galaxyFilm'), commercial=$('#galaxyFilm video');
portal.onclick=()=>{
 if(changing)return;
 filmDialog.showModal();
 commercial.play().catch(()=>commercial.focus());
};
filmDialog.querySelector('button').onclick=()=>filmDialog.close();
filmDialog.onclick=e=>{if(e.target===filmDialog)filmDialog.close()};
filmDialog.onclose=()=>{commercial.pause();commercial.currentTime=0;portal.focus({preventScroll:true})};
$('#playShort').onclick=$('#shortTour').onclick=e=>{
 if(changing)return;
 setFilm(true);reveal(true,e.currentTarget,e.detail===0);
};
$('#watchPlan').onclick=e=>{
 if(changing)return;
 if(watching)pauseFilm();
 setFilm(true,6);
 if(isOpen){returnTo=e.currentTarget;paper.scrollIntoView({block:'center',behavior:'instant'});viewport.focus({preventScroll:true});bookVisible()}
 else reveal(true,e.currentTarget,e.detail===0);
};
closeDemo.onclick=e=>reveal(false,null,e.detail===0);
document.querySelectorAll('a[href="#example"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(watching)setFilm(false);if(isOpen)returnTo=a;reveal(true,a,e.detail===0)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen&&!document.querySelector('dialog[open]')){if(menu){menu=false;paintStep(-1)}else reveal(false,null,true)}});
resetTour();window.addEventListener('resize',layoutVars);layoutVars();if(window.ResizeObserver)new ResizeObserver(layoutVars).observe(paper);
document.addEventListener('keydown',()=>document.body.classList.add('keyboard'));document.addEventListener('pointerdown',()=>document.body.classList.remove('keyboard'));

const frames=[
 ['lead','Sterzo · Shopper list','See who asked about this car and who wanted one like it.'],
 ['reply','Sterzo · Suggested text','Review the draft, make it yours and decide when to send it.'],
 ['checkin','Sterzo Recon · Check-in','The roadmap connects appraisal and check-in. Today, record mileage, keys and damage at arrival.']
];
let frameIndex=0,timer=null;
const play=$('#watch'),skip=$('#skipShot'),film=$('.film');
function showScreen(index){
 frameIndex=(index+frames.length)%frames.length;
 const [src,title,copy]=frames[frameIndex];
 film.querySelector('img').src='/assets/'+src+'.webp';
 $('#shotTitle').textContent=title;$('#shotCopy').textContent=copy;$('#position').textContent=(frameIndex+1)+' / 3';
 if(!reduced.matches&&!paused&&index!==0)film.animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});
}
function stopWatch(){
 clearInterval(timer);timer=null;skip.hidden=true;play.textContent='View illustrated examples';
}
play.onclick=()=>{
 if(timer){stopWatch();play.textContent='Resume walkthrough';return}
 if(!play.textContent.includes('Resume'))showScreen(0);
 play.textContent='Pause walkthrough';skip.hidden=false;
 $('.screenShow').scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
 timer=setInterval(()=>{if(frameIndex===2){stopWatch();play.textContent='Replay walkthrough'}else showScreen(frameIndex+1)},4800);
};
$('#prevShot').onclick=()=>{stopWatch();showScreen(frameIndex-1)};
$('#nextShot').onclick=()=>{stopWatch();showScreen(frameIndex+1)};
skip.onclick=()=>{stopWatch();$('#info .book').focus()};
dialog.addEventListener('close',stopWatch);showScreen(0);

let previousList='sales';
function showDetails(key,el){
 if(watching)pauseFilm();
 stopWatch();
 const pictures=key==='photos',future=['stima','valvola','desk','studio'].includes(key);
 $('#available').hidden=pictures||future;$('#planned').hidden=!future;$('#photos').hidden=!pictures;
 $('#infoTitle').textContent=pictures?'Illustrated examples':future?'What’s next?':'What’s live today?';
 for(const d of featureDialog.querySelectorAll('details'))d.open=d.id===key;
 if(!pictures)previousList=key;
 $('#detailsSwitch').textContent=pictures?'Back to features':'Illustrated examples';
 if(!featureDialog.open){moreTrigger=el;featureDialog.showModal()}
 if(pictures)showScreen(previousList==='rifinito'?2:0);
 featureDialog.scrollTop=0;
 if(!pictures){
 const d=$('#'+key);
 featureDialog.scrollTop=Math.max(0,d.getBoundingClientRect().top-$('.infoHead').getBoundingClientRect().bottom);
 }
 $('#infoClose').focus({preventScroll:true})
}
document.querySelectorAll('[data-more]').forEach(el=>el.onclick=()=>showDetails(el.dataset.more,el));
$('#detailsSwitch').onclick=()=>showDetails($('#photos').hidden?'photos':previousList);
$('#infoClose').onclick=()=>featureDialog.close();
featureDialog.addEventListener('close',stopWatch);
// Prepaint the light in short strips. Ordinary scrolling only moves the tip and reveals the trail.
(()=>{
 const main=$('#main'),dim=$('#traces'),lit=$('#beams'),windowMask=$('#reveal'),bead=$('#bead'),g=bead.getContext('2d');
 let viewportH=0,bottom=1;
 let lastShape='',frames=[],s=1,w=0,H=0,dpr=1,dist=0,goal=0,base=0,cap=0,job=0,measure=0,prev=0,lastScroll=0;
 const small=matchMedia('(max-width:760px)');
 // Draw the atom once at display resolution. During the scroll only its
 // position, spin and final rotation change. No canvas readbacks or frame sprites.
 let radius=0;
 function paintAtom(){
  radius=108*s;
  const size=Math.ceil(2*radius*Math.min(devicePixelRatio||1,2.5));
  bead.width=bead.height=size;
  bead.style.width=bead.style.height=2*radius+'px';
  g.setTransform(size/216,0,0,size/216,size/2,size/2);
  function mist(x,y,r,stops){
   const f=g.createRadialGradient(x,y,0,x,y,r);
   stops.forEach(([offset,c])=>f.addColorStop(offset,c));
   g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r)
  }
  const white='#fff',cyan='#7ee5ff';
  mist(0,0,107,[[0,white],[.08,cyan],[.23,'#3796ffdf'],[.56,'#3658fe65'],[1,'#2422ff00']]);
  g.lineCap='round';
  for(let i=0;i<3;i++){
   g.save();g.rotate(-.32+i*Math.PI/3);
   const r=50+i*2,h=17+i,phase=[-.34,2.76,.92][i];
   function arc(a,b,width,ink){
    g.beginPath();g.ellipse(0,0,r,h,0,a,b);g.lineWidth=width;g.strokeStyle=ink;g.stroke()
   }
   arc(0,Math.PI*2,4.6,'#5475fc82');
   arc(0,Math.PI*2,1.45,'#aec4ffed');
   for(let j=0;j<14;j++){
    const start=phase-(14-j)*.067;
    arc(start,start+.071,1.3+j*.14,'rgba(255,255,255,'+(.1+j*.062)+')')
   }
   mist(r*Math.cos(phase),h*Math.sin(phase),14,[[0,white],[.23,white],[.34,cyan],[.61,'#22cfff88'],[1,'#1685ff00']]);
   g.restore()
  }
  mist(0,0,37,[[0,white],[.25,white],[.33,cyan],[.66,'#24cfff93'],[1,'#298aff00']]);
  for(let j=0;j<2;j++){
   g.rotate(Math.PI/2);
   const r=j?36:25;
   g.fillStyle='#efffff';g.beginPath();g.moveTo(-r,0);g.lineTo(0,-2.2);g.lineTo(r,0);g.lineTo(0,2.2);g.fill()
  }
 }
 function bounds(el){
  const r=el.getBoundingClientRect(),top=scrollY+r.top;
  return {x:r.left+r.width/2,y:top+r.height/2,left:r.left,right:r.right,top,bottom:top+r.height}
 }
 function glow(c,x,y,r,opacity){
  const f=c.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,'#ffffff');f.addColorStop(.078,'#aec4ff');f.addColorStop(.29,'#399eff88');f.addColorStop(1,'#144df900');
  c.globalAlpha=opacity;c.fillStyle=f;c.fillRect(x-r,y-r,2*r,2*r);c.globalAlpha=1
 }
 function paintPath(){
  const m=small.matches;
  const previousBottom=bottom,previousHeight=viewportH;
  viewportH=innerHeight;
  bottom=Math.max(1,document.documentElement.scrollHeight-viewportH);
  w=main.clientWidth;H=main.getBoundingClientRect().height;dpr=Math.min(devicePixelRatio||1,m?1.7:1.15,1600/w);
  s=m?Math.min(.64,w/815):Math.min(1.1,w/1340);
  const start=bounds(portal),finish=bounds($('.closer .book')),sections=[...document.querySelectorAll('.chapter')],boxes=sections.map(bounds);
  const shape=[m,mediaPhone(),w,H,dpr,start.x,start.y,finish.x,finish.y,...boxes.flatMap(b=>[b.top,b.bottom])].join('|');
  if(lastShape===shape){
   if(previousBottom!==bottom||previousHeight!==viewportH)syncBeam();
   return
  }
  lastShape=shape;
  const nodes=[[start.x,start.y]];
  const edge=m?Math.ceil(57*s+2):Math.max(15,Math.min(70,w*.05));
  if(mediaPhone()){
   // Stay to the left of the narrow CTA and introduction.
   const book=bounds($('.copy .book'));
   nodes.push([edge,book.y],[edge,book.bottom+64])
  }else nodes.push([m?Math.max(edge,w*.14):Math.min(w-edge,start.x+w*.14),start.y+(boxes[0].top-start.y)*.42]);
  boxes.forEach((box,i)=>{
    const right=m?i%2===0:i%2===1;
    const x=right?w-edge:edge;
    const sign=right?-1:1;
    nodes.push([x+sign*w*(m?.018:.055),box.top-5],[x,box.y],[x+sign*w*(m?.018:.055),box.bottom+5]);
  });
  const title=bounds($('.closer h2')),x=m?w-edge:Math.max(edge,w*.105);
  nodes.push([x,title.top],[x,title.bottom],[finish.x,(title.bottom+finish.top)/2]);
  const slope=i=>{
   if(!i)return m?-1.65:2.2;
   if(i===nodes.length-1)return m?-4:5;
   const [a,d]=nodes[i-1],[b,e]=nodes[i],[c,f]=nodes[i+1];
   return (b-a)*(c-b)<=0?0:2/((e-d)/(b-a)+(f-e)/(c-b))
  };
  const sample=(i,t)=>{
   const [x,y]=nodes[i],[v,z]=nodes[i+1],u=1-t;
   return [x+(v-x)*t*t*(3-2*t)+t*u*(z-y)*(slope(i)*u-slope(i+1)*t),y+(z-y)*t]
  };
  frames=[];let length=0,prior=nodes[0];
  for(let i=0;i<nodes.length-1;i++){
   const count=Math.ceil(Math.hypot(nodes[i][0]-nodes[i+1][0],nodes[i][1]-nodes[i+1][1])*.75);
   for(let j=0;j<count;j++){
    const pair=sample(i,j/count);length+=Math.hypot(pair[0]-prior[0],pair[1]-prior[1]);frames.push({x:pair[0],y:pair[1],l:length});prior=pair
   }
  }
  const normal=frames.map(({x,y},i)=>{
   const prev=frames[Math.max(0,i-1)],next=frames[Math.min(frames.length-1,i+1)],dx=next.x-prev.x,dy=next.y-prev.y,z=Math.max(.01,Math.hypot(dx,dy));
   return {x,y,a:dy/z*s,b:-dx/z*s}
  });
  function wire(offset,amp,phase){
   const line=new Path2D();
   for(let i=0;i<normal.length;i+=2){
    const {x,y,a,b}=normal[i],u=offset+amp*Math.sin(y*.013+phase)*Math.cos(y*.004+phase*.23);
    line.lineTo(x+u*a,y+u*b)
   }return line
  }
  const spine=wire(0,0,0),strands=[];
  for(let i=-10;i<=10;i++)if(i)strands.push([wire(i*1.25,Math.abs(i)*3,i*.42),i]);
  let seed=57;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const stars=Array.from({length:Math.floor(H*(m?.82:1.4))},()=>{
    const {x,y,a,b}=normal[Math.floor(rand()*normal.length)],q=(rand()-.5)*(rand()**2*173+17);
    return [x+q*a,y+q*b,(.55+rand()**5*1.6)*Math.sqrt(s),.25+.72*rand()]
  });
  function band(parent,top,height,isDim){
   const canvas=document.createElement('canvas');canvas.width=Math.round(w*dpr);canvas.height=Math.ceil(height*dpr);canvas.style.height=height+'px';
   const ctx=canvas.getContext('2d');ctx.scale(canvas.width/w,canvas.height/height);ctx.translate(0,-top);ctx.lineCap='round';ctx.lineJoin='round';
   const line=(p,width,col,alpha)=>{ctx.lineWidth=width;ctx.globalAlpha=alpha;ctx.strokeStyle=col;ctx.stroke(p)};
   if(!isDim){
    for(const [size,alpha,col] of [[120,.032,'#5475fc'],[76,.051,'#5475fc'],[44,.085,'#5475fc'],[26,.13,'#5475fc'],[12,.2,'#5475fc'],[7,.36,'#5475fc'],[3,.7,'#aec4ff'],[1.35,.94,'white']])line(spine,size*s,col,alpha)
   }else line(spine,1.5,'#aec4ff',.85);
   for(const [p,i] of strands)if(!isDim||i%2===0)line(p,(i%3?.88:1.1)*s+.28,i%3?'#5475fc':'#aec4ff',.7-Math.abs(i)*.034);
   stars.forEach(([x,y,r,op],i)=>{
    if(y<top-15||y>top+height+15||isDim&&i%5)return;
    if(i%77===0)glow(ctx,x,y,13*s,.75);
    ctx.globalAlpha=op;ctx.fillStyle=['white','#aec4ff','#5475fc'][i%3];ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
   });
   parent.append(canvas)
  }
  dim.replaceChildren();lit.replaceChildren();
  for(let y=Math.max(0,Math.floor(start.y)-80);y<H;y+=900){
   const height=Math.min(900,H-y);
   if(!lit.firstChild)dim.style.paddingTop=lit.style.paddingTop=y+'px';
   band(dim,y,height,true);band(lit,y,height,false)
  }
  paintAtom();
  base=Math.min(length*.1,Math.max(portal.offsetWidth*.75,235*s));
  cap=length;lastScroll=scrollY;updateTarget();dist=goal;tick();
 }
 function lookup(d){
  let l=0,r=frames.length-1;while(r-l>1){const i=(r+l)>>1;if(frames[i].l<d)l=i;else r=i}
  const a=frames[l],b=frames[r],q=clamp((d-a.l)/Math.max(.001,b.l-a.l));
  return [a.x+(b.x-a.x)*q,a.y+(b.y-a.y)*q]
 }
 function updateTarget(){
  const fraction=clamp(lastScroll/bottom);
  goal=base+(cap-base)*fraction;
  // Keep the head in the viewport even during a long lateral turn on a short screen.
  let y=lookup(goal)[1],lo=lastScroll+viewportH*.24,hi=lastScroll+viewportH*.86;
  if(fraction>0&&fraction<1&&(y<lo||y>hi)){
   const limit=y<lo?lo:hi;let a=0,b=frames.length-1;
   while(b-a>1){let mid=(a+b)>>1;if(frames[mid].y<limit)a=mid;else b=mid}
   goal=Math.max(base,frames[a].l)
  }
 }
 function tick(){
  if(!frames.length)return;
  if(paused||reduced.matches||document.hidden){
   if(job)cancelAnimationFrame(job);
   job=0;
   if(paused||reduced.matches){
    windowMask.style.clipPath='none';
    windowMask.style.visibility='visible';bead.hidden=true
   }
   return
  }
  if(!job)job=requestAnimationFrame(update)
 }
 function update(t){
  job=0;
  // Preserve the 55 ms response on high-refresh screens too.
  const dt=Math.min(48,Math.max(0,t-prev));prev=t;
  dist+=(goal-dist)*(1-Math.exp(-dt/55));if(Math.abs(goal-dist)<.3)dist=goal;
  const [x,y]=lookup(dist);
  const gap=Math.max(0,H-y);
  if(windowMask.style.visibility!=='visible')windowMask.style.visibility='visible';
  // Clip the stationary artwork at the tip without moving page-sized layers.
  windowMask.style.clipPath='inset(0 0 '+gap+'px 0)'
  if(bead.hidden)bead.hidden=false;
  bead.classList.toggle('resting',dist===cap);

  bead.style.translate=(x-radius)+'px '+(y-radius)+'px';
  bead.style.transform='rotate('+(dist-base)*.0028+'rad)';
  if(dist!==goal)tick()
 }
 function revise(){
  clearTimeout(measure);
  measure=setTimeout(()=>{if(changing){revise();return}paintPath()},120)
 }
 addEventListener('scroll',()=>{
  if(!frames.length||paused||reduced.matches)return;
  const top=scrollY;
  if(top===lastScroll)return;
  lastScroll=top;updateTarget();tick()
 },{passive:true});
 addEventListener('resize',revise);
 const observer=new ResizeObserver(revise);
 observer.observe(main);observer.observe(document.body);
 function syncBeam(){
  if(frames.length&&!paused&&!reduced.matches){lastScroll=scrollY;updateTarget()}
  tick()
 }
 reduced.addEventListener('change',syncBeam);motion.addEventListener('click',syncBeam);
 document.addEventListener('visibilitychange',syncBeam);
 paintPath()
})();
document.querySelectorAll('a[href^="#"]:not([href="#example"])').forEach(a=>a.addEventListener('click',e=>{
 const item=document.getElementById(a.hash.slice(1));if(!item)return;
 e.preventDefault();if(watching)pauseFilm();item.setAttribute('tabindex','-1');item.focus({preventScroll:true});
 item.scrollIntoView({behavior:reduced.matches||paused?'instant':'smooth',block:'start'})
}));

// Seed one surface of dust and starlight. A compositor rotates the whole disk.
(()=>{
 const disk=$('.dust'),c=disk.getContext('2d');
 let seed=72941;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const size=innerWidth<740?768:1280;
 disk.width=disk.height=size;
 c.setTransform(size/1000,0,0,size/1000,size/2,size/2);
 const haze=(x,y,r,col)=>{
  const a=c.createRadialGradient(x,y,0,x,y,r);
  a.addColorStop(0,col);a.addColorStop(1,'rgba(38,68,255,0)');c.fillStyle=a;c.fillRect(x-r,y-r,2*r,2*r)
 };
 c.globalCompositeOperation='lighter';
 for(let k=0;k<4;k++){
  for(let i=0;i<140;i++){
   const t=i/140, r=112+333*t, a=k*Math.PI/2+Math.log(r/92)*3.5;
   haze(Math.cos(a)*r,Math.sin(a)*r,36+30*(1-t),'rgba(46,83,251,'+(.085*(1-t))+')')
  }
 }
 const count=innerWidth<740?10400:19000;
 for(let i=0;i<count;i++){
  let t=rand(), r=94+t*400, a=i%4*Math.PI/2+Math.log(r/92)*3.5+(rand()+rand()-1)*(i%3===0?4:.63);
  const strength=Math.pow(rand(),3), dot=.3+strength*1.65;
  const x=r*Math.cos(a),y=r*Math.sin(a);
  c.globalAlpha=Math.min(1,(1-t)*2)*(.18+.8*strength);
  c.fillStyle=['#688eff','#a8cbff','#5377ff','#d6eaff','#c5aeff'][i%5];
  c.fillRect(x,y,dot,dot);
  if(strength>.967)haze(x,y,3+rand()*9,'#417affb0')
 }
 c.globalAlpha=1;
 const openMenu=$('#navToggle'),links=$('#links');
 const close=()=>{openMenu.setAttribute('aria-expanded','false');links.classList.remove('shown')};
 openMenu.addEventListener('click',()=>{
  const open=links.classList.toggle('shown');openMenu.setAttribute('aria-expanded',String(open))
 });
 document.addEventListener('click',e=>{if(!openMenu.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('shown')){close();openMenu.focus()}});
 const switches=[...document.querySelectorAll('.storyTabs button')], shots=[...document.querySelectorAll('.tale .shot')];
 switches.forEach((button,i)=>button.addEventListener('click',()=>{
  switches.forEach((other,j)=>{
    other.setAttribute('aria-pressed',String(i===j));shots[j].hidden=i!==j;
    document.getElementById(other.getAttribute('aria-controls')).hidden=i!==j
  })
 }));
})();

if(location.hash==='#example')document.querySelector('a[href="#example"]').click();
if(location.hash==='#walkthrough')$('#playShort').click();
if(location.hash==='#plans')document.getElementById('watchPlan').click();
