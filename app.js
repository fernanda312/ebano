
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function enc(){try{let a=JSON.parse(localStorage.ebano_enc||'[]');return Array.isArray(a)?a.filter(i=>i&&window.produtos?.some(p=>p.id===i.id)&&i.qty>0):[]}catch(e){return[]}}
function guardarEnc(a){localStorage.ebano_enc=JSON.stringify(a);let n=a.reduce((s,i)=>s+i.qty,0);let c=document.getElementById('encCount');if(c)c.textContent=n>0?' ('+n+')':'';}
function adicionar(id,tam){let a=enc();let k=id+'|'+(tam||'');let f=a.find(i=>i.key===k);if(f)f.qty++;else a.push({key:k,id:id,tam:tam||'',qty:1});guardarEnc(a);let m=document.getElementById('addMsg');if(m)m.innerHTML='Adicionado à encomenda. <a href="encomenda.html"><u>Ver encomenda</u></a>';}
function fmt(v){return Number(v).toLocaleString('pt-PT')+' MT'}
function card(p){return `<a class="card" href="produto.html?id=${p.id}"><div class="ph"><img src="${p.img}" alt="${esc(p.nome)}" loading="lazy"><img class="b" src="${p.img2}" alt="" loading="lazy"></div><h3>${esc(p.nome)}</h3><div class="meta">${esc(p.tam)} · ${esc(p.densidade)} · cabelo humano</div><div class="price">${fmt(p.preco)}</div></a>`}
document.addEventListener('DOMContentLoaded',()=>guardarEnc(enc()));

/* ebano2 — animação: revelar ao rolar, prateleiras a deslizar, header ao rolar */
document.addEventListener('DOMContentLoaded',()=>{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('section,.cols a,.editorial,.sec-head,footer>div,.wrap>*').forEach(el=>{el.classList.add('reveal');io.observe(el)});
  document.querySelectorAll('.cols a,footer>div').forEach((el,i)=>el.style.setProperty('--d',(i%3)*0.12+'s'));
  document.querySelectorAll('.shelf').forEach(sh=>{
    [...sh.querySelectorAll('.card')].forEach((c,i)=>{c.classList.add('reveal');c.style.setProperty('--d',(i%6)*0.07+'s');io.observe(c)});
    let pause=false;
    ['pointerdown','touchstart','mouseenter'].forEach(ev=>sh.addEventListener(ev,()=>pause=true,{passive:true}));
    ['pointerup','touchend','mouseleave'].forEach(ev=>sh.addEventListener(ev,()=>setTimeout(()=>pause=false,2500),{passive:true}));
    (function slide(){if(!pause&&sh.scrollWidth>sh.clientWidth+8){sh.scrollLeft+=0.55;if(sh.scrollLeft>=sh.scrollWidth-sh.clientWidth-2)sh.scrollLeft=0}requestAnimationFrame(slide)})();
  });
  const hd=document.querySelector('header');
  if(hd)addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>40),{passive:true});
});

/* ebano3 — menu compacto */
(()=>{const hd=document.querySelector('header'),b=document.querySelector('.menuBtn');if(!hd||!b)return;b.addEventListener('click',()=>{const o=hd.classList.toggle('open');b.setAttribute('aria-expanded',o)});hd.querySelectorAll('.menuPanel a').forEach(a=>a.addEventListener('click',()=>{hd.classList.remove('open');b.setAttribute('aria-expanded','false')}));document.addEventListener('click',e=>{if(hd.classList.contains('open')&&!hd.contains(e.target)){hd.classList.remove('open');b.setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){hd.classList.remove('open');b.setAttribute('aria-expanded','false')}})})();
