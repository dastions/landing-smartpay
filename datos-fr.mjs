// ─────────────────────────────────────────────────────────────────────────────
// TOUT LE CONTENU DU SITE SMARTPAY (VERSION FRANÇAISE) EST ICI.
// Modifiez un texte, enregistrez et lancez :  node build.mjs   (régénère toutes les pages)
// Ce qui est marqué  PROVISIONAL  reste à confirmer par Oriol.
// Textes tirés de landing.appsmartpay.com et www.appsmartpay.com (déc. 2026).
// ─────────────────────────────────────────────────────────────────────────────

export const SITIO = {
  // PROVISIONAL : domaine définitif du nouveau site (utilisé dans canonical, sitemap et données structurées)
  url: process.env.SITIO_URL || 'https://www.appsmartpay.com', // dominio: lo fija el workflow de publicación
  nombre: 'SmartPay',
  empresa: 'Digital Application Solutions SL',
  marca: 'DASTIONS',
  emailComercial: 'tienda@dastions.com',   // landing.appsmartpay.com
  emailInfo: 'info@dastions.com',          // www.appsmartpay.com/contact
  telefono: '+34 977 13 12 06',
  telefonoHref: '+34977131206',
  ciudad: 'Tarragona',
  pais: 'Espagne',
  horario: 'Du lundi au vendredi, de 10h00 à 13h00 et de 15h00 à 17h00',
  horarioSchema: ['Mo-Fr 10:00-13:00', 'Mo-Fr 15:00-17:00'],
  app: 'https://app.appsmartpay.com',
  legal: 'https://www.appsmartpay.com/terms-conditions/',      // PROVISIONAL : renvoie au site actuel
  privacidad: 'https://landing.appsmartpay.com/#/legal/privacidad', // PROVISIONAL
  avisoLegal: 'https://landing.appsmartpay.com/#/legal',        // PROVISIONAL
  redes: [], // Aucun réseau social SmartPay trouvé sur les sites actuels. Ajouter ici { nombre, url }.
  promo: 'Offre en cours : 3 mois d\'essai gratuits',
};

// Mot qui change dans le titre de la page d'accueil : "Encaissez ___ avec un QR"
export const HERO_PALABRAS = [
  { t: "l'accès", icono: 'acceso' },
  { t: 'le parking', icono: 'parking' },
  { t: 'la nuitée', icono: 'caravana' },
  { t: "l'eau", icono: 'agua' },
  { t: "l'électricité", icono: 'luz' },
  { t: "l'air", icono: 'aire' },
  { t: 'le lavage', icono: 'lavado' },
  { t: "l'entrée", icono: 'ticket' },
  { t: 'la pesée', icono: 'bascula' },
];

export const CLIENTES = ['Mairies et collectivités', 'Parcs naturels', 'Stations-service', 'Aires en libre-service', 'Opérateurs privés', 'Festivals et sites temporaires'];

export const CARACTERISTICAS = [
  { t: 'Conception antivandale', d: 'Conçus pour limiter les dégradations accidentelles et le vandalisme.' },
  { t: 'Paiement sécurisé', d: "La sécurité du paiement en ligne avant tout, par carte bancaire et sur le web." },
  { t: 'Tickets et factures', d: "Imprimante intégrée. L'utilisateur demande sa facture en toute simplicité." },
  { t: 'Design ergonomique', d: 'Version sur pied ou murale, facile à installer.' },
  { t: 'Connecté au cloud', d: 'Accès à distance par internet pour gérer chaque point.' },
  { t: 'Services multiples', d: 'Un seul système ouvert à différents besoins et services.' },
];

export const PASOS = [
  { t: 'Vous configurez le service', d: 'Accès, parking, nuitée, eau, électricité, air, billetterie ou pont-bascule.' },
  { t: "L'utilisateur paie", d: 'Depuis le parcours de réservation ou sur place, en quelques secondes.' },
  { t: 'Vous rentabilisez', d: 'Vous encaissez plus facilement, avec moins de gestion manuelle et un modèle prêt à évoluer.' },
];

