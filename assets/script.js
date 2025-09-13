// Theme toggle + persisted state
const qs = (s,sc=document)=>sc.querySelector(s);
const qsa = (s,sc=document)=>Array.from(sc.querySelectorAll(s));
const KEY='site_theme_mp_v1';
const root=document.documentElement;
const saved=localStorage.getItem(KEY);
if(saved==='light') root.classList.add('light');
const switchEl=qs('#themeSwitch');
if(switchEl){ switchEl.addEventListener('click',()=>{
  root.classList.toggle('light');
  localStorage.setItem(KEY, root.classList.contains('light')?'light':'dark');
});}

// Year
const yearEl = qs('#year'); if(yearEl) yearEl.textContent = new Date().getFullYear();

// Reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  for(const e of entries) if(e.isIntersecting){ e.target.classList.add('in'); observer.unobserve(e.target); }
},{threshold:0.12});
qsa('.reveal').forEach(el=>observer.observe(el));

// Tilt
function tiltify(node){
  node.addEventListener('mousemove',(e)=>{
    const r=node.getBoundingClientRect();
    const x=(e.clientX - r.left)/r.width, y=(e.clientY - r.top)/r.height;
    const tx=(x-.5)*6, ty=(y-.5)*-6;
    node.style.transform=`perspective(600px) rotateX(${ty}deg) rotateY(${tx}deg)`;
  });
  node.addEventListener('mouseleave',()=>node.style.transform='perspective(600px) rotateX(0) rotateY(0)');
}
qsa('.tilt').forEach(tiltify);

// Carousel (if present)
const track = qs('#carousel .track');
if(track){
  const dots = qsa('#carousel .dotbtn');
  let idx=0, timer;
  function go(i){ idx=(i+dots.length)%dots.length; track.style.transform=`translateX(-${idx*100}%)`; dots.forEach((d,j)=>d.classList.toggle('active', j===idx)); }
  function autoplay(){ clearInterval(timer); timer=setInterval(()=>go(idx+1), 5000); }
  dots.forEach(d=>d.addEventListener('click',()=>{ go(+d.dataset.idx); autoplay(); }));
  go(0); autoplay();
}

// Highlight active nav link based on current path
const path = location.pathname.split('/').pop() || 'index.html';
qsa('nav a').forEach(a=>{
  const href = a.getAttribute('href');
  if(href && href.endsWith(path)) a.classList.add('active');
});