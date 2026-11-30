# QG d'Alter

Une application web qui donne à chacun son directeur de cabinet, **Alter**, et une équipe de **18 experts** : stratégie, finance, commerce, organisation, droit, tech, design et prise de recul. On y classe ses projets par domaine, on tient un journal des décisions, et on parle avec Alter à l'écrit ou à la voix.

L'application est **vierge** : chaque personne qui l'ouvre repart de zéro, avec ses propres projets, son journal et sa conversation, mais la même équipe.

**Ouvrir l'application : https://gillesmosca-prog.github.io/qg-alter/**

## Utiliser l'application

1. Ouvre https://gillesmosca-prog.github.io/qg-alter/ (ou ta propre copie, voir « Mettre en ligne » ci-dessous).
2. À la première ouverture, indique ton prénom, ton activité en deux phrases et, hors de Claude, ton IA et sa clé API.
3. Raconte tes projets à Alter : il les classe avec toi, domaine par domaine. Tu valides chaque ajout ou mise à jour d'un clic.

Sur téléphone, ajoute l'application à l'écran d'accueil pour l'ouvrir comme une app :

- iPhone (Safari) : bouton Partager, puis « Sur l'écran d'accueil ».
- Android (Chrome) : menu ⋮, puis « Installer l'application ».

## Deux façons de la faire tourner

| | Dans Claude (artefact claude.ai) | Application autonome (ce dépôt, en ligne) |
|---|---|---|
| Qui répond | Claude, avec le compte Claude de la personne | L'IA choisie par la personne : Claude, Gemini, ChatGPT, DeepSeek, Kimi, Mistral ou un autre modèle |
| Coût | Inclus dans l'abonnement Claude, selon ses limites d'usage | Facturé à l'usage sur le compte de la personne chez ce fournisseur |
| Où vivent les données | Dans l'espace privé de la personne, sur son compte Claude | Dans le navigateur de l'appareil (localStorage) |
| Plusieurs appareils | Oui, automatiquement | Non : exporter puis importer |
| Voix | Lecture et dictée de Claude | Voix et dictée du navigateur |

L'application détecte d'elle-même dans quel mode elle tourne.

## Choisir son IA (application autonome)

Dans l'accueil ou dans Réglages, choisis ton fournisseur et colle ta clé API. Chaque fournisseur garde sa propre clé : tu peux passer de l'un à l'autre sans rien ressaisir.

| Fournisseur | Où créer la clé | Appel direct depuis le navigateur |
|---|---|---|
| Claude (Anthropic) | platform.claude.com, Settings, API keys | Oui |
| Gemini (Google) | aistudio.google.com, Get API key | Oui |
| OpenRouter | openrouter.ai, Keys | Oui, et une seule clé donne accès aux modèles d'OpenAI, Google, Anthropic, DeepSeek, Kimi, Mistral et bien d'autres |
| ChatGPT (OpenAI) | platform.openai.com, API keys | En général refusé : passe par OpenRouter ou par le relais |
| DeepSeek | platform.deepseek.com, API keys | Variable : si Alter ne répond pas, OpenRouter ou relais |
| Kimi (Moonshot AI) | platform.kimi.ai, API keys | Variable : si Alter ne répond pas, OpenRouter ou relais |
| Mistral AI | console.mistral.ai, API keys | En général refusé : passe par OpenRouter ou par le relais |
| Autre service compatible OpenAI | Selon le service (Groq, xAI, Together, Qwen, Ollama, LM Studio…) | Selon le service |

- Les modèles « Rapide », « Normal » et « Approfondi » se règlent dans Réglages. Le bouton « Charger la liste des modèles » interroge le fournisseur et propose ses modèles du moment.
- La clé est enregistrée **dans ce navigateur seulement** et n'est envoyée qu'au fournisseur choisi (ou à ton relais, si tu en indiques un).
- Fixe une limite de dépense mensuelle chez ton fournisseur, et n'utilise pas l'application avec ta clé sur un ordinateur partagé.
- Modèle installé sur ton ordinateur (Ollama) : choisis « Autre service compatible OpenAI », adresse `http://localhost:11434/v1`, sans clé. Lance Ollama avec `OLLAMA_ORIGINS` réglé sur l'adresse de la webapp. Fonctionne dans Chrome et Edge.

### Le relais (facultatif)

Quand un fournisseur refuse les appels qui viennent d'une page web, le fichier `relais/cloudflare-worker.js` les transmet à sa place, avec ta clé, sans rien garder. Installation sur Cloudflare (offre gratuite, cinq minutes) :

1. Sur dash.cloudflare.com : Workers & Pages, puis Create, puis Create Worker. Donne-lui un nom, puis Deploy.
2. Edit code : remplace tout le code par le contenu de `relais/cloudflare-worker.js`, puis Deploy.
3. Dans le QG : Réglages, champ « Relais », colle l'adresse du Worker (`https://<nom>.<compte>.workers.dev`).
4. Conseillé : dans le code, mets l'adresse de ta webapp dans `ORIGINES`, pour que personne d'autre ne puisse utiliser ton relais.

Claude, Gemini et OpenRouter n'en ont pas besoin.

## Apparence d'Alter

Alter apparaît sur une scène vert profond, avec un visage qui s'en détache nettement. Réglages, « Apparence d'Alter » :

- **Visage orange** (par défaut) : la couleur opposée au vert.
- **Visage jade clair** : la même couleur que la scène, en beaucoup plus clair.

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
| `relais/cloudflare-worker.js` | Relais facultatif pour les fournisseurs qui refusent les appels depuis une page web |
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
