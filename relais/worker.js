// Plantania — serveur relais pour l'assistant Claude (Cloudflare Worker, offre gratuite)
// La clé API reste secrète côté serveur : elle n'apparaît jamais dans la page.
//
// Mise en place (environ 10 minutes) :
// 1. Créez un compte gratuit sur dash.cloudflare.com, puis Workers & Pages → Create → Worker.
// 2. Remplacez le code par ce fichier, puis « Deploy ».
// 3. Settings → Variables and Secrets :
//      ANTHROPIC_API_KEY  (type Secret)  = votre clé sk-ant-…
//      ALLOWED_ORIGIN     (type Text)    = l'adresse de votre site, ex. https://votre-pseudo.github.io
//                                           (le chemin /Planta-.ia/ éventuel est ignoré)
//    Pour vérifier : ouvrez l'adresse du Worker dans le navigateur, il affiche son état (sans montrer la clé).
// 4. Dans Plantania : assistant → ⚙ → « Claude via un serveur relais » → collez l'adresse du Worker.
// 5. Dans la console Anthropic, fixez une limite de dépense mensuelle sur la clé.
//
// Rendus réalistes par IA (facultatif, payant) :
// 6. Créez une clé chez OpenAI (platform.openai.com), fixez-y une limite de dépense mensuelle.
// 7. Ajoutez dans Settings → Variables and Secrets :
//      OPENAI_API_KEY  (type Secret)  = votre clé sk-…
//      IMAGE_MODEL     (type Text, facultatif) = le modèle d'édition d'images à utiliser
//                       (par défaut gpt-image-2 : gpt-image-1.5 a été retiré par OpenAI le 1er décembre 2026 ;
//                        vérifiez le nom du modèle actuel dans la documentation OpenAI).
// Sans OPENAI_API_KEY, seule la partie « rendus IA » est désactivée ; le photomontage gratuit fonctionne toujours.
//
// Recherche web (règles d’urbanisme des communes) : outil web_search de l’API Anthropic, facturé en plus des jetons
// (10 $ pour 1 000 recherches au 21/11/2026). Limité à WEB_PER_DAY demandes par jour et par adresse IP.
// Pour la désactiver : mettez WEB_PER_DAY à 0.

const MODELS = ['claude-sonnet-5-5', 'claude-haiku-5-5'];   // modèles autorisés
// Budget IA : prix publics en dollars par million de jetons (platform.claude.com/docs/en/about-claude/pricing, relevés le 15/12/2026)
const PRICE = { 'claude-sonnet-5-5': [2, 10], 'claude-haiku-5-5': [0.10, 0.50] };
const WEB_USD = 0.01;                                        // une recherche web (10 $ pour 1 000)
const MAX_TOKENS = 3000;
const MAX_BODY = 4800000;                                    // octets (trois photos réduites à 1024 px)
const PER_MINUTE = 6;                                        // requêtes par minute et par adresse IP
const IMG_PER_HOUR = 10;                                     // rendus IA par heure et par adresse IP
const MAX_IMG_BODY = 12000000;                               // octets (photo + masque en base64)
const imgHits = new Map();
const hits = new Map();                                      // limite simple, par instance
const WEB_PER_DAY = 20;                                      // recherches web par jour et par adresse IP
const webHits = new Map();

// Contenu autorisé : du texte, et au plus trois photos JPEG/PNG/WebP par message (reconnaissance, idées de projets).
function clean(c) {
  if (!Array.isArray(c)) return String(c).slice(0, 20000);
  let img = 0;
  return c.slice(0, 5).map(bl => {
    if (bl && bl.type === 'image' && img++ < 3 && bl.source && bl.source.type === 'base64'
        && ['image/jpeg', 'image/png', 'image/webp'].includes(bl.source.media_type) && String(bl.source.data).length < 1500000)
      return { type: 'image', source: { type: 'base64', media_type: bl.source.media_type, data: String(bl.source.data) } };
    return { type: 'text', text: String(bl && bl.text || '').slice(0, 20000) };
  });
}

