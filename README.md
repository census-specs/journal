# Journal

Ton carnet intime du matin et du soir : humeurs en couleurs, écriture manuscrite, surligneur et stickers, calendrier, et un compagnon IA (Gemini) qui t'écoute et écrit ton bilan.
App web installable (PWA), qui fonctionne hors ligne. Tes pages restent sur ton appareil.

## Contenu du dossier

- `index.html` : toute l'application
- `manifest.webmanifest`, `icons/`, `favicon.svg` : installation et logo
- `sw.js` : service worker (hors ligne)
- `fonts/` : polices hébergées avec l'app

## Déployer sur GitHub Pages

1. Sur github.com, crée un dépôt (par exemple `journal`), public.
2. Clique sur **Add file → Upload files** et glisse **tout le contenu** du dossier (pas le dossier lui-même : `index.html` doit être à la racine). Pense à inclure `.nojekyll` (fichier caché) : s'il manque, ce n'est pas bloquant.
3. Valide avec **Commit changes**.
4. Va dans **Settings → Pages**. Sous **Build and deployment**, choisis **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
5. Après une à deux minutes, ton app est sur `https://TON-PSEUDO.github.io/journal/`.

Autre option : glisser le dossier sur Vercel ou Netlify, sans aucun réglage.

## Installer sur le téléphone

- **Android (Chrome)** : ouvre l'adresse, puis menu ⋮ → *Installer l'application* (ou le bouton dans Réglages → Installer l'app).
- **iPhone (Safari)** : bouton Partager → *Sur l'écran d'accueil*.

Ouvre l'app une première fois avec du réseau : elle se met en cache, puis marche sans connexion.

## Activer le compagnon IA

1. Crée une clé gratuite sur https://aistudio.google.com/apikey
2. Dans l'app : **Réglages → Compagnon IA**, colle la clé, touche **Tester**.
3. Si le modèle par défaut est refusé, touche **Détecter les modèles** et choisis-en un.

La clé est stockée uniquement dans le navigateur de l'appareil, jamais dans la sauvegarde ni dans le code. Quand tu discutes, le texte de la page et de la conversation est envoyé à Google. Sans clé, tout le reste fonctionne.

## Mettre à jour

Remplace les fichiers dans le dépôt. Le service worker contient un numéro de version : l'app se met à jour toute seule à la visite suivante (ferme et rouvre-la une fois).

## Sauvegarde

Réglages → Sauvegarde : copie tes pages et conversations dans un texte à garder ailleurs. Les données vivent dans le navigateur ; vider les données du site les efface, d'où l'intérêt de sauvegarder de temps en temps.
