# QG d'Alter

Une application web qui donne à chacun son directeur de cabinet, **Alter**, et une équipe de **18 experts** : stratégie, finance, commerce, organisation, droit, tech, design et prise de recul. On y classe ses projets par domaine, on tient un journal des décisions, et on parle avec Alter à l'écrit ou à la voix.

L'application est **vierge** : chaque personne qui l'ouvre repart de zéro, avec ses propres projets, son journal et sa conversation, mais la même équipe.

## Utiliser l'application

1. Ouvre le lien de l'application (voir « Mettre en ligne » ci-dessous).
2. À la première ouverture, indique ton prénom, ton activité en deux phrases et, hors de Claude, ta clé API Anthropic.
3. Raconte tes projets à Alter : il les classe avec toi, domaine par domaine. Tu valides chaque ajout ou mise à jour d'un clic.

Sur téléphone, ajoute l'application à l'écran d'accueil pour l'ouvrir comme une app :

- iPhone (Safari) : bouton Partager, puis « Sur l'écran d'accueil ».
- Android (Chrome) : menu ⋮, puis « Installer l'application ».

## Deux façons de la faire tourner

| | Dans Claude (artefact claude.ai) | Application autonome (ce dépôt, en ligne) |
|---|---|---|
| Qui répond | Claude, avec le compte Claude de la personne | Claude, avec la clé API Anthropic de la personne |
| Coût | Inclus dans l'abonnement Claude, selon ses limites d'usage | Facturé à l'usage sur le compte Anthropic de la personne |
| Où vivent les données | Dans l'espace privé de la personne, sur son compte Claude | Dans le navigateur de l'appareil (localStorage) |
| Plusieurs appareils | Oui, automatiquement | Non : exporter puis importer |
| Voix | Lecture et dictée de Claude | Voix et dictée du navigateur |

L'application détecte d'elle-même dans quel mode elle tourne.

## Clé API (mode autonome)

- Crée-la sur [platform.claude.com](https://platform.claude.com/settings/keys), dans Settings puis API keys.
- Elle est enregistrée **dans ce navigateur seulement** et n'est envoyée qu'à `api.anthropic.com`.
- Fixe une limite de dépense mensuelle dans ton compte Anthropic.
- N'utilise pas l'application avec ta clé sur un ordinateur partagé.

Les modèles utilisés se règlent dans Réglages (Rapide, Normal, Approfondi).

## Transmettre l'application

Envoie simplement le lien. Il n'y a aucune donnée personnelle dans ce dépôt ni dans l'application : chacun crée son propre QG en l'ouvrant. Pour reprendre ses données ailleurs, Réglages, puis « Exporter mes données » et « Importer une sauvegarde ».

## Mettre en ligne (GitHub Pages)

1. Le dépôt doit être public pour GitHub Pages sur un compte gratuit. Il ne contient que le code de l'application.
2. Dans le dépôt : Settings, puis Pages. Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Après une à deux minutes, l'application répond à `https://<compte>.github.io/qg-alter/`.

N'importe quel hébergement de fichiers statiques en HTTPS convient aussi (Netlify, Cloudflare Pages, un serveur web).

## Le Cabinet

| Pôle | Experts |
|---|---|
| Stratégie et capital | Victor (stratège), Hélène (investisseuse VC et M&A), Marc (directeur financier) |
| Croissance et commerce | Inès (growth et business web), Paul (commercial et négociateur) |
| Humain et organisation | Claire (coach de dirigeant), Thomas (organisation et transformation), Nadia (psychologue du travail) |
| Droit et conformité | Maître Keller (avocat d'affaires), Sophie (conformité, données et IA) |
| Produit et tech | Léa (product manager), Hugo (architecte IA), Samir (back-end et data), Julien (web et mobile) |
| Design et expérience | Chloé (webdesign et direction artistique), Emma (ergonome UX) |
| Recul | Arthur (veille et recherche), Cassandre (contradictrice) |

Alter n'a ni accès au web ni aux fichiers : quand il faut une recherche ou un livrable, il rédige une « consigne » à coller dans un assistant qui en a, comme une conversation Claude.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'application entière (interface, Cabinet, logique) |
| `manifest.webmanifest` | Installation sur l'écran d'accueil |
| `sw.js` | Ouverture hors ligne de l'application (pas des données ni des réponses) |
| `icons/` | Icônes de l'application |
| `.nojekyll` | Sert les fichiers tels quels sur GitHub Pages |

## Format d'export

Un fichier JSON :

```json
{
  "format": "qg-alter",
  "version": 1,
  "profil": { "prenom": "", "activite": "" },
  "domaines": [{ "id": "A", "nom": "Activité principale" }],
  "regles": [],
  "projets": [{ "code": "P01", "nom": "", "domaine": "A", "statut": "en cours" }],
  "journal": [],
  "fil": []
}
```

Statuts possibles : en cours, à décider, en attente, bloqué, en veille, livré (vide : à confirmer).

## Limites

- La dictée du navigateur fonctionne dans Chrome, Edge et Safari, pas dans Firefox : on peut alors utiliser la dictée du clavier.
- En mode autonome, effacer les données du navigateur efface le QG : exporte régulièrement.
- Alter donne des analyses, pas des actes engageants : pour une signature, un montage fiscal ou un dépôt officiel, il rappelle la validation par un avocat ou une fiduciaire.
