// ─────────────────────────────────────────────────────────────────────────────
// ALL THE CONTENT OF THE SMARTPAY WEBSITE (ENGLISH VERSION) LIVES HERE.
// Change a text, save and run:  node build.mjs   (regenerates every page)
// Anything marked  PROVISIONAL  is pending confirmation by Oriol.
// Texts taken from landing.appsmartpay.com and www.appsmartpay.com (Dec. 2026).
// ─────────────────────────────────────────────────────────────────────────────

export const SITIO = {
  // PROVISIONAL: final domain of the new website (used in canonical, sitemap and structured data)
  url: process.env.SITIO_URL || 'https://www.appsmartpay.com', // dominio: lo fija el workflow de publicación
  nombre: 'SmartPay',
  empresa: 'Digital Application Solutions SL',
  marca: 'DASTIONS',
  emailComercial: 'tienda@dastions.com',   // landing.appsmartpay.com
  emailInfo: 'info@dastions.com',          // www.appsmartpay.com/contact
  telefono: '+34 977 13 12 06',
  telefonoHref: '+34977131206',
  ciudad: 'Tarragona',
  pais: 'Spain',
  horario: 'Monday to Friday, 10:00 to 13:00 and 15:00 to 17:00',
  horarioSchema: ['Mo-Fr 10:00-13:00', 'Mo-Fr 15:00-17:00'],
  app: 'https://app.appsmartpay.com',
  legal: 'https://www.appsmartpay.com/terms-conditions/',      // PROVISIONAL: links to the current website
  privacidad: 'https://landing.appsmartpay.com/#/legal/privacidad', // PROVISIONAL
  avisoLegal: 'https://landing.appsmartpay.com/#/legal',        // PROVISIONAL
  redes: [], // No SmartPay social media found on the current websites. Add { nombre, url } here.
  promo: 'Current offer: try it free for 3 months',
};

// Word that changes in the home page headline: "Charge for ___ with a QR"
export const HERO_PALABRAS = [
  { t: 'access', icono: 'acceso' },
  { t: 'parking', icono: 'parking' },
  { t: 'overnight stays', icono: 'caravana' },
  { t: 'water', icono: 'agua' },
  { t: 'electricity', icono: 'luz' },
  { t: 'air', icono: 'aire' },
  { t: 'car washes', icono: 'lavado' },
  { t: 'tickets', icono: 'ticket' },
  { t: 'weighing', icono: 'bascula' },
];

export const CLIENTES = ['Local councils', 'Natural parks', 'Petrol stations', 'Self-service areas', 'Private operators', 'Festivals and temporary venues'];

export const CARACTERISTICAS = [
  { t: 'Vandal-resistant design', d: 'Built to minimise accidental damage and vandalism.' },
  { t: 'Secure payments', d: 'Online payment security comes first, by bank card and web.' },
  { t: 'Tickets and invoices', d: 'Built-in printer. Users can request an invoice in a few taps.' },
  { t: 'Ergonomic design', d: 'Standard outdoor or wall-mounted design, easy to install.' },
  { t: 'Cloud-connected', d: 'Remote access over the internet to manage every point.' },
  { t: 'Multiple services', d: 'One system that adapts to different needs and services.' },
];

export const PASOS = [
  { t: 'You set up the service', d: 'Access, parking, overnight stays, water, electricity, air, ticketing or weighbridge.' },
  { t: 'The user pays', d: 'Through the booking flow or at the service point, in a smooth, direct experience.' },
  { t: 'You earn more', d: 'Collect payments easily, with less manual work and a model built to grow.' },
];

export const RESPUESTAS = [
  { grande: '€19.', p: 'How much does it cost to get started?', d: 'From €19/month per service, excl. VAT. Motorhome packs from €49/month.' },
  { grande: 'No.', p: 'Do I need staff?', d: 'Payment is unattended: users pay and use the service with nobody on site.' },
  { grande: 'Yes.', p: 'Can I add more later?', d: 'Start with one service and add more as your area grows: €19 per extra service.' },
  { grande: 'Leasing.', p: 'What about the investment?', d: 'Leasing and concession options available. Low investment to upgrade your services.' },
];

