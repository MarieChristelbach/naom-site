// api/lettre.js — l'inscription à « La lettre de NAOM » (Vercel serverless).
// La clé Brevo et l'identifiant de liste vivent dans les variables
// d'environnement du projet Vercel (BREVO_API_KEY, BREVO_LISTE_LETTRE),
// jamais dans le navigateur. Le consentement est explicite (case cochée),
// exigé côté serveur comme côté client : sans lui, rien n'est envoyé.
// Le « ref » d'un partenaire, s'il existe, voyage avec l'inscription :
// chaque contact garde la trace de qui l'a amené (commissions, affiliation).

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ erreur: 'methode' }); return; }

  let email = '', consentement = false, ref = '';
  try {
    email = String((req.body && req.body.email) || '').trim().toLowerCase();
    consentement = !!(req.body && req.body.consentement === true);
    ref = String((req.body && req.body.ref) || '').trim();
  } catch { /* champs absents : refus propre plus bas */ }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email) || email.length > 254) {
    res.status(400).json({ erreur: 'email' }); return;
  }
  if (!consentement) { res.status(400).json({ erreur: 'consentement' }); return; }
  if (ref && !/^[a-z0-9_-]{1,32}$/.test(ref)) ref = '';

  const cle = process.env.BREVO_API_KEY || '';
  const liste = parseInt(process.env.BREVO_LISTE_LETTRE || '', 10);
  if (!cle || !liste) { res.status(503).json({ erreur: 'configuration' }); return; }

  const base = { email, updateEnabled: true, listIds: [liste] };
  // Le ref part comme attribut « REF » du contact (créé dans Brevo : Contacts >
  // Attributs). S'il n'existe pas encore, on retente sans : l'inscription
  // ne doit jamais échouer pour ça.
  const corps = ref ? { ...base, attributes: { REF: ref, DATE_REF: new Date().toISOString().slice(0, 10) } } : base;
  try {
    let r = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': cle, 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(corps),
    });
    if ((r.status === 400 || r.status === 404) && corps.attributes) {
      r = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: { 'api-key': cle, 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(base),
      });
    }
    // 204 : créé. 204/200 : inscrit ou déjà connu (updateEnabled le met à jour).
    if (r.status === 204 || r.ok) { res.status(200).json({ ok: true }); return; }
    res.status(502).json({ erreur: 'brevo' }); return;
  } catch { res.status(502).json({ erreur: 'reseau' }); return; }
}
