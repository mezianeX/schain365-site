/* SCHAIN365 — coordonnées publiques et formulaire de démo.
 *
 * Source unique des canaux de contact du site (voir website/README.md).
 * Les boutons téléphone et WhatsApp restent masqués tant que leur valeur est vide :
 * aucun faux numéro n'est affiché.
 *
 * Exemples :
 *   phone: "+33 6 12 34 56 78"
 *   whatsapp: "33612345678"          (chiffres uniquement, format international)
 *   form: { provider: "web3forms", endpoint: "https://api.web3forms.com/submit", accessKey: "..." }
 *   form: { provider: "formspree", endpoint: "https://formspree.io/f/xxxxxxxx" }
 *
 * Configuration active (25/12/2026) : formulaire relié à Web3Forms.
 * La clé d'accès Web3Forms est une clé publique côté client (pas un secret).
 * Sans form.endpoint, le formulaire ouvrirait la messagerie du visiteur avec la
 * demande préremplie : aucun succès n'est jamais simulé.
 */
window.SCHAIN365_CONFIG = {
  email: "mezianeotk@gmail.com",
  emailEn: "mezianeotk@gmail.com",
  phone: "",
  whatsapp: "",
  whatsappMessageFr: "Bonjour, je souhaite une démo SCHAIN365.",
  whatsappMessageEn: "Hello, I would like a SCHAIN365 demo.",
  form: {
    provider: "web3forms",
    endpoint: "https://api.web3forms.com/submit",
    accessKey: "cc1f77dc-c39c-4826-885c-3fdf12dfac13"
  }
};