export const TARIFAS = {
  nota: 'All prices are monthly and exclude VAT. For motorhome areas, the base price includes the number of services shown; you can add more at the same unit price.',
  grupos: [
    { titulo: 'Access control (natural parks)', texto: 'Barrier or controlled access with online booking. A simple plan for spaces where entry control comes first.',
      planes: [{ n: 'Barrier', s: 'Controlled area with online booking', inc: '1 service included', p: 89, desde: true, medida: true }] },
    { titulo: 'Motorhome services', texto: 'Packs based on how many services you want to digitise (water, electricity, overnight stays, etc.). As you grow, you only pay for each extra service.',
      planes: [
        { n: 'Arranque con Café', s: 'Small areas just getting started', inc: '1 service included', p: 49, extra: 19 },
        { n: 'Trío Rueda Feliz', s: 'Areas with a varied offer', inc: '3 services included', p: 99, extra: 19, destacado: true },
        { n: 'Enterprise', s: 'Consulting projects and large sites', inc: 'Services tailored to the project', consultar: true },
      ] },
    { titulo: 'Other services', texto: 'Payments for other services such as car washes, event ticketing, truck weighbridges and more.',
      planes: [
        { n: 'Weighbridge', s: 'Bank card reader POS terminal', inc: '1 service included', p: 19 },
        { n: 'QR Payment', s: 'Payment QR for digital services', inc: '1 service included', p: 19 },
      ] },
  ],
  extras: [
    { t: 'Transaction fees', d: '€0.10 to €0.15 + 2% of the amount when the customer does not set up Redsys or pays by physical card at the POS terminal.' },
    { t: 'VAT', d: 'Prices exclude VAT.' },
    { t: 'Remote support', d: '€55/h for public administrations, invoiced at month end with delivery notes.' },
  ],
};

export const PRODUCTOS = [
  { n: 'Terminal Basic', s: 'Rental or purchase', img: 'terminal-basic-poste-azul.webp', foto: true, alt: "SmartPay post with QR reader, intercom and card payment terminal, installed in a car park" },
  { n: 'Tótem', s: 'Rental or purchase', img: 'totem-qr-smartpay.webp', foto: true, alt: "SmartPay kiosk with QR reader: the user scans their booking with their phone" },
  { n: 'Water pump module', s: 'Accessory', img: 'modulo-bomba-agua.webp', alt: 'Water pump kit for paid water service in motorhome areas' },
  { n: 'Solar module', s: 'Accessory', img: 'modulo-solar.webp', alt: 'Solar kit with panel, charge controller and battery for off-grid SmartPay terminals' },
  { n: 'Thermal module', s: 'Accessory', img: 'modulo-termico.webp', alt: 'Thermal module for the electrical cabinets of outdoor payment terminals' },
  { n: 'City Plan', s: 'Web service', img: 'city-plan.webp', alt: 'Illustration of the SmartPay City plan for cities' },
  { n: 'Town Plan', s: 'Web service', img: 'town-plan.webp', alt: 'Illustration of the SmartPay Town plan for towns and villages' },
];

