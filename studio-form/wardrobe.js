(() => {
const home = document.querySelector(".maren-home");
if (!home) return;
const G="#b8945f", C="#f3e7d4";
const P=(d,f,s="none",w=1,x="")=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const hanger=P("M0 14V6q0-7 6-5M-22 26L0 14l22 12","none",G,2);
// a garment = shape, soft folds, then details
const garment=(x,d,col,extra="",y=40)=>`<g transform="translate(${x} ${y})">${hanger}${P(d,col,"#0003")}${P(d,"url(#fold)")}${extra}</g>`;
const knit=(x,c)=>garment(x,"M-20 26Q0 36 20 26L30 40 34 196 23 198 19 80 21 200H-21L-19 80-23 198-34 196-30 40Z",c,
  [-12,-4,4,12].map(i=>P(`M${i} 44q5 12 0 24t0 24 0 24 0 24 0 24 0 24`,"none","#fff8",2)).join("")+P("M-21 190H21M-21 195H21","none","#0002",2));
const dress=(x,c,h=270)=>garment(x,`M-14 24l5 34q9 6 18 0l5-34 3 40-6 30L34 ${h}q-9 9-17 0-8 9-17 0-9 9-17 0-8 9-17 0L-11 94l-6-30Z`,c,
  `<path d="M-14 24l5 34q9 6 18 0l5-34 3 40-6 30L34 ${h}H-34L-11 94l-6-30Z" fill="url(#lace)"/>`+P("M-11 94H11","none","#fff",3));
const blouse=(x,c)=>garment(x,"M-10 24L0 34 10 24 26 34 36 168 24 172 19 76 24 204Q0 214-24 204L-19 76-24 172-36 168-26 34Z",c,
  P("M-10 24L-2 46 0 34 2 46 10 24M0 46V200","none","#fff",2)+[70,100,130,160].map(y=>`<circle cy="${y}" r="2" fill="${G}"/>`).join(""));
const bow=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P("M0 0C-12-22-40-18-34 0S-10 10 0 0C12-22 40-18 34 0S10 10 0 0M-3 3L-20 78-8 70 0 82 2 4M3 3L18 72 8 68 4 78-1 4",c,"#0003")}<circle r="6" fill="${c}" stroke="#0004"/></g>`;
const shoe=c=>P("M0 0C-13 2-15 24-9 36Q-7 50 1 50T11 36C17 22 13 2 0 0Z",c,"#0004")+'<ellipse cx="1" cy="33" rx="6" ry="12" fill="#4a2a22"/>'+P("M-7 30Q1 22 10 30","none",c,4)+'<circle cx="8" cy="29" r="2" fill="#e9cf98"/>';
const pair=(x,y,c)=>`<g class="wd-shoes wd-item" transform="translate(${x} ${y})">${shoe(c)}<g transform="translate(29 0)">${shoe(c)}</g></g>`;
const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#0003"/><rect x="${x-2}" y="${y}" width="${w+4}" height="7" rx="2" fill="${c}" stroke="#0003"/>`;
const coat=(x,c)=>garment(x,"M-12 22L0 40 12 22 30 34 40 200 27 203 22 90 33 285H-33L-22 90-27 203-40 200-30 34Z",c,
  P("M-12 22L-8 92 0 60 8 92 12 22M0 92V285","none","#0005",2)+[120,155,190].map(y=>`<circle cx="6" cy="${y}" r="3" fill="${G}"/>`).join("")+P("M-25 185h17v7h-17zM8 185h17v7H8z","#0002",G));
const hot=(i,label,art)=>`<g class="wd-item" data-i="${i}" tabindex="-1" role="button" aria-label="${label}">${art}</g>`;

const notes=[
 ["The rose knit","Borrowed once, never returned."],
 ["The lace dress","Sewn inside the hem: ‘Wear me somewhere with candles.’"],
 ["The silk blouse","Tucked in by day, loose by night."],
 ["The ribbon","Tied to remember a very good Sunday."],
 ["The red Mary Janes","Something small is tucked beneath the left heel…"],
 ["The winter knits","Folded with lavender since last July."],
 ["The keepsake box","A pearl, a key and a note that says ‘not yet’."],
 ["The camel coat","There is something in the pocket."],
 ["The burgundy coat","The pocket feels heavier than it should."]];

const inside=`<svg viewBox="0 0 400 560" class="wd-in">
<defs><linearGradient id="fold" x2="16" gradientUnits="userSpaceOnUse" spreadMethod="reflect"><stop stop-color="#000" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<pattern id="lace" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.6" fill="none" stroke="#fff" stroke-width=".8"/><circle cx="0" cy="0" r="1" fill="#fff"/></pattern>
<radialGradient id="glow" cx=".5" cy="0" r="1"><stop stop-color="#fff6df"/><stop offset="1" stop-color="#cdb598"/></radialGradient></defs>
<rect width="400" height="560" fill="url(#glow)"/>
<rect y="36" width="400" height="7" rx="3" fill="${G}"/>
${hot(0,"Rose knit",knit(48,"#d9929a"))}${knit(76,"#e8b4b4")}${knit(106,"#a9c3a8")}${hot(7,"Camel coat",coat(136,"#c79a72"))}
${dress(166,"#f4e3cf")}${hot(1,"Lace dress",dress(200,"#fbf0df",305))}${dress(234,"#efd3c4",280)}
${blouse(268,"#fdf4e8")}${hot(2,"Silk blouse",blouse(298,"#f3cfc4"))}${blouse(326,"#f8e3d6")}${hot(8,"Burgundy coat",coat(354,"#7d2b3c"))}
${hot(3,"Ribbon",bow(200,42,"#c9828c",1.1))}${bow(290,44,"#7d1f30",.55)}
<g fill="${C}" stroke="${G}" stroke-width="2"><rect y="405" width="400" height="12"/><rect y="490" width="400" height="12"/><rect x="196" y="417" width="8" height="73"/></g>
${hot(4,"Red Mary Janes",pair(35,355,"#9b1c2e"))}${pair(112,355,"#e8aeb0")}
${hot(6,"Keepsake box",box(188,368,50,36,"#b47c68")+`<circle cx="213" cy="387" r="4" fill="#e9cf98"/>`)}
${hot(5,"Winter knits",["#e3a7ad","#f6ead6","#f3dcd0"].map((c,i)=>box(270,388-i*17,100,16,c)).join(""))}
${pair(35,438,"#7d1f30")}${pair(125,438,"#e8aeb0")}${pair(230,438,"#f0c4c0")}${pair(320,438,"#d99aa0")}
${box(40,520,80,38,"#d6b08c")}${box(160,512,90,46,"#e8cdb8")}${box(285,526,75,32,"#b98a86")}
</svg>`;

const scroll=P("M0 0c22-4 34 8 26 18-7 8-18 0-10-6M0 0c4 24-2 40 14 50 12 6 20-6 10-10M4 18c12 2 14 14 8 22","none",G,2.5);
const face=`<svg viewBox="0 0 200 560" preserveAspectRatio="none">
<rect x="16" y="18" width="168" height="390" rx="8" fill="none" stroke="${G}" stroke-width="3"/><rect x="28" y="30" width="144" height="366" rx="30" fill="#fff5" stroke="#cdb08a"/>
<rect x="16" y="428" width="168" height="114" rx="8" fill="none" stroke="${G}" stroke-width="3"/>
${[[34,36,1,1],[166,36,-1,1],[34,390,1,-1],[166,390,-1,-1],[34,446,1,1],[166,446,-1,1]].map(([x,y,a,b])=>`<g transform="translate(${x} ${y}) scale(${a} ${b})">${scroll}</g>`).join("")}</svg><b></b>`;
const door=side=>`<div class="wd-door ${side}"><div class="wd-face">${face}</div><div class="wd-back"><svg viewBox="0 0 200 560"><rect x="18" y="18" width="164" height="524" rx="10" fill="none" stroke="${G}" stroke-width="3"/>${P("M100 80v18M55 130l45-32 45 32Z","none",G,4)}${bow(100,135,side=="l"?"#d9a0a6":"#8c2436",1.5)}</svg></div></div>`;

const crest=`<svg viewBox="0 0 400 100" class="wd-crest">${P("M0 100V72C40 62 60 80 100 60S160 14 200 14s60 26 100 46 60 2 100 12v28Z",C,G,3)}${P("M14 88C60 78 80 92 118 72s50-36 82-36 44 16 82 36 58 6 104 16","none",G,3)}
<g fill="#d5b070" stroke="#8d6b37">${[-60,-30,0,30,60].map(a=>`<ellipse cx="200" cy="18" rx="8" ry="18" transform="rotate(${a} 200 36)"/>`).join("")}<circle cx="200" cy="36" r="9"/></g></svg>`;
const base=`<svg viewBox="0 0 400 80" class="wd-base">${P("M0 0H400V18C390 22 388 30 394 44S392 70 376 76C384 62 372 56 366 42S340 26 310 34 250 28 228 42Q200 62 172 42C150 28 120 42 90 34S40 28 34 42 16 62 24 76C8 70 0 58 6 44S10 22 0 18Z",C,G,3)}${P("M150 24q25-12 50 8 25-20 50-8-25 2-50 24-25-22-50-24","#d5b070")}</svg>`;

document.head.insertAdjacentHTML("beforeend",`<style>
.wd{margin:0 -7%;padding:50px 7% 60px;text-align:center;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#7a3342,#33101a 75%)}
.wd h2{font:400 clamp(32px,5vw,54px) 'Playfair Display',serif;margin-bottom:30px}
.wd-box{width:min(440px,62%,58vh);min-width:220px;margin:auto;filter:drop-shadow(0 24px 22px #0008)}
.wd-crest,.wd-base{display:block;width:100%}
.wd-body{position:relative;aspect-ratio:5/7;border:solid ${C};border-width:6px 12px;outline:2px solid ${G};perspective:1500px}
.wd-in{display:block;width:100%;height:100%;box-shadow:inset 0 0 30px #0006}
.wd-door{position:absolute;top:0;bottom:0;width:50%;transform-style:preserve-3d;transition:transform 1.6s cubic-bezier(.6,0,.2,1)}
.wd-door.l{left:0;transform-origin:left}.wd-door.r{right:0;transform-origin:right}
.wd-face,.wd-back{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:linear-gradient(100deg,#fbf3e6,#e6d2b6 60%,#f4e7d3);border:1px solid ${G}}
.wd-back{transform:rotateY(180deg)}
.wd-door svg{width:100%;height:100%}
.wd-face b{position:absolute;top:44%;width:7px;height:52px;border-radius:5px;background:linear-gradient(#f5dfae,#8d6b37);box-shadow:0 2px 5px #0006}
.l .wd-face b{right:8px}.r .wd-face b{left:8px}
.wd.open .wd-door.l{transform:rotateY(-118deg)}.wd.open .wd-door.r{transform:rotateY(118deg)}
.wd-item{cursor:pointer;transition:filter .25s,transform .25s;outline:none}
.wd-item:hover,.wd-item:focus-visible{filter:brightness(1.1) drop-shadow(0 0 7px #b8742f)}
.wd-btn{margin-top:28px;padding:15px 26px;background:${C};color:#461923;border:1px solid ${G};letter-spacing:2px;font-size:11px;cursor:pointer}
.wd-note{min-height:64px;margin:18px auto 0;max-width:430px;font:italic 19px/1.5 'Playfair Display',serif;color:#f0d8c8}
@media(prefers-reduced-motion:reduce){.wd-door{transition:none}}
</style>`);
const s=document.createElement("section");
s.className="wd";
s.innerHTML=`<h2>Step into <em>the wardrobe.</em></h2><div class="wd-box">${crest}<div class="wd-body">${inside}${door("l")}${door("r")}</div>${base}</div>
<button class="wd-btn" aria-expanded="false">OPEN YOUR WARDROBE ↗</button><p class="wd-note" aria-live="polite"></p>`;
home.prepend(s);

const btn=s.querySelector(".wd-btn"), note=s.querySelector(".wd-note"), items=s.querySelectorAll(".wd-item");
btn.addEventListener("click",()=>{
  const open=s.classList.toggle("open");
  btn.setAttribute("aria-expanded",open);
  btn.textContent=open?"CLOSE THE DOORS":"OPEN YOUR WARDROBE ↗";
  note.textContent=open?"Choose a piece to discover its story.":"";
  items.forEach(el=>el.setAttribute("tabindex",open?0:-1));
});
items.forEach(el=>{
  const show=()=>{ if(s.classList.contains("open")&&el.dataset.i){const [n,t]=notes[el.dataset.i]; note.textContent=`${n}. ${t}`;} };
  el.addEventListener("click",show);
  el.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();show();} });
});
})();