export const RESPUESTAS = [
  { grande: '19 €.', p: 'Combien coûte le démarrage ?', d: 'À partir de 19 €/mois par service, HT. Packs camping-car à partir de 49 €/mois.' },
  { grande: 'Non.', p: 'Faut-il du personnel ?', d: "L'encaissement est automatique : l'utilisateur paie et profite du service sans personne sur place." },
  { grande: 'Oui.', p: 'Puis-je ajouter des services plus tard ?', d: 'Commencez avec un service et ajoutez-en au fil du développement de votre aire : 19 € par service supplémentaire.' },
  { grande: 'Leasing.', p: "Et l'investissement ?", d: 'Leasing et concession disponibles. Un faible investissement pour améliorer vos services.' },
];

export const TARIFAS = {
  nota: "Tous les montants sont mensuels et hors TVA. Pour les aires de camping-car, le prix de base inclut le nombre de services indiqué ; vous pouvez en ajouter au même prix unitaire.",
  grupos: [
    { titulo: "Contrôle d'accès (parcs naturels)", texto: "Barrière ou accès contrôlé avec réservation en ligne. Un tarif simple pour les sites qui misent sur le contrôle des entrées.",
      planes: [{ n: 'Barrière', s: 'Zone contrôlée avec réservation en ligne', inc: '1 service inclus', p: 89, desde: true, medida: true }] },
    { titulo: 'Services pour camping-cars', texto: "Des packs selon le nombre de services à digitaliser (eau, électricité, nuitée, etc.). Si vous grandissez, vous ne payez que le service supplémentaire.",
      planes: [
        { n: 'Arranque con Café', s: 'Petites aires qui démarrent', inc: '1 service inclus', p: 49, extra: 19 },
        { n: 'Trío Rueda Feliz', s: 'Aires avec une offre variée', inc: '3 services inclus', p: 99, extra: 19, destacado: true },
        { n: 'Enterprise', s: 'Projets de conseil et grands sites', inc: 'Services selon le projet', consultar: true },
      ] },
    { titulo: 'Autres services', texto: "Encaissement d'autres services : stations de lavage, billetterie d'événements, ponts-bascules pour camions, etc.",
      planes: [
        { n: 'Pont-bascule', s: 'TPE avec lecteur de cartes bancaires', inc: '1 service inclus', p: 19 },
        { n: 'QR de paiement', s: 'QR de paiement pour services digitaux', inc: '1 service inclus', p: 19 },
      ] },
  ],
  extras: [
    { t: 'Commissions par paiement', d: "De 0,10 € à 0,15 € + 2 % du montant lorsque le client ne configure pas Redsys ou que le paiement se fait par carte physique sur le TPE." },
    { t: 'TVA', d: 'Les prix sont indiqués hors TVA.' },
    { t: 'Assistance à distance', d: '55 €/h pour les administrations, facturable en fin de mois sur bons d\'intervention.' },
  ],
};

export const PRODUCTOS = [
  { n: 'Terminal Basic', s: 'Location ou achat', img: 'terminal-basic-poste-azul.webp', foto: true, alt: "Borne SmartPay avec lecteur QR, interphone et terminal de paiement par carte, installée sur un parking" },
  { n: 'Totem', s: 'Location ou achat', img: 'totem-qr-smartpay.webp', foto: true, alt: "Borne SmartPay avec lecteur QR : l’usager scanne sa réservation avec son mobile" },
  { n: 'Module pompe à eau', s: 'Accessoire', img: 'modulo-bomba-agua.webp', alt: "Kit pompe à eau pour borne d'eau payante en aire de camping-car" },
  { n: 'Module solaire', s: 'Accessoire', img: 'modulo-solar.webp', alt: 'Kit solaire avec panneau, régulateur et batterie pour terminaux SmartPay sans raccordement électrique' },
  { n: 'Module thermique', s: 'Accessoire', img: 'modulo-termico.webp', alt: 'Module thermique pour armoires électriques de terminaux de paiement en extérieur' },
  { n: 'City Plan', s: 'Service web', img: 'city-plan.webp', alt: 'Illustration du plan City de SmartPay pour les villes' },
  { n: 'Town Plan', s: 'Service web', img: 'town-plan.webp', alt: 'Illustration du plan Town de SmartPay pour les villages et communes' },
];