// Rendu réaliste : photo + masque (zone transparente = zone à modifier) + description, transmis à l'API d'images d'OpenAI.
async function imageEdit(req, env, json, ip, now) {
  if (!env.OPENAI_API_KEY) return json({ error: { message: 'Rendus IA non configurés sur ce serveur (OPENAI_API_KEY manquante)' } }, 501);
  const l = (imgHits.get(ip) || []).filter(t => now - t < 3600000);
  if (l.length >= IMG_PER_HOUR) return json({ error: { message: 'Limite de rendus atteinte, réessayez dans une heure' } }, 429);
  l.push(now); imgHits.set(ip, l);
  const raw = await req.text();
  if (raw.length > MAX_IMG_BODY) return json({ error: { message: 'Photo trop lourde' } }, 413);
  let b; try { b = JSON.parse(raw); } catch { return json({ error: { message: 'JSON invalide' } }, 400); }
  if (!b.image || !b.prompt) return json({ error: { message: 'Photo ou description manquante' } }, 400);
  const bin = s => Uint8Array.from(atob(String(s)), c => c.charCodeAt(0));
  const fd = new FormData();
  fd.append('model', env.IMAGE_MODEL || 'gpt-image-2');
  fd.append('prompt', String(b.prompt).slice(0, 3000));
  fd.append('image', new Blob([bin(b.image)], { type: 'image/png' }), 'photo.png');
  if (b.mask) fd.append('mask', new Blob([bin(b.mask)], { type: 'image/png' }), 'mask.png');
  fd.append('n', '1');
  const r = await fetch('https://api.openai.com/v1/images/edits', { method: 'POST', headers: { Authorization: 'Bearer ' + env.OPENAI_API_KEY }, body: fd });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) return json({ error: { message: (j.error && j.error.message) || ('Erreur ' + r.status) } }, r.status);
  const d = j.data && j.data[0];
  return json({ b64: d && d.b64_json || null });
}

// Adresse(s) autorisée(s) : on ne garde que « https://nom.github.io » (sans chemin ni barre finale),
// pour qu’une valeur comme https://nom.github.io/Planta-.ia/ fonctionne aussi. Plusieurs adresses : séparez-les par des virgules.
function origins(v) {
  // capacitor://localhost (application iOS) n’a pas d’« origin » standard : on garde alors schéma + hôte tels quels.
  return String(v || '').split(/[,\s]+/).map(x => { try { const u = new URL(x.trim()); return u.origin !== 'null' ? u.origin : u.protocol + '//' + u.host; } catch { return ''; } }).filter(Boolean);
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const list0 = origins(env.ALLOWED_ORIGIN);
    const ok = list0.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': ok ? origin : (origin || '*'),
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type, x-plantania-token',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'content-type': 'application/json' } });

    // Diagnostic : ouvrir l’adresse du relais dans le navigateur affiche son état (la clé n’est jamais montrée).
    if (req.method === 'GET') return json({
      relais: 'en ligne',
      adresses_autorisees: list0.length ? list0 : 'ALLOWED_ORIGIN manquante',
      adresse_du_site: env.SITE_URL || 'SITE_URL non définie',
      expediteur: env.MAIL_FROM || 'MAIL_FROM non définie',
      cle_anthropic: env.ANTHROPIC_API_KEY ? 'présente' : 'MANQUANTE (ANTHROPIC_API_KEY)',
      cle_openai: env.OPENAI_API_KEY ? 'présente' : 'absente (rendus IA désactivés)',
      avis_utilisateurs: env.BREVO_API_KEY && (env.FEEDBACK_TO || env.MAIL_FROM) ? 'envoyés à ' + (env.FEEDBACK_TO || env.MAIL_FROM) : 'non actif',
      email_bienvenue: env.BREVO_API_KEY ? (env.MAIL_FROM ? 'actif (Brevo)' : 'MAL CONFIGURÉ : MAIL_FROM manquante') : 'absent (BREVO_API_KEY non définie)',
      budget_ia: env.QUOTA ? `${limUser(env)} $ par compte et par mois, ${limTotal(env)} $ pour tout le site` : 'non actif (Durable Object QUOTA absent)',
      comptes: env.REQUIRE_ACCOUNT === '1' ? (env.SUPABASE_URL && env.SUPABASE_KEY ? 'compte connecté exigé' : 'MAL CONFIGURÉ : SUPABASE_URL ou SUPABASE_KEY manquante') : 'non exigé',
      votre_origine: origin || '(aucune : ouverture directe)',
      origine_acceptee: origin ? ok : null
    });

    if (!list0.length) return json({ error: { message: 'Relais mal configuré : ALLOWED_ORIGIN manquante dans Cloudflare' } }, 500);
    if (!ok) return json({ error: { message: 'Origine non autorisée (' + (origin || 'aucune') + ') : mettez ' + (origin || 'l’adresse du site') + ' dans ALLOWED_ORIGIN' } }, 403);
    if (req.method === 'POST' && new URL(req.url).pathname.replace(/\/+$/, '').endsWith('/bienvenue')) return welcome(req, env, json);
    if (req.method === 'POST' && new URL(req.url).pathname.replace(/\/+$/, '').endsWith('/avis')) return feedback(req, env, json);
    if (!env.ANTHROPIC_API_KEY) return json({ error: { message: 'Relais mal configuré : clé ANTHROPIC_API_KEY manquante dans Cloudflare' } }, 500);
    if (req.method !== 'POST') return json({ error: { message: 'Méthode non autorisée' } }, 405);
    let who = null;
    if (env.REQUIRE_ACCOUNT === '1' || req.headers.get('x-plantania-token')) who = await account(req, env);
    if (env.REQUIRE_ACCOUNT === '1' && !who) return json({ error: { message: 'Connectez-vous à votre compte Plantania (gratuit) pour utiliser l’IA.', code: 'compte_requis' } }, 401);
    if (new URL(req.url).pathname.replace(/\/+$/, '').endsWith('/quota')) {
      const used = who ? await qGet(env, 'u:' + who) : 0, lim = limUser(env);
      return json({ actif: !!env.QUOTA, utilise: Math.round(used * 10000) / 10000, limite: lim, part: lim ? Math.min(1, used / lim) : 0, mois: month() });
    }

    try {
      return await handle(req, env, json, cors, who);
    } catch (e) {
      return json({ error: { message: 'Erreur du relais : ' + (e && e.message || e) } }, 502);
    }
  }
};

