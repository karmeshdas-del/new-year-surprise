// QUICK PERSONALIZATION: edit these values before publishing.
const SETTINGS = {
  herName: "My Love",
  yourName: "Your Name",
  note: "I just want you to know how special you are to me. Thank you for being a beautiful part of my life. I hope this year brings you happiness, peace, and everything your heart wishes for.",
  promise: "I may not be perfect, but I promise to keep choosing you, cheering for you, and making more beautiful memories with you.",
  finalMessage: "Here's to us, to new beginnings, and to a year full of love. Happy New Year! ❤️"
};

document.getElementById("herName").textContent = SETTINGS.herName;
document.getElementById("yourName").textContent = SETTINGS.yourName;
document.getElementById("finalName").textContent = SETTINGS.yourName;
document.getElementById("noteText").textContent = SETTINGS.note;
document.getElementById("promiseText").textContent = SETTINGS.promise;
document.getElementById("finalText").textContent = SETTINGS.finalMessage;

const screens = [...document.querySelectorAll(".screen")];
function show(id){
  screens.forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.getElementById("startBtn").addEventListener("click",()=>{
  show("loading");
  const music=document.getElementById("bgMusic");
  music.play().then(()=>document.getElementById("musicToggle").classList.add("playing")).catch(()=>{});
  setTimeout(()=>show("note"),2600);
});
document.querySelectorAll(".next").forEach(btn=>btn.addEventListener("click",()=>{
  const order=["note","wishes","promise","memories","final"];
  const current=screens.findIndex(s=>s.classList.contains("active"));
  const next=order.indexOf(screens[current].id)+1;
  if(next>0 && next<order.length) show(order[next]);
}));
document.getElementById("openEnvelope").addEventListener("click",()=>{
  document.getElementById("promiseCard").classList.add("show");
  document.getElementById("promiseNext").hidden=false;
  document.getElementById("openEnvelope").style.display="none";
});
document.getElementById("replayBtn").addEventListener("click",()=>{
  document.getElementById("openEnvelope").style.display="inline-block";
  document.getElementById("promiseCard").classList.remove("show");
  document.getElementById("promiseNext").hidden=true;
  show("intro");
});
document.getElementById("musicToggle").addEventListener("click",()=>{
  const m=document.getElementById("bgMusic");
  if(m.paused){m.play().catch(()=>{});}else{m.pause();}
});

// Small animated star field, no external library required.
const canvas=document.getElementById("stars"),ctx=canvas.getContext("2d");
let stars=[];
function resize(){
  const dpr=Math.min(devicePixelRatio||1,2);
  canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;
  canvas.style.width=innerWidth+"px";canvas.style.height=innerHeight+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  stars=Array.from({length:Math.floor(innerWidth/5)},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.2,a:Math.random(),v:Math.random()*.012+.003}));
}
function draw(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  for(const s of stars){s.a+=s.v;if(s.a>1||s.a<.15)s.v*=-1;ctx.globalAlpha=s.a;ctx.fillStyle="#fff1d9";ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();}
  ctx.globalAlpha=1;requestAnimationFrame(draw);
}
addEventListener("resize",resize);resize();draw();