// Discoveries: lace dress, coat pockets, heels
(() => {
const s=document.querySelector(".wd"), world=document.getElementById("marenWorld");
if(!s||!world) return;
const note=s.querySelector(".wd-note"), art=s.querySelector(".wd-in");
document.head.insertAdjacentHTML("beforeend",`<style>
.dv{margin:auto;width:min(420px,94vw);max-height:92vh;padding:18px;text-align:center;background:#33101a;color:#f4eadc;border:1px solid #b8945f;outline:4px double #b8945f55;outline-offset:-10px}
.dv::backdrop{background:#12060ad9}
.dv[open]{animation:dvin .5s ease}@keyframes dvin{from{opacity:0;scale:.7}}
.dv button{cursor:pointer;font:inherit;font-size:12px;letter-spacing:1px;padding:11px 16px;margin:6px;background:#f3e7d4;color:#461923;border:1px solid #b8945f}
.dv svg.big{display:block;width:100%;height:min(38vh,320px)}
.paper{background:#f7eeda;color:#3b2a20;padding:18px;margin:10px auto;max-width:320px;font:italic 17px/1.6 'Playfair Display',serif;box-shadow:0 8px 20px #0007;transform-origin:top}
.tag{animation:swing 1.2s ease}@keyframes swing{0%{transform:rotate(-14deg) scaleY(.1)}35%{transform:rotate(8deg)}65%{transform:rotate(-4deg)}}
.slide{animation:slide .8s ease}@keyframes slide{from{transform:translateY(-70px) scale(.3);opacity:0}}
.unfold{animation:unfold .8s ease}@keyframes unfold{from{transform:perspective(600px) rotateX(-90deg)}}
.turn{animation:turn .6s ease;transform-origin:left}@keyframes turn{from{transform:perspective(900px) rotateY(-95deg)}}
.flip{animation:flip .9s ease}@keyframes flip{from{transform:rotateY(180deg) scale(.7)}}
@media(prefers-reduced-motion:reduce){.dv,.dv *{animation:none!important}}
</style>`);
const d=document.createElement("dialog"); d.className="dv";
d.innerHTML='<button class="x">✕ Back to the wardrobe</button><div class="body" aria-live="polite"></div>';
world.append(d);
const body=d.querySelector(".body");
d.querySelector(".x").onclick=()=>d.close();
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&d.open){e.stopPropagation();e.preventDefault();d.close();}},true);
const say=t=>note.textContent=t;
const add=(html)=>{body.insertAdjacentHTML("beforeend",html);const el=body.lastElementChild;el.scrollIntoView({block:"nearest"});return el;};
const btn=(label,fn)=>{const b=add(`<button>${label}</button>`);b.onclick=()=>{b.remove();fn();};};
function enlarge(el){
  body.innerHTML=`<svg class="big"><g>${el.outerHTML.replace(/wd-item|tabindex="\d"|role="button"/g,"")}</g></svg>`;
  d.showModal();
  const v=body.querySelector("svg"), b=v.firstElementChild.getBBox();
  v.setAttribute("viewBox",`${b.x-8} ${b.y-8} ${b.width+16} ${b.height+16}`);
}
function dress(el){
  enlarge(el); say("The lace dress. Look for its tag.");
  btn("🏷 Read the garment tag",()=>{
    add(`<div class="paper tag"><b>The Candlelight Collection</b><br>Cotton lace over silk<br>Wear with one ribbon and bare shoulders.</div>`);
    btn("Check the hem",()=>{add(`<div class="paper unfold">Stitched in rose thread: ‘Stay until the candles are low.’</div>`);say("You found the message in the hem.");});
  });
}
function coat(el,i){
  enlarge(el); say("A coat with a secret in its pocket.");
  btn("Open the pocket",()=>{
    add(`<div class="paper slide">✉ A folded letter</div>`);
    const fold=body.lastElementChild;
    btn("Unfold the letter",()=>{fold.remove();
      add(`<div class="paper unfold">${i==="7"?"My dear M., meet me by the blue door on Sunday. Wear this coat, so I know you still remember. — E.":"The first MAREN dress was cut from a curtain. Tell no one. Keep the button. — Atelier, 1962"}</div>`);
      say("A letter, unfolded.");});
  });
}
const pages=[["MAREN MINI","The Little Issue<br>No. 001"],["Contents","I. The red shoe<br>II. Slow dressing<br>III. A last note"],["The red shoe","One bright pair turns a quiet outfit into an entrance."],["Slow dressing","Choose one thing you love. Build the rest around it, gently."],["Fin.","The full story waits in The MAREN Journal."]];
function magazine(){
  let n=0;
  body.innerHTML='<div class="paper" style="min-height:230px"></div><button>← Previous</button><button>Next →</button>';
  const [page,prev,next]=body.children;
  const draw=()=>{page.innerHTML=`<b>${pages[n][0]}</b><p>${pages[n][1]}</p><small>${n+1} / ${pages.length}</small>`;
    page.classList.remove("turn");void page.offsetWidth;page.classList.add("turn");prev.disabled=!n;next.disabled=n===pages.length-1;};
  prev.onclick=()=>{n--;draw();}; next.onclick=()=>{n++;draw();};
  draw(); say("The miniature magazine hidden under a heel.");
}
function shoes(el){
  enlarge(el); say("A pretty pair. What is underneath?");
  btn("↻ Turn the shoe over",()=>{
    body.innerHTML=`<svg class="big flip" viewBox="0 0 100 200"><path d="M50 8C20 8 14 55 30 95C40 120 22 150 30 175Q36 196 50 196T70 175C78 150 60 120 70 95C86 55 80 8 50 8Z" fill="#c99b72" stroke="#7d5436" stroke-width="3"/></svg>`;
    btn("📖 Something is tucked under the sole",magazine);
  });
}
const targets=[...art.querySelectorAll('[data-i="1"],[data-i="7"],[data-i="8"],.wd-shoes')];
const open=el=>{ if(!s.classList.contains("open"))return;
  if(el.classList.contains("wd-shoes"))shoes(el); else if(el.dataset.i==="1")dress(el); else coat(el,el.dataset.i); };
targets.forEach(el=>{
  if(el.classList.contains("wd-shoes")&&!el.closest("[data-i]")){el.setAttribute("role","button");el.setAttribute("aria-label","Pair of heels");}
  el.addEventListener("click",()=>open(el));
  el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open(el);}});
});
s.querySelector(".wd-btn").addEventListener("click",()=>targets.forEach(el=>{if(!el.closest("[data-i]")||el.dataset.i)el.setAttribute("tabindex",s.classList.contains("open")?0:-1);}));
})();
