(()=>{
 const body=document.body;
 const promiseCards=[...document.querySelectorAll('.promise-card')];
 const key='naom-vitrine-v4-promesses';
 let saved=[];
 try{saved=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
 function setPromise(card,on){
  card.classList.toggle('is-flipped',on);
  card.setAttribute('aria-pressed',String(on));
  const label=card.dataset.promiseLabel||'Carte';
  card.setAttribute('aria-label',`${label} : ${on?'revoir le recto':'retourner la carte'}`);
  card.querySelector('.promise-front').setAttribute('aria-hidden',String(on));
  card.querySelector('.promise-back').setAttribute('aria-hidden',String(!on));
 }
 promiseCards.forEach((card,i)=>{setPromise(card,Array.isArray(saved)&&saved.includes(i));card.addEventListener('click',()=>{
  setPromise(card,!card.classList.contains('is-flipped'));
  try{localStorage.setItem(key,JSON.stringify(promiseCards.flatMap((c,j)=>c.classList.contains('is-flipped')?[j]:[])))}catch{}
 })});

 const scroller=document.querySelector('#feature-scroller');
 const track=scroller.querySelector('.discovery-track');
 const original=[...track.children];
 const pause=document.querySelector('#feature-pause');
 const motion=document.querySelector('#motion');
 const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)');
 const section=scroller.closest('section');
 let inView=false,userPaused=false,hoverPaused=false,focusPaused=false,touchPaused=false,manualUntil=0,last=0,lastRender=0;
 const reduced=()=>prefersReduced.matches||body.classList.contains('reduce-motion');
 const backOpen=()=>[...track.children].some(card=>!card.querySelector('.discovery-back').hidden);
 const audioPlaying=()=>[...scroller.querySelectorAll('audio')].some(audio=>!audio.paused&&!audio.ended);
 const stopped=()=>!inView||userPaused||hoverPaused||focusPaused||touchPaused||backOpen()||audioPlaying()||performance.now()<manualUntil||reduced();
 const span=()=>track.children[original.length]?.offsetLeft-original[0]?.offsetLeft||0;
 const normalize=()=>{const length=span();if(length&&scroller.scrollLeft>=length)scroller.scrollLeft-=length};
 function renderPause(){const inactive=stopped();pause.disabled=reduced();pause.textContent=reduced()?'Défilement statique':inactive?'Reprendre le défilement':'Mettre en pause';pause.setAttribute('aria-pressed',String(inactive));}
 for(const card of original){const clone=card.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.classList.add('carousel-clone');clone.querySelectorAll('button').forEach(button=>button.tabIndex=-1);track.append(clone)}
 function frame(now){
  if(last&&!stopped()){scroller.scrollLeft+=Math.min(now-last,50)*.03;normalize()}
  if(now-lastRender>500){lastRender=now;renderPause()}
  last=now;requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;last=performance.now();renderPause()},{threshold:.08}).observe(section);
 else {inView=true;renderPause()}
 function showBack(card,on){
  card.querySelector('.discovery-front').hidden=on;
  card.querySelector('.discovery-back').hidden=!on;
  card.querySelectorAll('.discovery-turn').forEach(button=>button.setAttribute('aria-expanded',String(on)));
  if(!reduced()){card.classList.remove('is-flipping');void card.offsetWidth;card.classList.add('is-flipping')}
  renderPause();
 }
 [...track.children].forEach(card=>card.querySelectorAll('.discovery-turn').forEach(button=>button.addEventListener('click',()=>showBack(card,card.querySelector('.discovery-back').hidden))));
 pause.addEventListener('click',()=>{userPaused=!userPaused;renderPause()});
 function move(direction){manualUntil=performance.now()+2200;normalize();const width=original[0].getBoundingClientRect().width+16;if(direction<0&&scroller.scrollLeft<width)scroller.scrollLeft+=span();scroller.scrollBy({left:direction*width,behavior:reduced()?'instant':'smooth'});renderPause()}
 document.querySelector('#feature-prev').addEventListener('click',()=>move(-1));
 document.querySelector('#feature-next').addEventListener('click',()=>move(1));
 scroller.addEventListener('mouseenter',()=>{hoverPaused=true;renderPause()});
 scroller.addEventListener('mouseleave',()=>{hoverPaused=false;renderPause()});
 scroller.addEventListener('focusin',()=>{focusPaused=true;renderPause()});
 scroller.addEventListener('focusout',event=>{if(!scroller.contains(event.relatedTarget)){focusPaused=false;renderPause()}});
 scroller.addEventListener('pointerdown',event=>{if(event.pointerType==='touch'){touchPaused=true;renderPause()}});
 for(const event of ['pointerup','pointercancel'])scroller.addEventListener(event,()=>{touchPaused=false;manualUntil=performance.now()+2600;renderPause()});
 scroller.addEventListener('wheel',()=>{manualUntil=performance.now()+2600;renderPause()},{passive:true});
 scroller.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){manualUntil=performance.now()+2600;renderPause()}});
 scroller.addEventListener('play',renderPause,true);scroller.addEventListener('pause',renderPause,true);
 scroller.addEventListener('scroll',()=>{if(!stopped())normalize()},{passive:true});
 document.addEventListener('visibilitychange',renderPause);
 motion.addEventListener('click',()=>setTimeout(renderPause,0));
 prefersReduced.addEventListener?.('change',renderPause);
 renderPause();

})();

