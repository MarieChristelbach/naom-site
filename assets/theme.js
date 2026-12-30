(()=>{
 const diagram=document.querySelector('.orchestra');
 const reduced=()=>document.body.classList.contains('reduce-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(diagram){
  if(reduced()||!('IntersectionObserver' in window))diagram.classList.add('is-visible');
  else{const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){diagram.classList.add('is-visible');observer.disconnect()}},{threshold:.2});observer.observe(diagram)}
  document.querySelector('#motion')?.addEventListener('click',()=>{if(reduced())diagram.classList.add('is-visible')});
 }
 const bubble=document.querySelector('#theme-bubble');
 const messages={enchante:'Ha voilà quelqu\'un qui a du goût ! Moi aussi je me trouve agréable à regarder !',epure:'On joue à cache cache loutre !',nocturne:'Il va faire tout nooiiir ! On ne voit plus une loutre !'};
 let bubbleTimer,lastTheme=document.body.dataset.theme;
 if(bubble)document.body.append(bubble);
 function sayTheme(theme,anchor){
  if(!bubble||theme===lastTheme)return;
  lastTheme=theme;clearTimeout(bubbleTimer);
  bubble.textContent=messages[theme]||'';bubble.hidden=false;
  const rect=anchor.getBoundingClientRect();
  const width=Math.min(360,innerWidth-24);
  const left=Math.max(12,Math.min(innerWidth-width-12,rect.left));
  const height=bubble.getBoundingClientRect().height;
  const top=rect.bottom+12+height<innerHeight-12?rect.bottom+12:Math.max(12,rect.top-height-12);
  bubble.style.left=left+'px';bubble.style.right='auto';bubble.style.top=top+'px';
  bubbleTimer=setTimeout(()=>{bubble.hidden=true;bubble.textContent=''},7000);
 }
 document.querySelector('#theme')?.addEventListener('change',event=>sayTheme(event.target.value,event.target));
 document.querySelectorAll('[data-set-theme]').forEach(button=>button.addEventListener('click',()=>sayTheme(button.dataset.setTheme,button)));
})();