// Comptes : le site envoie le jeton de connexion Supabase dans l’en-tête x-plantania-token ;
// le relais le fait vérifier par Supabase (résultat gardé 5 minutes) avant toute demande à l’IA.
const seen = new Map();
async function account(req, env) {
  const t = req.headers.get('x-plantania-token') || '';
  if (!t || t.length > 4000 || !env.SUPABASE_URL || !env.SUPABASE_KEY) return null;
  const now = Date.now(), c = seen.get(t);
  if (c && now - c.at < 300000) return c.id;
  try {
    const r = await fetch(env.SUPABASE_URL.replace(/\/$/, '') + '/auth/v1/user', { headers: { apikey: env.SUPABASE_KEY, Authorization: 'Bearer ' + t } });
    if (!r.ok) { seen.delete(t); return null; }
    const u = await r.json();
    if (!u || !u.id) return null;
    if (seen.size > 5000) seen.clear();
    seen.set(t, { id: u.id, at: now });
    return u.id;
  } catch (e) { return null; }
}

async function handle(req, env, json, cors, who) {
    const now = Date.now();
    const ip = req.headers.get('CF-Connecting-IP') || 'x';
    const list = (hits.get(ip) || []).filter(t => now - t < 60000);
    if (list.length >= PER_MINUTE) return json({ error: { message: 'Trop de demandes, réessayez dans une minute' } }, 429);
    list.push(now); hits.set(ip, list);

    if (new URL(req.url).pathname.replace(/\/+$/, '').endsWith('/image')) return imageEdit(req, env, json, ip, now);

    const raw = await req.text();
    if (raw.length > MAX_BODY) return json({ error: { message: 'Demande trop longue' } }, 413);
    let b; try { b = JSON.parse(raw); } catch { return json({ error: { message: 'JSON invalide' } }, 400); }
    if (!Array.isArray(b.messages) || !b.messages.length) return json({ error: { message: 'Messages manquants' } }, 400);

    const body = {
      model: MODELS.includes(b.model) ? b.model : MODELS[0],
      max_tokens: Math.min(+b.max_tokens || 1000, MAX_TOKENS),
      system: typeof b.system === 'string' ? b.system.slice(0, 8000) : undefined,
      messages: b.messages.slice(-12).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: clean(m.content) }))
    };
    if (env.QUOTA) {
      const [u, t] = await Promise.all([who ? qGet(env, 'u:' + who) : 0, qGet(env, 'total')]);
      if (t >= limTotal(env)) return json({ error: { message: 'L’IA du site a atteint son budget du mois. Elle revient le 1er du mois prochain.', code: 'quota_site' } }, 429);
      if (who && u >= limUser(env)) return json({ error: { message: 'Vous avez utilisé tout votre crédit IA gratuit de ce mois. Il se renouvelle le 1er du mois prochain.', code: 'quota' } }, 429);
    }
    const bill = async j => { const c = cost(body.model, j); if (c > 0) await Promise.all([who ? qAdd(env, 'u:' + who, c) : null, qAdd(env, 'total', c)]); };
    const call = () => fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (b.web === true) {
      const wl = (webHits.get(ip) || []).filter(t => now - t < 86400000);
      if (!WEB_PER_DAY || wl.length >= WEB_PER_DAY) return json({ error: { message: 'Limite de recherches web atteinte pour aujourd’hui' } }, 429);
      wl.push(now); webHits.set(ip, wl);
      const C = { BE: 'Europe/Brussels', FR: 'Europe/Paris', NL: 'Europe/Amsterdam', LU: 'Europe/Luxembourg' }, cc = C[String(b.country || '').toUpperCase()] ? String(b.country).toUpperCase() : 'BE';
      const loc = { type: 'approximate', country: cc, timezone: C[cc] };
      if (typeof b.city === 'string' && b.city.trim()) loc.city = b.city.trim().slice(0, 60);
      body.tools = [{ type: 'web_search_20250305', name: 'web_search', max_uses: Math.min(5, Math.max(1, +b.web_uses || 4)), user_location: loc }];
      // Reprise automatique si l’API met le tour en pause (recherches longues).
      let all = [], j = null, status = 200;
      for (let g = 0; g < 3; g++) {
        const r = await call(); status = r.status; j = await r.json().catch(() => ({}));
        if (!r.ok) return json(j, r.status);
        await bill(j);
        all = all.concat(j.content || []);
        if (j.stop_reason !== 'pause_turn') break;
        body.messages = body.messages.concat([{ role: 'assistant', content: j.content }]);
      }
      return json({ ...j, content: all }, status);
    }
    const r = await call(), txt = await r.text();
    if (r.ok) { try { await bill(JSON.parse(txt)); } catch {} }
    return new Response(txt, { status: r.status, headers: { ...cors, 'content-type': 'application/json' } });
}