(()=>{
 const scene=document.querySelector('#life-scene');
 if(!scene)return;
 const domains=[...scene.querySelectorAll('.life-domain')];
 const motion=document.querySelector('#motion');
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const reduced=()=>media.matches||document.body.classList.contains('reduce-motion');
 let active=null,desired=null;
 const ready=image=>image.dataset.lifeReady==='true'||(!image.hasAttribute('data-naom-image')&&image.complete&&image.naturalWidth>1);
 function render(domain){
  domains.forEach(button=>{
   const on=button===domain;
   button.classList.toggle('is-active',on);
   button.setAttribute('aria-pressed',String(on));
   button.querySelector('.life-logo').setAttribute('aria-hidden',String(on));
   button.querySelector('.life-live').setAttribute('aria-hidden',String(!on));
   button.querySelector('.life-benefit').setAttribute('aria-hidden',String(!on));
  });
  active=domain;
 }
 function activate(domain){
  desired=domain;
  if(!domain){render(null);return}
  const image=domain.querySelector('.life-live');
  if(ready(image)){render(domain);return}
  // Keep the original logo until the decoded watercolor can actually be painted.
  render(null);
  window.naomLoadLifeImages?.();
  if(image.dataset.lifeWaiting==='true')return;
  image.dataset.lifeWaiting='true';
  const loaded=()=>{
   if(ready(image)&&desired===domain)render(domain);
   if(ready(image))image.dataset.lifeWaiting='false';
  };
  image.addEventListener('load',loaded);
  image.addEventListener('life-image-ready',loaded);
  if(image.decode)image.decode().then(loaded).catch(()=>{});
 }
 domains.forEach(button=>{
  let pointerType='';
  button.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'||event.pointerType==='pen')activate(button)});
  button.addEventListener('pointerleave',event=>{if((event.pointerType==='mouse'||event.pointerType==='pen')&&!button.matches(':focus-visible'))activate(null)});
  button.addEventListener('pointerdown',event=>{pointerType=event.pointerType});
  button.addEventListener('click',()=>{
   if(pointerType==='touch'||matchMedia('(hover: none)').matches)activate(desired===button?null:button);
   pointerType='';
  });
  button.addEventListener('focus',()=>{if(pointerType!=='touch')activate(button)});
  button.addEventListener('blur',()=>{if(desired===button)activate(null)});
 });
 scene.addEventListener('click',event=>{if(!event.target.closest('.life-domain'))activate(null)});
 scene.addEventListener('keydown',event=>{if(event.key==='Escape')activate(null)});
 const reveal=()=>scene.classList.add('is-awake');
 if(reduced()||!('IntersectionObserver' in window))reveal();
 else{const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){reveal();observer.disconnect()}},{threshold:.14,rootMargin:'60px'});observer.observe(scene)}
 if('IntersectionObserver' in window){
  const preload=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){window.naomLoadLifeImages?.();preload.disconnect()}},{rootMargin:'550px'});
  preload.observe(scene);
 }else window.naomLoadLifeImages?.();
 motion?.addEventListener('click',()=>{if(reduced())reveal()});
 media.addEventListener?.('change',()=>{if(reduced())reveal()});
})();
