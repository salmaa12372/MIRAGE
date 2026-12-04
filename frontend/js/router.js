/* ---------- router ---------- */
function route(){const h=(location.hash||'#home').slice(1),p=P[h]?h:'home';$('#main').innerHTML=P[p]();
document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+p));window.scrollTo(0,0);if(p=='dashboard'){render();drawAI()}if(p=='cockpit')renderCockpit();modRender(1)}
addEventListener('hashchange',route);route();setInterval(tick,1000);for(let i=0;i<25;i++)tick();