// E-mail de bienvenue (facultatif) : envoyé une seule fois, au compte connecté lui-même, après confirmation de son adresse.
// Réglages Cloudflare → Variables and Secrets : BREVO_API_KEY (Secret, clé API Brevo « xkeysib-… »),
// MAIL_FROM et MAIL_NAME (adresse d’expéditeur validée dans Brevo, nom) et SITE_URL (lien du bouton) : dans wrangler.toml.
// L’e-mail de confirmation d’inscription, lui, est envoyé par Supabase : il faut y régler le SMTP de Brevo (voir le guide).
const welcomeHits = new Map();
const WELCOME = {
  fr: ['Bienvenue sur Plantania', 'Bienvenue sur Plantania !', 'Votre compte est activé. Vous pouvez maintenant :', ['retrouver vos projets sur tous vos appareils (sauvegarde en ligne) ;', 'utiliser l’IA du site : reconnaissance des plantes, analyse du sol et des milieux en photo, conseils ;', 'télécharger le rapport complet de votre projet.'], 'Ouvrir Plantania', 'Vous recevez cet e-mail une seule fois, parce que vous venez de créer un compte. Pour supprimer votre compte, ouvrez « Mon compte » dans le site.'],
  nl: ['Welkom bij Plantania', 'Welkom bij Plantania!', 'Uw account is geactiveerd. U kunt nu:', ['uw projecten terugvinden op al uw toestellen (online back-up);', 'de AI van de site gebruiken: planten herkennen, bodem en leefgebieden analyseren met een foto, advies;', 'het volledige rapport van uw project downloaden.'], 'Plantania openen', 'U ontvangt deze e-mail één keer, omdat u net een account hebt aangemaakt. Om uw account te verwijderen, opent u « Mijn account » op de site.'],
  de: ['Willkommen bei Plantania', 'Willkommen bei Plantania!', 'Ihr Konto ist aktiviert. Sie können jetzt:', ['Ihre Projekte auf allen Ihren Geräten wiederfinden (Online-Sicherung);', 'die KI der Website nutzen: Pflanzenerkennung, Boden- und Lebensraumanalyse per Foto, Ratschläge;', 'den vollständigen Bericht Ihres Projekts herunterladen.'], 'Plantania öffnen', 'Sie erhalten diese E-Mail nur einmal, weil Sie gerade ein Konto erstellt haben. Um Ihr Konto zu löschen, öffnen Sie „Mein Konto“ auf der Website.'],
  en: ['Welcome to Plantania', 'Welcome to Plantania!', 'Your account is active. You can now:', ['find your projects on all your devices (online backup);', 'use the site’s AI: plant recognition, soil and habitat analysis from photos, advice;', 'download the full report of your project.'], 'Open Plantania', 'You receive this e-mail only once, because you just created an account. To delete your account, open “My account” on the site.']
};
async function welcome(req, env, json) {
  if (!env.BREVO_API_KEY || !env.MAIL_FROM) return json({ ok: false, raison: 'non_configure' }, 501);
  const ip = req.headers.get('CF-Connecting-IP') || 'x', now = Date.now();
  const l = (welcomeHits.get(ip) || []).filter(t => now - t < 3600000);
  if (l.length >= 5) return json({ ok: false, raison: 'limite' }, 429);
  l.push(now); welcomeHits.set(ip, l);
  const t = req.headers.get('x-plantania-token') || '';
  if (!t || t.length > 4000 || !env.SUPABASE_URL || !env.SUPABASE_KEY) return json({ ok: false, raison: 'compte_requis' }, 401);
  const base = env.SUPABASE_URL.replace(/\/$/, '');
  const r = await fetch(base + '/auth/v1/user', { headers: { apikey: env.SUPABASE_KEY, Authorization: 'Bearer ' + t } });
  if (!r.ok) return json({ ok: false, raison: 'compte_requis' }, 401);
  const u = await r.json(), m = (u && u.user_metadata) || {};
  if (!u || !u.email || !(u.email_confirmed_at || u.confirmed_at)) return json({ ok: false, raison: 'non_confirme' }, 409);
  if (m.welcome_sent) return json({ ok: true, deja: true });
  const L = WELCOME[m.lang] || WELCOME.fr, site = env.SITE_URL || ((origins(env.ALLOWED_ORIGIN)[0] || '') + '/Planta-.ia/');
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#2b2a26"><h1 style="color:#3d5a2a;font-size:22px">${esc(L[1])}</h1><p>${esc(L[2])}</p><ul>${L[3].map(x => '<li>' + esc(x) + '</li>').join('')}</ul><p><a href="${esc(site)}" style="display:inline-block;background:#3d5a2a;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none">${esc(L[4])}</a></p><p style="font-size:12px;color:#777">${esc(L[5])}</p></div>`;
  const s = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST', headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ sender: { name: env.MAIL_NAME || 'Plantania', email: env.MAIL_FROM }, to: [{ email: u.email }], subject: L[0], htmlContent: html })
  });
  if (!s.ok) return json({ ok: false, raison: 'envoi', statut: s.status }, 502);
  await fetch(base + '/auth/v1/user', { method: 'PUT', headers: { apikey: env.SUPABASE_KEY, Authorization: 'Bearer ' + t, 'content-type': 'application/json' }, body: JSON.stringify({ data: { welcome_sent: true } }) }).catch(() => {});
  return json({ ok: true });
}

