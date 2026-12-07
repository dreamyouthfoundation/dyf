(function(){
 const $=s=>document.querySelector(s);
 const here=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.menu a').forEach(a=>{if(a.getAttribute('href')===here)a.classList.add('on')});
 const b=$('.burger'),m=$('.menu');
 b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
 const card=(p,big)=>`<article class="card p rv${big?' big':''}"><img src="assets/images/committee/${p.photo}" alt="${p.name}, ${p.role}, Dream Youth Foundation" loading="lazy" width="168" height="168"><h3>${p.name}</h3><span>${p.role}</span></article>`;
 const G=window.DYF_GROUPS||[];
 const full=$('#committee'),prev=$('#leaders');
 if(full)full.innerHTML=G.map(g=>`<div class="grp"><h2>${g.title}</h2><div class="g ${g.big?'g3':'g4'} pp">${g.members.map(p=>card(p,g.big)).join('')}</div></div>`).join('')+
  `<div class="grp"><h2>Founder / Chief Adviser</h2><div class="ph">Placeholder: name and photo to be added when confirmed. Edit assets/js/data.js.</div></div>`;
 if(prev)prev.innerHTML=G[0].members.map(p=>card(p,true)).join('');
 const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
 const obs=()=>document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));obs();
 const t=$('#top');addEventListener('scroll',()=>t.classList.toggle('show',scrollY>500));
 t.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
 const f=$('#cform');
 if(f)f.addEventListener('submit',e=>{if(f.action.includes('YOUR_FORM_ID')){e.preventDefault();$('.msg').style.display='block'}});
})();

(function(){const s=document.querySelector('.hs');if(!s)return;
const L=[...s.querySelectorAll('.sl')],D=s.querySelector('.dots');let i=0,t;
L.forEach((_,n)=>{const b=document.createElement('button');b.setAttribute('aria-label','Go to slide '+(n+1));b.onclick=()=>{go(n);auto()};D.appendChild(b)});
const B=[...D.children];
function go(n){i=(n+L.length)%L.length;L.forEach((e,k)=>e.classList.toggle('on',k===i));B.forEach((e,k)=>e.classList.toggle('on',k===i))}
function auto(){clearInterval(t);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>go(i+1),5000)}
s.querySelector('.prev').onclick=()=>{go(i-1);auto()};s.querySelector('.next').onclick=()=>{go(i+1);auto()};
s.onmouseenter=()=>clearInterval(t);s.onmouseleave=auto;go(0);auto()})();
