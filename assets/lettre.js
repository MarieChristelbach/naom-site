/* assets/lettre.js — « La lettre de NAOM » : le formulaire du pied de page,
   posé sur toutes les pages sans toucher à leur HTML (chargé par shared.js).
   Conserve aussi le « ref » d'un partenaire : si un visiteur arrive par un lien
   partenaire (?ref=x), l'origine est mémorisée 90 jours et voyage avec
   l'inscription à la lettre — et, plus tard, jusqu'au paiement (commissions). */
(function () {
  /* ——— 1. La mémoire du partenaire (attribution, 90 jours) ——— */
  try {
    var refUrl = new URLSearchParams(window.location.search).get('ref') || '';
    if (/^[a-z0-9_-]{1,32}$/.test(refUrl)) {
      localStorage.setItem('naom-ref', JSON.stringify({ ref: refUrl, date: new Date().toISOString() }));
    }
    var memoire = null;
    try { memoire = JSON.parse(localStorage.getItem('naom-ref') || 'null'); } catch (e) { memoire = null; }
    var ref = '';
    if (memoire && memoire.ref && /^[a-z0-9_-]{1,32}$/.test(memoire.ref)) {
      var age = (Date.now() - new Date(memoire.date).getTime()) / 86400000;
      if (age <= 90) ref = memoire.ref;
      else localStorage.removeItem('naom-ref');
    }
  } catch (e) { var ref = ''; }

  /* ——— 2. Le style, discret comme le pied de page ——— */
  var css = document.createElement('style');
  css.textContent = [
    '.lettre-bloc form{margin:8px 0 0;display:flex;flex-direction:column;gap:8px}',
    '.lettre-bloc input[type=email]{width:100%;box-sizing:border-box}',
    '.lettre-bloc .lettre-consent{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;line-height:1.45;margin:0}',
    '.lettre-bloc .lettre-consent input[type=checkbox]{flex:none;width:15px;height:15px;margin:2px 0 0}',
    '.lettre-bloc button{align-self:flex-start}',
    '.lettre-bloc .lettre-resultat{font-size:13px;margin:0}',
    '.lettre-bloc .lettre-resultat.ok{color:#b7e4c7}',
    '.lettre-bloc .lettre-resultat.ko{color:#ffd9a8}',
    '.lettre-bloc .lettre-resultat:empty{display:none}'
  ].join('');
  document.head.appendChild(css);

  /* ——— 3. Le formulaire, greffé dans le pied de chaque page ——— */
  var pied = document.querySelector('footer');
  if (!pied) return;
  var bloc = document.createElement('div');
  bloc.className = 'lettre-bloc';
  bloc.innerHTML =
    '<strong>La lettre de NAOM</strong>' +
    '<p>Une fois par mois : des nouvelles douces, une idée pour respirer, et le premier regard sur les nouveautés.</p>' +
    '<form id="lettre-form" novalidate>' +
    '<label class="visually-hidden" for="lettre-email">Ton adresse email</label>' +
    '<input type="email" id="lettre-email" name="email" autocomplete="email" maxlength="254" placeholder="Ton adresse email" required>' +
    '<label class="lettre-consent"><input type="checkbox" id="lettre-consent" required>J\u2019accepte de recevoir la lettre de NAOM. D\u00e9sinscription en un clic, \u00e0 tout moment.</label>' +
    '<button type="submit">S\u2019inscrire</button>' +
    '<p class="lettre-resultat" id="lettre-resultat" role="status" aria-live="polite"></p>' +
    '</form>';
  pied.insertBefore(bloc, pied.querySelector('small') || null);

  var form = bloc.querySelector('#lettre-form');
  var resultat = bloc.querySelector('#lettre-resultat');
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var email = (bloc.querySelector('#lettre-email').value || '').trim();
    var consentement = bloc.querySelector('#lettre-consent').checked;
    resultat.className = 'lettre-resultat';
    resultat.textContent = '';
    if (!email || email.indexOf('@') < 0) {
      resultat.className = 'lettre-resultat ko';
      resultat.textContent = 'Une petite adresse email, et c\u2019est parti \ud83e\udda6';
      return;
    }
    if (!consentement) {
      resultat.className = 'lettre-resultat ko';
      resultat.textContent = 'Il faut cocher la petite case : c\u2019est elle qui dit \u00ab oui, j\u2019accepte \u00bb.';
      return;
    }
    resultat.textContent = 'Un petit instant\u2026';
    try {
      var r = await fetch('/api/lettre', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, consentement: true, ref: ref })
      });
      if (r.ok) {
        form.style.display = 'none';
        resultat.className = 'lettre-resultat ok';
        resultat.textContent = 'Merci ! Tu es bien inscrit\u00b7e \u00e0 la lettre de NAOM. \u00c0 tr\u00e8s vite \ud83e\udda6';
      } else {
        resultat.className = 'lettre-resultat ko';
        resultat.textContent = 'Oups, l\u2019inscription n\u2019est pas pass\u00e9e. R\u00e9essaie dans un instant, ou \u00e9cris \u00e0 contact@naom.app.';
      }
    } catch (e) {
      resultat.className = 'lettre-resultat ko';
      resultat.textContent = 'Oups, l\u2019inscription n\u2019est pas pass\u00e9e. R\u00e9essaie dans un instant, ou \u00e9cris \u00e0 contact@naom.app.';
    }
  });
})();
/* ——— 4. Les formulaires déjà posés dans les pages (marqués data-lettre),
   comme la section « Gardons le fil » de l'accueil : même logique douce,
   avec les préférences si le formulaire en propose (name="pref"). ——— */