// ─── SERVICIOS: one page per service ─────────────────────────────────────────
// precio: 'accesos' | 'caravaning' | 'bascula' | 'qr'  (pricing block shown)
export const SERVICIOS = [
  {
    slug: 'access-control', nombre: 'Access control', icono: 'acceso', precio: 'accesos',
    title: 'QR Payment Access Control for Natural Parks | SmartPay',
    desc: 'Barrier or controlled access with online booking and unattended QR payment for natural parks, reservoirs and public spaces. From €89/month excl. VAT.',
    h1: 'Access control with QR payment for natural parks',
    intro: 'Barrier or controlled access with online booking. Visitors book and pay on their phone, show their QR code at the kiosk and the barrier opens. No ticket office, no staff at the gate.',
    img: 'barrera-acceso-parque-natural.webp', alt: "Automatic barrier with SmartPay QR payment kiosk and solar street light at the entrance to a natural park",
    frase: ['No ticket office.', 'No queues.', 'Only those who booked get in.'],
    h2Pasos: 'How QR access control works',
    pasos: [
      { t: 'Online booking', d: 'Visitors pick a day and book their entry or space on their phone.' },
      { t: 'Secure payment', d: 'They pay by bank card online, with top-level security.' },
      { t: 'Scan the QR', d: 'On arrival, they show their booking QR at the kiosk reader.' },
      { t: 'The barrier opens', d: 'Only those who booked get in, and you stay in control of capacity.' },
    ],
    h2Usos: 'Where access control fits',
    usos: ['Natural parks', 'Dams and reservoirs', 'Restricted-capacity areas', 'Forest tracks and trails', 'Municipal venues', 'Mountain car parks'],
    faqs: [
      { p: 'Can I limit capacity?', r: 'Yes.', d: 'Control capacity in restricted-access areas: only visitors with a booking get through.' },
      { p: 'Do I need staff at the entrance?', r: 'No.', d: 'Payment is unattended. The barrier opens with the booking QR.' },
      { p: 'Can I manage it remotely?', r: 'Yes, from the cloud.', d: 'Terminals are connected and managed remotely over the internet.' },
    ],
  },
  {
    slug: 'parking', nombre: 'Parking', icono: 'parking', precio: 'caravaning',
    title: 'Parking with QR Payment and Online Booking | SmartPay',
    desc: 'Charge for parking unattended: online booking, QR payment by phone or card at the POS terminal. For local councils, motorhome areas and private operators.',
    h1: 'Parking with QR payment and online booking',
    intro: 'Turn a car park into an income stream that is easy to manage. Drivers book or pay on their phone by scanning a QR code, with no complicated pay-and-display machines and no staff.',
    img: 'parking-caravanas-totem-pago.webp', alt: "SmartPay payment kiosk in a motorhome car park next to the signage of a mountain resort",
    frase: ['Park.', 'Scan.', 'Pay on your phone.'],
    h2Pasos: 'How QR parking payment works',
    pasos: [
      { t: 'You set up the car park', d: 'Spaces, opening hours and rates to suit your site.' },
      { t: 'The driver books', d: 'Book online or pay on arrival by scanning the QR.' },
      { t: 'Pay by phone', d: 'Card payment on the phone or with a physical card at the POS terminal.' },
      { t: 'You get paid', d: 'No cash to collect and everything on record.' },
    ],
    h2Usos: 'Where QR parking fits',
    usos: ['Municipal car parks', 'Motorhome areas', 'Beach car parks', 'Natural park entrances', 'Events and festivals', 'Private car parks'],
    faqs: [
      { p: 'Do I need a parking meter?', r: 'No.', d: 'A payment QR or a SmartPay terminal is all you need, depending on the type of car park.' },
      { p: 'Can drivers book a space?', r: 'Yes.', d: 'Access control and parking with online booking.' },
      { p: 'How do users pay?', r: 'By phone.', d: 'They scan the QR and pay by card. Physical cards also work at the POS terminal.' },
    ],
  },
  {
    slug: 'motorhome-overnight-booking', nombre: 'Motorhome bookings (overnight stays)', corto: 'Overnight stays', icono: 'caravana', precio: 'caravaning',
    title: 'Overnight Booking for Motorhome Areas | SmartPay',
    desc: 'Online booking and payment of overnight stays for motorhome and campervan areas. Unattended QR payment for councils and operators. Packs from €49/month.',
    h1: 'Overnight stay booking for motorhome areas',
    intro: 'Motorhome travellers book their pitch and pay for the night on their phone. You turn an overnight area into a recurring income stream, with no reception desk and no paperwork.',
    img: 'acceso-parking-caravanas-barrera.webp', alt: "Entrance barrier to a motorhome park with SmartPay booking and QR payment, next to a DASTIONS van",
    frase: ['Book the pitch.', 'Pay for the night.', 'Sleep easy.'],
    h2Pasos: 'How overnight booking works',
    pasos: [
      { t: 'You list your pitches', d: 'Set up pitches, nights and included services.' },
      { t: 'The traveller books', d: 'They choose a date and pay online before or on arrival.' },
      { t: 'Access with a QR', d: 'The booking gives access to the area and the services purchased.' },
      { t: 'You see everything', d: 'Occupancy and payments connected in the cloud.' },
    ],
    h2Usos: 'Where overnight booking fits',
    usos: ['Municipal motorhome areas', 'Private motorhome areas', 'Natural parks', 'Campsites and service areas', 'Coastal areas', 'Inland villages'],
    faqs: [
      { p: 'Can I add water and electricity to overnight stays?', r: 'Yes.', d: 'Turn on only what you need today and add water, electricity, air or car washes later.' },
      { p: 'How much does it cost?', r: 'From €49/month.', d: 'Arranque con Café pack: 1 service included. Extra services at €19/month, excl. VAT.' },
      { p: 'Do I need a reception desk?', r: 'No.', d: 'Booking, payment and access run on their own, around the clock.' },
    ],
  },
  {
    slug: 'water-service', nombre: 'Water service', corto: 'Water', icono: 'agua', precio: 'caravaning',
    title: 'Pay-per-Use Water Service with QR for Motorhomes | SmartPay',
    desc: 'Charge for water refills in motorhome areas with unattended QR payment. Water pump module available. For local councils, service areas and private operators.',
    h1: 'Paid water service with QR for motorhomes',
    intro: 'Pay-per-use water for motorhome areas and public services. The user scans the QR, pays and the water flows. Available with a water pump module.',
    img: 'borne-agua-vaciado-autocaravanas.webp', alt: "Motorhome water and black-water dump station with SmartPay QR and contactless payment",
    frase: ['Scan.', 'Pay.', 'The water flows.'],
    h2Pasos: 'How the QR water service works',
    pasos: [
      { t: 'You install the point', d: 'A SmartPay terminal and, if needed, a water pump module.' },
      { t: 'The user scans', d: 'They read the water point QR with their phone.' },
      { t: 'They pay for the service', d: 'Card payment on the phone, no coins or tokens.' },
      { t: 'The water turns on', d: 'The service is enabled once payment is confirmed.' },
    ],
    h2Usos: 'Where the water service fits',
    usos: ['Motorhome areas', 'Waste disposal and fill-up points', 'Irrigation systems', 'Community gardens', 'Service fountains', 'Marinas'],
    faqs: [
      { p: 'Does it work for irrigation too?', r: 'Yes.', d: 'The system is also adapted for irrigation systems and public services.' },
      { p: 'Do I need to change my installation?', r: 'It depends.', d: 'A water pump module is available as an accessory. We will advise you based on your site.' },
      { p: 'Is it coin-operated?', r: 'No.', d: 'Payment by phone via QR or by card. No cash to collect.' },
    ],
  },
  {
    slug: 'electric-hook-ups', nombre: 'Electric hook-ups', corto: 'Electricity', icono: 'luz', precio: 'caravaning',
    title: 'Paid Electric Hook-Ups with QR for Motorhomes | SmartPay',
    desc: 'Charge for electricity in motorhome areas with QR payment. Energy meter from 16 A to 120 A, unattended pay-per-use billing. Packs from €49/month.',
    h1: 'Paid electric hook-ups with QR for motorhomes',
    intro: 'Pay-per-use energy with a meter from 16 A to 120 A. Motorhome travellers plug in, scan the QR and pay for the power they need, without relying on anyone.',
    img: 'borne-luz-azul-autocaravanas.webp', alt: "Blue electric hook-up pillar with four sockets and SmartPay QR payment in a motorhome area",
    frase: ['Plug in.', 'Scan.', 'Pay only for what you use.'],
    h2Pasos: 'How QR electric hook-ups work',
    pasos: [
      { t: 'Energy meter', d: 'Metering from 16 A to 120 A at every point.' },
      { t: 'The user plugs in', d: 'They connect their vehicle to the hook-up point.' },
      { t: 'Scan and pay', d: 'They pay on their phone, quickly and securely.' },
      { t: 'Power on', d: 'The point is enabled after payment.' },
    ],
    h2Usos: 'Where electric hook-ups fit',
    usos: ['Motorhome areas', 'Campsites', 'Marinas', 'Markets and fairs', 'Event venues', 'Municipal service areas'],
    faqs: [
      { p: 'What power does it support?', r: '16 A to 120 A.', d: 'Energy meter from 16 A to 120 A, depending on the installation.' },
      { p: 'Does the terminal work without mains power?', r: 'With a solar module.', d: 'A solar module is available as an accessory for the terminal. Ask us about your case.' },
      { p: 'Can I combine it with water and overnight stays?', r: 'Yes.', d: 'Trío Rueda Feliz pack: 3 services included for €99/month, excl. VAT.' },
    ],
  },
  {
    slug: 'air-service', nombre: 'Air service', corto: 'Air', icono: 'aire', precio: 'caravaning',
    title: 'Paid Tyre Air Service with QR for Petrol Stations | SmartPay',
    desc: 'Charge for tyre inflation with unattended QR payment at petrol stations, self-service areas and motorhome areas. No coins needed, just a phone.',
    h1: 'Paid air service with QR',
    intro: 'Pay-per-use air at petrol stations, self-service areas and motorhome areas. Drivers scan the QR, pay by phone and the compressor starts.',
    img: 'servicio-aire-inflado-neumaticos.webp', alt: "Tyre inflation air station with pressure gauge and hose at a service station",
    frase: ['No coins.', 'No tokens.', 'Air when you need it.'],
    h2Pasos: 'How the QR air service works',
    pasos: [
      { t: 'You connect the compressor', d: 'SmartPay controls the air service.' },
      { t: 'The driver scans', d: 'They read the air point QR.' },
      { t: 'Pay by phone', d: 'Card payment, fast and secure.' },
      { t: 'The air turns on', d: 'The service runs for the time paid.' },
    ],
    h2Usos: 'Where the air service fits',
    usos: ['Petrol stations', 'Self-service areas', 'Motorhome areas', 'Garages', 'Car washes', 'Car parks'],
    faqs: [
      { p: 'Do I need staff?', r: 'No.', d: 'Unattended service: customers pay and use the air on their own.' },
      { p: 'Does it take physical cards?', r: 'Yes.', d: 'With a bank card reader POS terminal, as well as QR payment.' },
      { p: 'Can I add other services?', r: 'Yes.', d: 'Expand to water, car washing or other services whenever you need.' },
    ],
  },
  {
    slug: 'car-washes', nombre: 'Car washes', corto: 'Car washes', icono: 'lavado', precio: 'qr',
    title: 'QR Payment for Car and Motorhome Washes | SmartPay',
    desc: 'Unattended payment for car and motorhome washes: QR payment by phone or card at the POS terminal, tickets and invoices. No coins or tokens needed.',
    h1: 'QR payment for car and motorhome washes',
    intro: 'Connect your car wash to SmartPay: customers pay for the programme by phone or card, get their ticket and wash. No change, no coins, no tokens.',
    img: 'lavadero-coches.webp', alt: 'Car inside a wash tunnel with red brushes, car wash service with QR payment',
    frase: ['Choose the programme.', 'Pay by phone.', 'Start washing.'],
    h2Pasos: 'How QR payment works at car washes',
    pasos: [
      { t: 'You connect the car wash', d: 'Wash bay, tunnel or rollover.' },
      { t: 'The customer scans', d: 'They read the bay QR or use the terminal.' },
      { t: 'Pay and get a ticket', d: 'Built-in printer and simple invoicing.' },
      { t: 'The programme starts', d: 'No tokens or coins.' },
    ],
    h2Usos: 'Where car wash payments fit',
    usos: ['Car washes', 'Motorhome washes', 'Petrol stations', 'Self-service areas', 'Truck washes', 'Vacuum stations'],
    faqs: [
      { p: 'Can I issue invoices?', r: 'Yes.', d: 'Tickets and invoices: built-in printer and easy invoice requests.' },
      { p: 'Can it handle outdoor use?', r: 'Yes.', d: 'Vandal-resistant design, built to minimise accidental damage.' },
      { p: 'How much does it cost?', r: 'From €19/month.', d: 'Payment QR or POS terminal from €19/month per service, excl. VAT.' },
    ],
  },
  {
    slug: 'event-ticketing', nombre: 'Event ticketing', corto: 'Ticketing', icono: 'ticket', precio: 'qr',
    title: 'QR Ticketing for Events and Festivals | SmartPay',
    desc: 'Ticket sales and capacity control with QR codes for events, festivals and temporary venues. Attendees pay by phone and get in with a QR code.',
    h1: 'QR ticketing for events and festivals',
    intro: 'Sell tickets, charge for services and control capacity at events and restricted-capacity areas. Attendees buy on their phone and get in with their QR.',
    img: 'app-panel-movil-en.webp', alt: "Phone showing the SmartPay app: control panel with revenue, occupancy, water and power use and service status", contain: true,
    frase: ['Buy the ticket.', 'Show the QR.', 'Enjoy.'],
    h2Pasos: 'How QR ticketing works',
    pasos: [
      { t: 'You create the event', d: 'Tickets, times and maximum capacity.' },
      { t: 'The attendee buys', d: 'They pay by card on their phone.' },
      { t: 'They get their QR', d: 'The ticket arrives on their phone as a QR code.' },
      { t: 'Access control', d: 'It is validated at the entrance and capacity is controlled.' },
    ],
    h2Usos: 'Where ticketing fits',
    usos: ['Festivals', 'Local festivities', 'Temporary venues', 'Fairs and markets', 'Guided tours', 'Donations and charity events'],
    faqs: [
      { p: 'Does it control capacity?', r: 'Yes.', d: 'Capacity control at events and in restricted-capacity areas.' },
      { p: 'Can it be used for donations?', r: 'Yes.', d: 'It also works for donations at charities.' },
      { p: 'How much does it cost?', r: 'From €19/month.', d: 'Payment QR for digital services: €19/month, excl. VAT, plus transaction fees.' },
    ],
  },
  {
    slug: 'truck-weighbridges', nombre: 'Truck weighbridges', corto: 'Weighbridges', icono: 'bascula', precio: 'bascula',
    title: 'Payment for Truck and Municipal Weighbridges | SmartPay',
    desc: 'Unattended payment for weighings at truck and municipal weighbridges: bank card reader POS terminal, QR payment and printed ticket. From €19/month.',
    h1: 'Payment for truck and municipal weighbridges',
    intro: 'The haulier weighs, pays by card or phone and takes their ticket. Ideal for public and municipal weighbridges that run without staff.',
    img: 'bascula-camiones-control-barrera.webp', alt: "Truck on a weighbridge with barrier and SmartPay control system",
    frase: ['Weigh.', 'Pay.', 'Ticket in hand.'],
    h2Pasos: 'How weighbridge payment works',
    pasos: [
      { t: 'The truck is weighed', d: 'The weighbridge records the weighing.' },
      { t: 'Pay at the terminal', d: 'Bank card reader POS terminal or QR.' },
      { t: 'Printed ticket', d: 'Built-in printer and simple invoicing.' },
      { t: 'Everything on record', d: 'Weighings and payments connected in the cloud.' },
    ],
    h2Usos: 'Where weighbridge payments fit',
    usos: ['Municipal weighbridges', 'Public weighbridges', 'Agricultural cooperatives', 'Quarries and aggregates', 'Recycling plants', 'Industrial estates'],
    faqs: [
      { p: 'Does it accept physical cards?', r: 'Yes.', d: 'Bank card reader POS terminal: €19/month with 1 service included, excl. VAT.' },
      { p: 'Does it print a ticket?', r: 'Yes.', d: 'Printer built into the terminal. Invoice on request.' },
      { p: 'Do I need someone at the weighbridge?', r: 'No.', d: 'Weighing and payment run unattended.' },
    ],
  },
  {
    slug: 'unattended-services', nombre: 'Unattended services', corto: 'Unattended', icono: 'qr', precio: 'qr',
    title: 'Unattended QR Payment for Public Services | SmartPay',
    desc: 'QR payment platform for unattended public services: irrigation, access, donations, weighbridges and more. Charge without staff and improve public service.',
    h1: 'Unattended QR payment for public services',
    intro: 'Charge for services without relying on on-site staff, with a simple process for the end user. A management platform for public services that improves service to citizens.',
    img: 'totem-lector-qr-reserva.webp', alt: "User scanning their booking QR code on the reader of a SmartPay kiosk",
    frase: ['No opening hours.', 'No staff.', 'Always open.'],
    h2Pasos: 'How unattended services work',
    pasos: [
      { t: 'You choose the service', d: 'Water, irrigation, access, donations, weighbridges…' },
      { t: 'You place the QR or terminal', d: 'Standard outdoor or wall-mounted, easy to install.' },
      { t: 'The citizen pays', d: 'On their phone, quickly and securely.' },
      { t: 'You manage it remotely', d: 'Remote access over the internet.' },
    ],
    h2Usos: 'Where unattended services fit',
    usos: ['Local councils', 'Irrigation systems', 'Donations', 'Self-service areas', 'Petrol stations', 'Private operators'],
    faqs: [
      { p: 'Which services can I charge for?', r: 'Almost any.', d: 'Open to different needs: if your service can be switched on, it can be charged for.' },
      { p: 'Is it secure?', r: 'Yes.', d: 'Bank card and web payments with security as the top priority.' },
      { p: 'What if I need something bespoke?', r: "Let's talk.", d: 'We will help you put together a tailored proposal.' },
    ],
  },
];
