(() => {
const home = document.querySelector(".maren-home");
if (!home) return;

const css = `
.wd{padding:50px 0 70px;text-align:center}
.wd h2{font:400 clamp(34px,5vw,58px) 'Playfair Display',serif;margin-bottom:25px}
.wd-box{width:min(540px,100%);margin:auto}
.wd-crest{display:block;width:100%;margin-bottom:-2px}
.wd-body{position:relative;aspect-ratio:5/6;border:10px solid #e8d5bd;box-shadow:0 0 0 2px #b8945f,0 30px 50px #0007;background:linear-gradient(90deg,#1c0b10,#3a1720 50%,#1c0b10);perspective:1600px}
.wd-rail{position:absolute;left:3%;right:3%;top:9%;height:5px;background:#b8945f}
.wd-item{position:absolute;background:none;border:0;cursor:pointer;color:#f4eadc;transition:transform .3s;transform-origin:top center;visibility:hidden}
.wd.open .wd-item{visibility:visible}
.wd-item:hover,.wd-item:focus-visible{transform:rotate(3deg) scale(1.05)}
.wd-item svg{display:block;width:100%;height:100%;stroke:#d9bd8b;stroke-width:1.5}
.wd-shelf{position:absolute;left:0;right:0;bottom:17%;height:8px;background:#b8945f}
.wd-door{position:absolute;top:0;bottom:0;width:25%;padding:3%;background:#efe0cc;border:1px solid #b8945f;transition:transform 1.4s cubic-bezier(.6,0,.2,1);z-index:2}
.wd-door i{display:flex;align-items:center;justify-content:center;height:100%;border:4px double #702c39;border-radius:50% 50% 8px 8px/9% 9% 8px 8px;color:#702c39;font:normal 30px serif}
.wd-door b{position:absolute;top:50%;width:11px;height:11px;border-radius:50%;background:#b8945f;box-shadow:0 0 0 3px #702c39}
.wd-door:nth-of-type(1){left:0;transform-origin:left}
.wd-door:nth-of-type(2){left:25%;transform-origin:left}
.wd-door:nth-of-type(3){left:50%;transform-origin:right}
.wd-door:nth-of-type(4){left:75%;transform-origin:right}
.wd-door:nth-of-type(odd) b{right:7%}.wd-door:nth-of-type(even) b{left:7%}
.wd.open .wd-door:nth-of-type(-n+2){transform:rotateY(-102deg)}
.wd.open .wd-door:nth-of-type(n+3){transform:rotateY(102deg)}
.wd-legs{display:flex;justify-content:space-between;padding:0 3%}
.wd-legs span{width:24px;height:42px;background:#e8d5bd;border-radius:0 0 90% 20%}
.wd-legs span+span{border-radius:0 0 20% 90%}
.wd-btn{margin-top:25px;padding:14px 24px;background:#f4eadc;color:#461923;border:1px solid #b8945f;letter-spacing:2px;font-size:10px;cursor:pointer}
.wd-note{min-height:60px;margin:20px auto 0;max-width:420px;font:italic 19px/1.5 'Playfair Display',serif;color:#e7c9b8}
@media(prefers-reduced-motion:reduce){.wd-door,.wd-item{transition:none}}`;
document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);

// name, styling note, left, top, width, height (%), colour, shape (100x200)
const hanger = "M50 0v12M25 28L50 12l25 16";
const items = [
  ["The silk dress","For long dinners. Wear with gold hoops and a low heel.",4,9,22,58,"#9c4c55","M32 28h36l-8 50 32 112H8L40 78z"],
  ["The wool coat","Check the pocket: a ticket from one Sunday in Paris.",28,9,22,62,"#b47c68","M30 28h40l18 30-6 90H70v42H30v-42H18l-6-90z"],
  ["The blouse","Tucked in by day, loose by night.",52,9,20,36,"#e8d5bd","M32 28h36l26 40-14 14-12-14v72H32V68L20 82 6 68z"],
  ["The perfect jeans","Worn with everything, remembered forever.",74,9,21,58,"#51607a","M28 28h44l12 160H60L50 80 40 188H16z"],
  ["The evening bag","Room for a lipstick, a key and a little secret.",14,68,20,15,"#d9bd8b","M10 80h80v100H10zM30 80C30 20 70 20 70 80"],
  ["The slingbacks","The pair that makes any outfit look intended.",62,72,26,11,"#702c39","M5 90c40 0 60 50 90 60v25H60L30 135v45H20L5 90z"]
];

const roses = [[250,38,17],[220,48,12],[280,48,12],[70,88,11],[430,88,11]]
  .map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#9c4c55"/><circle cx="${x}" cy="${y}" r="${r/2}" fill="none" stroke="#e7c9b8" stroke-width="2"/>`).join("");

const section = document.createElement("section");
section.className = "wd";
section.innerHTML = `
  <h2>Step into <em>the wardrobe.</em></h2>
  <div class="wd-box">
    <svg class="wd-crest" viewBox="0 0 500 120" aria-hidden="true">
      <path d="M0 120V95C60 70 90 110 140 80S200 40 250 40s60 10 110 40 80-10 140 15v25z" fill="#e8d5bd" stroke="#b8945f" stroke-width="3"/>${roses}
    </svg>
    <div class="wd-body">
      <div class="wd-rail"></div><div class="wd-shelf"></div>
      ${items.map((d,i) => `<button class="wd-item" data-i="${i}" aria-label="${d[0]}" style="left:${d[2]}%;top:${d[3]}%;width:${d[4]}%;height:${d[5]}%"><svg viewBox="0 0 100 200" preserveAspectRatio="${i > 3 ? "xMidYMax meet" : "none"}">${i > 3 ? "" : `<path d="${hanger}" fill="none"/>`}<path d="${d[7]}" fill="${d[6]}"/></svg></button>`).join("")}
      ${'<div class="wd-door"><i>❦</i><b></b></div>'.repeat(4)}
    </div>
    <div class="wd-legs"><span></span><span></span></div>
  </div>
  <button class="wd-btn" aria-expanded="false">OPEN YOUR WARDROBE ↗</button>
  <p class="wd-note" aria-live="polite"></p>`;
home.prepend(section);

const btn = section.querySelector(".wd-btn");
const note = section.querySelector(".wd-note");
btn.addEventListener("click", () => {
  const open = section.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
  btn.textContent = open ? "CLOSE THE DOORS" : "OPEN YOUR WARDROBE ↗";
  note.textContent = open ? "Choose a piece to discover its story." : "";
});
section.querySelectorAll(".wd-item").forEach(el =>
  el.addEventListener("click", () => {
    const [name, text] = items[el.dataset.i];
    note.textContent = `${name}. ${text}`;
  }));
})();