(function () {
  var formes = document.querySelectorAll('form[data-lettre]');
  if (!formes.length) return;
  var css = document.createElement('style');
  css.textContent = [
    '.lettre-form{margin:16px 0 8px;display:flex;flex-direction:column;gap:8px;max-width:420px}',
    '.lettre-form .lettre-consent{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.45;margin:0}',
    '.lettre-form .lettre-consent input[type=checkbox]{flex:none;width:15px;height:15px;margin:2px 0 0}',
    '.lettre-form .lettre-resultat{font-size:13.5px;margin:0}',
    '.lettre-form .lettre-resultat.ok{color:#2d6a4f}',
    '.lettre-form .lettre-resultat.ko{color:#9c3d3d}',
    '.lettre-form .lettre-resultat:empty{display:none}'
  ].join('');
  document.head.appendChild(css);
  var ref = '';
  try {
    var memoire = null;
    try { memoire = JSON.parse(localStorage.getItem('naom-ref') || 'null'); } catch (e) { memoire = null; }
    if (memoire && memoire.ref && /^[a-z0-9_-]{1,32}$/.test(memoire.ref)) {
      var age = (Date.now() - new Date(memoire.date).getTime()) / 86400000;
      if (age <= 90) ref = memoire.ref;
    }
  } catch (e) { ref = ''; }
  formes.forEach(function (form) {
    var resultat = form.querySelector('.lettre-resultat');
    if (!resultat) return;
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var email = (form.querySelector('input[type=email]') || {}).value || '';
      email = email.trim();
      var consentement = form.querySelector('input[type=checkbox][required]');
      var prefs = [];
      form.querySelectorAll('input[name=pref]:checked').forEach(function (c) {
        if (['articles', 'monthly', 'news'].indexOf(c.value) >= 0) prefs.push(c.value);
      });
      resultat.className = 'lettre-resultat';
      resultat.textContent = '';
      if (!email || email.indexOf('@') < 0) {
        resultat.className = 'lettre-resultat ko';
        resultat.textContent = 'Une petite adresse e-mail, et c\u2019est parti \ud83e\udda6';
        return;
      }
      if (consentement && !consentement.checked) {
        resultat.className = 'lettre-resultat ko';
        resultat.textContent = 'Il faut cocher la petite case : c\u2019est elle qui dit \u00ab oui, j\u2019accepte \u00bb.';
        return;
      }
      resultat.textContent = 'Un petit instant\u2026';
      try {
        var r = await fetch('/api/lettre', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email, consentement: true, ref: ref, prefs: prefs })
        });
        if (r.ok) {
          form.style.display = 'none';
          resultat.className = 'lettre-resultat ok';
          resultat.textContent = 'Merci ! Tu es bien inscrit\u00b7e \u00e0 la lettre de NAOM. \u00c0 tr\u00e8s vite \ud83e\udda6';
        } else {
          resultat.className = 'lettre-resultat ko';
          resultat.textContent = 'Oups, l\u2019inscription n\u2019est pas pass\u00e9e. R\u00e9essaie dans un instant, ou \u00e9cris \u00e0 contact@naom.app.';
        }
      } catch (e) {
        resultat.className = 'lettre-resultat ko';
        resultat.textContent = 'Oups, l\u2019inscription n\u2019est pas pass\u00e9e. R\u00e9essaie dans un instant, ou \u00e9cris \u00e0 contact@naom.app.';
      }
    });
  });
})();
