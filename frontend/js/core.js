const $=s=>document.querySelector(s),F=(n,d=1)=>(+n).toFixed(d),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),rn=(a=1)=>(Math.random()*2-1)*a;
/* ---------- visuals ---------- */
const DUNES=`<svg class="dunes" viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 140C200 60 330 90 520 150S900 70 1200 130V300H0Z" fill="#DCC49B"/><path d="M0 200C250 130 420 190 640 170S1000 130 1200 190V300H0Z" fill="#C8AD83"/><path d="M0 250C300 210 520 260 760 235S1060 215 1200 245V300H0Z" fill="#829B83" opacity=".55"/></svg>`;
function robot(lab){const L=(x,y,x2,y2,t)=>`<path d="M${x} ${y}L${x2} ${y2}" stroke="#243B39" stroke-width="1"/><circle cx="${x}" cy="${y}" r="3" fill="#D69A42"/><text x="${x2}" y="${y2-4}" font-size="11" fill="#243B39" font-family="Inter" ${x2<200?'text-anchor="end"':''}>${t}</text>`;
return `<svg viewBox="0 0 440 250" role="img" aria-label="M.I.R.A.G.E. rover illustration" style="width:100%;max-width:520px"><ellipse cx="220" cy="214" rx="190" ry="10" fill="#243B39" opacity=".15"/>
<path d="M95 90 L330 90 L352 62 L118 62Z" fill="#1d2f3a" stroke="#829B83" stroke-width="2"/><path d="M155 62L137 90M215 62L205 90M275 62L272 90" stroke="#5C91A0" stroke-width="1.5"/><path d="M118 62L352 62" stroke="#9fc3c0" stroke-width="2"/>
<rect x="78" y="90" width="282" height="64" rx="16" fill="#397B78"/><rect x="78" y="90" width="282" height="18" rx="9" fill="#4a908c"/><rect x="150" y="116" width="120" height="22" rx="6" fill="#243B39"/>
<circle cx="378" cy="112" r="15" fill="#243B39"/><circle cx="378" cy="112" r="7" fill="#5C91A0"/><rect x="340" y="104" width="22" height="20" rx="5" fill="#2e6361"/>
<rect x="92" y="80" width="30" height="10" rx="3" fill="#D69A42"/><rect x="330" y="82" width="20" height="8" rx="3" fill="#C65D4B"/><rect x="196" y="72" width="26" height="18" rx="4" fill="#EDF0E8"/>
${[110,175,265,330].map(x=>`<circle cx="${x}" cy="170" r="30" fill="#243B39"/><circle cx="${x}" cy="170" r="14" fill="#829B83"/><circle cx="${x}" cy="170" r="5" fill="#243B39"/>`).join('')}
${lab?L(235,66,235,26,'Photovoltaic panels')+L(378,112,400,160,'Front camera')+L(208,81,100,32,'Env. sensors')+L(107,85,40,70,'Warning lights')+L(215,127,215,236,'Battery &amp; electronics')+L(355,150,420,200,'Obstacle sensors')+L(336,86,396,50,'Speaker'):''}</svg>`}
const ICON={h:'♥',e:'☀',t:'⚡',g:'⌖',v:'☊',m:'◌'};

/* ---------- network state + Wi-Fi icon (dot + 3 arcs) ---------- */
var NET={ok:navigator.onLine,chk:false};
const netIcon=(s,z=16)=>{const a=s=='off'?' opacity=".3"':s=='chk'?' class="pulse"':'';return`<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="vertical-align:-3px" aria-hidden="true"><g${a}><path d="M2.8 9.8A13 13 0 0 1 21.2 9.8"/><path d="M5.64 12.64A9 9 0 0 1 18.36 12.64"/><path d="M8.5 15.5A5 5 0 0 1 15.5 15.5"/></g><circle cx="12" cy="19" r="1.5" fill="currentColor" stroke="none"/>${s=='off'?'<path d="M3 3L21 21" stroke-width="2.6"/>':''}</svg>`};
