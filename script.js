
document.documentElement.classList.add('js');
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.05});
document.querySelectorAll('.rv').forEach(x=>io.observe(x));
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.skill').forEach(s=>s.hidden=b.dataset.f!=='All'&&s.dataset.c!==b.dataset.f)});
const $=i=>document.getElementById(i);
$('f').onsubmit=ev=>{ev.preventDefault();location.href='mailto:shahshais926@gmail.com?subject='+encodeURIComponent('Portfolio message from '+$('n').value)+'&body='+encodeURIComponent($('m').value+'\n\nReply to: '+$('e').value)};
const bar=document.body.appendChild(document.createElement('div'));bar.id='bar';
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.transform='scaleX('+h.scrollTop/(h.scrollHeight-h.clientHeight)+')'},{passive:true});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const r=document.querySelector('.role'),t=r.textContent;let i=0;r.textContent='';r.classList.add('typing');const w=setInterval(()=>{r.textContent=t.slice(0,++i);if(i>=t.length){clearInterval(w);r.classList.remove('typing')}},45);
const c=new IntersectionObserver(a=>a.forEach(x=>{if(!x.isIntersecting)return;c.unobserve(x.target);const n=x.target.querySelector('i'),end=parseInt(n.textContent),s=performance.now();const step=now=>{const k=Math.max(0,Math.min(1,(now-s)/1400));n.textContent=Math.round(end*k)+'%';if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}));document.querySelectorAll('.skill').forEach(x=>c.observe(x))}
