(()=>{
 const body=document.body,theme=document.querySelector('#theme'),sound=document.querySelector('#sound'),motion=document.querySelector('#motion');
 const safeGet=(key)=>{try{return localStorage.getItem(key)}catch{return null}};
 const safeSet=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
 const setTheme=value=>{if(!['enchante','epure','nocturne'].includes(value))return;body.dataset.theme=value;theme.value=value;safeSet('naom-site-theme',value)};
 setTheme(new URLSearchParams(location.search).get('theme')||safeGet('naom-site-theme')||'enchante');theme.addEventListener('change',()=>setTheme(theme.value));document.querySelectorAll('[data-set-theme]').forEach(x=>x.addEventListener('click',()=>setTheme(x.dataset.setTheme)));
 const setSound=on=>{sound.setAttribute('aria-pressed',String(on));sound.textContent=on?'Son activé':'Son coupé';sound.title=on?'Son activé, aucune lecture automatique':'Son désactivé';safeSet('naom-site-sound',String(on))};setSound(false);sound.addEventListener('click',()=>setSound(sound.getAttribute('aria-pressed')!=='true'));
 const setMotion=off=>{body.classList.toggle('reduce-motion',off);motion.setAttribute('aria-pressed',String(off));motion.textContent=off?'Animations coupées':'Animations';safeSet('naom-site-motion',String(off))};setMotion(new URLSearchParams(location.search).get('motion')==='true'||(new URLSearchParams(location.search).get('motion')===null&&safeGet('naom-site-motion')==='true'));motion.addEventListener('click',()=>setMotion(!body.classList.contains('reduce-motion')));
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
 document.querySelectorAll('.flip').forEach(button=>button.addEventListener('click',()=>{const front=document.querySelector('#recto'),back=document.querySelector('#verso'),turning=button.closest('.card-detail');front.hidden=!front.hidden;back.hidden=!back.hidden;if(!body.classList.contains('reduce-motion')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){turning.classList.remove('is-flipping');void turning.offsetWidth;turning.classList.add('is-flipping')}const next=front.hidden?back:front;next.querySelector('h2').setAttribute('tabindex','-1');next.querySelector('h2').focus({preventScroll:true})}));
 const normalize=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 document.querySelectorAll('.searchable').forEach(list=>{const area=list.closest('.section-inner'),input=area.querySelector('input[type=search]'),select=area.querySelector('select'),empty=area.querySelector('.empty');const filter=()=>{let found=0;[...list.children].forEach(item=>{const match=normalize(item.textContent).includes(normalize(input.value))&&(!select||!select.value||item.textContent.includes(select.value));item.hidden=!match;if(match)found++});if(empty)empty.hidden=found>0};input?.addEventListener('input',filter);select?.addEventListener('change',filter)});
 const launch=document.querySelector('.chat-launch'),panel=document.querySelector('.chat-panel'),close=document.querySelector('.chat-close'),context=document.querySelector('#chat-context'),result=document.querySelector('#chat-result');
 function openChat(prompt){panel.hidden=false;launch.setAttribute('aria-expanded','true');if(prompt)context.textContent=prompt;document.querySelector('#chat-input').focus()};function closeChat(){panel.hidden=true;launch.setAttribute('aria-expanded','false');launch.focus()};launch.addEventListener('click',()=>panel.hidden?openChat():closeChat());close.addEventListener('click',closeChat);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)closeChat()});document.querySelectorAll('[data-ask]').forEach(x=>x.addEventListener('click',()=>openChat(x.dataset.ask)));
 const WHATSAPP='32456912734';
 const wa=(text)=>'https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(text);
 /* === Réponses locales (repli quand l'IA n'est pas joignable) === */
 const answer=q=>{const s=normalize(q);
  if(/peur|doute|reussir|complique|pas doue|pas sur|hesite|confiance|decourage|perdu(e)? avec|deborde|trop pour moi|au point|n y arriverai/.test(s))return ['Respire \ud83d\udc22 NAOM est justement pens\u00e9e pour les journ\u00e9es o\u00f9 tout est trop. Aucune prise en main, aucune configuration : tu ouvres, tu lui parles comme \u00e0 une amie, et elle fait elle-m\u00eame ce qu\u2019elle peut faire (ranger une note, lancer un tempo, pr\u00e9parer un rappel). Commence par une seule chose : lui confier une id\u00e9e ou un rendez-vous. Le reste vient tout seul, \u00e0 ton rythme. Et pendant l\u2019essai de 14 jours, tu ne paies rien : tu peux la d\u00e9couvrir sans risque. Si un doute persiste, \u00e9cris \u00e0 Marie sur WhatsApp, elle r\u00e9pond en g\u00e9n\u00e9ral sous 48 h.',wa('Bonjour Marie ! J\u2019ai un doute au sujet de NAOM, puis-je vous poser une question ?')];
  if(/medicament|medoc|pilule|traitement|ordonnance|gouttes|vitamine/.test(s))return ['Oui, et c\u2019est m\u00eame l\u2019un des plus beaux usages de NAOM \ud83d\udc22 Dis-lui simplement \u00ab rappelle-moi de prendre mon traitement le matin et le soir \u00bb : elle cr\u00e9e le rappel, le carillon doux existe, et l\u2019\u00e9ch\u00e9ance peut s\u2019\u00e9crire dans ton agenda. Tes informations de sant\u00e9 se rangent dans le secteur Sant\u00e9 de Ma vie, et NAOM n\u2019en parle plus qu\u2019au bon moment. (Elle ne remplace pas un professionnel de sant\u00e9 : pas de diagnostic, pas de dosage \u2014 mais elle pense \u00e0 toi, pour que tu n\u2019aies plus \u00e0 y penser.)','/explorer/sante/'];
  if(/whatsapp|joign|parler a une personne|humain|marie|contact|assistance|aide humaine|capture|screenshot|rdv|rendez vous avec/.test(s))return ['Tu peux joindre Marie directement \ud83d\udc22 Sur WhatsApp, elle accepte les questions, les demandes de rendez-vous et les captures d\u2019\u00e9cran de ton \u00e9cran : elle verra directement ce qui se passe. Tu peux aussi \u00e9crire \u00e0 contact@naom.app. Elle ne r\u00e9pond pas \u00e0 la seconde, mais au plus vite, en g\u00e9n\u00e9ral sous 48 h.',wa('Bonjour Marie ! J\u2019ai une question au sujet de NAOM \ud83d\udc22 :')];
  if(/prix|tarif|abonn|payer|combien|cout|credit|offre|essai|essayer|gratuit|test/.test(s))return ['L\u2019essai dure 14 jours, sans rien payer : la r\u00e9tractation est possible d\u00e8s le premier jour. Ensuite, mensuel : 9,90 \u20ac pour le premier profil, 8,00 \u20ac pour les 2e et 3e, 6,00 \u20ac pour les 4e \u00e0 6e, 5,00 \u20ac \u00e0 partir du 7e. Semestriel : 49,90 / 39,90 / 29,90 / 24,90 \u20ac. Annuel : 99,90 / 79,90 / 59,90 / 49,90 \u20ac. Exemple : une famille de 4 profils = 31,90 \u20ac par mois ou 319,60 \u20ac par an. Tous les profils du foyer comptent dans l’abonnement, au prix dégressif.','/abonnements/'];
  if(/parcours|protocole|quiz|bilan de vie/.test(s))return ['Le quiz u00ab u00c0 la rencontre de ma vie u00bb existe du00e9ju00e0 dans l\u2019application : une question \u00e0 la fois, aucune note, et une restitution \u00e9crite par NAOM \u00e0 partir de tes r\u00e9ponses. Les parcours immersifs (15 \u20ac par foyer, le premier offert apr\u00e8s ton premier test) s\u2019ouvrent \u00e0 partir de janvier 2027 avec \u00ab Retrouver l\u2019essentiel \u00bb. L\u2019annuel offre un parcours chaque mois, le semestriel en offre trois.','/bibliotheque/'];
  if(/donnee|confiden|prive|entrain|entrainement|rgpd|securi|profilage|mes infos/.test(s))return ['Tes notes restent les tiennes : stockage europ\u00e9en, jamais utilis\u00e9es pour entra\u00eener un mod\u00e8le, aucun profilage publicitaire. L\u2019IA de conversation est Mistral AI (Zero Data Retention activ\u00e9), nomm\u00e9e dans la politique de confidentialit\u00e9. Le jeton de connexion \u00e0 l\u2019agenda ne quitte jamais ton appareil. Tout est d\u00e9taill\u00e9 sur la page Confidentialit\u00e9, conforme au RGPD.','/confidentialite/'];
  if(/note|idee|memoire|oubli|retrouver|enregistrer/.test(s))return ['En Papote, d\u00e9pose ton id\u00e9e comme elle te vient : NAOM propose de la ranger en note dans Ma vie, avec le bon secteur (Moi, Famille, Travail, Finances\u2026), la branche et l\u2019\u00e9ch\u00e9ance lue dans ta phrase. Tu v\u00e9rifies, tu peux corriger. Pour retrouver : demande en conversation ou parcours les secteurs et branches.','/explorer/noter-une-idee/'];
  if(/agenda|rendez|calendrier|rappel|heure/.test(s))return ['L\u2019agenda de la semaine s\u2019affiche dans NAOM (l\u2019\u00e9cran En cours) d\u00e8s que tu connectes un agenda Google, et les \u00e9ch\u00e9ances de tes notes s\u2019y \u00e9crivent directement. Plusieurs agendas sont possibles. Le jeton reste sur ton appareil, et la connexion s\u2019ouvre progressivement le temps de la v\u00e9rification officielle Google. Les rappels et carillons existent pour tous.','/explorer/agenda-et-rappels/'];
  if(/tempo|routine|matin|habitude|pause|soir/.test(s))return ['Les tempos sont des routines guid\u00e9es : pr\u00e9paration du matin (r\u00e9gl\u00e9e \u00e0 la minute, avec mode survie et scan d\u2019oubli), veille au soir, soir\u00e9e paisible, sport, m\u00e9nage, bilan du jour\u2026 Chacun s\u2019active, se personnalise et se met en pause. NAOM ne propose jamais celui que tu ne lui as pas confi\u00e9.','/explorer/tempos/'];
  if(/famille|enfant|parent|histoire|histoires/.test(s))return ['Le mode famille existe : un seul abonnement couvre le foyer, avec un prix dégressif par profil : tous les membres du foyer comptent, adultes comme enfants. Chacun a sa m\u00e9moire propre ; l’espace enfant s’ouvre depuis le profil du parent, avec un retour garanti ; les espaces ados et adultes, eux, sont protégés par un code. NAOM crée elle-même les histoires avec l’enfant selon les besoins décrits ; elles s’enregistrent dans leur bibliothèque, pour les retrouver quand ils veulent.','/profils/enfant/'];
  if(/etudiant|devoir|etudier|ado|revision|ecole/.test(s))return ['L’aide aux devoirs et à l’étude fait partie du profil de l’enfant ou de l’ado dans le foyer : rien à créer en plus. Pour étudier, l’enfant dépose son cours ou son sujet en Papote et choisit le mode (expliquer, questionner, faire réciter) ; NAOM accompagne sans jamais faire le travail à la place.','/profils/etudiant/'];
  if(/sante|medecin|maladie|symptome|analyse/.test(s))return ['Le secteur Sant\u00e9 de Ma vie garde tes informations et documents de sant\u00e9 ; NAOM pr\u00e9pare tes questions pour un professionnel et remobilise ce que tu lui as confi\u00e9. Elle ne pose aucun diagnostic et ne remplace jamais un professionnel de sant\u00e9.','/explorer/sante/'];
  if(/argent|budget|finance|facture|impot|depense/.test(s))return ['Les secteurs Finances et Admin de Ma vie gardent tes rep\u00e8res financiers ; NAOM pr\u00e9pare les \u00e9ch\u00e9ances du mois et retrouve ce que tu lui as confi\u00e9. NAOM n\u2019est ni un logiciel bancaire, ni une comptabilit\u00e9, ni du conseil en investissement.','/explorer/finances/'];
  if(/chretien|prier|dieu|foi|bible|spirituel/.test(s))return ['NAOM Chr\u00e9tienne existe : une version de NAOM nourrie d\u2019une vision chr\u00e9tienne, avec des tempos de pri\u00e8re et de lecture, et l\u2019\u00e9clairage de la foi dans l\u2019accompagnement de tous les jours.','/chretien/'];
  if(/tdah|tda\b|tsa|autis|hypersensib|neuro|crise|shutdown|meltdown/.test(s))return ['NAOM s\u2019adapte aux fonctionnements neuro-atypiques : TDA, TDAH, TSA, hypersensibilit\u00e9. Elle structure le temps, met dans le visible, conna\u00eet les crises autistiques (shutdown, meltdown) et peut dire un message d\u2019urgence \u00e0 la personne qui est l\u00e0. Voir la page NAOM Neuro-atypique.','/profils/neuro-atypique/'];
  if(/synchro|appareil|telephone|ordinateur|tablette|autre appareil/.test(s))return ['Ta m\u00e9moire personnelle se synchronise d\u2019un appareil \u00e0 l\u2019autre, automatiquement et en silence. Si deux appareils ont vraiment modifi\u00e9 la m\u00eame chose, NAOM te demande une seule fois. Une sauvegarde manuelle reste dans les R\u00e9glages.','/explorer/synchronisation/'];
  if(/resilier|annuler|rembours|retractation|engagement/.test(s))return ['L\u2019abonnement est r\u00e9siliable jusqu\u2019\u00e0 la veille du renouvellement, et tu gardes l\u2019acc\u00e8s jusqu\u2019\u00e0 la fin de la p\u00e9riode pay\u00e9e. Pendant l\u2019essai de 14 jours, rien n\u2019est pay\u00e9 et la r\u00e9tractation est possible d\u00e8s le premier jour. Apr\u00e8s une interruption, tes donn\u00e9es restent conserv\u00e9es pendant une p\u00e9riode de gr\u00e2ce de 90 jours. D\u00e9tails dans les conditions de vente.','/legal/cgv/'];
  if(/application|installer|connexion|compte|ou est naom|telecharger/.test(s))return ['L\u2019application vit sur naom.app : ouvre-la depuis ton navigateur, connecte-toi avec ton adresse, et tu peux l\u2019installer sur ton \u00e9cran d\u2019accueil (ordinateur, tablette, t\u00e9l\u00e9phone). Chaque membre du foyer a son profil, avec sa m\u00e9moire propre. Le site que tu parcours en ce moment est la vitrine.','/application/'];
  if(/comment|ou trouver|guide|sais plus|retrouver ou|naviguer|par ou commencer/.test(s))return ['La page Explorer pr\u00e9sente chaque fonctionnalit\u00e9 : ce qu\u2019elle fait, comment, et o\u00f9 la trouver dans naom.app (l\u2019\u00e9cran, l\u2019onglet ou les R\u00e9glages). Commence par noter une id\u00e9e en Papote, puis explore Ma vie, les tempos et l\u2019agenda. Si tu es coinc\u00e9e quelque part, pose-moi la question ou \u00e9cris \u00e0 Marie sur WhatsApp avec une capture d\u2019\u00e9cran.','/explorer/'];
  return ['Bonne question ! Pose-la-moi plus pr\u00e9cis\u00e9ment et je t\u2019aide avec plaisir \ud83d\udc22 Tu peux aussi explorer les cartes des fonctionnalit\u00e9s ; et si tu pr\u00e9f\u00e8res une vraie personne, Marie r\u00e9pond sur WhatsApp en g\u00e9n\u00e9ral sous 48 h.',wa('Bonjour Marie ! J\u2019ai une question au sujet de NAOM \ud83d\udc22 :')];};

 /* === Rendu d'une réponse : une vraie discussion, bulles qui montent, persistante === */
 const bulleStyle=document.createElement('style');
 bulleStyle.textContent='.chat-panel{display:flex;flex-direction:column;overflow:hidden!important}'
  +'#chat-result{display:flex;flex-direction:column;gap:10px;flex:1 1 auto;min-height:110px;overflow-y:auto;padding:4px 2px;margin:4px 0}'
  +'#chat-panel .muted{display:none!important}'
  +'.naom-q{align-self:flex-end;background:#FBEEE3;border:1px solid #F2DCC8;border-radius:1rem 1rem .25rem 1rem;padding:.7rem 1rem;margin:0;box-shadow:4px 6px 14px #685a4b11;max-width:88%;color:#4A3B28}'
  +'.naom-a{align-self:flex-start;background:#EEF6EC;border:1px solid #DCEAD9;border-radius:1rem 1rem 1rem .25rem;padding:.7rem 1rem;margin:0;box-shadow:4px 6px 14px #685a4b11;max-width:88%;line-height:1.55;color:#4A3B28}'
  +'.naom-a a{font-weight:700;color:#5B7B5A}'
  +'.demo-user{background:#FBEEE3!important;border-color:#F2DCC8!important;color:#4A3B28!important}'
  +'.demo-naom :is(p,div:where([data-naom-rich])){background:#EEF6EC!important;border-color:#DCEAD9!important;color:#4A3B28!important}'
  +'a.detail-cta[href*="wa.me"]{background:#C24A72!important;color:#fff!important;border-color:#C24A72!important}';
 document.head.appendChild(bulleStyle);
 const stocker=(q,a,l)=>{try{const t=JSON.parse(localStorage.getItem('naom-papote')||'[]');t.push({q:q,a:a,l:l});localStorage.setItem('naom-papote',JSON.stringify(t))}catch(_){}};
 const ajouter=(q,a,l)=>{const qp=document.createElement('p');qp.className='naom-q';qp.textContent=q;const p=document.createElement('p');p.className='naom-a';p.textContent=a;if(l){const aa=document.createElement('a');const abs=/^https?:/.test(l);aa.href=abs?l:window.naomRoute(l);aa.textContent=abs?'Continuer sur WhatsApp \u2197':'En savoir plus \u2197';if(abs){aa.target='_blank';aa.rel='noopener'}p.appendChild(document.createElement('br'));p.appendChild(aa)}result.append(qp,p);result.scrollTop=result.scrollHeight};
 try{JSON.parse(localStorage.getItem('naom-papote')||'[]').slice(-12).forEach(m=>ajouter(m.q,m.a,m.l))}catch(_){}
 /* === Envoi : on demande le cerveau IA (/api/chat) ; en cas d'indisponibilité, les réponses locales prennent le relais === */
 document.querySelector('#chat-form').addEventListener('submit',async e=>{e.preventDefault();const input=document.querySelector('#chat-input');const question=input.value.trim();if(!question)return;const qp=document.createElement('p');qp.className='naom-q';qp.textContent=question;const attente=document.createElement('p');attente.className='naom-a';attente.textContent='NAOM réfléchit\u2026';result.append(qp,attente);result.scrollTop=result.scrollHeight;let reponse=null,lien=null;try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:question})});if(r.ok){const d=await r.json();if(d&&typeof d.reponse==='string'){reponse=d.reponse;lien=d.lien||'/explorer/'}}}catch(_){}
  if(!reponse){const t=answer(question);reponse=t[0];lien=t[1]}
  attente.remove();ajouter(question,reponse,lien);stocker(question,reponse,lien);input.value=''});
 /* === Lien unique vers Marie, dans le panneau du chat ; le champ passe en bas, sous les messages === */
 if(panel){const formP=document.querySelector('#chat-form');if(formP)panel.appendChild(formP);
  const waP=document.createElement('p');const waA=document.createElement('a');waA.href=wa('Bonjour Marie ! J\u2019ai une question au sujet de NAOM \uD83D\uDC22 :');waA.textContent='Envoyer un message à Marie \u2197';waA.target='_blank';waA.rel='noopener';waA.style.fontWeight='700';waP.appendChild(waA);panel.appendChild(waP)}
 /* === La phrase anxiogène de sécurité (page assistance) : retirée === */
 document.querySelectorAll('p,li').forEach(function(e){if(/suspectes un problème de sécurité/.test(e.textContent)){var d=e.closest('details');(d||e).remove()}});
 /* === Dans le panneau : ne garder que la discussion, le champ et le lien vers Marie === */
 document.querySelectorAll('#chat-panel p').forEach(function(p){if(p.querySelector('a[href*="assistance"]'))p.remove()});
})();
// (20-12) Le bouton cadeau dans la navigation de toutes les pages :
// « J'offre une loutre ! » à côté de « Adopte une loutre ! », en rose complémentaire.
(function(){
 if(location.pathname.indexOf('/abonnements/')<0)return;
 document.querySelectorAll('.nav-actions').forEach(function(actions){
  var adopt=actions.querySelector('.nav-adopt');
  if(!adopt||actions.querySelector('.nav-offre'))return;
  var offre=document.createElement('a');
  offre.className='button nav-adopt nav-offre';
  var sonde=document.querySelector('.nav-panel a');
  var m=sonde&&sonde.getAttribute('href').match(/^((?:\.\.\/)+)/);
  var pref=m?m[1]:'';
  offre.href=pref+'offrir/';
  if(location.pathname.indexOf('/offrir/')>-1){adopt.setAttribute('href',pref+'abonnements/');}
  offre.textContent='Offrir NAOM';
  offre.style.background='#C24A72';
  offre.style.marginLeft='6px';
  adopt.parentNode.insertBefore(offre,adopt.nextSibling);
 });
})();
// (20-12) Le bandeau tournant du test gratuit + la grande phrase allégée, sur toutes les pages.
(function(){
 // 1) alléger la grande phrase du bandeau d'accroche
 var cible=null;
 document.querySelectorAll('p,h1,h2,h3,span,div').forEach(function(e){
  if(!cible&&e.children.length===0&&/subir la charge/i.test(e.textContent))cible=e;
 });
 if(cible){cible.textContent='Arrêter avec la charge mentale et l\u2019oppression organisationnelle, une vie plus douce et plus légère.';}
 // 2) le bandeau du test gratuit : doux, statique, cadeau cliquable, pop-up aux flous progressifs
 var main=document.querySelector('#contenu');
 if(main&&!document.getElementById('naom-bandeau')){
  var sondeB=document.querySelector('.nav-panel a');
  var mB=sondeB&&sondeB.getAttribute('href').match(/^((?:\.\.\/)+)/);
  var prefB=mB?mB[1]:'';
  var st=document.createElement('style');
  st.textContent='#naom-bandeau{background:#EAF2E6;border-bottom:1px solid #CDE3CB;padding:12px 0;cursor:pointer;overflow:hidden;white-space:nowrap}'
  +'#naom-bandeau .piste{display:inline-block;animation:naom-coule 60s linear infinite;will-change:transform}'
  +'#naom-bandeau:hover .piste{animation-play-state:paused}'
  +'@keyframes naom-coule{to{transform:translateX(-50%)}}'
  +'@media (prefers-reduced-motion:reduce){#naom-bandeau .piste{animation:none}}'
  +'#naom-bandeau img{height:30px;vertical-align:-8px;margin-right:8px;transition:transform .2s}'
  +'#naom-bandeau:hover img{transform:rotate(-6deg) scale(1.08)}'
  +'#naom-bandeau b{font-size:16px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#5B7B5A}'
  +'#naom-cadeau-fond{position:fixed;inset:0;background:rgba(73,59,52,.45);z-index:90;display:flex;align-items:center;justify-content:center;padding:1rem;opacity:0;transition:opacity .35s ease}'
  +'#naom-cadeau-fond.visible{opacity:1}'
  +'#naom-cadeau-carte{position:relative;background:#FDF6EC;border:1px solid #F2E1D2;border-radius:22px;padding:42px 42px 34px;max-width:680px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25)}'
  +'#naom-cadeau-carte .offrir{position:absolute;top:12px;right:14px;border:none;background:none;font-size:20px;color:#6B675F;cursor:pointer;line-height:1}'
  +'#naom-cadeau-carte .scene{position:relative;height:420px;margin:0 auto 10px}'
  +'#naom-cadeau-carte .scene img{position:absolute;bottom:0;left:50%;margin-left:-190px;width:380px;height:auto;opacity:0;filter:blur(12px);transition:opacity .6s ease,filter .6s ease}'
  +'#naom-cadeau-carte.etape1 .ferme,#naom-cadeau-carte.etape2 .ouvert,#naom-cadeau-carte.etape3 .loutre{opacity:1;filter:blur(0)}'
  +'#naom-cadeau-carte .texte,#naom-cadeau-carte .bouton{opacity:0;filter:blur(8px);transform:translateY(8px);transition:opacity .55s ease,filter .55s ease,transform .55s ease}'
  +'#naom-cadeau-carte.etape3 .texte,#naom-cadeau-carte.etape3 .bouton{opacity:1;filter:blur(0);transform:none}'
  +'#naom-cadeau-carte .texte{font-size:19px;color:#4A3B28;line-height:1.6;margin:0 0 20px;font-family:Georgia,serif}'
  +'#naom-cadeau-carte .bouton{display:inline-block;text-decoration:none;padding:15px 38px;font-weight:700;background:#C24A72;color:#fff;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,.12);font-size:17px}';
  var b=document.createElement('div');b.id='naom-bandeau';
  var msgB='<img alt="Cadeau NAOM" src="'+prefB+'assets/cadeau.png"/>Teste NAOM gratuitement : 10 \u00E9changes offerts \u00B7 quiz et parcours offerts \u00B7 sans achat \uD83C\uDF3F';
  b.innerHTML='<b><span class="piste">'+msgB+'\u00A0\u00A0\u00B7\u00A0\u00A0'+msgB+'\u00A0\u00A0\u00B7\u00A0\u00A0</span></b>';
  main.insertBefore(b,main.firstChild);
  var f=document.createElement('div');f.id='naom-cadeau-fond';f.hidden=true;
  f.innerHTML='<div id="naom-cadeau-carte"><button class="offrir" aria-label="Fermer">\u2715</button><div class="scene"><img class="ferme" alt="Cadeau ferm\u00E9" src="'+prefB+'assets/cadeau.png"/><img class="ouvert" alt="Cadeau qui s\u2019ouvre" src="'+prefB+'assets/cadeau-ouvre.png"/><img class="loutre" alt="NAOM sort du cadeau !" src="'+prefB+'assets/cadeau-naom.png"/></div><p class="texte">Un cadeau pour toi \uD83E\uDDA6 : <b>10 \u00E9changes offerts</b> pour tester NAOM, ton quiz et un parcours offerts, sans rien acheter.</p><a class="bouton" href="https://naom.app/">J\u2019acc\u00E8de \u00E0 mon quiz maintenant</a></div>';
  document.body.appendChild(f);
  document.head.appendChild(st);
  var carte=document.getElementById('naom-cadeau-carte');
  var ouvrir=function(){
   f.hidden=false;requestAnimationFrame(function(){f.classList.add('visible')});
   carte.classList.remove('etape1','etape2','etape3');
   requestAnimationFrame(function(){carte.classList.add('etape1')});
   setTimeout(function(){carte.classList.remove('etape1');carte.classList.add('etape2')},1000);
   setTimeout(function(){carte.classList.remove('etape2');carte.classList.add('etape3')},2100);
  };
  var fermer=function(){f.classList.remove('visible');setTimeout(function(){f.hidden=true},380)};
  b.addEventListener('click',ouvrir);
  carte.querySelector('.offrir').addEventListener('click',fermer);
  f.addEventListener('click',function(e){if(e.target===f)fermer()});
 }
})();

