/* ---------- Mission planner: destination → waypoints → optimized road route → validate → start ---------- */
const PACE=14,SUNSET=1080,MSD={run:false,started:false,done:false,D:0,el:0,reach:0,log:[],lastId:0,dest:null,via:[],route:null,ok:false,pick:'dest'};
let MSN=Object.assign({},MSD,(()=>{try{return JSON.parse(localStorage.getItem('mirage.ms2'))||{}}catch(e){return{}}})());MSN.run=false;
const mzSave=()=>{try{localStorage.setItem('mirage.ms2',JSON.stringify(MSN))}catch(e){}},mzHas=()=>MSN.route&&MSN.route.length>1;
const mzLog=t=>{MSN.log.unshift({at:clock(),t});MSN.log.length=Math.min(MSN.log.length,40);mzSave()};
const mzHM=m=>{m=Math.round(m)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function mzLegs(){if(!mzHas())return[{n:'-',x:0,y:0,d:0,c:0,lw:0}];let c=0;const k=S.amb>38?1.3:1;return MSN.route.map((w,i,a)=>{if(!i)return{...w,d:0,c:0,lw:0};const d=Math.max(1,Math.hypot(w.x-a[i-1].x,w.y-a[i-1].y));c+=d;return{...w,d,c,lw:d*.0008*k}})}
function mzPos(L,D){const k=L.findIndex(w=>w.c>=D);if(k<1)return k<0?L[L.length-1]:L[0];const a=L[k-1],b=L[k],t=(D-a.c)/b.d;return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}}
const mzPace=()=>SOS.st!='idle'?0:Math.max(3,PACE*(1-risk()/130));
function mzProj(L){L=L||mzLegs();const tot=L[L.length-1].c,rem=Math.max(0,tot-MSN.D),pc=Math.max(3,PACE*(1-risk()/130)),rt=rem/pc,
nw=L.reduce((s,w,k)=>s+(k?w.lw*cl((w.c-MSN.D)/w.d,0,1):0),0)*(1+risk()/120),cur=600+S.t*.5,eta=cur+rt*.5;
return{tot,rem,rt,nw,wf:CP.water-nw,bf:S.bat+(S.sol-S.con)*.02*rt,eta,day:(SUNSET-eta)/60,dl:MSN.started?MSN.el*.5-MSN.D/PACE*.5:0,pct:MSN.done?100:tot?MSN.D/tot*100:0}}
const msnPct=()=>mzProj().pct;
const mzRisk=pre=>{if(!mzHas()||(!pre&&(!MSN.started||MSN.done)))return[];const p=mzProj(),r=[];
if(p.wf<.3)r.push(`Projected water at the finish is ${F(Math.max(0,p.wf),1)} L, below the 0.3 L reserve.`);
if(p.bf<15)r.push(`Projected battery at the finish is ${F(Math.max(0,p.bf),0)}%, below 15%.`);
if(p.dl>15)r.push(`The team is ${F(p.dl,0)} min behind schedule.`);
if(p.eta>SUNSET)r.push(`Arrival at ${mzHM(p.eta)} is after sunset (18:00).`);return r};
RULES.push({k:'plan',s:'warn',t:'Mission plan at risk',on:()=>mzRisk().length>0,d:()=>mzRisk()[0]||'',a:'Refill at the Oasis well, re-optimize the route, or pause and rest.',v:'Mission plan at risk. Check water and schedule.'});
const mzReset=()=>{MSN.route=null;MSN.ok=false;MSN.started=MSN.done=MSN.run=false;MSN.D=MSN.el=MSN.reach=0};
function msnDest(i){if(MSN.started&&!MSN.done)return;mzReset();MSN.dest={n:POI[i][0],x:POI[i][1],y:POI[i][2]};mzSave();msnRender()}
function msnPick(){MSN.pick=MSN.pick=='via'?'dest':'via';$('#mpk').textContent=MSN.pick=='via'?'📍 Tap map: waypoint':'📍 Tap map: destination'}
function msnVia(i){MSN.via.splice(i,1);MSN.ok=false;MSN.route=null;msnRender()}
function msnOpt(){if(!MSN.dest)return toast({s:'info',t:'Choose a destination',d:'Tap a place below or on the map.'});
const s={x:Math.round(S.rx),y:Math.round(S.ry),n:'Current position'},pts=[s,...MSN.via,MSN.dest];let r=[];
pts.forEach((p,i)=>{if(i){const q=rdPath(pts[i-1],p);q[q.length-1].n=p.n;if(i>1)q.shift();else q[0].n='Start';r=r.concat(q)}});
MSN.route=r.map(p=>({n:p.n||'Junction',x:p.x,y:p.y}));MSN.ok=true;MSN.D=MSN.reach=MSN.el=0;MSN.started=MSN.done=false;mzLog('Route optimized: '+F(mzProj().tot,0)+' m along roads');mzSave();msnRender()}
function msnTick(){S.alerts.filter(a=>a.id>MSN.lastId).forEach(a=>{if(MSN.started&&!MSN.done)mzLog('Alert: '+a.t)});MSN.lastId=S.id;
if(MSN.started&&!MSN.done)MSN.el++;if(!MSN.run||MSN.done||!mzHas())return;
const L=mzLegs(),pc=mzPace(),g=L[Math.max(1,L.findIndex(w=>w.c>=MSN.D))];
CP.water=Math.max(0,CP.water-g.lw/g.d*pc*(1+risk()/120));MSN.D+=pc;
const r=L.reduce((m,w,j)=>w.c<=MSN.D?j:m,0);
while(MSN.reach<r){MSN.reach++;const w=L[MSN.reach];if(w.n!='Junction'){mzLog('Reached '+w.n);if(MSN.reach<L.length-1)say('Waypoint reached: '+w.n)}}
if(MSN.D>=L[L.length-1].c){MSN.D=L[L.length-1].c;MSN.done=true;MSN.run=false;mzLog('Mission complete');say('Destination reached. Mission complete.');mzSave()}
if(S.t%10==0)mzSave()}
function msnToggle(){if(MSN.done)return;if(!MSN.ok)return toast({s:'info',t:'Optimize the route first',d:'Step 3 calculates the safest road route.'});
if(!MSN.started){MSN.started=true;mzLog('Mission started');say('Mission started. Stay hydrated.')}else mzLog(MSN.run?'Paused':'Resumed');MSN.run=!MSN.run;mzSave();msnRender()}
function msnPause(){if(MSN.run)msnToggle()}
function msnRefill(){const q=POI[0],p=mzPos(mzLegs(),MSN.D);if(Math.hypot(p.x-q[1],p.y-q[2])>45)return;CP.water=Math.min(3,CP.water+1.2);mzLog('Refilled at the Oasis well (+1.2 L)');toast({s:'info',t:'Water refilled',d:'+1.2 L at the Oasis well.'});msnRender()}
function msnNew(){MSN=Object.assign({},MSD,{log:[],lastId:S.id});mzSave();msnRender()}
const _rs=resetSim;resetSim=function(){_rs();msnNew()};
document.addEventListener('pointerdown',e=>{const s=e.target.closest&&e.target.closest('svg.mmap');if(!s||(MSN.started&&!MSN.done))return;const r=s.getBoundingClientRect(),x=((e.clientX-r.left)/r.width*600-300)/.45,y=(190-(e.clientY-r.top)/r.height*380)/.45;
if(MSN.pick=='via')MSN.via.push({n:'Waypoint '+(MSN.via.length+1),x:Math.round(x),y:Math.round(y)});else MSN.dest={n:'Custom target',x:Math.round(x),y:Math.round(y)};MSN.ok=false;MSN.route=null;mzSave();msnRender()});
function msnRender(){const e=$('#msr');if(!e)return;const L=mzLegs(),p=mzProj(L),has=mzHas(),pt=mzPos(L,MSN.D),X=x=>300+x*.45,Y=y=>190-y*.45,
sw=st(0,p.wf<.6,p.wf<.3),sb=st(0,p.bf<30,p.bf<15),sd=st(0,p.dl>8,p.dl>15),rk=mzRisk(1),
dn=has?[...L.filter(w=>w.c<=MSN.D),pt].map(w=>X(w.x)+','+Y(w.y)).join(' '):'',nm=L.filter(w=>w.n!='Junction'),wd=Math.hypot(pt.x-POI[0][1],pt.y-POI[0][2])<=45&&!MSN.done&&has,run=MSN.started&&!MSN.done;
$('#msb').textContent=MSN.done?'✓ Completed':!MSN.started?'4 · ▶ Start mission':MSN.run?'⏸ Pause':'▶ Resume';$('#msb').disabled=!MSN.ok&&!MSN.started;$('#msw').disabled=!wd;$('#mso').textContent=run?'↻ Re-optimize from here':'3 · Optimize route';
e.innerHTML=`<div class="stat"><span class="pill p-${rk.length?'warn':'ok'}">${MSN.done?'Completed':!MSN.ok?'Planning':!MSN.started?'Ready to validate':MSN.run?'In progress':'Paused'}</span><span class="pill">Destination: ${MSN.dest?MSN.dest.n:'not set'}</span>${MSN.via.map((v,i)=>`<span class="pill" onpointerdown="msnVia(${i})" style="cursor:pointer">${v.n} ✕</span>`).join('')}</div>
<svg viewBox="0 0 600 380" class="tmap mmap" style="margin:.8rem 0;cursor:crosshair" role="img" aria-label="Mission map"><rect width="600" height="380" fill="#1F2D2B"/>${rdLines(X,Y)}${POI.map(q=>`<circle cx="${X(q[1])}" cy="${Y(q[2])}" r="5" fill="#D69A42"/><text x="${X(q[1])+8}" y="${Y(q[2])-6}" fill="#F3EBDD" font-size="11">${q[0]}</text>`).join('')}
${has?`<polyline points="${L.map(w=>X(w.x)+','+Y(w.y)).join(' ')}" fill="none" stroke="#D69A42" stroke-width="3" stroke-dasharray="7 5"/><polyline points="${dn}" fill="none" stroke="#3FC3BA" stroke-width="5" stroke-linecap="round"/>`:''}
${MSN.via.map(v=>`<circle cx="${X(v.x)}" cy="${Y(v.y)}" r="6" fill="#fff" stroke="#397B78" stroke-width="3"/>`).join('')}${MSN.dest?`<path d="M${X(MSN.dest.x)} ${Y(MSN.dest.y)}v-26l16 7-16 7" fill="#C65D4B" stroke="#fff"/>`:''}
<circle class="pulse" cx="${X(has?pt.x:S.rx)}" cy="${Y(has?pt.y:S.ry)}" r="10" fill="#D69A42" opacity=".5"/><circle cx="${X(has?pt.x:S.rx)}" cy="${Y(has?pt.y:S.ry)}" r="6" fill="#F3EBDD" stroke="#3FC3BA" stroke-width="3"/></svg>
<div class="g4">${card('Distance',F(p.tot/1000,2),'km',st())+card('Progress',F(p.pct,0),'%',st())+card('Arrival (ETA)',has?mzHM(p.eta):'-','',st(0,0,has&&p.eta>SUNSET))+card('Schedule',(p.dl>=0?'+':'')+F(p.dl,0),'min',sd)+card('Water at finish',has?F(Math.max(0,p.wf),1):'-','L',sw)+card('Battery at finish',has?F(Math.max(0,p.bf),0):'-','%',sb)+card('Hybrid power · solar share',F(cl(S.sol/Math.max(S.con,1)*100,0,100),0),'% of load',st())+card('Daylight at finish',has?F(Math.max(0,p.day),1):'-','h',st(0,p.day<1.5,p.day<0))}</div>
${has?`<div class="card" style="margin:.8rem 0"><h3>Mission briefing</h3><p class="note" style="margin:0">${F(p.tot,0)} m along roads · about ${F(p.rt*.5,0)} min · battery ${F(S.bat,0)}% → ${F(Math.max(0,p.bf),0)}% (solar-assisted) · water ${F(CP.water,1)} L → ${F(Math.max(0,p.wf),1)} L</p>${rk.length?rk.map(x=>`<div class="it warn">⚠ ${x}</div>`).join(''):'<div class="it ok">✓ No risk detected on this route.</div>'}<p class="note" style="margin:.4rem 0 0">Stops: ${nm.map(w=>w.n).join(' → ')}</p></div>`:''}
<h3>Mission log</h3><div class="mlog">${MSN.log.length?MSN.log.map(x=>`<div><small class="note">${x.at}</small> ${x.t}</div>`).join(''):'<p class="note">Plan the route, then start the mission.</p>'}</div>`}
P.mission=()=>`<section class="wrap"><h1 style="font-size:1.8rem">Mission planning &amp; tracking</h1><p class="note" style="max-width:46rem">You decide where to go; M.I.R.A.G.E. plans the safest road route using distance, battery, water and daylight. The robot is hybrid: its solar panels keep charging the battery on the move.</p>
<div class="card"><b>1 · Choose a destination</b> <span class="note">or tap the map</span><div class="ckt">${POI.map((q,i)=>`<button class="btn o" onclick="msnDest(${i})">${q[0]}</button>`).join('')}</div><b>2 · Add waypoints</b> <span class="note">optional</span><div class="ckt"><button class="btn o" id="mpk" onclick="msnPick()">📍 Tap map: destination</button></div>
<div class="stat"><button class="btn big o" id="mso" onclick="msnOpt()">3 · Optimize route</button><button class="btn big" id="msb" onclick="msnToggle()">4 · ▶ Start mission</button><button class="btn big o" id="msw" onclick="msnRefill()">💧 Refill at well</button><button class="btn o" onclick="msnNew()">New mission</button></div></div><div id="msr" style="margin-top:1rem"></div></section>`;
const _ct=cockpitTick;cockpitTick=function(){_ct();msnTick();modRender()};
function modRender(f){ckRender(f);msnRender()}
window.extraTele=()=>{const d=CKL.depart.i;return{departureChecklist:d.filter(ckDone).length+'/'+d.length,mission:{destination:MSN.dest?MSN.dest.n:null,status:MSN.done?'completed':!MSN.started?(MSN.ok?'ready':'planning'):MSN.run?'in progress':'paused',progressPct:+F(msnPct(),0),projectedWaterAtFinishL:+F(mzProj().wf,1),behindScheduleMin:+F(mzProj().dl,0)}}};
