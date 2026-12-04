/* ---------- Connected object: identity card, vision feed, eco mode, safe stop, wildlife ---------- */

/* 1. Two extra threshold rules (safe stop on lost link, wildlife) */
RULES.push(
{k:'link',s:'crit',t:'Link lost: controlled stop',on:()=>!!S.f.link,d:()=>'Communication with the explorer interface is lost. M.I.R.A.G.E. has stopped in a safe state.',a:'Stay where you are, try the radio, then use Reset to restore the link.',v:'Critical. Communication is lost. The robot has performed a controlled stop.'},
{k:'fauna',s:'warn',t:'Possible animal ahead',on:()=>!!S.f.fauna,d:()=>'The camera and proximity sensors flag a possible animal on the path. The robot has slowed down. To be confirmed visually.',a:'Keep your distance and confirm visually before moving on.',v:'Caution. A possible animal is ahead. The robot is slowing down. Please confirm visually.'},
{k:'eco',s:'warn',t:'Power-saving mode',on:()=>!!S.eco,d:()=>`Battery at ${F(S.bat,0)}%. Power-saving mode is active: lower speed and reduced consumption.`,a:'Park in full sun to recharge through the photovoltaic surface.',v:'Power-saving mode activated. Park the robot in sunlight.'});

/* 2. Engine hooks: eco mode, safe stop, slow-down. tick is called by router.js after this file loads. */
const _tickBase=tick;
tick=function(){const x=S.rx,y=S.ry;
  _tickBase();
  if(S.f.link){S.rx=x;S.ry=y;S.cmd='s'}                 /* controlled stop */
  else if(S.f.fauna){S.rx=x+(S.rx-x)*.3;S.ry=y+(S.ry-y)*.3} /* slows down */
  if(S.eco){S.bat=cl(S.bat+S.con*.4*.02,0,100);S.rx=x+(S.rx-x)*.6;S.ry=y+(S.ry-y)*.6}
  const e=S.bat<15?1:S.bat>20?0:(S.eco||0);
  if(e!=!!S.eco){S.eco=e;evalRules()}
};
const _msn=msnTick;
msnTick=function(){if(S.f.link&&MSN.run){MSN.run=false;MSN.paused=1;mzLog('Link lost: controlled stop')}
  else if(!S.f.link&&MSN.paused){MSN.run=true;MSN.paused=0;mzLog('Link restored: mission resumed')}
  _msn()};

/* 3. Scenario lists: add the two new ones everywhere the selector exists */
const _opts='<option value="fauna">Possible animal ahead</option><option value="link">Communication lost</option>';
const _addOpts=h=>h.replace('<option value="mir">Potential mirage</option>','<option value="mir">Potential mirage</option>'+_opts);
const _pc=P.cockpit,_pd=P.dashboard;P.cockpit=()=>_addOpts(_pc());P.dashboard=()=>_addOpts(_pd());

