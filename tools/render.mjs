import { STORIES, STATS, TIMELINE, EXCLUDED, REGION_COLORS } from './data.mjs';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tierColor = t => ({CONFIRMED:'#168345',OFFICIAL:'#087a55',REPORTED:'#4c5f78',CLAIM:'#c73636'}[t] || '#555');
const cards = STORIES.slice(0,13);
const compact = STORIES.slice(13);
const counts = Object.keys(REGION_COLORS).map(r => [r, STORIES.filter(s=>s.region===r).length]);

function brief(s){
  const parts = s.split('. ');
  let out = parts[0] + (parts[0].endsWith('.')?'':'.');
  if ((out + ' ' + (parts[1]||'')).length <= 168 && parts[1]) out += ' ' + parts[1] + (parts[1].endsWith('.')?'':'.');
  return out;
}

function scene(story){
  const id = story.id, rc = REGION_COLORS[story.region];
  const common = `<rect width="300" height="70" fill="#172a42"/><rect y="54" width="300" height="16" fill="${rc}" opacity=".28"/>`;
  const txt = (x,y,t,size=14,fill='#fff',anchor='middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="DejaVu Sans,Arial" font-weight="700" font-size="${size}" fill="${fill}">${esc(t)}</text>`;
  let body = '';
  switch(id){
    case 1: body = `${common}<rect x="12" y="34" width="34" height="20" fill="#314763"/><rect x="52" y="26" width="24" height="28" fill="#314763"/><path d="M105 18l24 10-24 10 6-10z" fill="#cfd8e3"/><path d="M175 12l24 10-24 10 6-10z" fill="#cfd8e3"/><circle cx="230" cy="34" r="16" fill="#e34c37"/><path d="M230 12v44M208 34h44M215 19l30 30M245 19l-30 30" stroke="#ffcf56" stroke-width="4"/>${txt(38,64,'AIR DEFENCE',9,'#ffd55e','start')}`; break;
    case 2: body = `${common}<circle cx="65" cy="34" r="24" fill="#d93636"/><circle cx="65" cy="34" r="13" fill="#f4f0e8"/><path d="M65 24v20M55 34h20" stroke="#d93636" stroke-width="5"/><circle cx="144" cy="31" r="15" fill="#72bd72"/><circle cx="132" cy="21" r="4" fill="#72bd72"/><circle cx="157" cy="20" r="4" fill="#72bd72"/><circle cx="160" cy="43" r="4" fill="#72bd72"/><path d="M144 18v26M131 31h26" stroke="#e8f4e8" stroke-width="3"/><rect x="190" y="30" width="16" height="24" fill="#e33"/><rect x="212" y="20" width="16" height="34" fill="#e33"/><rect x="234" y="10" width="16" height="44" fill="#e33"/>${txt(226,66,'12,021 CASES',10,'#ffd55e')}`; break;
    case 3: body = `${common}<path d="M35 34c0-14 12-22 25-18 5-10 22-10 28 0 15-3 28 6 28 18z" fill="#e6edf4"/><path d="M72 30l-12 19h11l-7 16 23-23h-12l9-12z" fill="#ffcc27"/><path d="M170 50c10-30 44-30 54 0" fill="none" stroke="#ff6f91" stroke-width="9"/><circle cx="197" cy="19" r="11" fill="#ff6f91"/><path d="M245 20h38v27h-38z" fill="#315ba7"/><path d="M249 20v27M259 20v27M269 20v27M279 20v27" stroke="#fff" stroke-width="3"/>${txt(244,65,'PARADE DELAYED',9,'#ffd55e')}`; break;
    case 4: body = `${common}<rect x="22" y="12" width="42" height="43" fill="#65758b"/><rect x="29" y="18" width="8" height="7" fill="#f5d47c"/><rect x="44" y="18" width="8" height="7" fill="#f5d47c"/><rect x="29" y="32" width="8" height="7" fill="#f5d47c"/><path d="M125 8l48 28-48 28 10-28z" fill="#cbd7e5"/><circle cx="200" cy="36" r="18" fill="#e34c37"/><path d="M200 15v42M179 36h42M185 21l30 30M215 21l-30 30" stroke="#ffcf56" stroke-width="4"/>${txt(253,49,'10',28,'#fff')}`; break;
    case 5: case 8: body = `${common}<rect x="30" y="25" width="28" height="30" fill="#a9b4bf"/><rect x="64" y="15" width="22" height="40" fill="#8795a3"/><rect x="94" y="30" width="34" height="25" fill="#a9b4bf"/><path d="M64 15h22M70 15v-8h10v8" stroke="#c7d0d8" stroke-width="3" fill="none"/><path d="M190 55c-22-18 0-27-2-43 20 14 6 25 22 34 8-8 9-16 7-25 17 17 4 24-8 34z" fill="#ff6b23"/><path d="M196 55c-10-10 2-15 0-25 11 9 2 15 11 20 5-5 8-9 7-14 8 10 1 14-5 19z" fill="#ffd33f"/>${txt(244,39,id===5?'400k':'120k',22,'#fff')}${txt(244,54,'bpd',10,'#ffd55e')}`; break;
    case 6: body = `${common}<rect x="30" y="18" width="100" height="9" fill="#e8e2d2"/><path d="M35 27h90v28H35z" fill="#d6d0bf"/><path d="M42 27v28M60 27v28M78 27v28M96 27v28M114 27v28" stroke="#7f8ba0" stroke-width="5"/><path d="M28 18l52-14 52 14z" fill="#e8e2d2"/>${txt(176,45,'€',44,'#ffd33f')}${txt(237,44,'8 YR',22,'#fff')}`; break;
    case 7: body = `${common}<rect x="22" y="24" width="84" height="31" fill="#758596"/><path d="M22 24l20-12 20 12 20-12 20 12" fill="none" stroke="#9fb0c0" stroke-width="5"/><circle cx="143" cy="29" r="8" fill="#f1b989"/><rect x="136" y="37" width="14" height="18" fill="#d83434"/><circle cx="169" cy="29" r="8" fill="#f1b989"/><rect x="162" y="37" width="14" height="18" fill="#287fc4"/><rect x="205" y="16" width="70" height="29" rx="5" fill="#ffd33f"/>${txt(240,37,'Tk17k',19,'#172a42')}`; break;
    case 9: body = `${common}<path d="M20 55L72 9l52 46z" fill="#6b4e33"/><rect x="61" y="34" width="22" height="21" fill="#121923"/><path d="M145 12c23 0 37 12 37 27H108c0-15 14-27 37-27z" fill="#ffd33f"/><rect x="104" y="36" width="82" height="8" fill="#e4b72e"/><path d="M206 51c17-14 31-14 48 0s31 14 48 0" stroke="#49a7df" stroke-width="6" fill="none"/>${txt(241,28,'100m',21,'#fff')}`; break;
    case 10: body = `${common}<rect x="30" y="18" width="100" height="9" fill="#e8e2d2"/><path d="M35 27h90v28H35z" fill="#d6d0bf"/><path d="M42 27v28M60 27v28M78 27v28M96 27v28M114 27v28" stroke="#7f8ba0" stroke-width="5"/><path d="M28 18l52-14 52 14z" fill="#e8e2d2"/>${txt(176,45,'$',40,'#8fd3ff')}${txt(238,43,'141–0',21,'#fff')}`; break;
    case 11: body = `${common}<path d="M28 52L78 34l28 8 44-27" stroke="#6ee07a" stroke-width="6" fill="none"/><path d="M139 14h17v17" fill="none" stroke="#6ee07a" stroke-width="6"/>${txt(202,43,'3.25%',28,'#ffd33f')}${txt(72,25,'BOK',18,'#fff')}`; break;
    case 12: body = `${common}<rect x="24" y="9" width="48" height="48" fill="#eee"/><path d="M24 9h12v12H24zM48 9h12v12H48zM36 21h12v12H36zM60 21h12v12H60zM24 33h12v12H24zM48 33h12v12H48zM36 45h12v12H36zM60 45h12v12H60z" fill="#172a42"/><path d="M117 52v-13h-8v-7h8v-5c0-9 8-15 15-15s15 6 15 15v5h8v7h-8v13z" fill="#f1f1f1"/><path d="M190 52v-15l-8-5 6-14 8 8 8-8 8 8 8-8 6 14-8 5v15z" fill="#222"/>${txt(251,43,'1½–1½',21,'#ffd33f')}`; break;
    case 13: body = `${common}<circle cx="64" cy="34" r="25" fill="#f1f1f1"/><path d="M64 17l10 8-4 12h-12l-4-12z" fill="#172a42"/><path d="M64 17v-8M74 25l10-5M70 37l8 8M58 37l-8 8M54 25l-10-5" stroke="#172a42" stroke-width="3"/><rect x="154" y="22" width="58" height="40" rx="6" fill="#d5a721"/><path d="M168 22v-7c0-15 30-15 30 0v7" fill="none" stroke="#d5a721" stroke-width="8"/><circle cx="183" cy="41" r="7" fill="#172a42"/>${txt(246,43,'12GB',22,'#fff')}`; break;
    default: body = `${common}<circle cx="60" cy="34" r="20" fill="${rc}"/>${txt(180,42,story.field,18,'#fff')}`;
  }
  return `<svg viewBox="0 0 300 70" preserveAspectRatio="none">${body}</svg>`;
}

function card(s, big){
  return `<article class="card ${big?'big':'small'}">
    <div class="art">${scene(s)}<span class="num" style="background:${REGION_COLORS[s.region]}">${s.id}</span><span class="tier" style="background:${tierColor(s.tier)}">${s.tier}</span></div>
    <div class="cardtxt">
      <div class="kicker" style="color:${REGION_COLORS[s.region]}">${esc(s.city)} · ${esc(s.field)}</div>
      <h3 class="${s.headline.length>55?'long':''}">${esc(s.headline)}</h3>
      <p>${esc(big?s.summary:(s.small||brief(s.summary)))}</p>
      <div class="source">${esc(s.source)}</div>
    </div>
  </article>`;
}

function proj(lon,lat,w,h){
  return [(lon+180)/360*w, (82-lat)/142*h];
}
function poly(points,w,h){
  return points.map(p=>proj(p[0],p[1],w,h).map(n=>n.toFixed(1)).join(',')).join(' ');
}
const topo = JSON.parse(fs.readFileSync(new URL('./countries-110m.json', import.meta.url), 'utf8'));
function decodeArc(ai){
  const sc=topo.transform.scale, tr=topo.transform.translate;
  let x=0,y=0;
  return topo.arcs[ai].map(pt=>{x+=pt[0];y+=pt[1];return [x*sc[0]+tr[0],y*sc[1]+tr[1]]});
}
function mergeRing(ring){
  const out=[];
  for(const idx of ring){
    const ai=idx>=0?idx:~idx;
    let pts=decodeArc(ai);
    if(idx<0) pts=pts.slice().reverse();
    out.push(...pts);
  }
  return out;
}
function ringPath(ring,w,h){
  let out='', offset=0, prev=ring[0]?.[0] ?? 0;
  for(let i=0;i<ring.length;i++){
    let lon=ring[i][0], lat=ring[i][1];
    const dl=lon-prev;
    if(dl>180) offset-=360;
    else if(dl<-180) offset+=360;
    prev=lon;
    const [x,y]=proj(lon+offset,lat,w,h);
    out+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
  }
  return out+'Z';
}
function mapSvg(){
  const w=276,h=190;
  const paths=[];
  for(const g of topo.objects.countries.geometries){
    if(g.id==='010') continue;
    const polys = g.type==='Polygon' ? [g.arcs] : (g.arcs||[]);
    for(const poly of polys){
      const d = poly.map(r=>ringPath(mergeRing(r),w,h)).join('');
      if(d) paths.push(`<path d="${d}" fill="#ded6c2" stroke="#aaa08a" stroke-width=".28" fill-rule="evenodd"/>`);
    }
  }
  const offs = {1:[4,-5],4:[5,3],5:[-14,8],6:[-12,-6],12:[7,-8],13:[12,3],3:[-2,0],7:[4,0],8:[6,-4],9:[3,8],10:[0,0],11:[0,0],2:[0,0]};
  const pins = cards.map(s=>{
    let [x,y]=proj(s.lon,s.lat,w,h); const o=offs[s.id]||[0,0];
    return `<g transform="translate(${x+o[0]},${y+o[1]})"><circle r="7" fill="${REGION_COLORS[s.region]}" stroke="#fff" stroke-width="1.5"/><text y="2.4" text-anchor="middle" font-size="7" font-weight="700" fill="#fff" font-family="DejaVu Sans">${s.id}</text></g>`;
  }).join('');
  return `<svg class="worldmap" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#dceaf0"/><g opacity=".32" stroke="#fff">${[1,2].map(i=>`<line x1="${i*w/3}" y1="0" x2="${i*w/3}" y2="${h}"/>`).join('')}<line x1="0" y1="${h/2}" x2="${w}" y2="${h/2}"/></g>${paths.join('')}${pins}</svg>`;
}

function compactItem(s){
  return `<div class="cline"><span class="cnum" style="background:${REGION_COLORS[s.region]}">${s.id}</span><span class="ctext"><b>${esc(s.city)}:</b> ${esc(s.short)}</span><span class="csrc">${esc(s.source.split('·')[0].trim())}</span></div>`;
}
const col1 = compact.slice(0,13).map(compactItem).join('');
const col2 = compact.slice(13).map(compactItem).join('');
const legend = Object.entries(REGION_COLORS).map(([r,c])=>`<span><i style="background:${c}"></i>${r} (${counts.find(x=>x[0]===r)[1]})</span>`).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box} body{margin:0;width:1024px;height:1024px;overflow:hidden;background:#f4f0e7;color:#101c2e;font-family:DejaVu Sans,Arial,sans-serif}
.page{width:1024px;height:1024px;padding:0 7px;position:relative;background:#f4f0e7}
.topline{height:16px;display:flex;align-items:center;justify-content:space-between;color:#b32127;font-weight:700;font-size:8.5px;letter-spacing:.8px;border-bottom:1px solid #b32127}
h1{font-family:Georgia,'DejaVu Serif',serif;font-size:46px;line-height:48px;margin:3px 0 0;text-align:center;color:#071b3e;font-weight:900;letter-spacing:-1.8px}
.kicker{font-family:Georgia,'DejaVu Serif',serif;text-align:center;color:#bd342e;font-style:italic;font-size:15.5px;margin:2px 0 3px}
.stats{height:45px;display:grid;grid-template-columns:repeat(6,1fr);border-top:1px solid #9ca3ad;border-bottom:1px solid #9ca3ad}
.stat{padding:3px 8px;border-right:1px dotted #98a0aa;display:flex;align-items:center;gap:6px}.stat:last-child{border-right:0}
.stat b{font-family:Georgia,'DejaVu Serif',serif;color:#d9232e;font-size:24px;letter-spacing:-.8px}.stat span{font-size:8.2px;line-height:1.1;font-weight:700;color:#333}
.timeline{height:22px;margin-top:3px;background:#071b3e;color:white;display:flex;align-items:center;padding:0 7px;font-size:9px;white-space:nowrap}
.tlabel{background:#ce2c31;padding:2px 5px;font-weight:800;margin-right:7px}.titem{margin-right:8px}.titem b{color:#ffd15c;margin-right:4px}.dia{color:#d6a335;margin-right:8px}
.regions{height:25px;margin:3px 0 4px;display:grid;grid-template-columns:repeat(9,1fr);gap:3px}.rchip{color:#fff;text-align:center;font-size:8.5px;font-weight:800;padding-top:5px;border-radius:1px;text-shadow:0 1px 1px #0006}
.topcards{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;height:157px}.smallcards{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;height:252px;margin-top:5px}
.card{background:white;border:1.4px solid #182d4c;overflow:hidden;position:relative;display:flex;flex-direction:column}.card.big{height:157px}.card.small{height:124px}
.art{position:relative;height:54px;overflow:hidden;border-bottom:1px solid #1b2e4c}.small .art{height:38px}.art svg{width:100%;height:100%;display:block}
.num{position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;color:#fff;font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;border:1.5px solid #fff;z-index:2}.tier{position:absolute;right:3px;top:3px;color:#fff;font-size:7px;font-weight:800;padding:2px 4px;border-radius:2px;z-index:2}
.cardtxt{padding:4px 5px 3px;display:flex;flex-direction:column;min-height:0}.kicker{font-size:7.6px;font-weight:900;letter-spacing:.45px}.card h3{font-family:Georgia,'DejaVu Serif',serif;margin:1px 0 2px;color:#08172e;font-weight:900;letter-spacing:-.25px}.big h3{font-size:14.5px;line-height:1.03}.big h3.long{font-size:13.6px}.small h3{font-size:10.3px;line-height:1.02}.small h3.long{font-size:9.7px}
.card p{margin:0;color:#1f2933;overflow:hidden}.big p{font-size:8.7px;line-height:1.15}.small p{font-size:7.15px;line-height:1.1}.source{margin-top:auto;padding-top:2px;color:#68727e;font-size:6.8px;border-top:1px dotted #c4c8cf}
.bottom{position:absolute;left:7px;right:7px;top:622px;bottom:74px;display:grid;grid-template-columns:286px 1fr;gap:6px}.panel{border-top:2px solid #071b3e;padding-top:2px}.sect{height:17px;font-size:9.5px;font-weight:900;color:#071b3e;letter-spacing:.35px;display:flex;justify-content:space-between}.sect span{font-weight:400;color:#778090;font-size:7.5px}.worldmap{width:100%;height:190px;border:1px solid #a9b4c0}.mapnote{font-size:6.8px;color:#59616c;margin:2px 0}.legend{display:grid;grid-template-columns:1fr 1fr;gap:2px 4px;font-size:6.8px}.legend i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:3px}.columns{display:grid;grid-template-columns:1fr 1fr;gap:6px;height:calc(100% - 18px)}.col{display:flex;flex-direction:column;justify-content:space-between}.cline{height:19px;display:flex;align-items:center;border-bottom:.6px solid #c9cdd2;font-size:7.25px;white-space:nowrap;overflow:hidden}.cnum{flex:0 0 17px;height:14px;border-radius:2px;color:#fff;font-size:7.5px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-right:4px}.ctext{overflow:hidden;text-overflow:ellipsis}.ctext b{font-size:7.4px}.csrc{margin-left:auto;padding-left:5px;color:#6d747e;font-size:6.5px;text-align:right;flex:0 0 auto}
.datecheck{position:absolute;left:7px;right:7px;bottom:34px;height:36px;border:1.5px solid #b32127;background:#fffdf8;display:grid;grid-template-columns:84px 1fr}.dclabel{background:#b32127;color:#fff;font-size:9px;font-weight:900;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.15}.dctxt{font-size:7.5px;line-height:1.28;padding:4px 6px;color:#26303b}.footer{position:absolute;left:7px;right:7px;bottom:0;height:31px;border-top:1px solid #9ca3ad;font-size:6.5px;color:#333;display:flex;align-items:center;justify-content:space-between}.sure b{padding:1px 3px;color:white;border-radius:2px;margin:0 2px}.howlabel{font-weight:900;color:#071b3e;margin-right:3px}.credit{text-align:right;color:#59616c}
</style></head><body><div class="page">
<div class="topline"><span>THE WORLD IN ONE DAY</span><span>38 DATED STORIES · 9 REGIONS · ALL FROM THU 26 NOVEMBER 2026</span></div>
<h1>Thursday 26 November 2026</h1>
<div class="kicker">Kuwait drone deaths · Congo Ebola passes 12,000 · Thanksgiving storm stops Macy’s parade</div>
<div class="stats">${STATS.map(x=>`<div class="stat"><b>${esc(x.n)}</b><span>${esc(x.cap)}</span></div>`).join('')}</div>
<div class="timeline"><span class="tlabel">THURSDAY UTC</span>${TIMELINE.map((x,i)=>`<span class="titem"><b>${x.t}</b>${esc(x.txt)}</span>${i<TIMELINE.length-1?'<span class="dia">◆</span>':''}`).join('')}</div>
<div class="regions">${counts.map(([r,n])=>`<div class="rchip" style="background:${REGION_COLORS[r]}">${r} ${n}</div>`).join('')}</div>
<div class="topcards">${cards.slice(0,3).map(s=>card(s,true)).join('')}</div>
<div class="smallcards">${cards.slice(3).map(s=>card(s,false)).join('')}</div>
<div class="bottom">
  <div class="panel"><div class="sect">WHERE IT HAPPENED <span>pins = cards 1–13</span></div>${mapSvg()}<div class="mapnote">Compiled after the day ended in UTC · map uses card locations, not every compact item</div><div class="legend">${legend}</div></div>
  <div class="panel"><div class="sect">ALSO ON THURSDAY 26 NOVEMBER — STORIES 14–38 <span>every line dated Thu 26 Nov 2026</span></div><div class="columns"><div class="col">${col1}</div><div class="col">${col2}</div></div></div>
</div>
<div class="datecheck"><div class="dclabel">DATE CHECK<br>EXCLUDED</div><div class="dctxt">${EXCLUDED.map(esc).join(' · ')}</div></div>
<div class="footer"><div class="sure"><span class="howlabel">HOW SURE</span> <b style="background:#168345">CONFIRMED</b>= 2+ outlets · <b style="background:#087a55">OFFICIAL</b>= on record · <b style="background:#4c5f78">REPORTED</b>= single wire/local · <b style="background:#c73636">CLAIM</b>= one side’s account</div><div class="credit">Compiled after Thursday ended in UTC · Pictures drawn in code, not photos</div></div>
</div></body></html>`;

fs.writeFileSync('render.html', html);
const chrome = '/home/boxd/.cloakbrowser/chromium-146.0.7680.177.5/chrome';
execFileSync(chrome, ['--headless','--disable-gpu','--no-sandbox','--hide-scrollbars','--force-device-scale-factor=1','--window-size=1024,1146','--screenshot=render-full.png','file://' + process.cwd() + '/render.html'], {stdio:'inherit'});
const py = `from PIL import Image\nim=Image.open('render-full.png').convert('RGB')\nim.crop((0,0,1024,1024)).save('entry.png','JPEG',quality=82,optimize=True,progressive=False,subsampling=1)`;
execFileSync('python3',['-c',py]);
const st=fs.statSync('entry.png');
console.log('entry.png',st.size,'bytes');
