# Plantania sur l'App Store et Google Play

Plantania est déjà une application installable (PWA) : manifeste avec raccourcis et captures d'écran, mode hors connexion, icônes. Il reste deux façons de la publier dans les stores.

## Ce que le site prépare déjà
- **Suppression du compte dans l'application.** Apple et Google l'exigent. Le bouton « Supprimer mon compte » se trouve dans « Mon compte ».
  - Pour l'activer, exécutez une fois `supabase/delete_my_account.sql` dans Supabase → SQL Editor.
  - Sans cette fonction, le site propose la demande par e-mail.
- **Politique de confidentialité :** `https://arthurtanguy-cell.github.io/Planta-.ia/#confidentialite` (à donner aux stores).
- **Raccourcis de l'icône :** Biodiversité, Mon sol, Reconnaître une plante (`#bio`, `#sol`, `#ident`).
- **Photos :** les boutons photo ouvrent l'appareil photo ou la photothèque. Le site demande l'accord avant tout envoi d'une photo.
- **Mode application :** dans une application Capacitor, le site masque « Installer l'application ».

## Option A (la plus simple) : PWABuilder, sans programmer
1. Allez sur pwabuilder.com et entrez `https://arthurtanguy-cell.github.io/Planta-.ia/`.
2. **Android :** « Package for stores » → Android. Vous obtenez une application (Trusted Web Activity) qui ouvre le site en plein écran.
   - Identifiant conseillé : `be.plantania.app`.
   - Gardez précieusement la clé de signature fournie.
   - Pour enlever la barre d'adresse, il faut publier `assetlinks.json` (modèle dans ce dossier, avec l'empreinte SHA-256 de la clé) à la racine du domaine : `https://VOTRE-DOMAINE/.well-known/assetlinks.json`.
   - Sur `github.io/Planta-.ia/`, ce n'est possible qu'avec un dépôt `arthurtanguy-cell.github.io` ou, plus simple, un nom de domaine à vous (par exemple plantania.be) relié à GitHub Pages.
3. **iOS :** « Package for stores » → iOS. Vous obtenez un projet Xcode.
   - Il faut un Mac, ou un service de compilation en ligne, et un compte Apple Developer (payant, annuel).
4. **Comptes :** Google Play Console (frais d'inscription unique) et Apple Developer Program (abonnement annuel).
5. **Fiches des stores :** nom, description, captures (`icons/m1.png`, `icons/w1.png` ou nouvelles captures), politique de confidentialité, catégorie « Maison et jardin » ou « Style de vie », questionnaire sur les données collectées. Données concernées :
   - adresse e-mail du compte ;
   - projets sauvegardés ;
   - photos envoyées à Pl@ntNet ou à l'IA, non conservées ;
   - journal d'usage, seulement avec accord.

Avec cette option, l'application charge le vrai site : les clés Pl@ntNet et Google Maps, le relais IA et les comptes marchent sans réglage de plus.

## Option B : Capacitor (site embarqué dans l'application)
Utile plus tard pour des fonctions natives (notifications, appareil photo natif, fichiers).
```
cd app
npm install
npm run sync      # copie le site dans app/www puis met à jour les projets natifs
npx cap add android && npx cap add ios   # la première fois seulement
npm run android   # ouvre Android Studio
npm run ios       # ouvre Xcode (Mac)
```
L'application tourne alors depuis `https://localhost` (Android) et `capacitor://localhost` (iOS). Il faut donc :
- ajouter ces deux adresses à `ALLOWED_ORIGIN` du relais Cloudflare (le relais les accepte depuis la v74) ;
- autoriser ces origines pour la clé Pl@ntNet et la clé Google Maps, ou passer par le relais ;
- ajouter l'adresse de retour de l'application dans Supabase → URL Configuration, pour les liens de confirmation.

Apple refuse les applications qui ne sont qu'un site emballé sans valeur ajoutée (règle 4.2). Les fonctions hors connexion, l'appareil photo et l'identification de plantes aident ; ajoutez de préférence au moins une fonction native avant de soumettre.