// (21-12) Élagage du haut de page : sons/animations retirés, pilule « Thème » en bas à gauche,
// sous-menu « Et nous ? » aligné à gauche, « Mon espace » un poil plus appuyé.
(function(){
 var st=document.createElement('style');
 st.textContent='#sound,#motion{display:none!important}'
  +'#theme{position:absolute!important;width:1px;height:1px;opacity:0;pointer-events:none}'
  +'#naom-theme{position:fixed;left:14px;bottom:14px;z-index:80;font-family:inherit}'
  +'#naom-theme .pilule{display:inline-flex;align-items:center;gap:6px;background:#EAF2E6;border:1px solid #9bb9ae;border-radius:100px;padding:7px 15px;box-shadow:0 2px 8px rgba(0,0,0,.14);cursor:pointer;font-size:.8rem;font-weight:700;color:#3f5c52}'
  +'#naom-theme .pilule::after{content:"\\25BE";font-size:.6rem;color:#5d7872}'
  +'#naom-theme .menu{display:none;position:absolute;bottom:calc(100% + 8px);left:0;background:#fff;border:1px solid #9bb9ae;border-radius:12px;padding:6px;box-shadow:0 8px 24px rgba(0,0,0,.16);min-width:120px}'
  +'#naom-theme.ouvert .menu{display:block}'
  +'#naom-theme .menu button{display:block;width:100%;text-align:left;border:none;background:none;padding:8px 12px;border-radius:8px;font-size:.8rem;color:#3f5c52;cursor:pointer;font-weight:600}'
  +'#naom-theme .menu button:hover,#naom-theme .menu button:focus-visible{background:#EAF2E6}'
  +'.nav-family:last-child .nav-panel{left:0;right:auto}'
  +'.nav-actions .login{background:#cfe3cc;color:#3f5c52;border-color:#7a9b8d;font-weight:600}';
 var t=document.querySelector('#theme');
 if(t){
  var w=document.createElement('div');w.id='naom-theme';
  var pil=document.createElement('button');pil.className='pilule';pil.type='button';pil.textContent='Th\u00E8me';
  var men=document.createElement('div');men.className='menu';
  var opts=[['enchante','Cute'],['epure','N\u00E9nuphar'],['nocturne','Nuit']];
  opts.forEach(function(o){
   var bt=document.createElement('button');bt.type='button';bt.textContent=o[1];
   bt.addEventListener('click',function(){
    t.value=o[0];t.dispatchEvent(new Event('change'));
    var bb=document.querySelector('#theme-bubble');
    if(bb){
     var ph={enchante:'Ha voilà quelqu\u2019un qui a du goût ! Moi aussi je me trouve agréable à regarder !',epure:'On joue à cache cache loutre !',nocturne:'Il va faire tout nooiiir ! On ne voit plus une loutre !'};
     bb.textContent=ph[o[0]]||'';bb.hidden=false;
     var r=w.getBoundingClientRect();var bw=Math.min(360,innerWidth-24);
     bb.style.left=Math.max(12,Math.min(innerWidth-bw-12,r.left))+'px';bb.style.right='auto';
     bb.style.top='auto';bb.style.bottom=(innerHeight-r.top+12)+'px';
     clearTimeout(w._ph);w._ph=setTimeout(function(){bb.hidden=true;bb.textContent=''},7000);
    }
    w.classList.remove('ouvert');
   });
   men.appendChild(bt);
  });
  pil.addEventListener('click',function(){w.classList.toggle('ouvert')});
  document.addEventListener('click',function(e){if(!w.contains(e.target))w.classList.remove('ouvert')});
  w.appendChild(pil);w.appendChild(men);
  document.body.appendChild(w);
  t.parentNode&&t.parentNode.removeChild(t);
  document.body.appendChild(t);
  document.head.appendChild(st);
 }
})();
// (21-12) Ceinture de sécurité pour le survol TRAVAIL : si l'image est chargée,
// on force le drapeau "prête" que la page attend (cas de cache navigateur récalcitrant).
(function(){
 var b=document.querySelector('#life-scene .life-domain[data-life-domain="travail"]');
 var i=b&&b.querySelector('.life-live');
 if(!b||!i)return;
 var marquer=function(){
  if(i.complete&&i.naturalWidth>1){
   i.dataset.lifeReady='true';
   try{i.dispatchEvent(new Event('life-image-ready'))}catch(e){}
  }
 };
 if(i.complete)marquer();else i.addEventListener('load',marquer);
 b.addEventListener('pointerenter',marquer);
})();
/* === La lettre de NAOM : le formulaire du pied de page, sur toutes les pages.
   L'adresse de lettre.js suit celle de shared.js (pages en sous-dossiers). === */
(function(){var m=document.querySelector('script[src*="shared.js"]');if(!m)return;var s=document.createElement('script');s.src=m.src.replace('shared.js','lettre.js');s.async=true;(document.body||document.documentElement).appendChild(s);})();