/* 4. Vision feed: always alive, shimmer grows with mirage confidence */
CMP.camera[2]=()=>{
  const m=S.mir,sh=cl(m/100,0,1),T=S.t,
    surf=cl((S.amb-24)*4.2,0,100),shim=cl(m*.95+rbN(3,4),0,100),refl=cl(m*1.05-6,0,100),
    st=m>=70?'POSSIBLE MIRAGE':m>=40?'WATCHING':'CLEAR',col=m>=70?'#C65D4B':m>=40?'#D69A42':'#3FC3BA',
    sc=(T*7)%170,
    pool=`<ellipse cx="${190+Math.sin(T/9)*3}" cy="92" rx="${28+sh*50}" ry="${2+sh*7}" fill="#bfe3ee" opacity="${(.12+sh*.65).toFixed(2)}"/>`,
    hz=[0,1,2,3,4,5].map(i=>`<path d="M0 ${88+i*5} q40 ${(-sh*7*Math.sin(T/5+i)).toFixed(1)} 80 0 t80 0 t80 0 t80 0" style="fill:none;stroke:#fff;stroke-width:1.4;opacity:${(.12+sh*.5).toFixed(2)}"/>`).join('');
  return`<svg viewBox="0 0 320 170" class="rds" style="background:#f6d8a8;max-height:none">
  <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fbfd0"/><stop offset="1" stop-color="#f6d8a8"/></linearGradient>
  <linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3c595"/><stop offset="1" stop-color="#c9a26a"/></linearGradient></defs>
  <rect width="320" height="92" fill="url(#sk)"/><rect y="90" width="320" height="80" fill="url(#sd)"/>
  <g filter="url(#hz)" style="opacity:${(.75+sh*.25).toFixed(2)}">
    <path d="M0 92 Q60 80 120 90 T250 88 T320 92 V96 H0Z" style="fill:#b8905a;stroke:none"/>
    <path d="M205 88 l14-14 12 14Z" style="fill:#8a6b45;stroke:none"/>${pool}</g>
  ${hz}
  <rect x="0" y="${sc}" width="320" height="2" fill="${col}" opacity=".25"/>
  <rect x="8" y="8" width="304" height="154" fill="none" style="stroke:${col};stroke-width:1.5;opacity:.7"/>
  <circle cx="20" cy="20" r="4" style="fill:#C65D4B;stroke:none" class="pulse"/><text x="30" y="24" font-size="10" font-weight="700" fill="#243B39">LIVE · FRONT CAM · ${clock()}</text>
  <text x="312" y="24" text-anchor="end" font-size="10" font-weight="700" style="fill:${col}">${st} ${F(m,0)}%</text>
  ${m>=70?`<rect x="${140}" y="62" width="100" height="40" fill="none" style="stroke:#C65D4B;stroke-width:2.5;stroke-dasharray:6 3"/><text x="144" y="58" font-size="11" font-weight="700" fill="#C65D4B">? NOT CONFIRMED</text>`:''}
  </svg>`
  +rbB('Surface temperature gradient',surf,100,'%',surf>70?'#D69A42':'')
  +rbB('Heat shimmer (image motion)',shim,100,'%',shim>70?'#D69A42':'')
  +rbB('Reflection like water',refl,100,'%',refl>70?'#D69A42':'')
  +rbB('Mirage confidence',m,100,'%',m>=70?'#C65D4B':'')
  +(m>=70?'<p class="note"><b>Verify with map and compass before moving.</b> An appearance of water does not prove that water is there.</p>':'<p class="note">Indicative aid, not a guaranteed detection. Trigger “Potential mirage” to see the warning state.</p>')};

/* 5. Homepage identity card for the connected object */
const objCard=()=>`<section class="band" id="object"><div class="wrap">
<div class="eyebrow">The connected object · digital twin</div>
<h2>M.I.R.A.G.E.: a rover that tells you what the desert is hiding</h2>
<div class="split" style="align-items:start">
<div>
<p><b>Name.</b> M.I.R.A.G.E. (Mobile Intelligence for Rescue, Assistance &amp; Guardian Exploration), a solar-hybrid companion rover for explorers.</p>
<p><b>What it measures.</b> Ambient temperature, humidity and pressure; the explorer’s heart rate, SpO₂ and body temperature (wearable); battery and solar production; distance to the team; and the probability that a distant feature is a <b>mirage</b>.</p>
<p><b>Where it is deployed.</b> It rolls beside the explorer in the Namib Desert, with an optional wearable on the explorer and a front camera watching the horizon.</p>
<p><b>Why it is useful.</b> In extreme heat, far from help, the dangers are easy to miss: dehydration, heat stress, separation from the group and illusions that look like water. M.I.R.A.G.E. spots them early and says what to do.</p>
<table class="thr"><thead><tr><th>Threshold</th><th>Reaction</th></tr></thead><tbody>
<tr><td>Ambient above 45 °C</td><td>Heat alert, voice message, rest advice</td></tr>
<tr><td>Mirage confidence ≥ 70%</td><td>“Possible mirage” on the camera, verify advice</td></tr>
<tr><td>Battery below 15%</td><td>Power-saving mode, park in sun</td></tr>
<tr><td>Explorer over 500 m away</td><td>Separation alert, last known position</td></tr>
<tr><td>Link lost</td><td>Controlled stop, mission paused</td></tr></tbody></table>
<p class="note">Demo thresholds, not medical standards. Health indicators are not a diagnosis, and Mirage Detection is a vigilance aid, not a guarantee.</p>
</div>
<div class="card" aria-live="polite"><h3>Live now <span class="pill p-ok" id="o-st">All clear</span></h3>
<div id="o-live"></div>
<div class="ctl" style="margin-top:.8rem"><select id="sc" aria-label="Scenario"><option value="mir">Potential mirage</option><option value="heat">Extreme heat</option><option value="lowbat">Low battery</option><option value="sep">Explorer separated</option><option value="link">Communication lost</option><option value="fauna">Possible animal ahead</option><option value="fever">High body temperature</option></select>
<button class="btn d" onclick="trigger()">Simuler un dépassement</button><button class="btn o" onclick="resetSim()">Reset</button></div>
<p class="note" style="margin-top:.6rem">Pick a scenario, press the button: the values jump past their threshold, the alert and the voice message fire. Reset restores normal.</p>
<p style="margin:.4rem 0 0"><a href="#robot" onclick="CUR=null">See the camera feed on the Robot page →</a></p></div>
</div></div></section>`;
const _home=P.home;
P.home=()=>{const h=_home(),i=h.indexOf('</section>')+10;return h.slice(0,i)+objCard()+h.slice(i)};