// Avis des utilisateurs (bouton « Donner mon avis ») : envoyés par e-mail via Brevo à FEEDBACK_TO (sinon MAIL_FROM).
const fbHits = new Map();
async function feedback(req, env, json) {
  const to = env.FEEDBACK_TO || env.MAIL_FROM;
  if (!env.BREVO_API_KEY || !to) return json({ ok: false, raison: 'non_configure' }, 501);
  const ip = req.headers.get('CF-Connecting-IP') || 'x', now = Date.now();
  const l = (fbHits.get(ip) || []).filter(t => now - t < 3600000);
  if (l.length >= 5) return json({ ok: false, raison: 'limite' }, 429);
  let b; try { b = await req.json(); } catch { return json({ ok: false, raison: 'format' }, 400); }
  const cut = (x, n) => String(x == null ? '' : x).slice(0, n);
  const note = Math.max(0, Math.min(5, parseInt(b.note, 10) || 0));
  const f = { plu: cut(b.plu, 2000), probleme: cut(b.probleme, 2000), idees: cut(b.idees, 2000), message: cut(b.message, 4000) };
  if (!note && !f.plu.trim() && !f.probleme.trim() && !f.idees.trim()) return json({ ok: false, raison: 'vide' }, 400);
  l.push(now); fbHits.set(ip, l);
  const mail = cut(b.email, 200).trim(), okMail = /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(mail);
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const row = (k, v) => v.trim() ? `<h3 style="margin:16px 0 4px;font-size:15px">${k}</h3><p style="white-space:pre-wrap;margin:0">${esc(v)}</p>` : '';
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;color:#222"><p><b>Note :</b> ${note ? '★'.repeat(note) + '☆'.repeat(5 - note) + ' (' + note + '/5)' : 'non donnée'}</p>${row('Ce qui a plu', f.plu)}${row('Problèmes rencontrés', f.probleme)}${row('Idées', f.idees)}<p style="margin-top:16px"><b>E-mail laissé :</b> ${okMail ? esc(mail) : 'aucun'}</p><p style="font-size:12px;color:#777">Origine : ${esc(req.headers.get('Origin') || '')}</p><hr><pre style="white-space:pre-wrap;font-size:12px;color:#555">${esc(f.message)}</pre></div>`;
  const msg = { sender: { name: env.MAIL_NAME || 'Plantania', email: env.MAIL_FROM || to }, to: [{ email: to }], subject: 'Avis sur Plantania' + (note ? ' (' + note + '/5)' : ''), htmlContent: html };
  if (okMail) msg.replyTo = { email: mail };
  // Captures d'écran jointes (3 au plus, JPEG ou PNG, 2 Mo chacune environ)
  const att = []; let tot = 0;
  for (const im of (Array.isArray(b.images) ? b.images : []).slice(0, 3)) {
    const m = /^data:image\/(jpeg|png);base64,([A-Za-z0-9+/=]+)$/.exec(String(im && im.data || ''));
    if (!m || m[2].length > 2000000 || (tot += m[2].length) > 5800000) continue;
    att.push({ name: 'capture-' + (att.length + 1) + (m[1] === 'png' ? '.png' : '.jpg'), content: m[2] });
  }
  if (att.length) { msg.attachment = att; msg.htmlContent = msg.htmlContent.replace('<hr>', `<p><b>Captures d’écran jointes :</b> ${att.length}</p><hr>`); }
  const s = await fetch('https://api.brevo.com/v3/smtp/email', { method: 'POST', headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(msg) });
  if (!s.ok) return json({ ok: false, raison: 'envoi', statut: s.status }, 502);
  return json({ ok: true });
}