// Stage 1: the dressing room
(() => {
const room = document.querySelector(".wd");
if (!room) return;
document.head.insertAdjacentHTML("beforeend", `<style>
.wd{position:relative;isolation:isolate;margin:0 -7%;padding:60px 7% 40px;overflow:hidden;
 background:radial-gradient(ellipse at 50% 35%,transparent 20%,#12060acc 90%),repeating-linear-gradient(90deg,#3d141e 0 34px,#461923 34px 36px,#35101a 36px 70px)}
.wd::after{content:"";position:absolute;z-index:-1;left:0;right:0;bottom:0;height:27%;border-top:6px solid #b8945f;
 background:repeating-linear-gradient(90deg,#2a150f 0 70px,#170a07 70px 72px,#35190f 72px 140px)}
.wd-box{position:relative;filter:drop-shadow(0 25px 25px #0009)}
.wd-box::after{content:"";position:absolute;z-index:-1;left:-12%;right:-12%;bottom:-28px;height:70px;border-radius:50%;border:5px double #d9bd8b;background:#702c39}
.wd-body{background:radial-gradient(ellipse at 50% 0,#f2c58a55,transparent 60%),repeating-linear-gradient(90deg,#3a1b14 0 18px,#2b120d 18px 21px,#41201a 21px 40px);transition:box-shadow 1.2s}
.wd.open .wd-body{box-shadow:0 0 0 2px #b8945f,0 0 80px #e7b87a66}
.wd-door{background:linear-gradient(105deg,#f6ead9,#e3ceb2 55%,#f1e2cd);box-shadow:inset 0 0 18px #9b774955}
.wd-rail{height:8px;border-radius:8px;background:linear-gradient(#f5dfae,#8d6b37)}
.wd.open .wd-item:not(:hover):not(:focus-visible){animation:sway 2.4s ease-out 1}
@keyframes sway{0%{rotate:6deg}30%{rotate:-4deg}60%{rotate:2deg}100%{rotate:0deg}}
.wd-lamp{position:absolute;top:30%;width:34px;height:46px;border-radius:50% 50% 8px 8px;background:#f6d9a6;box-shadow:0 0 45px 18px #f2b96b66;animation:flicker 3s ease-in-out infinite alternate}
.wd-lamp::after{content:"";position:absolute;top:46px;left:15px;width:4px;height:40px;background:#b8945f}
@keyframes flicker{to{box-shadow:0 0 60px 26px #f2b96b55}}
@media(max-width:850px){.wd-lamp{display:none}}
@media(prefers-reduced-motion:reduce){.wd-lamp,.wd.open .wd-item{animation:none!important}}
</style>`);
room.insertAdjacentHTML("beforeend", '<i class="wd-lamp" style="left:12%" aria-hidden="true"></i><i class="wd-lamp" style="right:12%" aria-hidden="true"></i>');
})();
