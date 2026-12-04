/* ---------- Road network (metres, local frame) shared by the team map and the mission planner ---------- */
const RDN=[[-420,-220],[-260,-60],[-110,110],[70,60],[240,170],[430,70],[300,-130],[110,-210],[-130,-190],[-310,190],[0,300],[430,260]],
RDE=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,0],[3,7],[2,9],[2,10],[4,11],[1,8],[3,6],[10,4]],
POI=[['Oasis well',-110,110],['Rock arch',240,170],['Dune ridge',-420,-220],['Salt flat',430,260],['Extraction point',430,70]];
const rdNear=p=>RDN.reduce((b,n,i)=>Math.hypot(n[0]-p.x,n[1]-p.y)<Math.hypot(RDN[b][0]-p.x,RDN[b][1]-p.y)?i:b,0);
function rdPath(a,b){const s=rdNear(a),t=rdNear(b),D=RDN.map(()=>1e9),pv=[],Q=RDN.map((_,i)=>i);D[s]=0;
while(Q.length){Q.sort((x,y)=>D[x]-D[y]);const u=Q.shift();if(u==t)break;RDE.forEach(e=>[e,[e[1],e[0]]].forEach(([i,j])=>{if(i==u){const w=D[u]+Math.hypot(RDN[i][0]-RDN[j][0],RDN[i][1]-RDN[j][1]);if(w<D[j]){D[j]=w;pv[j]=u}}}))}
const r=[];for(let k=t;k!=null;k=pv[k]){r.unshift({x:RDN[k][0],y:RDN[k][1]});if(k==s)break}return[{x:a.x,y:a.y},...r,{x:b.x,y:b.y}]}
const rdLen=a=>a.reduce((s,p,i)=>i?s+Math.hypot(p.x-a[i-1].x,p.y-a[i-1].y):0,0);
const rdLines=(X,Y)=>RDE.map(e=>`<path d="M${X(RDN[e[0]][0])} ${Y(RDN[e[0]][1])}L${X(RDN[e[1]][0])} ${Y(RDN[e[1]][1])}" stroke="#4d726c" stroke-width="7" stroke-linecap="round"/>`).join('')+RDE.map(e=>`<path d="M${X(RDN[e[0]][0])} ${Y(RDN[e[0]][1])}L${X(RDN[e[1]][0])} ${Y(RDN[e[1]][1])}" stroke="#a9c5bf" stroke-width="1.5" stroke-dasharray="6 6"/>`).join('');
