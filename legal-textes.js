// ---------- Les textes légaux de Sowilo (un seul endroit) ----------
// Lus par l'appli (apropos.js : Réglages › À propos) ET par la page web publique legal.html (publiée en clair,
// le Play Store exige une adresse publique pour la confidentialité et la suppression du compte).
// Pas de donnée personnelle ici : uniquement des textes publics.

const LEGAL = {
  editeur: "Léo Lucas",        // nom légal de l'entrepreneur
  siret: "",                   // ex. « 123 456 789 00012 » — vide = immatriculation en cours
  adresse: "",                 // adresse de l'entreprise (ou de la domiciliation)
  email: "app.sowilo@gmail.com",                   // e-mail de contact dédié (ex. contact@sowilo.app)
  mediateur: "",               // nom + site du médiateur de la consommation (obligatoire avant de vendre)
  regionDonnees: "",           // région du projet Supabase (ex. « Francfort, Allemagne »)
  age: 16,
  ia: true,                    // passe à true le jour où Sowilo IA est ouverte aux joueurs
  ventes: false,               // passe à true le jour où le vrai paiement Google Play est ouvert (version Play Store)
  developpeur: "Play Sowilo",  // nom du développeur affiché sur le Play Store (à confirmer)
  site: "https://playsowilo.app",
};
const APROPOS_MAJ = "12 décembre 2026";
const legalContact = () => (LEGAL.email ? `<a href="mailto:${LEGAL.email}">${LEGAL.email}</a>` : "Léo (par le moyen qui t'a donné ton code d'accès)");
const APROPOS = {
  mentions: ["📄", "Mentions légales", `
    <p><b>Éditeur</b> : ${LEGAL.editeur}, entrepreneur individuel${LEGAL.siret ? `, SIRET ${LEGAL.siret}` : " (immatriculation en cours)"}${LEGAL.adresse ? `, ${LEGAL.adresse}` : ""}.</p>
    <p><b>Directeur de la publication</b> : ${LEGAL.editeur}.</p>
    <p><b>Contact</b> : ${legalContact()}.</p>
    <p><b>Hébergement du site et de l'application web</b> (${LEGAL.site}) : Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis. L'application Android est distribuée par Google Play (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlande).</p>
    <p><b>Synchronisation (facultative)</b> : Supabase, Inc., 970 Toa Payoh North #07-04, Singapour 318992${LEGAL.regionDonnees ? ` ; données hébergées à ${LEGAL.regionDonnees}` : ""}.</p>
    <p><b>Propriété</b> : le nom Sowilo, les héros, les compagnons, les textes et le design sont créés pour l'application. Toute reproduction sans accord est interdite.</p>`],
  confidentialite: ["🔒", "Confidentialité (RGPD)", `
    <p><b>En bref : tes données restent sur ton téléphone.</b> Il n'y a ni publicité, ni pistage, ni revente de données.</p>
    <p><b>Responsable du traitement</b> : ${LEGAL.editeur} (contact : ${legalContact()}).</p>
    <p><b>Ce qui est enregistré</b> : ton personnage, tes quêtes, ton poids, ta taille, tes repas, tes séances, ton sommeil, ton humeur, tes notes, tes dépenses et ton budget, ton plan, tes photos (aura, parcours) et, si tu lances une sortie GPS, le tracé de ton parcours (position du téléphone, seulement pendant la sortie). Certaines sont des <b>données de santé</b>.</p>
    <p><b>Pourquoi et sur quelle base</b> : uniquement pour faire marcher l'application (calculer ton plan, tes quêtes, ta progression). Les données de santé sont traitées avec <b>ton accord explicite</b>, donné au premier lancement (article 9 du RGPD). Tu peux le retirer à tout moment en supprimant tes données.</p>
    <p><b>Où</b> : tout est stocké <b>dans ton téléphone</b> (stockage du navigateur ou de l'application). Rien ne part en ligne, sauf si tu actives la synchro.</p>
    <p><b>Ta photo</b> : le détourage de l'aura se fait <b>dans le téléphone</b>. La photo n'est envoyée nulle part, sauf avec la synchro (elle est alors sauvegardée avec ta progression).</p>
    <p><b>La synchro (facultative)</b> : avec ton e-mail, une copie de ta progression est gardée chez Supabase${LEGAL.regionDonnees ? ` (${LEGAL.regionDonnees})` : ""}, transmise de façon chiffrée. <b>Seul ton compte peut la lire.</b> Ton e-mail sert uniquement à te connecter, jamais à de la publicité.</p>
${LEGAL.ia ? `<p><b>Sowilo IA (facultative)</b> : si tu poses une question à Sowilo IA, ta question (et ta photo si tu en envoies une), ton pilier et ton objectif sont envoyés, de façon chiffrée, à <b>Anthropic</b>, l'entreprise qui fait fonctionner l'IA (sous-traitant). Rien d'autre : ni ton nom, ni ton e-mail. Ces données <b>ne servent pas à entraîner</b> l'IA. Les photos servent seulement à reconnaître le plat ou les aliments et ne sont pas gardées par Sowilo. Base : ton accord, demandé avant le premier envoi ; tu peux le retirer à tout moment. Les réponses sont produites par une IA : elles peuvent se tromper et ne remplacent pas un avis médical. Si tu signales une réponse, ta question, la réponse et ton message sont gardés pour corriger l'IA, sans ton nom.</p>` : ""}
    <p><b>Durée</b> : sur le téléphone, jusqu'à ce que tu supprimes tes données ou l'application. En ligne, jusqu'à ce que tu supprimes ton compte (bouton ci-dessous, ou sur demande). Si tu achètes une offre, la preuve d'achat (date, offre, numéro de commande Google, sans tes données de jeu) est gardée 10 ans, comme la loi l'impose pour les justificatifs de vente.</p>
    <p><b>Qui d'autre y a accès</b> : personne. Sous-traitants techniques : Supabase (synchro), ${LEGAL.ia ? "Anthropic (Sowilo IA), " : ""}Google Play (paiement, si tu achètes une offre : Google gère le paiement, et Sowilo garde seulement la preuve d'achat pour savoir que ton offre est active, liée à ton compte ; Google ne reçoit pas tes données de jeu). Services consultés à la demande, qui ne voient que l'adresse IP technique : Open Food Facts (recherche d'aliments), Open Library (livres), OpenStreetMap (carte), jsDelivr (outils de découpe de photo et de lecture de capture). Les polices d'écriture sont dans l'application : aucun appel à Google Fonts.</p>
    <p><b>Tes droits</b> : accès, correction, export (Réglages › Sauvegarder), effacement (bouton « Supprimer mes données et mon compte »), retrait du consentement. Pour toute demande : ${legalContact()}. Tu peux aussi faire une réclamation auprès de la <b>CNIL</b> (cnil.fr).</p>
    <p><b>Âge</b> : Sowilo est réservé aux personnes de ${LEGAL.age} ans et plus.</p>`],
  cgu: ["📜", "Conditions d'utilisation", `
    ${LEGAL.ventes ? "" : `<p><b>Version test</b> : Sowilo est en test (bêta). Des bugs peuvent arriver ; pense à faire des sauvegardes (Réglages › Sauvegarder) ou à activer la synchro.</p>`}
    <p><b>Âge</b> : l'application est réservée aux personnes de <b>${LEGAL.age} ans et plus</b>.</p>
    <p><b>Usage</b> : Sowilo est un jeu de motivation et un carnet personnel. Ce n'est ni un avis médical, ni un suivi par un professionnel (voir « Santé : à lire »).</p>
    <p><b>Duels et cartes</b> : les cartes, boosters, éclats et duels sont un jeu, <b>sans argent réel ni valeur marchande</b>. Ils se gagnent en jouant et ne s'achètent pas.</p>
    ${LEGAL.ventes ? "" : `<p><b>Ton accès</b> : pendant le test, le code d'accès est personnel au groupe de test ; ne le publie pas. Léo peut retirer un accès à tout moment.</p>`}
    <p><b>Contenu interdit</b> : n'utilise pas Sowilo pour enregistrer ou partager des contenus illégaux. Les fonctions de partage (cartes, profil) ne doivent pas servir à harceler quelqu'un.</p>
    <p><b>Changements</b> : ces conditions peuvent évoluer ; la date de mise à jour est indiquée en haut. En cas de changement important, l'application te prévient.</p>
    <p><b>Responsabilité</b> : l'application est fournie telle quelle. Tes données étant sur ton téléphone, pense à les sauvegarder.</p>`],
  cgv: ["🧾", "Conditions de vente", `
    ${LEGAL.ventes ? "" : `<p><b>Pendant le test, rien n'est vendu</b> : les achats sont simulés et rien n'est débité. Les conditions ci-dessous s'appliqueront à l'ouverture des ventes sur Google Play.</p>`}
    <p><b>Vendeur</b> : ${LEGAL.editeur}, entrepreneur individuel${LEGAL.siret ? `, SIRET ${LEGAL.siret}` : ""}${LEGAL.adresse ? `, ${LEGAL.adresse}` : ""}. Contact : ${legalContact()}.</p>
    <p><b>Ce qui est vendu</b> : l'application est gratuite. Ces offres débloquent des fonctions en plus, aux prix TTC affichés dans l'écran Offres au moment de l'achat :</p>
    <p>• <b>Plan 90 jours</b> : un seul paiement, accès Pro pendant 90 jours, <b>sans renouvellement</b> : rien n'est prélevé à la fin.<br>
    • <b>Sowilo Pro mensuel</b> : abonnement d'un mois, renouvelé automatiquement chaque mois.<br>
    • <b>Sowilo Pro annuel</b> : abonnement d'un an, renouvelé automatiquement chaque année, avec un éventuel essai gratuit indiqué à l'achat.${LEGAL.ia ? `<br>
    • <b>Sowilo IA</b> : abonnement qui ajoute l'assistant IA, renouvelé automatiquement.` : ""}</p>
    <p><b>Paiement</b> : uniquement par <b>Google Play</b>, avec le moyen de paiement de ton compte Google. Sowilo ne voit jamais ta carte bancaire.</p>
    <p><b>Renouvellement</b> : un abonnement se renouvelle à la fin de chaque période, au prix en vigueur, sauf si tu le résilies au moins 24 heures avant. <b>Essai gratuit</b> : il devient payant à sa fin si tu ne l'annules pas avant ; Google te le rappelle avant la fin. Une seule période d'essai par personne.</p>
    <p><b>Résiliation</b> : à tout moment, en quelques secondes, dans Google Play › Paiements et abonnements, ou depuis Sowilo (Offres › Gérer mon abonnement). Le Pro reste actif jusqu'à la fin de la période payée. Tu ne perds jamais ta progression : à la fin, l'application repasse en gratuit.</p>
    <p><b>Rétractation</b> : tu disposes en principe de 14 jours. Au moment de l'achat, tu demandes que l'offre commence tout de suite et tu reconnais perdre ton droit de rétractation une fois l'accès ouvert (article L221-28 du Code de la consommation). Les remboursements passent par Google Play (play.google.com, rubrique remboursements) ; écris aussi à ${legalContact()} : chaque demande est étudiée.</p>
    <p><b>Changement de prix</b> : un nouveau prix ne s'applique pas à une période déjà payée. Pour un abonnement en cours, Google te prévient à l'avance et, selon les cas, te demande ton accord.</p>
    <p><b>Garantie</b> : tu bénéficies de la garantie légale de conformité des contenus et services numériques (articles L224-25-12 et suivants du Code de la consommation).</p>
    <p><b>Litiges</b> : écris d'abord à ${legalContact()}. ${LEGAL.mediateur ? `Si le désaccord persiste, tu peux saisir gratuitement le médiateur de la consommation : ${LEGAL.mediateur}.` : "Un médiateur de la consommation sera indiqué ici avant l'ouverture des ventes."} Droit français.</p>`],
  sante: ["❤️", "Santé : à lire", `
    <p><b>Sowilo n'est pas un avis médical</b> ni un dispositif médical. Les calories, protéines, séances, objectifs de poids et conseils sont des <b>estimations générales</b>.</p>
    <p>Avant de changer ton alimentation ou de reprendre le sport, surtout en cas de maladie, de blessure, de grossesse ou de trouble alimentaire, <b>demande l'avis d'un médecin</b>.</p>
    <p>Arrête un exercice s'il fait mal. Les « zones fragiles » de ton plan servent à éviter certains mouvements, pas à soigner.</p>
    <p>Si ton rapport à la nourriture ou au poids te fait souffrir, parles-en : en France, <b>Anorexie Boulimie Info Écoute</b> au 0 810 037 037.</p>
    <p>Si tu te sens mal moralement, parle à quelqu'un : en France, le <b>3114</b> répond jour et nuit (gratuit).</p>`],
  securite: ["🛡️", "Sécurité", `
    <p>• Tes données sont <b>séparées</b> par compte et restent sur ton téléphone.</p>
    <p>• La sauvegarde en ligne est <b>protégée par compte</b> : une personne non connectée ne peut rien lire, et personne ne peut lire celle d'un autre.</p>
    <p>• L'<b>empreinte</b> (Réglages › Mes données) verrouille l'appli avec le capteur du téléphone : personne ne peut ouvrir ta progression sans toi.</p>
    <p>• Aucune clé secrète n'est stockée dans l'application.</p>
    ${LEGAL.ventes ? "" : `<p>• Pendant le test, l'application est <b>chiffrée</b> (AES-GCM) : sans code d'accès, son contenu est illisible.</p>`}
    <p>• Conseil : installe l'appli sur l'écran d'accueil, pour que le téléphone ne vide pas ses données.</p>`],
  licences: ["🧩", "Licences et crédits", `
    <p><b>Three.js</b> (corps 3D) : licence MIT.</p>
    <p><b>MediaPipe</b> (découpe de photo, Google) : licence Apache 2.0.</p>
    <p><b>Tesseract.js</b> (lecture des captures d'écran) : licence Apache 2.0.</p>
    <p><b>Leaflet</b> (carte) : licence BSD-2. Fond de carte © les contributeurs d'<b>OpenStreetMap</b> (licence ODbL).</p>
    <p><b>Open Food Facts</b> (recherche d'aliments) : base de données sous licence ODbL, © les contributeurs d'Open Food Facts.</p>
    <p><b>Open Library</b> (recherche de livres) : Internet Archive.</p>
    <p><b>Photos de recettes</b> : Pixabay (licence Pixabay, usage libre).</p>
    <p><b>Polices</b> Space Grotesk et Manrope : licence SIL Open Font 1.1, incluses dans l'application.</p>
    <p><b>Illustrations</b> (héros, compagnons, quêtes) : créées pour Sowilo avec des outils d'IA (Canva, Google Gemini).</p>
    <p><b>Runes</b> : alphabet runique ancien (domaine public).</p>`],
};
