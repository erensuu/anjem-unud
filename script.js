const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const links=$('#links');
$('#burger').onclick=()=>links.classList.toggle('open');
links.onclick=e=>{if(e.target.tagName==='A')links.classList.remove('open')};
const nv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#links a:not(.pl2)').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('section[id]').forEach(s=>nv.observe(s));
const log=$('#log'),inp=$('#msg'),balas=['Siap kak! Mau anjem atau jastip ke mana nih?','Oke kak, dicatat ya. Lokasinya di mana?','Sip, driver segera meluncur 🛵'];let n=0;
function add(t,c){const d=document.createElement('div');d.className='m '+c;d.textContent=t;log.append(d);log.scrollTop=log.scrollHeight}
function kirim(){const t=inp.value.trim();if(!t)return;add(t,'me');inp.value='';setTimeout(()=>add(balas[Math.min(n++,2)],'bot'),700)}
$('#send').onclick=kirim;inp.onkeydown=e=>{if(e.key==='Enter')kirim()};
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.to,suf=el.dataset.s||'';let t0;const f=t=>{t0??=t;const p=Math.min((t-t0)/1200,1);el.textContent=Math.round(to*p)+(p===1?suf:'');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});
$$('.num').forEach(el=>co.observe(el));