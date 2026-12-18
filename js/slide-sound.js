(()=>{const hv=document.querySelector('.hero .wst');if(!hv||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const sl=[...hv.querySelectorAll('.hs')];let ctx=null,on=true,ready=false,last=-1;
try{on=localStorage.getItem('slideSound')!=='0'}catch{}
const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
const g=(t,f,d,type,vol,to)=>{const o=ctx.createOscillator(),a=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);a.gain.setValueAtTime(0.0001,t);a.gain.exponentialRampToValueAtTime(vol||.25,t+.015);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ctx.destination);o.start(t);o.stop(t+d+.05)};
const noise=(t,d,f,vol)=>{const n=ctx.sampleRate*d,b=ctx.createBuffer(1,n,ctx.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const s=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),a=ctx.createGain();s.buffer=b;fl.type='bandpass';fl.frequency.value=f;fl.Q.value=1.2;a.gain.setValueAtTime(vol,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl).connect(a).connect(ctx.destination);s.start(t)};
const S=[
/*0 alho: sino brilhante a subir*/t=>{[523.25,659.25,783.99,1046.5].forEach((f,i)=>{g(t+i*.11,f,.6,'sine',.28);g(t+i*.11,f*2,.4,'triangle',.08)})},
/*1 frango: cacarejar*/t=>{[0,.13,.26,.42,.55].forEach((d,i)=>g(t+d,520+i*40,.1,'sawtooth',.16,330+i*20))},
/*2 aviário: canto do galo*/t=>{g(t,420,.18,'sawtooth',.2,700);g(t+.2,760,.2,'sawtooth',.2,900);g(t+.42,900,.5,'sawtooth',.22,520)},
/*3 alho: estalo crocante*/t=>{noise(t,.12,2800,.5);noise(t+.14,.1,3600,.4);g(t,180,.12,'square',.2,60)},
/*4 pinto: piu-piu agudo*/t=>{[0,.14,.38,.52].forEach(d=>g(t+d,2400,.09,'sine',.22,3400))}];
const idx=()=>sl.findIndex(e=>e.classList.contains('on'));
const play=i=>{if(!on||!ready||i<0||i===last)return;last=i;try{if(ctx.state==='suspended')ctx.resume();(S[i%S.length])(ctx.currentTime+.02)}catch{}};
const btn=document.createElement('button');btn.type='button';btn.className='hsnd';
const ic=()=>{btn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/>'+(on?'<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>':'<path d="M17 9l5 6M22 9l-5 6"/>')+'</svg>';btn.setAttribute('aria-pressed',on);btn.setAttribute('aria-label',on?'Som ligado':'Som desligado')};
const st=document.createElement('style');st.textContent='.hsnd{position:absolute;top:14px;left:14px;z-index:7;width:42px;height:42px;border-radius:50%;border:1px solid #ffffff45;background:#0d2418b8;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#fff;display:grid;place-items:center;cursor:pointer;transition:transform .25s,background .25s,color .25s}.hsnd:hover{background:#8ee3a8;color:#1b1404;transform:scale(1.1)}';document.head.appendChild(st);ic();hv.appendChild(btn);
const unlock=()=>{if(ready)return;ctx=new AC();ready=true;if(ctx.state==='suspended')ctx.resume();last=-1;play(idx())};
['pointerdown','keydown','touchstart'].forEach(x=>addEventListener(x,unlock,{once:true,passive:true}));
btn.addEventListener('click',e=>{e.stopPropagation();unlock();on=!on;try{localStorage.setItem('slideSound',on?'1':'0')}catch{}ic();last=-1;if(on)play(idx())});
btn.addEventListener('pointerdown',e=>e.stopPropagation());
new MutationObserver(()=>play(idx())).observe(hv,{subtree:true,attributes:true,attributeFilter:['class']})})();