// ─── SERVICIOS : une page par service ────────────────────────────────────────
// precio : 'accesos' | 'caravaning' | 'bascula' | 'qr'  (bloc de tarifs affiché)
export const SERVICIOS = [
  {
    slug: 'controle-d-acces', nombre: "Contrôle d'accès", icono: 'acceso', precio: 'accesos',
    title: "Contrôle d'accès par QR pour parcs naturels | SmartPay",
    desc: "Barrière ou accès contrôlé avec réservation en ligne et paiement QR automatique pour parcs naturels, barrages et sites publics. Dès 89 €/mois HT.",
    h1: "Contrôle d'accès avec paiement QR pour parcs naturels",
    intro: "Barrière ou accès contrôlé avec réservation en ligne. Le visiteur réserve et paie depuis son mobile, présente son QR à la borne et la barrière s'ouvre. Sans guichet ni personnel à l'entrée.",
    img: 'barrera-acceso-parque-natural.webp', alt: "Barrière automatique avec borne de paiement QR SmartPay et lampadaire solaire à l’entrée d’un parc naturel",
    frase: ['Pas de guichet.', "Pas d'attente.", 'Seuls ceux qui ont réservé entrent.'],
    h2Pasos: "Comment fonctionne le contrôle d'accès par QR",
    pasos: [
      { t: 'Réservation en ligne', d: 'Le visiteur choisit sa date et réserve son entrée ou sa place depuis son mobile.' },
      { t: 'Paiement sécurisé', d: 'Il paie par carte bancaire sur le web, en toute sécurité.' },
      { t: 'Il scanne son QR', d: 'À son arrivée, il présente le QR de sa réservation au lecteur de la borne.' },
      { t: "La barrière s'ouvre", d: "Seuls ceux qui ont réservé entrent, et vous maîtrisez la jauge." },
    ],
    h2Usos: "Où utiliser le contrôle d'accès",
    usos: ['Parcs naturels', 'Barrages et lacs de retenue', 'Zones à fréquentation limitée', 'Pistes et chemins forestiers', 'Sites municipaux', 'Parkings de montagne'],
    faqs: [
      { p: 'Puis-je limiter la fréquentation ?', r: 'Oui.', d: "Maîtrisez la jauge des zones à accès restreint : seuls les visiteurs ayant réservé passent." },
      { p: "Faut-il du personnel à l'entrée ?", r: 'Non.', d: "L'encaissement est automatique. La barrière s'ouvre avec le QR de la réservation." },
      { p: 'Puis-je le gérer à distance ?', r: 'Oui, depuis le cloud.', d: 'Les terminaux sont connectés et se gèrent à distance par internet.' },
    ],
  },
  {
    slug: 'parking', nombre: 'Parking', icono: 'parking', precio: 'caravaning',
    title: 'Parking avec paiement QR et réservation en ligne | SmartPay',
    desc: "Encaissez le stationnement sans personnel : réservation en ligne, paiement QR sur mobile ou carte sur TPE. Pour mairies, aires de camping-car et opérateurs.",
    h1: 'Parking avec paiement QR et réservation en ligne',
    intro: "Transformez un parking en source de revenus simple à gérer. Le conducteur réserve ou paie depuis son mobile en scannant un QR, sans horodateur compliqué ni personnel.",
    img: 'parking-caravanas-totem-pago.webp', alt: "Borne de paiement SmartPay sur un parking de camping-cars à côté de la signalétique d’une station de montagne",
    frase: ['Garez-vous.', 'Scannez.', 'Payez sur mobile.'],
    h2Pasos: 'Comment fonctionne le parking avec paiement QR',
    pasos: [
      { t: 'Vous configurez le parking', d: 'Places, horaires et tarifs adaptés à votre site.' },
      { t: 'Le conducteur réserve', d: "Il réserve en ligne ou paie à l'arrivée en scannant le QR." },
      { t: 'Il paie sur mobile', d: 'Paiement par carte sur mobile ou par carte physique sur le TPE.' },
      { t: 'Vous encaissez', d: "Aucune espèce à collecter et tout est enregistré." },
    ],
    h2Usos: 'Où utiliser le parking avec QR',
    usos: ['Parkings municipaux', 'Aires de camping-car', 'Parkings de plage', 'Entrées de parcs naturels', 'Événements et festivals', 'Parkings privés'],
    faqs: [
      { p: "Faut-il un horodateur ?", r: 'Non.', d: 'Un QR de paiement ou un terminal SmartPay suffit, selon le type de parking.' },
      { p: 'Peut-on réserver une place ?', r: 'Oui.', d: "Contrôle d'accès et parking avec réservation en ligne." },
      { p: "Comment l'utilisateur paie-t-il ?", r: 'Avec son mobile.', d: 'Il scanne le QR et paie par carte. Également par carte physique sur le TPE.' },
    ],
  },
  {
    slug: 'reservation-aire-camping-car', nombre: 'Réservation en aire de camping-car (nuitée)', corto: 'Nuitée', icono: 'caravana', precio: 'caravaning',
    title: 'Réservation de nuitée en aire de camping-car | SmartPay',
    desc: "Réservation en ligne et paiement des nuitées pour aires de camping-car. Encaissement automatique par QR pour mairies et opérateurs. Packs dès 49 €/mois.",
    h1: 'Réservation de nuitée pour aires de camping-car',
    intro: "Les camping-caristes réservent leur emplacement et paient la nuit depuis leur mobile. Vous transformez une aire de stationnement en source de revenus récurrents, sans accueil ni paperasse.",
    img: 'acceso-parking-caravanas-barrera.webp', alt: "Barrière d’accès à un parking de camping-cars avec réservation et paiement QR SmartPay, à côté d’une camionnette DASTIONS",
    frase: ["Réservez l'emplacement.", 'Payez la nuit.', 'Dormez tranquille.'],
    h2Pasos: 'Comment fonctionne la réservation de nuitée',
    pasos: [
      { t: 'Vous publiez vos places', d: 'Configurez emplacements, nuitées et services inclus.' },
      { t: 'Le voyageur réserve', d: "Il choisit sa date et paie en ligne avant ou à son arrivée." },
      { t: 'Il entre avec son QR', d: "La réservation lui donne accès à l'aire et aux services choisis." },
      { t: 'Vous voyez tout', d: 'Occupation et encaissements connectés dans le cloud.' },
    ],
    h2Usos: 'Où utiliser la réservation de nuitée',
    usos: ['Aires de camping-car municipales', 'Aires de camping-car privées', 'Parcs naturels', 'Campings et aires de services', 'Zones littorales', "Villages de l'arrière-pays"],
    faqs: [
      { p: "Puis-je ajouter l'eau et l'électricité à la nuitée ?", r: 'Oui.', d: "Activez seulement ce dont vous avez besoin aujourd'hui, puis ajoutez eau, électricité, air ou lavage." },
      { p: 'Combien ça coûte ?', r: 'Dès 49 €/mois.', d: 'Pack Arranque con Café : 1 service inclus. Services supplémentaires à 19 €/mois, HT.' },
      { p: "Faut-il un accueil ?", r: 'Non.', d: "Réservation, paiement et accès fonctionnent seuls, à toute heure." },
    ],
  },
  {
    slug: 'borne-eau', nombre: "Borne d'eau", corto: 'Eau', icono: 'agua', precio: 'caravaning',
    title: "Borne d'eau avec paiement QR pour camping-cars | SmartPay",
    desc: "Encaissez le remplissage d'eau en aire de camping-car avec un paiement QR automatique. Module pompe à eau disponible. Pour mairies et aires de services.",
    h1: "Borne d'eau avec paiement QR pour camping-cars",
    intro: "Paiement à l'usage de l'eau dans les aires de camping-car et les services publics. L'utilisateur scanne le QR, paie et l'eau coule. Disponible avec module pompe à eau.",
    img: 'borne-agua-vaciado-autocaravanas.webp', alt: "Borne eau et vidange des eaux noires pour camping-cars avec paiement QR et sans contact SmartPay",
    frase: ['Scannez.', 'Payez.', "L'eau coule."],
    h2Pasos: "Comment fonctionne la borne d'eau avec QR",
    pasos: [
      { t: 'Vous installez le point', d: 'Terminal SmartPay et, si besoin, module pompe à eau.' },
      { t: "L'utilisateur scanne", d: "Il lit le QR du point d'eau avec son mobile." },
      { t: 'Il paie le service', d: 'Paiement par carte sur mobile, sans pièces ni jetons.' },
      { t: "L'eau est activée", d: 'Le service se déclenche dès la confirmation du paiement.' },
    ],
    h2Usos: "Où utiliser la borne d'eau",
    usos: ['Aires de camping-car', 'Points de vidange et de remplissage', "Systèmes d'irrigation", 'Jardins familiaux', 'Fontaines de service', 'Ports de plaisance'],
    faqs: [
      { p: "Cela fonctionne-t-il aussi pour l'irrigation ?", r: 'Oui.', d: "Le système est aussi adapté aux réseaux d'irrigation et aux services publics." },
      { p: "Faut-il modifier l'installation ?", r: 'Ça dépend.', d: 'Un module pompe à eau existe en accessoire. Nous vous conseillons selon votre point.' },
      { p: 'Paie-t-on avec des pièces ?', r: 'Non.', d: "Paiement sur mobile par QR ou par carte. Aucune espèce à collecter." },
    ],
  },
  {
    slug: 'bornes-electriques', nombre: 'Bornes électriques', corto: 'Électricité', icono: 'luz', precio: 'caravaning',
    title: 'Bornes électriques à paiement QR pour camping-cars | SmartPay',
    desc: "Encaissez l'électricité en aire de camping-car avec un paiement QR. Compteur d'énergie de 16 A à 120 A, paiement automatique à l'usage. Packs dès 49 €/mois.",
    h1: 'Bornes électriques à paiement QR pour camping-cars',
    intro: "Paiement à la consommation avec compteur d'énergie de 16 A à 120 A. Le camping-cariste se branche, scanne le QR et paie l'électricité dont il a besoin, en toute autonomie.",
    img: 'borne-luz-azul-autocaravanas.webp', alt: "Borne électrique bleue à quatre prises avec paiement QR SmartPay sur une aire de camping-cars",
    frase: ['Branchez.', 'Scannez.', 'Payez ce que vous consommez.'],
    h2Pasos: 'Comment fonctionnent les bornes électriques avec QR',
    pasos: [
      { t: "Compteur d'énergie", d: 'Mesure de 16 A à 120 A sur chaque point.' },
      { t: "L'utilisateur se branche", d: 'Il raccorde son véhicule à la borne électrique.' },
      { t: 'Il scanne et paie', d: 'Paiement depuis le mobile, simple et sécurisé.' },
      { t: 'Courant activé', d: 'La borne se déclenche après le paiement.' },
    ],
    h2Usos: 'Où utiliser les bornes électriques',
    usos: ['Aires de camping-car', 'Campings', 'Ports de plaisance', 'Marchés et foires', "Sites d'événements", 'Aires de services municipales'],
    faqs: [
      { p: 'Quelle puissance est prise en charge ?', r: '16 A à 120 A.', d: "Compteur d'énergie de 16 A à 120 A, selon l'installation." },
      { p: 'Le terminal fonctionne-t-il sans réseau électrique ?', r: 'Avec le module solaire.', d: 'Un module solaire existe en accessoire pour le terminal. Parlez-nous de votre projet.' },
      { p: "Puis-je le combiner avec l'eau et la nuitée ?", r: 'Oui.', d: 'Pack Trío Rueda Feliz : 3 services inclus pour 99 €/mois, HT.' },
    ],
  },
  {
    slug: 'gonflage-pneus', nombre: 'Gonflage des pneus', corto: 'Air', icono: 'aire', precio: 'caravaning',
    title: 'Gonflage des pneus avec paiement QR en station | SmartPay',
    desc: "Encaissez le gonflage des pneus avec un paiement QR automatique en station-service, aire en libre-service ou aire de camping-car. Sans pièces, sur mobile.",
    h1: 'Gonflage des pneus avec paiement QR',
    intro: "Paiement à l'usage de l'air en station-service, aire en libre-service et aire de camping-car. Le conducteur scanne le QR, paie sur mobile et le compresseur démarre.",
    img: 'servicio-aire-inflado-neumaticos.webp', alt: "Borne de gonflage des pneus avec manomètre et tuyau dans une station-service",
    frase: ['Sans pièces.', 'Sans jetons.', "De l'air quand il vous en faut."],
    h2Pasos: 'Comment fonctionne le gonflage avec QR',
    pasos: [
      { t: 'Vous raccordez le compresseur', d: "SmartPay pilote le service de gonflage." },
      { t: 'Le conducteur scanne', d: "Il lit le QR de la borne de gonflage." },
      { t: 'Il paie sur mobile', d: 'Paiement par carte, rapide et sécurisé.' },
      { t: "L'air est activé", d: 'Le service fonctionne pendant la durée payée.' },
    ],
    h2Usos: 'Où utiliser le gonflage payant',
    usos: ['Stations-service', 'Aires en libre-service', 'Aires de camping-car', 'Garages', 'Stations de lavage', 'Parkings'],
    faqs: [
      { p: 'Faut-il du personnel ?', r: 'Non.', d: "Service automatique : le client paie et utilise l'air en toute autonomie." },
      { p: 'La carte physique est-elle acceptée ?', r: 'Oui.', d: 'Avec un TPE lecteur de cartes bancaires, en plus du paiement QR.' },
      { p: "Puis-je ajouter d'autres services ?", r: 'Oui.', d: "Étendez à l'eau, au lavage ou à d'autres services quand vous le souhaitez." },
    ],
  },
  {
    slug: 'stations-de-lavage', nombre: 'Stations de lavage', corto: 'Lavage', icono: 'lavado', precio: 'qr',
    title: 'Paiement QR pour stations de lavage auto | SmartPay',
    desc: "Encaissement automatique pour stations de lavage auto et camping-car : paiement QR sur mobile ou carte sur TPE, tickets et factures. Sans pièces ni jetons.",
    h1: 'Paiement QR pour stations de lavage auto et camping-car',
    intro: "Connectez votre station de lavage à SmartPay : le client paie son programme sur mobile ou par carte, reçoit son ticket et lave. Fini la monnaie et les jetons.",
    img: 'lavadero-coches.webp', alt: 'Voiture dans un tunnel de lavage aux brosses rouges, lavage avec paiement QR',
    frase: ['Choisissez le programme.', 'Payez sur mobile.', 'Place au lavage.'],
    h2Pasos: 'Comment fonctionne la station de lavage avec paiement QR',
    pasos: [
      { t: 'Vous connectez la station', d: 'Box, tunnel ou portique de lavage.' },
      { t: 'Le client scanne', d: 'Il lit le QR du box ou utilise le terminal.' },
      { t: 'Il paie et reçoit son ticket', d: 'Imprimante intégrée et facture simplifiée.' },
      { t: 'Le programme démarre', d: 'Sans jetons ni pièces.' },
    ],
    h2Usos: 'Où utiliser le paiement en station de lavage',
    usos: ['Stations de lavage auto', 'Lavage de camping-cars', 'Stations-service', 'Aires en libre-service', 'Lavage de poids lourds', 'Aspirateurs'],
    faqs: [
      { p: 'Puis-je fournir une facture ?', r: 'Oui.', d: 'Tickets et factures : imprimante intégrée et demande de facture simplifiée.' },
      { p: "Résiste-t-il à l'extérieur ?", r: 'Oui.', d: 'Conception antivandale, pensée pour limiter les dégradations accidentelles.' },
      { p: 'Combien ça coûte ?', r: 'Dès 19 €/mois.', d: 'QR de paiement ou TPE dès 19 €/mois par service, HT.' },
    ],
  },
  {
    slug: 'billetterie-evenements', nombre: 'Billetterie pour événements', corto: 'Billetterie', icono: 'ticket', precio: 'qr',
    title: 'Billetterie QR pour événements et festivals | SmartPay',
    desc: "Vente de billets et contrôle de jauge par QR pour événements, festivals et sites temporaires. Paiement sur mobile et accès par code QR.",
    h1: 'Billetterie QR pour événements et festivals',
    intro: "Vendez des billets, encaissez des services et maîtrisez la jauge lors d'événements et dans les zones à accès limité. Le participant achète sur mobile et entre avec son QR.",
    img: 'app-panel-movil-fr.webp', alt: "Mobile avec l’app SmartPay : tableau de bord avec recettes, occupation, consommation d’eau et d’électricité et état des services", contain: true,
    frase: ['Achetez votre billet.', 'Montrez le QR.', 'Profitez.'],
    h2Pasos: 'Comment fonctionne la billetterie QR',
    pasos: [
      { t: "Vous créez l'événement", d: 'Billets, horaires et jauge maximale.' },
      { t: 'Le participant achète', d: 'Il paie par carte depuis son mobile.' },
      { t: 'Il reçoit son QR', d: 'Le billet arrive sur son mobile sous forme de code QR.' },
      { t: "Contrôle d'accès", d: "Le billet est validé à l'entrée et la jauge est maîtrisée." },
    ],
    h2Usos: 'Où utiliser la billetterie',
    usos: ['Festivals', 'Fêtes de village', 'Sites temporaires', 'Foires et marchés', 'Visites guidées', 'Dons et événements caritatifs'],
    faqs: [
      { p: 'Gère-t-elle la jauge ?', r: 'Oui.', d: "Contrôle de jauge lors d'événements et dans les zones à accès limité." },
      { p: 'Fonctionne-t-elle pour les dons ?', r: 'Oui.', d: 'Également pour les dons aux associations caritatives.' },
      { p: 'Combien ça coûte ?', r: 'Dès 19 €/mois.', d: 'QR de paiement pour services digitaux : 19 €/mois HT, plus commissions par paiement.' },
    ],
  },
  {
    slug: 'ponts-bascules-camions', nombre: 'Ponts-bascules pour camions', corto: 'Ponts-bascules', icono: 'bascula', precio: 'bascula',
    title: 'Paiement sur ponts-bascules pour camions | SmartPay',
    desc: "Encaissement automatique des pesées sur ponts-bascules pour camions et ponts-bascules municipaux : TPE lecteur de cartes, QR et ticket imprimé. Dès 19 €/mois.",
    h1: 'Paiement sur ponts-bascules pour camions et ponts-bascules municipaux',
    intro: "Le transporteur se pèse, paie par carte ou sur mobile et repart avec son ticket. Idéal pour les ponts-bascules publics et municipaux fonctionnant sans personnel.",
    img: 'bascula-camiones-control-barrera.webp', alt: "Camion sur un pont-bascule avec barrière et système de contrôle SmartPay",
    frase: ['Pesez.', 'Payez.', 'Ticket en main.'],
    h2Pasos: 'Comment fonctionne le paiement sur le pont-bascule',
    pasos: [
      { t: 'Le camion se pèse', d: 'Le pont-bascule enregistre la pesée.' },
      { t: 'Il paie au terminal', d: 'TPE lecteur de cartes bancaires ou QR.' },
      { t: 'Ticket imprimé', d: 'Imprimante intégrée et facture simplifiée.' },
      { t: 'Tout est enregistré', d: 'Pesées et encaissements connectés dans le cloud.' },
    ],
    h2Usos: 'Où utiliser le paiement sur pont-bascule',
    usos: ['Ponts-bascules municipaux', 'Ponts-bascules publics', 'Coopératives agricoles', 'Carrières et granulats', 'Centres de recyclage', "Zones industrielles"],
    faqs: [
      { p: 'La carte physique est-elle acceptée ?', r: 'Oui.', d: 'TPE lecteur de cartes bancaires : 19 €/mois avec 1 service inclus, HT.' },
      { p: 'Délivre-t-il un ticket ?', r: 'Oui.', d: 'Imprimante intégrée au terminal. Facture sur demande.' },
      { p: 'Faut-il quelqu\'un au pont-bascule ?', r: 'Non.', d: 'La pesée et le paiement fonctionnent sans personnel.' },
    ],
  },
  {
    slug: 'services-sans-personnel', nombre: 'Services sans personnel', corto: 'Sans personnel', icono: 'qr', precio: 'qr',
    title: 'Services publics sans personnel avec paiement QR | SmartPay',
    desc: "Plateforme de paiement QR pour services publics automatisés : irrigation, accès, dons, ponts-bascules, etc. Encaissez sans personnel, servez mieux vos usagers.",
    h1: 'Services sans personnel avec paiement QR pour les services publics',
    intro: "Encaissez vos services sans dépendre d'une présence sur place, avec un fonctionnement simple pour l'usager. Une plateforme de gestion des services publics qui améliore l'accueil des citoyens.",
    img: 'totem-lector-qr-reserva.webp', alt: "Utilisateur scannant le QR de sa réservation sur le lecteur d’une borne SmartPay",
    frase: ["Pas d'horaires.", 'Pas de personnel.', 'Service ouvert en permanence.'],
    h2Pasos: 'Comment fonctionnent les services sans personnel',
    pasos: [
      { t: 'Vous choisissez le service', d: 'Eau, irrigation, accès, dons, ponts-bascules…' },
      { t: 'Vous installez le QR ou le terminal', d: 'Version sur pied ou murale, facile à installer.' },
      { t: "L'usager paie", d: 'Depuis son mobile, simplement et en toute sécurité.' },
      { t: 'Vous gérez à distance', d: 'Accès à distance par internet.' },
    ],
    h2Usos: 'Où utiliser les services sans personnel',
    usos: ['Mairies et collectivités', "Systèmes d'irrigation", 'Dons', 'Aires en libre-service', 'Stations-service', 'Opérateurs privés'],
    faqs: [
      { p: 'Quels services puis-je facturer ?', r: 'Presque tous.', d: "Ouvert à différents besoins : si votre service peut être activé, il peut être encaissé." },
      { p: 'Est-ce sécurisé ?', r: 'Oui.', d: 'Paiement par carte bancaire et sur le web, avec la sécurité comme priorité absolue.' },
      { p: 'Et si je veux du sur-mesure ?', r: 'Parlons-en.', d: 'Nous vous aidons à construire une proposition personnalisée.' },
    ],
  },
];
