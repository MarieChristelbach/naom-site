(()=>{const counts={adulte:1,ado:0,etudiant:0,enfant:0};const total=document.querySelector('#profile-total');if(!total)return;const labels={adulte:'adulte',ado:'adolescent',etudiant:'étudiant',enfant:'enfant'};
const tiers={mensuel:[{upTo:1,unit:9.90},{upTo:3,unit:8.00},{upTo:6,unit:6.00},{upTo:Infinity,unit:5.00}],semestriel:[{upTo:1,unit:49.90},{upTo:3,unit:39.90},{upTo:6,unit:29.90},{upTo:Infinity,unit:24.90}],annuel:[{upTo:1,unit:99.90},{upTo:3,unit:79.90},{upTo:6,unit:59.90},{upTo:Infinity,unit:49.90}]};
const months={mensuel:1,semestriel:6,annuel:12};
const periodLabel={mensuel:'par mois',semestriel:'facturé tous les six mois',annuel:'facturé par an'};
const perks={mensuel:'Le premier parcours signature est offert à chacun, avant même toute inscription.',semestriel:'Trois parcours signature offerts pendant l’engagement, en plus du premier offert à tous.',annuel:'Un parcours signature offert chaque mois : douze parcours par an, en plus du premier offert à tous.'};
const eur=n=>n.toLocaleString('fr-BE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
function priceFor(plan,n){let sum=0,prev=0;for(const t of tiers[plan]){const take=Math.max(0,Math.min(n-prev,t.upTo-prev));sum+=take*t.unit;prev=t.upTo;if(t.upTo===Infinity)break}return sum}
function fmt(n){return n.toLocaleString('fr-BE',{minimumFractionDigits:2,maximumFractionDigits:2})}
function render(){const n=Object.values(counts).reduce((a,b)=>a+b,0);total.textContent=n;document.querySelector('#profile-summary').textContent=Object.entries(counts).filter(([k,v])=>v).map(([k,v])=>`${v} ${labels[k]}${v>1?'s':''}`).join(' · ')||'Aucun profil sélectionné';for(const k in counts){document.querySelector('#count-'+k).value=counts[k];document.querySelector(`[data-counter="${k}"][data-step="-1"]`).disabled=counts[k]===0}
const plan=document.querySelector('[name=engagement]:checked').value;const sum=priceFor(plan,n);const m=months[plan];const perMonth=sum/m;
document.querySelector('#price-total').textContent=n?`${eur(sum)} ${periodLabel[plan]}`:'';
document.querySelector('#price-month').textContent=(n&&plan!=='mensuel')?`soit ${eur(perMonth)} par mois en moyenne`:'';
document.querySelector('#plan-perk').textContent=perks[plan];
document.querySelector('#price-grid').textContent=n?`${n} profil${n>1?'s':''} · ${eur(sum)} ${periodLabel[plan]}`:'Ajoute au moins un profil pour voir le tarif.'}document.querySelectorAll('[data-counter]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.counter;counts[k]=Math.max(0,counts[k]+Number(b.dataset.step));render()}));document.querySelectorAll('[name=engagement]').forEach(r=>r.addEventListener('change',render));render()})();
