// ─────────────────────────────────────────────────────────────────────────────
// TOT EL CONTINGUT DE LA WEB SMARTPAY EN CATALÀ ÉS AQUÍ.
// Canvia un text, desa i executa:  node build.mjs   (regenera totes les pàgines)
// El que està marcat amb  PROVISIONAL  està pendent de confirmar per l'Oriol.
// Textos traduïts de datos.mjs (originals de landing.appsmartpay.com i www.appsmartpay.com, des. 2026).
// ─────────────────────────────────────────────────────────────────────────────

export const SITIO = {
  // PROVISIONAL: domini definitiu de la web nova (s'utilitza a canonical, sitemap i dades estructurades)
  url: process.env.SITIO_URL || 'https://www.appsmartpay.com', // dominio: lo fija el workflow de publicación
  nombre: 'SmartPay',
  empresa: 'Digital Application Solutions SL',
  marca: 'DASTIONS',
  emailComercial: 'tienda@dastions.com',   // landing.appsmartpay.com
  emailInfo: 'info@dastions.com',          // www.appsmartpay.com/contact
  telefono: '+34 977 13 12 06',
  telefonoHref: '+34977131206',
  ciudad: 'Tarragona',
  pais: 'Espanya',
  horario: 'De dilluns a divendres, de 10:00 a 13:00 i de 15:00 a 17:00',
  horarioSchema: ['Mo-Fr 10:00-13:00', 'Mo-Fr 15:00-17:00'],
  app: 'https://app.appsmartpay.com',
  legal: 'https://www.appsmartpay.com/terms-conditions/',      // PROVISIONAL: enllaça a la web actual
  privacidad: 'https://landing.appsmartpay.com/#/legal/privacidad', // PROVISIONAL
  avisoLegal: 'https://landing.appsmartpay.com/#/legal',        // PROVISIONAL
  redes: [], // No s'han trobat xarxes socials de SmartPay a les webs actuals. Afegiu aquí { nombre, url }.
  promo: 'Promoció activa: prova 3 mesos gratuïts',
};

// Paraula que canvia al titular de la portada: "Cobra ___ amb un QR"
export const HERO_PALABRAS = [
  { t: "l'accés", icono: 'acceso' },
  { t: 'el pàrquing', icono: 'parking' },
  { t: 'la pernocta', icono: 'caravana' },
  { t: "l'aigua", icono: 'agua' },
  { t: 'la llum', icono: 'luz' },
  { t: "l'aire", icono: 'aire' },
  { t: 'el rentat', icono: 'lavado' },
  { t: "l'entrada", icono: 'ticket' },
  { t: 'la pesada', icono: 'bascula' },
];

export const CLIENTES = ['Ajuntaments', 'Parcs naturals', 'Benzineres', 'Àrees d\'autoservei', 'Operadors privats', 'Festivals i recintes temporals'];

export const CARACTERISTICAS = [
  { t: 'Disseny antivandàlic', d: 'Dissenyats per reduir danys ocasionals i actes vandàlics.' },
  { t: 'Pagament segur', d: 'Màxima prioritat en la seguretat del pagament en línia, amb targeta bancària i web.' },
  { t: 'Tiquets i factures', d: 'Impressora integrada. L\'usuari demana la seva factura de manera senzilla.' },
  { t: 'Disseny ergonòmic', d: 'Disseny exterior estàndard i de paret, fàcil d\'instal·lar.' },
  { t: 'Connectat al núvol', d: 'Accés remot per internet per gestionar cada punt.' },
  { t: 'Múltiples serveis', d: 'Obert a diferents necessitats o serveis en un mateix sistema.' },
];

export const PASOS = [
  { t: 'Configures el servei', d: 'Accessos, pàrquing, pernocta, aigua, llum, aire, venda d\'entrades o bàscula.' },
  { t: 'L\'usuari paga', d: 'Des del flux de reserva o al punt de servei, amb una experiència directa.' },
  { t: 'Tu en treus rendiment', d: 'Cobres més fàcilment, amb menys gestió manual i un model preparat per créixer.' },
];

