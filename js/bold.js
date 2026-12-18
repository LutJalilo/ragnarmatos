(()=>{const re=/(Ragnar Matos|engenheiro agrónomo|agronomist|农艺工程师)/i;
const run=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),a=[];let n;
while(n=w.nextNode())if(re.test(n.data)&&!n.parentElement.closest('strong,script,style,textarea,select,option,svg'))a.push(n);
a.forEach(n=>{const s=document.createElement('span');n.data.split(new RegExp(re.source,'gi')).forEach((p,i)=>{if(!p)return;if(i%2){const b=document.createElement('strong');b.textContent=p;s.appendChild(b)}else s.append(p)});n.replaceWith(s)})};
run();addEventListener('load',run);const l=document.getElementById('lang');if(l)l.addEventListener('change',()=>setTimeout(run));addEventListener('pageshow',()=>setTimeout(run))})();
