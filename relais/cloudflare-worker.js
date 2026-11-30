/* Relais du QG d'Alter, pour Cloudflare Workers (offre gratuite).

   Certains fournisseurs d'IA (OpenAI, Mistral, parfois DeepSeek ou Kimi) refusent les appels qui viennent
   directement d'une page web. Ce relais les transmet à leur place : la page l'appelle, il appelle le
   fournisseur avec la clé de la personne, puis renvoie la réponse en flux continu.
   Il ne garde rien : ni clé, ni question, ni réponse.

   Installation (5 minutes) :
   1. Sur dash.cloudflare.com : Workers & Pages, puis Create, puis Create Worker. Donne-lui un nom, puis Deploy.
   2. Edit code : remplace tout le code par ce fichier, puis Deploy.
   3. Copie l'adresse du Worker (https://<nom>.<compte>.workers.dev) dans le QG : Réglages, champ « Relais ».
   Conseillé : mets l'adresse de ta webapp dans ORIGINES pour que personne d'autre ne puisse utiliser ton relais. */

// Pages autorisées à utiliser ce relais, par exemple ["https://moncompte.github.io"]. Vide : toutes les pages.
const ORIGINES = [];

// Fournisseurs vers lesquels le relais accepte de transmettre (HTTPS uniquement).
const FOURNISSEURS = [
  "api.openai.com", "api.deepseek.com", "api.moonshot.ai", "api.moonshot.cn", "api.mistral.ai",
  "api.anthropic.com", "generativelanguage.googleapis.com", "openrouter.ai",
  "api.x.ai", "api.groq.com", "api.together.xyz", "dashscope-intl.aliyuncs.com", "dashscope.aliyuncs.com"
];

// En-têtes transmis au fournisseur ; tous les autres (cookies, origine…) restent ici.
const ENTETES = [
  "authorization", "content-type", "accept", "x-api-key", "anthropic-version", "anthropic-beta",
  "anthropic-dangerous-direct-browser-access", "x-goog-api-key"
];

function enTetesCors(origine) {
  return {
    "Access-Control-Allow-Origin": ORIGINES.length ? (ORIGINES.includes(origine) ? origine : ORIGINES[0]) : "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": ENTETES.join(", "),
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function refus(message, statut, cors) {
  return new Response(JSON.stringify({ error: { message: message } }), {
    status: statut,
    headers: Object.assign({ "content-type": "application/json; charset=utf-8" }, cors)
  });
}

export default {
  async fetch(request) {
    const origine = request.headers.get("Origin") || "";
    const cors = enTetesCors(origine);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (ORIGINES.length && !ORIGINES.includes(origine)) return refus("Cette page n'est pas autorisée à utiliser ce relais.", 403, cors);
    if (request.method !== "GET" && request.method !== "POST") return refus("Méthode non autorisée.", 405, cors);

    let cible;
    try { cible = new URL(new URL(request.url).searchParams.get("url") || ""); }
    catch (e) { return refus("Adresse du fournisseur manquante ou invalide (paramètre url).", 400, cors); }
    if (cible.protocol !== "https:" || !FOURNISSEURS.includes(cible.hostname)) return refus("Fournisseur non autorisé par ce relais : " + cible.hostname, 403, cors);

    const entetes = new Headers();
    for (const nom of ENTETES) {
      const valeur = request.headers.get(nom);
      if (valeur) entetes.set(nom, valeur);
    }
    let reponse;
    try {
      reponse = await fetch(cible.toString(), {
        method: request.method,
        headers: entetes,
        body: request.method === "POST" ? await request.arrayBuffer() : undefined
      });
    } catch (e) {
      return refus("Le fournisseur ne répond pas.", 502, cors);
    }
    const sortie = new Headers(cors);
    for (const nom of ["content-type", "cache-control"]) {
      const valeur = reponse.headers.get(nom);
      if (valeur) sortie.set(nom, valeur);
    }
    return new Response(reponse.body, { status: reponse.status, headers: sortie });
  }
};