export const RESPUESTAS = [
  { grande: '19 €.', p: 'Quant costa començar?', d: 'Des de 19 €/mes per servei, sense IVA. Packs de caravaning des de 49 €/mes.' },
  { grande: 'No.', p: 'Necessito personal?', d: 'El cobrament és desatès: l\'usuari paga i fa servir el servei sense ningú present.' },
  { grande: 'Sí.', p: 'Puc ampliar-ho més endavant?', d: 'Comença amb un servei i afegeix-ne més quan la teva àrea creixi: 19 € per servei addicional.' },
  { grande: 'Leasing.', p: 'I la inversió?', d: 'Leasing i concessió disponibles. Inversió baixa per millorar els teus serveis.' },
];

export const TARIFAS = {
  nota: 'Tots els imports són mensuals i sense IVA. En caravaning, el preu base inclou el nombre de serveis indicat; pots afegir-ne més al mateix preu unitari.',
  grupos: [
    { titulo: 'Control d\'accessos (parcs naturals)', texto: 'Barrera o accés controlat amb reserva en línia. Una tarifa senzilla per a espais que prioritzen el control d\'entrades.',
      planes: [{ n: 'Barrera', s: 'Àrea controlada amb reserva en línia', inc: '1 servei inclòs', p: 89, desde: true, medida: true }] },
    { titulo: 'Serveis de caravaning', texto: 'Packs segons quants serveis vulguis digitalitzar (aigua, llum, pernocta, etc.). Si creixes, només pagues l\'extra per servei addicional.',
      planes: [
        { n: 'Arranque con Café', s: 'Àrees petites que comencen', inc: '1 servei inclòs', p: 49, extra: 19 },
        { n: 'Trío Rueda Feliz', s: 'Àrees amb una oferta variada', inc: '3 serveis inclosos', p: 99, extra: 19, destacado: true },
        { n: 'Enterprise', s: 'Projectes de consultoria i grans àrees', inc: 'Serveis segons el projecte', consultar: true },
      ] },
    { titulo: 'Altres serveis', texto: 'Cobrament d\'altres serveis com rentadors, venda d\'entrades per a esdeveniments, bàscules de camions, etc.',
      planes: [
        { n: 'Bàscula', s: 'TPV lector de targetes bancàries', inc: '1 servei inclòs', p: 19 },
        { n: 'QR de Pagament', s: 'QR de pagament per a serveis digitals', inc: '1 servei inclòs', p: 19 },
      ] },
  ],
  extras: [
    { t: 'Comissions per pagament', d: 'De 0,10 € a 0,15 € + 2% de l\'import quan el client no configura Redsys o el cobrament es fa amb targeta física al TPV.' },
    { t: 'IVA', d: 'Els preus no inclouen l\'IVA.' },
    { t: 'Assistència remota', d: '55 €/h a administracions, facturable a final de mes amb albarans.' },
  ],
};

export const PRODUCTOS = [
  { n: 'Terminal Basic', s: 'Rènting o compra', img: 'terminal-basic-poste-azul.webp', foto: true, alt: "Pal SmartPay amb lector QR, interfon i datàfon per pagar amb targeta, instal·lat en un pàrquing" },
  { n: 'Tòtem', s: 'Rènting o compra', img: 'totem-qr-smartpay.webp', foto: true, alt: "Tòtem SmartPay amb lector QR: l’usuari escaneja la seva reserva amb el mòbil" },
  { n: 'Mòdul bomba d\'aigua', s: 'Accessori', img: 'modulo-bomba-agua.webp', alt: 'Kit de bomba d\'aigua per al servei d\'aigua de pagament en àrees d\'autocaravanes' },
  { n: 'Mòdul solar', s: 'Accessori', img: 'modulo-solar.webp', alt: 'Kit solar amb placa, regulador i bateria per a terminals SmartPay sense xarxa elèctrica' },
  { n: 'Mòdul tèrmic', s: 'Accessori', img: 'modulo-termico.webp', alt: 'Mòdul tèrmic per a quadres elèctrics de terminals de pagament a l\'exterior' },
  { n: 'City Plan', s: 'Servei web', img: 'city-plan.webp', alt: 'Il·lustració del pla City de SmartPay per a ciutats' },
  { n: 'Town Plan', s: 'Servei web', img: 'town-plan.webp', alt: 'Il·lustració del pla Town de SmartPay per a pobles i municipis' },
];

