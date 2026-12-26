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
const pair=(x,y,c)=>`<g transform="translate(${x} ${y})">${shoe(c)}<g transform="translate(29 0)">${shoe(c)}</g></g>`;
const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="#0003"/><rect x="${x-2}" y="${y}" width="${w+4}" height="7" rx="2" fill="${c}" stroke="#0003"/>`;
const hot=(i,label,art)=>`<g class="wd-item" data-i="${i}" tabindex="-1" role="button" aria-label="${label}">${art}</g>`;

const notes=[
 ["The rose knit","Borrowed once, never returned."],
 ["The lace dress","Sewn inside the hem: ‘Wear me somewhere with candles.’"],
 ["The silk blouse","Tucked in by day, loose by night."],
 ["The ribbon","Tied to remember a very good Sunday."],
 ["The red Mary Janes","Something small is tucked beneath the left heel…"],
 ["The winter knits","Folded with lavender since last July."],
 ["The keepsake box","A pearl, a key and a note that says ‘not yet’."]];

const inside=`<svg viewBox="0 0 400 560" class="wd-in">
<defs><linearGradient id="fold" x2="16" gradientUnits="userSpaceOnUse" spreadMethod="reflect"><stop stop-color="#000" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
<pattern id="lace" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.6" fill="none" stroke="#fff" stroke-width=".8"/><circle cx="0" cy="0" r="1" fill="#fff"/></pattern>
<radialGradient id="glow" cx=".5" cy="0" r="1"><stop stop-color="#fff6df"/><stop offset="1" stop-color="#cdb598"/></radialGradient></defs>
<rect width="400" height="560" fill="url(#glow)"/>
<rect y="36" width="400" height="7" rx="3" fill="${G}"/>
${hot(0,"Rose knit",knit(48,"#d9929a"))}${knit(76,"#e8b4b4")}${knit(106,"#a9c3a8")}${knit(134,"#f1e4cc")}
${dress(166,"#f4e3cf")}${hot(1,"Lace dress",dress(200,"#fbf0df",305))}${dress(234,"#efd3c4",280)}
${blouse(268,"#fdf4e8")}${hot(2,"Silk blouse",blouse(298,"#f3cfc4"))}${blouse(326,"#f8e3d6")}${blouse(354,"#e9c3bb")}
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
  const show=()=>{ if(s.classList.contains("open")){const [n,t]=notes[el.dataset.i]; note.textContent=`${n}. ${t}`;} };
  el.addEventListener("click",show);
  el.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();show();} });
});
})();

