(()=>{const s=document.querySelector('.hero .wst');if(!s)return;
const sl=[...s.querySelectorAll('.hs')],n=sl.length,DUR=5000,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa=(document.querySelector('a[href*="wa.me/"]')?.href.match(/wa\.me\/(\d+)/)||[])[1];
const el=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const top=el('<div class="wtop"><div class="wbars">'+'<i><b></b></i>'.repeat(n)+'</div><div class="whead"><img src="img/logo.svg" alt=""><p><strong>Ragnar Matos</strong><small>Mocuba, Zambézia</small></p><button type="button" class="wplay"></button></div></div>');
const bot=el('<div class="wbot"><p class="wcap"></p><a class="wrep" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 7l-5 5 5 5M4 12h9a7 7 0 0 1 7 7"/></svg><span></span></a></div>');
s.append(top,bot);
const bars=top.querySelectorAll('b'),cap=bot.querySelector('.wcap'),rep=bot.querySelector('a'),pb=top.querySelector('.wplay');
let i=0,t0=0,last=0,held=false,stopped=rm,seen=true;
const label=()=>{const l=document.documentElement.lang||'pt';rep.querySelector('span').textContent=l.startsWith('en')?'Reply':l.startsWith('zh')?'回复':'Responder';
 const k=/garlic/.test(sl[i].dataset.i)?'alho':'frango';cap.dataset.t=k;try{cap.innerHTML=t(k)}catch{cap.textContent=k==='alho'?'Alho nacional':'Frangos'}
};
const msg=()=>{const l=(document.documentElement.lang||'pt').slice(0,2),p=cap.textContent,L={
pt:'Vi «'+p+'» no estado do site de Ragnar Matos e quero encomendar. Peço que me indique o preço, a disponibilidade e a forma de entrega.',
en:'I saw "'+p+'" in the status on the Ragnar Matos website and would like to order. Please tell me the price, availability and delivery options.',
zh:'我在 Ragnar Matos 网站的动态中看到“'+p+'”，想下订单。请告知价格、库存情况和送货方式。'};
const g={en:'Dear Ragnar Matos,',zh:'Ragnar Matos 先生：'}[l]||'Prezado Ragnar Matos,';return g+'\n\n> '+(L[l]||L.pt)};
rep.href='#';rep.removeAttribute('target');rep.addEventListener('click',e=>{e.preventDefault();openMd(msg(),cap.textContent);document.getElementById('mpre').blur()});
const md=document.getElementById('md');
const icon=()=>{pb.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="'+(stopped?'M7 4l13 8-13 8z':'M6 4h4v16H6zM14 4h4v16h-4z')+'"/></svg>';pb.setAttribute('aria-label',stopped?'Reproduzir':'Pausar')};
const go=k=>{i=(k+n)%n;t0=0;sl.forEach((e,j)=>e.classList.toggle('on',j===i));bars.forEach((b,j)=>b.style.transform='scaleX('+(j<i?1:0)+')');label()};
const tick=now=>{const dt=last?Math.min(now-last,100):0;last=now;if(!held&&!stopped&&seen&&!md.classList.contains('open')){t0+=dt;bars[i].style.transform='scaleX('+Math.min(t0/DUR,1)+')';if(t0>=DUR)go(i+1)}requestAnimationFrame(tick)};
let x=null,at=0,tm=0;
const release=()=>{clearTimeout(tm);held=false;s.classList.remove('held');x=null};
s.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||e.button)return;x=e.clientX;at=Date.now();held=true;tm=setTimeout(()=>s.classList.add('held'),250)});
s.addEventListener('pointerup',e=>{if(x===null)return;const d=e.clientX-x,quick=Date.now()-at<250,r=s.getBoundingClientRect();
 if(Math.abs(d)>40)go(i+(d<0?1:-1));else if(quick)go(i+(e.clientX-r.left<r.width/3?-1:1));release()});
s.addEventListener('pointercancel',release);s.addEventListener('pointerleave',release);
s.addEventListener('contextmenu',e=>e.preventDefault());s.addEventListener('dragstart',e=>e.preventDefault());
s.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
pb.addEventListener('click',()=>{stopped=!stopped;icon()});
new IntersectionObserver(a=>seen=a[0].isIntersecting,{threshold:.3}).observe(s);
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
const snd=s.querySelector('.hsnd');if(snd)top.querySelector('.whead').appendChild(snd);
icon();go(0);requestAnimationFrame(tick)})();