function objRender(){const e=$('#o-live');if(!e)return;
  const a=S.alerts.filter(x=>x.st=='Active'),w=a.length,crit=a.some(x=>x.s=='crit');
  const st=$('#o-st');st.className='pill p-'+(crit?'crit':w?'warn':'ok');st.textContent=w?(crit?'Critical · ':'Warning · ')+a[0].t:'All clear';
  e.innerHTML=rbB('Ambient temperature',S.amb,55,'°C',S.amb>45?'#C65D4B':'')
   +rbB('Mirage confidence',S.mir,100,'%',S.mir>=70?'#C65D4B':'')
   +rbB('Battery',S.bat,100,'%',S.bat<15?'#C65D4B':'')
   +rbB('Solar production',S.sol,45,'W','')
   +rbB('Karim, distance from group',dist(pos()[2]),600,'m',dist(pos()[2])>500?'#C65D4B':'')
   +`<p class="note" style="margin:.5rem 0 0">${S.f.link?'⛔ Controlled stop · link lost':S.eco?'🔋 Power-saving mode':S.f.fauna?'🐾 Slowed down · animal flagged':'🟢 Normal operation'}</p>`}
const _mr2=modRender;modRender=function(f){_mr2(f);objRender()};

/* 6. Technology page: hardware and roadmap from the design document */
const _tech=P.technology;
P.technology=()=>_tech()+`<section class="wrap" style="padding-top:0"><h2>Envisioned hardware</h2>
<table class="thr"><thead><tr><th>Component</th><th>Purpose</th></tr></thead><tbody>
<tr><td>Raspberry Pi</td><td>Main processing, coordination, vision</td></tr><tr><td>ESP32</td><td>Sensor reading, peripherals, local communication</td></tr>
<tr><td>4 electric motors</td><td>Wheel drive and movement control</td></tr><tr><td>GPS (e.g. NEO-6M)</td><td>Robot location</td></tr>
<tr><td>DHT22 / BME280 + BMP280</td><td>Temperature, humidity, pressure</td></tr><tr><td>Camera</td><td>Terrain observation and mirage analysis</td></tr>
<tr><td>Ultrasonic / ToF</td><td>Obstacle and proximity detection</td></tr><tr><td>Photovoltaic cells + battery</td><td>Energy production and storage</td></tr>
<tr><td>Wearable module</td><td>Explorer indicators, if retained</td></tr><tr><td>Speaker and LEDs</td><td>Voice and visual alerts</td></tr></tbody></table>
<p class="note">A design proposal. The final choice depends on budget, testing, availability, weight, power and mechanical constraints.</p>
<h2 style="margin-top:2rem">From digital twin to physical robot</h2>
<table class="thr"><thead><tr><th>Digital prototype (today)</th><th>Physical robot (next)</th></tr></thead><tbody>
<tr><td>Simulated sensor data</td><td>Real onboard sensors</td></tr><tr><td>Fictitious GPS position</td><td>Real GPS and position transmission</td></tr>
<tr><td>Simulated driving commands</td><td>Real motor control with hardware safeguards</td></tr><tr><td>Demonstration visual analysis</td><td>Camera and vision model validated on field data</td></tr>
<tr><td>Estimated solar production</td><td>Measured electrical output of panels and battery</td></tr></tbody></table>
<ol class="note"><li>Finalise the digital twin and simulation scenarios.</li><li>Define real sensors and energy needs.</li><li>Design and test the four-wheel chassis.</li><li>Integrate GPS, camera, sensors and communication step by step.</li><li>Test alerts, safe stop and reliability on controlled ground.</li></ol></section>`;
addEventListener('hashchange',()=>{try{cmClose()}catch(e){}});
