/* ---------- Smart checklists: items tick themselves from live telemetry ---------- */
const CKD=(()=>{try{return JSON.parse(localStorage.getItem('mirage.ck'))||{}}catch(e){return{}}})();
let CKT='depart',CKK='';
const ckFar=()=>Math.max(...pos().map(dist)),ckCrit=()=>S.alerts.some(a=>a.st=='Active'&&a.s=='crit');
/* item = [id, label, autoTest?, liveValue?] */
const CKL={
depart:{n:'Pre-departure',i:[
['bat','Robot battery ≥ 80%',()=>S.bat>=80,()=>F(S.bat,0)+'%'],
['wat','Water reserve ≥ 2 L',()=>CP.water>=2,()=>F(CP.water,1)+' L'],
['vit','Vitals nominal (temp < 37.5 °C, SpO₂ ≥ 95%)',()=>S.bt<37.5&&S.spo>=95,()=>F(S.bt)+'°C · '+F(S.spo,0)+'%'],
['team','Whole team within 300 m',()=>ckFar()<300,()=>F(ckFar(),0)+' m'],
['crit','No critical alert active',()=>!ckCrit(),()=>S.alerts.filter(a=>a.st=='Active').length+' active'],
['d1','Route shared with Base Camp'],['d2','Sun protection and spare clothing packed'],['d3','Emergency beacon tested']]},
field:{n:'In the field',i:[
['wat2','Water reserve ≥ 1 L',()=>CP.water>=1,()=>F(CP.water,1)+' L'],
['rsk','Heat-strain risk below 65',()=>risk()<65,()=>F(risk(),0)+'/100'],
['bat2','Robot battery ≥ 30%',()=>S.bat>=30,()=>F(S.bat,0)+'%'],
['mir','No possible mirage flagged',()=>S.mir<70,()=>F(S.mir,0)+'%'],
['f1','Position confirmed with Base Camp (hourly)'],['f2','Shade break taken'],['f3','Landmarks checked with compass']]},
back:{n:'Return',i:[
['done','Mission completed',()=>MSN.done,()=>F(msnPct(),0)+'%'],
['b1','Headcount complete'],['b2','Robot parked and charging'],['b3','Water and gear inventory done'],['b4','Incident log filed']]}};
const ckDone=i=>i[2]?!!i[2]():!!CKD[i[0]];
const ckSave=()=>{try{localStorage.setItem('mirage.ck',JSON.stringify(CKD))}catch(e){}};
function ckToggle(id){CKD[id]=!CKD[id];ckSave();ckRender(1)}
function ckTab(t){CKT=t;ckRender(1)}
function ckClear(){CKL[CKT].i.forEach(i=>{if(!i[2])delete CKD[i[0]]});ckSave();ckRender(1)}
function ckRender(f){const e=$('#ckr');if(!e)return;const A=Object.values(CKL),L=CKL[CKT],
key=CKT+A.map(l=>l.i.map(i=>ckDone(i)?1:0).join('')).join('/');
if(f||key!=CKK){CKK=key;const cnt=l=>[l.i.filter(ckDone).length,l.i.length],[d,n]=cnt(CKL.depart),go=d==n,[cd,cn]=cnt(L);
e.innerHTML=`<div class="card verdict ${go?'go':'nogo'}"><div style="flex:1;min-width:220px"><span class="note">Departure readiness</span><br><b>${go?'GO – ready to depart':'NO-GO – '+(n-d)+' item'+(n-d>1?'s':'')+' open'}</b><div class="bar" style="margin-top:.6rem"><i style="width:${d/n*100}%"></i></div></div>${go?'<a class="btn big" href="#mission">Plan the mission →</a>':''}</div>
<div class="ckt">${Object.entries(CKL).map(([k,l])=>{const[a,b]=cnt(l);return`<button class="btn ${k==CKT?'':'o'}" onclick="ckTab('${k}')">${l.n}<small>${a}/${b}</small></button>`}).join('')}</div>
<div class="bar" style="margin-bottom:.6rem"><i style="width:${cd/cn*100}%"></i></div>
${L.i.map(i=>{const dn=ckDone(i),au=!!i[2];return`<button class="ckit ${dn?'on':''}" role="checkbox" aria-checked="${dn}" ${au?'aria-disabled="true" style="cursor:default"':`onclick="ckToggle('${i[0]}')"`}><i class="bx">${dn?'✓':''}</i><span class="ct">${i[1]}</span>${au?`<em class="auto">AUTO · <b id="ckv-${i[0]}"></b></em>`:''}</button>`}).join('')}
<p><button class="btn o" onclick="ckClear()">Clear manual ticks</button></p>`}
L.i.forEach(i=>{if(i[3]){const v=$('#ckv-'+i[0]);if(v)v.textContent=i[3]()}})}
P.checklist=()=>`<section class="wrap"><h1 style="font-size:1.8rem">Smart checklists</h1><p class="note" style="max-width:42rem">Items marked AUTO tick themselves from live sensor data. The rest are yours to tick; they are saved on this device and work offline.</p><div id="ckr"></div></section>`;
