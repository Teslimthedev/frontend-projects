/* ── SCROLL HELPER ── */
function scrollTo(id){document.getElementById(id).scrollIntoView({behavior:'smooth',block:'start'})}

/* ── NAV SCROLL STATE ── */
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>60));

/* ── HAMBURGER ── */
const hb=document.getElementById('hb'),drawer=document.getElementById('drawer');
let dOpen=false;
hb.addEventListener('click',()=>{
  dOpen=!dOpen;drawer.classList.toggle('open',dOpen);
  const s=hb.querySelectorAll('span');
  if(dOpen){s[0].style.transform='rotate(45deg) translate(5px,5px)';s[1].style.opacity='0';s[2].style.transform='rotate(-45deg) translate(5px,-5px)';document.body.style.overflow='hidden'}
  else{s.forEach(x=>{x.style.transform='';x.style.opacity=''});document.body.style.overflow=''}
});
document.querySelectorAll('.dl').forEach(a=>a.addEventListener('click',()=>{
  dOpen=false;drawer.classList.remove('open');
  hb.querySelectorAll('span').forEach(x=>{x.style.transform='';x.style.opacity=''});
  document.body.style.overflow='';
}));

/* ── CANVAS PARTICLE FIELD ── */
(function(){
  const c=document.getElementById('hero-canvas');
  const ctx=c.getContext('2d');
  let W,H,pts=[];

  function resize(){
    const wrap=document.getElementById('hero-wrap');
    W=c.width=wrap.offsetWidth;
    H=c.height=wrap.offsetHeight;
  }
  resize();
  window.addEventListener('resize',resize);

  for(let i=0;i<55;i++) pts.push({
    x:Math.random()*window.innerWidth,
    y:Math.random()*window.innerHeight,
    r:Math.random()*1.5+.5,
    vx:(Math.random()-.5)*.35,
    vy:-(Math.random()*.5+.2),
    alpha:Math.random()*.5+.15
  });

  function draw(){
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{
      p.x+=p.vx;p.y+=p.vy;
      if(p.y<-10)p.y=H+10;
      if(p.x<0)p.x=W;if(p.x>W)p.x=0;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(200,241,53,${p.alpha})`;ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── VIDEO PLAY — inject iframe on click to respect autoplay policy ── */
function playVid(){
  const overlay=document.getElementById('vid-overlay');
  const thumb=document.getElementById('vid-thumb');
  const box=document.getElementById('vid-box');
  
  // Hide overlay and thumbnail
  overlay.classList.add('gone');
  if(thumb) thumb.style.display='none';
  
  // Create and inject iframe with autoplay=1 (works because it's a direct user gesture)
  const iframe=document.createElement('iframe');
  iframe.id='vid-frame';
  iframe.src='https://www.youtube.com/embed/NVGuFdX5guE?autoplay=1&rel=0&modestbranding=1&color=white';
  iframe.title='Pulse App — Product Demo';
  iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen=true;
  iframe.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:none;display:block;';
  box.prepend(iframe);
}

/* ── FAQ ACCORDION ── */
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const item=q.closest('.faq-item');
    const was=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
    if(!was)item.classList.add('open');
  });
});

/* ── HOW-IT-WORKS STEPS ── */
document.querySelectorAll('.how-step').forEach(s=>{
  s.addEventListener('click',()=>{
    document.querySelectorAll('.how-step').forEach(x=>x.classList.remove('active'));
    s.classList.add('active');
  });
});

/* ── WAITLIST FORM ── */
function handleForm(e){
  e.preventDefault();
  const form=document.getElementById('leadForm');
  const ok=document.getElementById('formOk');
  form.style.cssText='opacity:0;transform:translateY(-10px);transition:all .3s';
  setTimeout(()=>{
    form.style.display='none';
    ok.style.display='block';ok.style.opacity='0';ok.style.transition='opacity .4s';
    requestAnimationFrame(()=>ok.style.opacity='1');
  },300);
}

/* ── SCROLL REVEAL ── */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
},{threshold:.1});
document.querySelectorAll('.rv,.rvl,.rvr').forEach(el=>io.observe(el));

/* ── SMOOTH ANCHOR NAV ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})}
  });
});