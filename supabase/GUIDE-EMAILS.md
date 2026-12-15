# Envoi des e-mails des comptes Plantania (Supabase + Brevo)

**Pourquoi c'est nécessaire.** Le serveur d'envoi fourni par défaut par Supabase n'écrit qu'aux adresses des membres de l'équipe du projet Supabase, et seulement quelques e-mails par heure. Tant qu'un serveur d'envoi propre (SMTP) n'est pas réglé, les visiteurs qui créent un compte ne reçoivent pas l'e-mail de confirmation.

Aucune clé ne doit être écrite dans les fichiers du site ni envoyée dans une conversation. Les clés se collent seulement dans Supabase et dans Cloudflare.

## 1. Brevo (gratuit jusqu'à 300 e-mails par jour)
1. Créez un compte sur brevo.com.
2. Ajoutez l'adresse d'expéditeur : Brevo → Expéditeurs, domaines et IP dédiées → Expéditeurs.
   - Une adresse Gmail ou Yahoo marche, mais les e-mails arrivent plus souvent dans les indésirables.
   - Plantania utilise **contact@plantania.be** : ajoutez plantania.be dans Domaines et faites les vérifications que Brevo indique (code Brevo, DKIM, DMARC). Guide pas à pas : document « Mise en ligne de plantania.be ».
3. Ouvrez Brevo → SMTP et API → onglet **SMTP**.
   - Notez l'**identifiant SMTP** (login).
   - Créez une **clé SMTP**. Ce n'est pas la clé API « xkeysib-… ».

## 2. Supabase : e-mails de confirmation et de mot de passe
1. Supabase → Authentication → **Emails** → SMTP Settings → activez « Enable custom SMTP », puis remplissez :
   - Sender email : contact@plantania.be
   - Sender name : Plantania
   - Host : `smtp-relay.brevo.com`
   - Port : `587`
   - Username : l'identifiant SMTP de Brevo
   - Password : la clé SMTP de Brevo
2. Authentication → Emails → **Templates** : collez le contenu de chaque fichier, en français, néerlandais et anglais selon la langue de l'utilisateur :
   - `emails/confirmation.html` dans « Confirm signup » ;
   - `emails/recovery.html` dans « Reset password » ;
   - `emails/email_change.html` dans « Change email address ».

   Le sujet conseillé de chaque modèle est indiqué en commentaire, en haut de son fichier.
3. Authentication → **URL Configuration** :
   - Site URL : `https://plantania.be/` (seulement une fois le domaine relié au site ; avant : `https://arthurtanguy-cell.github.io/Planta-.ia/`)
   - Redirect URLs : `https://plantania.be/**`, `https://www.plantania.be/**`, et l'ancienne adresse `https://arthurtanguy-cell.github.io/Planta-.ia/` pendant la transition.
4. Authentication → **Rate Limits** : relevez « Emails sent per hour » si besoin, par exemple à 100.
5. Essai : créez un compte avec une adresse qui n'est pas membre de l'équipe Supabase.
   - Le site affiche « Vérifiez vos e-mails », avec un bouton « Renvoyer l'e-mail » au bout de 60 secondes.

## 3. Facultatif : e-mail de bienvenue (relais Cloudflare)
Après la première connexion d'un compte confirmé, le site demande au relais d'envoyer un seul e-mail de bienvenue (FR, NL ou EN). Le relais vérifie lui-même le compte auprès de Supabase, puis note `welcome_sent` dans le profil pour ne jamais l'envoyer deux fois.

Cloudflare → Worker planta--ia → Settings → Variables and Secrets :
- `BREVO_API_KEY` (type **Secret**) : la clé API Brevo « xkeysib-… » (Brevo → SMTP et API → onglet API).
- `MAIL_FROM`, `MAIL_NAME` et `SITE_URL` sont déjà dans `wrangler.toml` (contact@plantania.be, Plantania, adresse du site) : rien à saisir.

Pour vérifier, ouvrez l'adresse du relais dans le navigateur : la ligne « email_bienvenue » doit indiquer « actif (Brevo) ».
Sans ces réglages, rien ne casse : seul l'e-mail de bienvenue n'est pas envoyé.