// Stage 1: move the wardrobe into its own dressing room, opened from THE WARDROBE card
(() => {
const world=document.getElementById("marenWorld"), wd=document.querySelector(".wd"), card=document.querySelector(".wardrobe-destination");
if(!world||!wd||!card) return;
const G="#b8945f";
const svg=(v,b)=>`<svg viewBox="${v}" aria-hidden="true">${b}</svg>`;
const mirror=svg("0 0 160 420",`<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#cfc6bd"/><stop offset=".45" stop-color="#5a4a50"/><stop offset=".55" stop-color="#b9aaa6"/><stop offset="1" stop-color="#2b1b22"/></linearGradient></defs>
<path d="M30 320L12 415M130 320l18 95M28 370h104" stroke="${G}" stroke-width="7" fill="none"/>
<ellipse cx="80" cy="180" rx="66" ry="160" fill="url(#mg)" stroke="${G}" stroke-width="10"/><ellipse cx="80" cy="180" rx="74" ry="168" fill="none" stroke="#e9cf98" stroke-width="2"/>
<circle cx="80" cy="14" r="11" fill="#e9cf98"/>`);
const table=svg("0 0 220 320",`<g stroke="${G}" stroke-width="3" fill="#2a120e">
<rect x="10" y="120" width="200" height="90" rx="6"/><path d="M110 120v90M10 165h200"/><path d="M22 210q-8 60 12 100M198 210q8 60-12 100" fill="none" stroke-width="9"/>
<rect x="55" y="78" width="80" height="42" rx="5" fill="#702c39"/><path d="M55 92h80"/>
<path d="M162 120V88h-8V70h24v18h-8v32" fill="#d9a0a6"/><path d="M28 120l6-34h14l6 34Z" fill="#e8d5bd"/></g>
<g fill="#e9cf98"><circle cx="60" cy="143" r="5"/><circle cx="160" cy="143" r="5"/><circle cx="60" cy="187" r="5"/><circle cx="160" cy="187" r="5"/><circle cx="95" cy="100" r="4"/></g>`);
const shoes=svg("0 0 220 80",`<path d="M0 70h220" stroke="${G}" stroke-width="6"/>`+
[["#9b1c2e",12],["#e8aeb0",82],["#1c0b10",152]].map(([c,x])=>`<path transform="translate(${x} 0)" d="M2 30q10 26 32 24t22 10q2 4-4 4H30Q14 64 8 54L6 68H2Z" fill="${c}" stroke="${G}"/>`).join(""));
document.head.insertAdjacentHTML("beforeend",`<style>
.wr{position:fixed;inset:0;z-index:5;overflow-y:auto;background:#1c0b10;visibility:hidden;opacity:0;transition:opacity .6s,visibility .6s}
.wr.show{visibility:visible;opacity:1}
.wr .wd{position:relative;isolation:isolate;margin:0;min-height:100%;padding:75px 5% 50px;background:radial-gradient(ellipse at 50% 30%,#8a3c4c,transparent 60%),repeating-linear-gradient(90deg,#35101a 0 50px,#40151f 50px 52px)}
.wr .wd::before,.wr .wd::after{content:"";position:absolute;z-index:-1;top:0;bottom:0;width:8%;background:repeating-linear-gradient(90deg,#2b0710,#6d1c2e 18px,#2b0710 36px)}
.wr .wd::before{left:0;border-right:3px solid ${G}}.wr .wd::after{right:0;border-left:3px solid ${G}}
.wr-back{position:fixed;top:18px;left:18px;z-index:6;padding:11px 16px;background:#1c0b10;color:#f4eadc;border:1px solid ${G};letter-spacing:2px;font-size:10px;cursor:pointer}
.wr-set{display:grid;grid-template-columns:1fr minmax(260px,2.2fr) 1fr;gap:2%;align-items:end;max-width:1100px;margin:auto}
.wr-set svg{display:block;max-width:100%}
.wr-side{filter:drop-shadow(0 18px 14px #0008);padding-bottom:10px}
.wr-set .wd-box{width:min(440px,66%,58vh)}
.wardrobe-destination .destination-art{cursor:pointer}
@media(max-width:800px){.wr-set{grid-template-columns:1fr 1fr}.wr-mid{grid-column:1/-1;grid-row:1}.wr-side{max-width:180px;margin:30px auto 0}}
@media(prefers-reduced-motion:reduce){.wr{transition:none}}
</style>`);
const room=document.createElement("div"); room.className="wr";
room.setAttribute("role","dialog"); room.setAttribute("aria-label","The Wardrobe dressing room");
room.innerHTML='<button class="wr-back">← MAREN HOME</button>';
const set=document.createElement("div"); set.className="wr-set";
const mid=document.createElement("div"); mid.className="wr-mid";
mid.append(wd.querySelector(".wd-box"));
set.innerHTML=`<div class="wr-side">${mirror}</div><div class="wr-side">${table}${shoes}</div>`;
set.firstElementChild.after(mid);
wd.querySelector("h2").after(set);
room.append(wd); world.append(room);

const art=card.querySelector(".destination-art"), back=room.querySelector(".wr-back");
art.tabIndex=0; art.setAttribute("role","button"); art.setAttribute("aria-label","Enter The Wardrobe");
const open=()=>{room.classList.add("show"); room.scrollTop=0; setTimeout(()=>back.focus(),100);};
const close=()=>{room.classList.remove("show"); art.focus({preventScroll:true});};
art.addEventListener("click",open);
art.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
back.addEventListener("click",close);
// Escape closes the room first, without also leaving MAREN
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&room.classList.contains("show")){e.stopPropagation();close();}},true);
})();