// Budget IA par compte et par mois (Durable Object « Quota », un par compte + un pour le total du site).
// Réglages dans wrangler.toml : QUOTA_USER_USD (par compte et par mois) et QUOTA_TOTAL_USD (tout le site, par mois).
export class Quota {
  constructor(state) { this.st = state.storage; }
  async fetch(req) {
    const q = await req.json().catch(() => ({}));
    const k = 'm:' + String(q.month || ''), v = (await this.st.get(k)) || 0;
    if (q.op === 'add' && +q.usd > 0) { const n = v + (+q.usd); await this.st.put(k, n); return Response.json({ used: n }); }
    return Response.json({ used: v });
  }
}
const month = () => new Date().toISOString().slice(0, 7);
async function qGet(env, id) { if (!env.QUOTA || !id) return 0; try { const o = env.QUOTA.get(env.QUOTA.idFromName(id)); const r = await o.fetch('https://q/', { method: 'POST', body: JSON.stringify({ op: 'get', month: month() }) }); return (await r.json()).used || 0; } catch { return 0; } }
async function qAdd(env, id, usd) { if (!env.QUOTA || !id || !(usd > 0)) return; try { const o = env.QUOTA.get(env.QUOTA.idFromName(id)); await o.fetch('https://q/', { method: 'POST', body: JSON.stringify({ op: 'add', month: month(), usd }) }); } catch {} }
function cost(model, j) {
  const u = (j && j.usage) || {}, p = PRICE[model] || PRICE[MODELS[0]];
  const inp = (u.input_tokens || 0) + 1.25 * (u.cache_creation_input_tokens || 0) + 0.1 * (u.cache_read_input_tokens || 0);
  const web = (u.server_tool_use && u.server_tool_use.web_search_requests) || 0;
  return (inp * p[0] + (u.output_tokens || 0) * p[1]) / 1e6 + web * WEB_USD;
}
const limUser = env => Math.max(0, parseFloat(env.QUOTA_USER_USD || '0.25'));
const limTotal = env => Math.max(0, parseFloat(env.QUOTA_TOTAL_USD || '20'));
