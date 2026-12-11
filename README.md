# Journal

Ton carnet intime du matin et du soir : humeurs en couleurs, écriture manuscrite, surligneur et stickers, calendrier, verset du jour, et un compagnon IA (Gemini) qui t'écoute et écrit ton bilan.
App web installable (PWA) qui fonctionne hors ligne. Avec un compte, tes pages et tes conversations sont enregistrées et retrouvées sur tous tes appareils.

## Contenu du dossier

- `index.html` : toute l'application
- `manifest.webmanifest`, `icons/`, `favicon.svg` : installation et logo
- `sw.js` : service worker (hors ligne)
- `fonts/` : polices hébergées avec l'app

## Déployer

**GitHub Pages**
1. Sur github.com, crée un dépôt public (par exemple `journal`).
2. **Add file → Upload files** : glisse tout le contenu du dossier (`index.html` doit être à la racine), puis **Commit changes**.
3. **Settings → Pages** : Deploy from a branch, branche `main`, dossier `/ (root)`, **Save**.
4. Ton app est sur `https://TON-PSEUDO.github.io/journal/`.

**Vercel** : glisse le dossier ou connecte le dépôt, sans aucun réglage.

## Compte et synchronisation (Supabase)

- L'adresse du projet et la clé publique `sb_publishable_…` sont dans le code. Cette clé est faite pour être publique : la sécurité vient des règles RLS des tables `journal_entries` et `journal_settings`. Ne mets jamais la clé `service_role` dans l'app.
- Pour que les e-mails de confirmation ramènent dans l'app : Supabase → Authentication → URL Configuration → Redirect URLs, ajoute l'adresse de ton site suivie de `/**` (par exemple `https://journal-beta-livid.vercel.app/**`).
- Sont enregistrés : pages, décorations, conversations avec le compagnon, notes de bilan, police, prénom. La clé Gemini ne l'est jamais.
- Le mot de passe est demandé à chaque ouverture (désactivable dans Réglages). Il est vérifié localement, donc l'app s'ouvre aussi hors ligne.
- Hors ligne, les pages sont gardées sur l'appareil et envoyées dès le retour du réseau.

## Compagnon IA

1. Crée une clé gratuite sur https://aistudio.google.com/apikey
2. Réglages → Compagnon IA : colle la clé, touche **Tester**. Si le modèle par défaut est refusé, touche **Détecter les modèles**.
3. La clé reste dans le navigateur de chaque appareil. Quand tu discutes, le texte de la page et de la conversation est envoyé à Google.

## Installer sur le téléphone

- **Android (Chrome)** : menu ⋮ → Installer l'application, ou Réglages → Installer l'app.
- **iPhone (Safari)** : bouton Partager → Sur l'écran d'accueil.

## Mettre à jour

Remplace les fichiers dans le dépôt. Le service worker change de version tout seul : ferme et rouvre l'app une fois pour recevoir la nouveauté.

## Sauvegarde

Réglages → Sauvegarde copie tes pages et conversations dans un texte à garder ailleurs.
