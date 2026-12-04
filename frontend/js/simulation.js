/* ---------- simulation engine ---------- */
const fresh=()=>({t:0,mode:'auto',cmd:'s',hd:90,rx:-20,ry:-15,f:{},sepx:0,bt:36.8,hr:78,amb:30,hum:24,pr:1009,bat:78,sol:0,con:18,spo:97,sw:28,fat:18,mir:6,lk:null,alerts:[],id:0,hov:null,hist:{bt:[],hr:[],amb:[],bat:[],sol:[]},ex:[]});
let S=fresh();
const EXP=[['EX-01','Amina',30,20],['EX-02','Yassine',-35,10],['EX-03','Karim',10,-40]];
const clock=()=>{const m=600+S.t*0.5*1;const h=Math.floor(m/60)%24,mm=Math.floor(m%60);return String(h).padStart(2,'0')+':'+String(mm).padStart(2,'0')};
const sunAt=()=>{const h=((600+S.t*0.5)/60)%24;return cl(Math.sin(Math.PI*(h-6)/12),0,1)};
const grp=()=>({x:60*Math.sin(S.t/90),y:35*Math.cos(S.t/110)});
const pos=()=>{const g=grp();return EXP.map((e,i)=>({id:e[0],name:e[1],x:g.x+e[2]+Math.sin(S.t/17+i)*14+(i==2?S.sepx:0),y:g.y+e[3]+Math.cos(S.t/13+i)*14}))};
const dist=p=>{const g=grp();return Math.hypot(p.x-g.x,p.y-g.y)};
const ll=p=>[(-24.72+p.y/111000).toFixed(5),(15.28+p.x/101000).toFixed(5)];
function tick(){S.t++;const f=S.f,sn=sunAt(),sm=(k,tg,r)=>S[k]+=(tg-S[k])*r;
const moving=S.cmd!='s'&&S.mode=='remote';
sm('amb',f.heat?47:26+14*sn,.08);S.amb+=rn(.08);
sm('bt',f.fever?39:36.8+(S.amb>40?.3:0),.1);S.bt+=rn(.03);
sm('hr',76+(moving?10:0)+(f.heat?18:0)+(f.fever?28:0)+S.fat*.2,.12);S.hr+=rn(1.2);
sm('hum',cl(45-S.amb,6,40),.03);S.hum+=rn(.1);sm('pr',1009,.02);S.pr+=rn(.1);
sm('sw',20+Math.max(0,S.amb-28)*3+(f.fever?20:0),.05);sm('spo',f.fever?95:97.5,.05);S.spo+=rn(.1);S.fat=cl(S.fat+.03+(S.amb>40?.05:0),5,95);
S.sol=f.lowbat?0:45*sn*(.95+rn(.04));S.con=17+(moving?22:0)+(S.mode=='auto'?8:0)+(f.lowbat?15:0)+rn(.8);
S.bat=cl(S.bat+(S.sol-S.con)*.02,0,100);S.mir+=((f.mir?82:4+Math.max(0,S.amb-38)*3)-S.mir)*.2+rn(.8);S.mir=cl(S.mir,0,99);
if(f.sep)S.sepx+=22;else S.sepx*=.7;
if(S.mode=='auto'){const g=grp(),dx=g.x-25-S.rx,dy=g.y-15-S.ry,d=Math.hypot(dx,dy)||1,s=Math.min(5,d);S.rx+=dx/d*s;S.ry+=dy/d*s}
else if(moving){const k=S.cmd=='f'?6:-4,a=S.hd*Math.PI/180;S.rx+=Math.cos(a)*k;S.ry+=Math.sin(a)*k}
const p=pos()[2];if(dist(p)<500)S.lk={x:p.x,y:p.y};
const H=S.hist;[['bt',S.bt],['hr',S.hr],['amb',S.amb],['bat',S.bat],['sol',S.sol]].forEach(([k,v])=>{H[k].push(v);if(H[k].length>60)H[k].shift()});
cockpitTick();evalRules();render()}
const RULES=[
{k:'heat',s:'warn',t:'Heat warning',on:()=>S.amb>45,d:()=>`Ambient temperature ${F(S.amb)}°C is above the 45°C threshold.`,a:'Move to shade, drink water and reduce effort.',v:'Heat warning. Ambient temperature is very high. Seek shade and hydrate.'},
{k:'fever',s:'crit',t:'High body temperature',on:()=>S.bt>38.5,d:()=>`Measured body temperature ${F(S.bt)}°C above 38.5°C.`,a:'Verify with a reliable thermometer, rest in shade and seek help if confirmed.',v:'Critical warning. Body temperature is high. Please verify and rest.'},
{k:'hr',s:'warn',t:'High heart rate',on:()=>S.hr>120,d:()=>`Heart rate ${F(S.hr,0)} BPM above 120 BPM.`,a:'Stop and rest, then reassess how you feel.',v:'Warning. Heart rate is elevated. Please rest and assess.'},
{k:'bat',s:'warn',t:'Low battery',on:()=>S.bat<15,d:()=>`Battery at ${F(S.bat,0)}%, below 15%.`,a:'Park the robot in full sun and switch to low-consumption mode.',v:'Low battery. Park the robot in sunlight.'},
{k:'sep',s:'crit',t:'Explorer separated',on:()=>dist(pos()[2])>500,d:()=>`EX-03 Karim is ${F(dist(pos()[2]),0)} m from the group (threshold 500 m).`,a:'Attempt radio contact and head to the last known position.',v:'Warning. Explorer Karim is separated from the group.'},
{k:'mir',s:'warn',t:'Potential mirage',on:()=>S.mir>=70,d:()=>`Mirage confidence ${F(S.mir,0)}%. A distant feature may be an optical illusion.`,a:'Verify the landmark with a compass or map before navigating toward it.',v:'Caution. A possible mirage is ahead. Verify the landmark before moving.'}];
function evalRules(){RULES.forEach(r=>{const a=S.alerts.find(x=>x.k==r.k&&x.st=='Active'),on=r.on();
if(on&&!a){const al={id:++S.id,k:r.k,s:r.s,t:r.t,d:r.d(),a:r.a,time:clock(),st:'Active'};S.alerts.unshift(al);toast(al);narrate(al,r.v)}
else if(!on&&a){a.st='Resolved';a.rt=clock()}})}
function say(t){S.say=t;try{if((!$('#vo')||$('#vo').checked)&&'speechSynthesis' in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=lg(t);speechSynthesis.speak(u)}}catch(e){}}
function toast(a){const b=$('#toasts'),d=document.createElement('div');d.className='toast '+a.s;d.innerHTML=`<b>${a.t}</b><br>${a.d}`;b.prepend(d);setTimeout(()=>d.remove(),6000)}
function trigger(){const k=$('#sc').value,f=S.f;f[k]=1;
if(k=='heat')S.amb=46.8;if(k=='fever')S.bt=38.9;if(k=='lowbat'){S.bat=14}if(k=='sep')S.sepx=520;if(k=='mir')S.mir=82;if(k=='water')CP.water=.5;
evalRules();render()}
function resetSim(){const m=S.mode;S=fresh();S.mode=m;CP.water=2.4;sosReset();render();toast({s:'info',t:'Reset',d:'All values and alerts restored.'})}
function setMode(m){S.mode=m;if(m=='auto')S.cmd='s';render()}
function drive(c){if(S.mode!='remote'){S.mode='remote'}if(c=='l')S.hd+=25;else if(c=='r')S.hd-=25;else S.cmd=c=='s'?'s':c;if(c=='l'||c=='r')S.cmd='s';render()}
