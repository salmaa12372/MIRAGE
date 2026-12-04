/* ---------- AI voice assistant ---------- */
let AIL=[],SM=null,DI=null,dh=0;
if(window.claude&&claude.use){claude.use('dictation').then(d=>DI=d).catch(()=>{})}
const lg=t=>/[\u0600-\u06FF]/.test(t)?'ar-SA':/[àâçéèêëîïôùûœ]|\b(le|la|les|vous|est|je|des|batterie)\b/i.test(t)?'fr-FR':'en-US';
const setAI=t=>{const e=$('#aist');if(e)e.textContent=t};
function logAI(w,t){AIL.push([w,t]);drawAI()}
function drawAI(){const l=$('#ailog');if(!l)return;l.innerHTML='';AIL.slice(-12).forEach(([w,t])=>{const d=document.createElement('div');d.className='it';d.innerHTML='<b></b> <span></span>';d.firstChild.textContent=w+':';d.lastChild.textContent=t;l.append(d)});l.scrollTop=l.scrollHeight}
const tele=()=>JSON.stringify({...(window.extraTele?extraTele():{}),simTime:clock(),mode:S.mode,bodyTempC:+F(S.bt),heartBPM:+F(S.hr,0),spo2Pct:+F(S.spo,0),sweatPct:+F(S.sw,0),fatiguePct:+F(S.fat,0),ambientC:+F(S.amb),humidityPct:+F(S.hum,0),pressureHPa:+F(S.pr,0),batteryPct:+F(S.bat,0),solarW:+F(S.sol,0),consumptionW:+F(S.con,0),mirageConfidencePct:+F(S.mir,0),explorers:pos().map(p=>({id:p.id,name:p.name,distFromGroupM:Math.round(dist(p))})),activeAlerts:S.alerts.filter(a=>a.st=='Active').map(a=>a.t)});
const loc=()=>`Status: battery ${F(S.bat,0)}%, body temperature ${F(S.bt)}°C, heart rate ${F(S.hr,0)} BPM, ambient ${F(S.amb)}°C, ${S.alerts.filter(a=>a.st=='Active').length} active alerts.`;
async function aiSend(t){const q=$('#aiq');t=t||(q&&q.value.trim());if(!t)return;if(q)q.value='';logAI('You',t);setAI('Thinking…');
try{if(!SM)SM=await claude.use('sample');if(!SM)throw{code:'none'};
const h=AIL.slice(-7,-1).map(x=>x[0]+': '+x[1]).join('\n');
const r=await SM.json(`You are MIRAGE, the calm voice assistant of a desert exploration robot. Use only this telemetry and never invent readings. Reply in English, at most 2 short spoken sentences, no markdown. Return ONLY JSON {"reply":string,"action":"none"|"auto"|"remote"|"forward"|"backward"|"left"|"right"|"stop"|"reset"|"mission_start"|"mission_pause"}; set action only if the user clearly asks for it.\nTelemetry: ${tele()}\nRecent chat:\n${h}\nUser: ${t}`,{cache:false,modelTier:'quick'});
const run={auto:()=>setMode('auto'),remote:()=>setMode('remote'),forward:()=>drive('f'),backward:()=>drive('b'),left:()=>drive('l'),right:()=>drive('r'),stop:()=>drive('s'),reset:resetSim,mission_start:()=>{if(!MSN.run)msnToggle()},mission_pause:msnPause}[r.action];if(run)run();
logAI('MIRAGE',r.reply);say(r.reply);setAI('Ready')}
catch(e){const m=e&&e.code=='not_granted'?'AI access not granted. ':'';logAI('MIRAGE',m+loc());say(loc());setAI('Offline mode')}}
async function narrate(a,v){if(!SM){say(v);return}try{const x=await SM(`You are MIRAGE, a desert robot voice assistant. Announce this alert in 2 short spoken sentences, English, no markdown. Alert: ${a.t}. ${a.d} Recommended action: ${a.a}`,{cache:false,modelTier:'quick'});logAI('MIRAGE',x.text);say(x.text)}catch(e){say(v)}}
function mic(){if(DI){if(!dh){dh=1;DI.onFinal(({text})=>aiSend(text));DI.onState(({state})=>setAI(state=='listening'?'Listening…':'Ready'))}DI.start().catch(()=>setAI('Mic unavailable – type instead'));return}
const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){setAI('Mic unavailable – type instead');return}
const r=new R();r.lang=navigator.language||'en-US';r.onresult=e=>aiSend(e.results[0][0].transcript);r.onend=()=>setAI('Ready');r.onerror=()=>setAI('Mic unavailable – type instead');setAI('Listening…');r.start()}