// ─── SERVICIOS: una pàgina per servei ────────────────────────────────────────
// precio: 'accesos' | 'caravaning' | 'bascula' | 'qr'  (bloc de tarifes que es mostra)
export const SERVICIOS = [
  {
    slug: 'control-d-accessos', nombre: 'Control d\'accessos', icono: 'acceso', precio: 'accesos',
    title: 'Control d\'accessos amb QR per a parcs naturals | SmartPay',
    desc: 'Barrera o accés controlat amb reserva en línia i pagament QR desatès per a parcs naturals, preses i espais públics. Des de 89 €/mes sense IVA.',
    h1: 'Control d\'accessos amb pagament QR per a parcs naturals',
    intro: 'Barrera o accés controlat amb reserva en línia. El visitant reserva i paga des del mòbil, mostra el seu QR al tòtem i la barrera s\'obre. Sense taquilla i sense personal a l\'accés.',
    img: 'barrera-acceso-parque-natural.webp', alt: "Barrera automàtica amb tòtem SmartPay de pagament QR i fanal solar a l’accés d’un parc natural",
    frase: ['Sense taquilla.', 'Sense cues.', 'Només entra qui ha reservat.'],
    h2Pasos: 'Com funciona el control d\'accessos amb QR',
    pasos: [
      { t: 'Reserva en línia', d: 'El visitant tria el dia i reserva l\'entrada o la plaça des del mòbil.' },
      { t: 'Pagament segur', d: 'Paga amb targeta bancària a la web, amb la màxima seguretat.' },
      { t: 'Escaneja el QR', d: 'En arribar, mostra el QR de la reserva al lector del tòtem.' },
      { t: 'La barrera s\'obre', d: 'Només entra qui ha reservat, i tu controles l\'aforament.' },
    ],
    h2Usos: 'On encaixa el control d\'accessos',
    usos: ['Parcs naturals', 'Preses i embassaments', 'Zones amb aforament restringit', 'Pistes i camins forestals', 'Recintes municipals', 'Aparcaments de muntanya'],
    faqs: [
      { p: 'Puc limitar l\'aforament?', r: 'Sí.', d: 'Controla els aforaments en zones d\'accés restringit: només passa qui té reserva.' },
      { p: 'Cal personal a l\'accés?', r: 'No.', d: 'El cobrament és desatès. La barrera s\'obre amb el QR de la reserva.' },
      { p: 'Ho puc gestionar a distància?', r: 'Sí, des del núvol.', d: 'Els terminals estan connectats i es gestionen de manera remota per internet.' },
    ],
  },
  {
    slug: 'parquing', nombre: 'Pàrquing', icono: 'parking', precio: 'caravaning',
    title: 'Pàrquing amb pagament QR i reserva en línia | SmartPay',
    desc: 'Cobra l\'aparcament de manera desatesa: reserva en línia, pagament QR des del mòbil o targeta al TPV. Per a ajuntaments, àrees d\'autocaravanes i operadors.',
    h1: 'Pàrquing amb pagament QR i reserva en línia',
    intro: 'Converteix un aparcament en una font d\'ingressos fàcil de gestionar. El conductor reserva o paga des del mòbil escanejant un QR, sense parquímetres complicats ni personal.',
    img: 'parking-caravanas-totem-pago.webp', alt: "Tòtem de pagament SmartPay en un pàrquing d’autocaravanes al costat de la senyalització d’una estació de muntanya",
    frase: ['Aparca.', 'Escaneja.', 'Paga des del mòbil.'],
    h2Pasos: 'Com funciona el pàrquing amb pagament QR',
    pasos: [
      { t: 'Configures el pàrquing', d: 'Places, horaris i tarifes segons el teu espai.' },
      { t: 'El conductor reserva', d: 'Reserva en línia o paga en arribar escanejant el QR.' },
      { t: 'Paga amb el mòbil', d: 'Pagament amb targeta al mòbil o amb targeta física al TPV.' },
      { t: 'Tu cobres', d: 'Sense efectiu per recollir i amb tot registrat.' },
    ],
    h2Usos: 'On encaixa el pàrquing amb QR',
    usos: ['Aparcaments municipals', 'Àrees d\'autocaravanes', 'Pàrquings de platja', 'Accessos a parcs naturals', 'Esdeveniments i festivals', 'Pàrquings privats'],
    faqs: [
      { p: 'Necessito un parquímetre?', r: 'No.', d: 'N\'hi ha prou amb un QR de pagament o un terminal SmartPay, segons el tipus de pàrquing.' },
      { p: 'Es pot reservar plaça?', r: 'Sí.', d: 'Control d\'accessos i pàrquing amb reserva en línia.' },
      { p: 'Com paga l\'usuari?', r: 'Amb el mòbil.', d: 'Escaneja el QR i paga amb targeta. També amb targeta física al TPV.' },
    ],
  },
  {
    slug: 'reserva-pernocta-autocaravanes', nombre: 'Reserva de caravaning (pernocta)', corto: 'Pernocta', icono: 'caravana', precio: 'caravaning',
    title: 'Reserva de pernocta per a àrees d\'autocaravanes | SmartPay',
    desc: 'Reserva en línia i pagament de pernocta per a àrees d\'autocaravanes i caravaning. Cobrament desatès amb QR per a ajuntaments i operadors. Des de 49 €/mes.',
    h1: 'Reserva de pernocta per a àrees d\'autocaravanes',
    intro: 'Els autocaravanistes reserven la plaça i paguen la nit des del mòbil. Tu converteixes una àrea de pernocta en una font d\'ingressos recurrent, sense recepció i sense paperassa.',
    img: 'acceso-parking-caravanas-barrera.webp', alt: "Barrera d’accés a un pàrquing d’autocaravanes amb reserva i pagament QR SmartPay, al costat d’una furgoneta DASTIONS",
    frase: ['Reserva la plaça.', 'Paga la nit.', 'Dorm tranquil.'],
    h2Pasos: 'Com funciona la reserva de pernocta',
    pasos: [
      { t: 'Publiques les places', d: 'Configura places, nits i serveis inclosos.' },
      { t: 'El viatger reserva', d: 'Tria la data i paga en línia abans d\'arribar o en arribar.' },
      { t: 'Accedeix amb el QR', d: 'La reserva li dona accés a l\'àrea i als serveis contractats.' },
      { t: 'Tu ho veus tot', d: 'Ocupació i cobraments connectats al núvol.' },
    ],
    h2Usos: 'On encaixa la reserva de pernocta',
    usos: ['Àrees d\'autocaravanes municipals', 'Àrees de caravaning privades', 'Parcs naturals', 'Càmpings i àrees de servei', 'Zones de costa', 'Pobles d\'interior'],
    faqs: [
      { p: 'Puc afegir aigua i llum a la pernocta?', r: 'Sí.', d: 'Activa només el que necessitis avui i amplia amb aigua, llum, aire o rentadors.' },
      { p: 'Quant costa?', r: 'Des de 49 €/mes.', d: 'Pack Arranque con Café: 1 servei inclòs. Serveis addicionals a 19 €/mes, sense IVA.' },
      { p: 'Necessito recepció?', r: 'No.', d: 'Reserva, pagament i accés funcionen sols, a qualsevol hora.' },
    ],
  },
  {
    slug: 'servei-d-aigua', nombre: 'Servei d\'aigua', corto: 'Aigua', icono: 'agua', precio: 'caravaning',
    title: 'Servei d\'aigua de pagament amb QR per a autocaravanes | SmartPay',
    desc: 'Cobra l\'ompliment d\'aigua en àrees d\'autocaravanes amb pagament QR desatès. Mòdul de bomba d\'aigua disponible. Per a ajuntaments i àrees de servei.',
    h1: 'Servei d\'aigua de pagament amb QR per a autocaravanes',
    intro: 'Cobrament per ús d\'aigua en àrees de caravaning i serveis públics. L\'usuari escaneja el QR, paga i l\'aigua surt. Disponible amb mòdul de bomba d\'aigua.',
    img: 'borne-agua-vaciado-autocaravanas.webp', alt: "Borne d’aigua i buidatge d’aigües negres per a autocaravanes amb pagament QR i contactless SmartPay",
    frase: ['Escaneja.', 'Paga.', 'L\'aigua surt.'],
    h2Pasos: 'Com funciona el servei d\'aigua amb QR',
    pasos: [
      { t: 'Instal·les el punt', d: 'Terminal SmartPay i, si cal, mòdul de bomba d\'aigua.' },
      { t: 'L\'usuari escaneja', d: 'Llegeix el QR del punt d\'aigua amb el mòbil.' },
      { t: 'Paga el servei', d: 'Pagament amb targeta al mòbil, sense monedes ni fitxes.' },
      { t: 'S\'activa l\'aigua', d: 'El servei s\'habilita quan es confirma el pagament.' },
    ],
    h2Usos: 'On encaixa el servei d\'aigua',
    usos: ['Àrees d\'autocaravanes', 'Punts de buidatge i ompliment', 'Sistemes de reg', 'Horts municipals', 'Fonts de servei', 'Ports esportius'],
    faqs: [
      { p: 'Serveix també per al reg?', r: 'Sí.', d: 'El sistema també està adaptat a sistemes de reg i serveis públics.' },
      { p: 'Cal canviar la instal·lació?', r: 'Depèn.', d: 'Hi ha un mòdul de bomba d\'aigua com a accessori. T\'assessorem segons el teu punt.' },
      { p: 'Es cobra amb monedes?', r: 'No.', d: 'Pagament amb el mòbil per QR o amb targeta. Sense efectiu per recollir.' },
    ],
  },
  {
    slug: 'punts-de-llum', nombre: 'Punts de llum', corto: 'Llum', icono: 'luz', precio: 'caravaning',
    title: 'Punts de llum de pagament amb QR per a autocaravanes | SmartPay',
    desc: 'Cobra l\'electricitat en àrees d\'autocaravanes amb pagament QR. Comptador d\'energia de 16 A a 120 A i cobrament desatès per ús. Packs des de 49 €/mes.',
    h1: 'Punts de llum de pagament amb QR per a autocaravanes',
    intro: 'Cobrament per ús d\'energia amb comptador de 16 A a 120 A. L\'autocaravanista connecta, escaneja el QR i paga la llum que necessita, sense dependre de ningú.',
    img: 'borne-luz-azul-autocaravanas.webp', alt: "Tòtem de llum blau amb quatre preses elèctriques i pagament QR SmartPay en una àrea d’autocaravanes",
    frase: ['Connecta.', 'Escaneja.', 'Paga només el que gasta.'],
    h2Pasos: 'Com funcionen els punts de llum amb QR',
    pasos: [
      { t: 'Comptador d\'energia', d: 'Mesura de 16 A a 120 A a cada punt.' },
      { t: 'L\'usuari connecta', d: 'Endolla el vehicle al punt de llum.' },
      { t: 'Escaneja i paga', d: 'Paga des del mòbil de manera fàcil i segura.' },
      { t: 'Energia activa', d: 'El punt s\'habilita després del pagament.' },
    ],
    h2Usos: 'On encaixen els punts de llum',
    usos: ['Àrees d\'autocaravanes', 'Càmpings', 'Ports esportius', 'Mercats i fires', 'Recintes d\'esdeveniments', 'Zones de servei municipals'],
    faqs: [
      { p: 'Quina potència admet?', r: '16 A a 120 A.', d: 'Comptador d\'energia de 16 A a 120 A, segons la instal·lació.' },
      { p: 'Funciona sense xarxa elèctrica al terminal?', r: 'Amb mòdul solar.', d: 'Hi ha un mòdul solar com a accessori per al terminal. Consulta el teu cas.' },
      { p: 'Ho puc combinar amb aigua i pernocta?', r: 'Sí.', d: 'Pack Trío Rueda Feliz: 3 serveis inclosos per 99 €/mes, sense IVA.' },
    ],
  },
  {
    slug: 'servei-d-aire', nombre: 'Servei d\'aire', corto: 'Aire', icono: 'aire', precio: 'caravaning',
    title: 'Servei d\'aire amb pagament QR per a benzineres | SmartPay',
    desc: 'Cobra l\'inflat de pneumàtics amb pagament QR desatès a benzineres, àrees d\'autoservei i àrees d\'autocaravanes. Sense monedes, des del mòbil.',
    h1: 'Servei d\'aire de pagament amb QR',
    intro: 'Cobrament per ús d\'aire a benzineres, àrees d\'autoservei i àrees de caravaning. El conductor escaneja el QR, paga amb el mòbil i el compressor s\'activa.',
    img: 'servicio-aire-inflado-neumaticos.webp', alt: "Pal d’\u0007ire per inflar pneumàtics amb manòmetre i mànega en una estació de servei",
    frase: ['Sense monedes.', 'Sense fitxes.', 'Aire quan el necessites.'],
    h2Pasos: 'Com funciona el servei d\'aire amb QR',
    pasos: [
      { t: 'Connectes el compressor', d: 'SmartPay controla el servei d\'aire.' },
      { t: 'El conductor escaneja', d: 'Llegeix el QR del punt d\'aire.' },
      { t: 'Paga amb el mòbil', d: 'Pagament amb targeta, ràpid i segur.' },
      { t: 'S\'activa l\'aire', d: 'El servei funciona durant el temps pagat.' },
    ],
    h2Usos: 'On encaixa el servei d\'aire',
    usos: ['Benzineres', 'Àrees d\'autoservei', 'Àrees d\'autocaravanes', 'Tallers', 'Rentadors', 'Pàrquings'],
    faqs: [
      { p: 'Cal personal?', r: 'No.', d: 'Servei desatès: el client paga i fa servir l\'aire tot sol.' },
      { p: 'Admet targeta física?', r: 'Sí.', d: 'Amb TPV lector de targetes bancàries, a més del pagament QR.' },
      { p: 'Puc afegir-hi altres serveis?', r: 'Sí.', d: 'Amplia a aigua, rentat o altres serveis quan ho necessitis.' },
    ],
  },
  {
    slug: 'rentadors', nombre: 'Rentadors', corto: 'Rentadors', icono: 'lavado', precio: 'qr',
    title: 'Pagament QR per a rentadors de cotxes i autocaravanes | SmartPay',
    desc: 'Cobrament desatès per a rentadors de cotxes i autocaravanes: pagament QR des del mòbil o targeta al TPV, tiquets i factures. Sense monedes ni fitxes.',
    h1: 'Pagament QR per a rentadors de cotxes i autocaravanes',
    intro: 'Connecta el teu rentador a SmartPay: el client paga el programa des del mòbil o amb targeta, rep el tiquet i renta. Sense canvi de monedes ni fitxes.',
    img: 'lavadero-coches.webp', alt: 'Cotxe dins d\'un túnel de rentat amb raspalls vermells, servei de rentat amb pagament QR',
    frase: ['Tria el programa.', 'Paga amb el mòbil.', 'A rentar.'],
    h2Pasos: 'Com funciona el rentador amb pagament QR',
    pasos: [
      { t: 'Connectes el rentador', d: 'Box, túnel o pont de rentat.' },
      { t: 'El client escaneja', d: 'Llegeix el QR del box o fa servir el terminal.' },
      { t: 'Paga i rep el tiquet', d: 'Impressora integrada i factura senzilla.' },
      { t: 'El programa arrenca', d: 'Sense fitxes ni monedes.' },
    ],
    h2Usos: 'On encaixa el pagament en rentadors',
    usos: ['Rentadors de cotxes', 'Rentat d\'autocaravanes', 'Benzineres', 'Àrees d\'autoservei', 'Rentat de camions', 'Aspiradors'],
    faqs: [
      { p: 'Puc fer factura?', r: 'Sí.', d: 'Tiquets i factures: impressora integrada i sol·licitud de factura senzilla.' },
      { p: 'Resisteix l\'exterior?', r: 'Sí.', d: 'Disseny antivandàlic, pensat per reduir danys ocasionals.' },
      { p: 'Quant costa?', r: 'Des de 19 €/mes.', d: 'QR de pagament o TPV des de 19 €/mes per servei, sense IVA.' },
    ],
  },
  {
    slug: 'venda-d-entrades', nombre: 'Venda d\'entrades per a esdeveniments', corto: 'Entrades', icono: 'ticket', precio: 'qr',
    title: 'Venda d\'entrades amb QR per a esdeveniments | SmartPay',
    desc: 'Venda d\'entrades i control d\'aforament amb QR per a esdeveniments, festivals i recintes temporals. Pagament des del mòbil i accés amb codi QR.',
    h1: 'Venda d\'entrades amb QR per a esdeveniments i festivals',
    intro: 'Ven entrades, cobra serveis i controla l\'aforament en esdeveniments i zones amb aforament restringit. L\'assistent compra des del mòbil i entra amb el seu QR.',
    img: 'app-panel-movil-ca.webp', alt: "Mòbil amb l’app SmartPay: panell de control amb ingressos, aforament, consum d’aigua i llum i estat dels serveis", contain: true,
    frase: ['Compra l\'entrada.', 'Ensenya el QR.', 'Gaudeix.'],
    h2Pasos: 'Com funciona la venda d\'entrades amb QR',
    pasos: [
      { t: 'Crees l\'esdeveniment', d: 'Entrades, horaris i aforament màxim.' },
      { t: 'L\'assistent compra', d: 'Paga des del mòbil amb targeta.' },
      { t: 'Rep el seu QR', d: 'L\'entrada arriba al mòbil com a codi QR.' },
      { t: 'Control d\'accés', d: 'Es valida a l\'entrada i es controla l\'aforament.' },
    ],
    h2Usos: 'On encaixa la venda d\'entrades',
    usos: ['Festivals', 'Festes majors', 'Recintes temporals', 'Fires i mercats', 'Visites guiades', 'Donatius i actes benèfics'],
    faqs: [
      { p: 'Controla l\'aforament?', r: 'Sí.', d: 'Controls d\'aforament en esdeveniments i zones amb aforament restringit.' },
      { p: 'Serveix per a donatius?', r: 'Sí.', d: 'També per a donacions en centres benèfics.' },
      { p: 'Quant costa?', r: 'Des de 19 €/mes.', d: 'QR de pagament per a serveis digitals: 19 €/mes, sense IVA, més comissions per pagament.' },
    ],
  },
  {
    slug: 'bascules-de-camions', nombre: 'Bàscules de camions', corto: 'Bàscules', icono: 'bascula', precio: 'bascula',
    title: 'Pagament en bàscules de camions i municipals | SmartPay',
    desc: 'Cobrament desatès de pesades en bàscules de camions i bàscules municipals: TPV lector de targetes, pagament QR i tiquet imprès. Des de 19 €/mes.',
    h1: 'Pagament en bàscules de camions i bàscules municipals',
    intro: 'El transportista pesa, paga amb targeta o amb el mòbil i s\'endú el tiquet. Ideal per a bàscules públiques i municipals que funcionen sense personal.',
    img: 'bascula-camiones-control-barrera.webp', alt: "Camió sobre una bàscula de pesatge amb barrera i sistema de control SmartPay",
    frase: ['Pesa.', 'Paga.', 'Tiquet a la mà.'],
    h2Pasos: 'Com funciona el pagament a la bàscula',
    pasos: [
      { t: 'El camió pesa', d: 'La bàscula registra la pesada.' },
      { t: 'Paga al terminal', d: 'TPV lector de targetes bancàries o QR.' },
      { t: 'Tiquet imprès', d: 'Impressora integrada i factura senzilla.' },
      { t: 'Tot registrat', d: 'Pesades i cobraments connectats al núvol.' },
    ],
    h2Usos: 'On encaixa el pagament en bàscules',
    usos: ['Bàscules municipals', 'Bàscules públiques', 'Cooperatives agrícoles', 'Pedreres i àrids', 'Plantes de reciclatge', 'Polígons industrials'],
    faqs: [
      { p: 'Accepta targeta física?', r: 'Sí.', d: 'TPV lector de targetes bancàries: 19 €/mes amb 1 servei inclòs, sense IVA.' },
      { p: 'Dona tiquet?', r: 'Sí.', d: 'Impressora integrada al terminal. Factura a petició.' },
      { p: 'Cal algú a la bàscula?', r: 'No.', d: 'La pesada i el cobrament funcionen de manera desatesa.' },
    ],
  },
  {
    slug: 'serveis-desatesos', nombre: 'Serveis desatesos', corto: 'Desatesos', icono: 'qr', precio: 'qr',
    title: 'Pagament QR per a serveis públics desatesos | SmartPay',
    desc: 'Plataforma de pagament QR per a serveis públics desatesos: reg, accessos, donatius, bàscules i més. Cobra sense personal i millora l\'atenció ciutadana.',
    h1: 'Serveis desatesos amb pagament QR per a serveis públics',
    intro: 'Cobra serveis sense dependre de personal presencial i amb una operativa simple per a l\'usuari final. Una plataforma de gestió per a serveis públics que millora l\'atenció ciutadana.',
    img: 'totem-lector-qr-reserva.webp', alt: "Usuari escanejant el QR de la seva reserva al lector d’un tòtem SmartPay",
    frase: ['Sense horaris.', 'Sense personal.', 'Servei sempre obert.'],
    h2Pasos: 'Com funcionen els serveis desatesos',
    pasos: [
      { t: 'Tries el servei', d: 'Aigua, reg, accessos, donatius, bàscules…' },
      { t: 'Col·loques el QR o el terminal', d: 'Exterior estàndard o de paret, fàcil d\'instal·lar.' },
      { t: 'El ciutadà paga', d: 'Des del mòbil, de manera fàcil i segura.' },
      { t: 'Gestiones en remot', d: 'Accés remot per internet.' },
    ],
    h2Usos: 'On encaixen els serveis desatesos',
    usos: ['Ajuntaments', 'Sistemes de reg', 'Donatius', 'Àrees d\'autoservei', 'Benzineres', 'Operadors privats'],
    faqs: [
      { p: 'Quins serveis puc cobrar?', r: 'Gairebé qualsevol.', d: 'Obert a diferents necessitats: si el teu servei es pot activar, es pot cobrar.' },
      { p: 'És segur?', r: 'Sí.', d: 'Pagament amb targeta bancària i web amb la màxima prioritat en seguretat.' },
      { p: 'I si vull alguna cosa a mida?', r: 'En parlem.', d: 'T\'ajudem a plantejar una proposta personalitzada.' },
    ],
  },
];
