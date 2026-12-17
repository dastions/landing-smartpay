// ─────────────────────────────────────────────────────────────────────────────
// TODO EL CONTENIDO DE LA WEB SMARTPAY ESTÁ AQUÍ.
// Cambia un texto, guarda y ejecuta:  node build.mjs   (regenera todas las páginas)
// Lo marcado con  PROVISIONAL  está pendiente de confirmar por Oriol.
// Textos sacados de landing.appsmartpay.com y www.appsmartpay.com (dic. 2026).
// ─────────────────────────────────────────────────────────────────────────────

export const SITIO = {
  // PROVISIONAL: dominio definitivo de la web nueva (se usa en canonical, sitemap y datos estructurados)
  url: process.env.SITIO_URL || 'https://www.appsmartpay.com', // dominio: lo fija el workflow de publicación
  nombre: 'SmartPay',
  empresa: 'Digital Application Solutions SL',
  marca: 'DASTIONS',
  emailComercial: 'tienda@dastions.com',   // landing.appsmartpay.com
  emailInfo: 'info@dastions.com',          // www.appsmartpay.com/contact
  telefono: '+34 977 13 12 06',
  telefonoHref: '+34977131206',
  ciudad: 'Tarragona',
  pais: 'España',
  horario: 'De lunes a viernes, de 10:00 a 13:00 y de 15:00 a 17:00',
  horarioSchema: ['Mo-Fr 10:00-13:00', 'Mo-Fr 15:00-17:00'],
  app: 'https://app.appsmartpay.com',
  legal: 'https://www.appsmartpay.com/terms-conditions/',      // PROVISIONAL: enlaza a la web actual
  privacidad: 'https://landing.appsmartpay.com/#/legal/privacidad', // PROVISIONAL
  avisoLegal: 'https://landing.appsmartpay.com/#/legal',        // PROVISIONAL
  redes: [], // No se han encontrado redes sociales de SmartPay en las webs actuales. Añadir aquí { nombre, url }.
  promo: 'Promoción activa: prueba 3 meses gratuitos',
};

// Palabra que cambia en el titular de la portada: "Cobra ___ con un QR"
export const HERO_PALABRAS = [
  { t: 'el acceso', icono: 'acceso' },
  { t: 'el parking', icono: 'parking' },
  { t: 'la pernocta', icono: 'caravana' },
  { t: 'el agua', icono: 'agua' },
  { t: 'la luz', icono: 'luz' },
  { t: 'el aire', icono: 'aire' },
  { t: 'el lavado', icono: 'lavado' },
  { t: 'la entrada', icono: 'ticket' },
  { t: 'la pesada', icono: 'bascula' },
];

export const CLIENTES = ['Ayuntamientos', 'Parques naturales', 'Gasolineras', 'Áreas de autoservicio', 'Operadores privados', 'Festivales y recintos temporales'];

export const CARACTERISTICAS = [
  { t: 'Diseño antivandálico', d: 'Diseñados para reducir daños ocasionales y actos vandálicos.' },
  { t: 'Pago seguro', d: 'Máxima prioridad en la seguridad del pago online, con tarjeta bancaria y web.' },
  { t: 'Tickets y facturas', d: 'Impresora integrada. El usuario solicita su factura de forma sencilla.' },
  { t: 'Diseño ergonómico', d: 'Diseño exterior estándar y en pared, fácil de instalar.' },
  { t: 'Conectado en el cloud', d: 'Accesibilidad remota por internet para gestionar cada punto.' },
  { t: 'Múltiples servicios', d: 'Abierto a diferentes necesidades o servicios en un mismo sistema.' },
];

export const PASOS = [
  { t: 'Configuras el servicio', d: 'Accesos, parking, pernocta, agua, luz, aire, ticketing o báscula.' },
  { t: 'El usuario paga', d: 'Desde el flujo de reserva o en el punto de servicio, con una experiencia directa.' },
  { t: 'Tú rentabilizas', d: 'Cobras más fácil, con menos gestión manual y un modelo preparado para crecer.' },
];

export const RESPUESTAS = [
  { grande: '19 €.', p: '¿Cuánto cuesta empezar?', d: 'Desde 19 €/mes por servicio, sin IVA. Packs de caravaning desde 49 €/mes.' },
  { grande: 'No.', p: '¿Necesito personal?', d: 'El cobro es desatendido: el usuario paga y usa el servicio sin nadie presente.' },
  { grande: 'Sí.', p: '¿Puedo ampliar después?', d: 'Empieza con un servicio y suma más cuando tu área crezca: 19 € por servicio adicional.' },
  { grande: 'Leasing.', p: '¿Y la inversión?', d: 'Leasing y concesión disponibles. Baja inversión para mejorar tus servicios.' },
];

export const TARIFAS = {
  nota: 'Todos los importes son mensuales y sin IVA. En caravaning, el precio base incluye el número de servicios indicado; puedes sumar más al mismo precio unitario.',
  grupos: [
    { titulo: 'Control de accesos (parques naturales)', texto: 'Barrera o acceso controlado con reserva online. Una tarifa sencilla para espacios que priorizan el control de entradas.',
      planes: [{ n: 'Barrera', s: 'Área controlada con reserva online', inc: '1 servicio incluido', p: 89, desde: true, medida: true }] },
    { titulo: 'Servicios de caravaning', texto: 'Packs según cuántos servicios quieras digitalizar (agua, luz, pernocta, etc.). Si creces, pagas solo el extra por servicio adicional.',
      planes: [
        { n: 'Arranque con Café', s: 'Áreas pequeñas que empiezan', inc: '1 servicio incluido', p: 49, extra: 19 },
        { n: 'Trío Rueda Feliz', s: 'Áreas con oferta variada', inc: '3 servicios incluidos', p: 99, extra: 19, destacado: true },
        { n: 'Enterprise', s: 'Proyectos de consultoría y grandes áreas', inc: 'Servicios según proyecto', consultar: true },
      ] },
    { titulo: 'Otros servicios', texto: 'Cobro de otros servicios como lavaderos, ticketing para eventos, básculas de camiones, etc.',
      planes: [
        { n: 'Báscula', s: 'TPV lector de tarjetas bancarias', inc: '1 servicio incluido', p: 19 },
        { n: 'QR de Pago', s: 'QR de pago para servicios digitales', inc: '1 servicio incluido', p: 19 },
      ] },
  ],
  extras: [
    { t: 'Comisiones por pago', d: 'De 0,10 € a 0,15 € + 2% del importe cuando el cliente no configura Redsys o el cobro va por tarjeta física en TPV.' },
    { t: 'IVA', d: 'Los precios no incluyen IVA.' },
    { t: 'Asistencia remota', d: '55 €/h en administraciones, facturable a final de mes con albaranes.' },
  ],
};

export const PRODUCTOS = [
  { n: 'Terminal Basic', s: 'Renting o compra', img: 'terminal-basic-poste-azul.webp', foto: true, alt: "Poste SmartPay con lector QR, interfono y datáfono para pago con tarjeta, instalado en un parking" },
  { n: 'Tótem', s: 'Renting o compra', img: 'totem-qr-smartpay.webp', foto: true, alt: "Tótem SmartPay con lector QR: el usuario escanea su reserva con el móvil" },
  { n: 'Módulo bomba de agua', s: 'Accesorio', img: 'modulo-bomba-agua.webp', alt: 'Kit de bomba de agua para servicio de agua de pago en áreas de autocaravanas' },
  { n: 'Módulo solar', s: 'Accesorio', img: 'modulo-solar.webp', alt: 'Kit solar con placa, regulador y batería para terminales SmartPay sin red eléctrica' },
  { n: 'Módulo térmico', s: 'Accesorio', img: 'modulo-termico.webp', alt: 'Módulo térmico para cuadros eléctricos de terminales de pago en exterior' },
  { n: 'City Plan', s: 'Servicio web', img: 'city-plan.webp', alt: 'Ilustración del plan City de SmartPay para ciudades' },
  { n: 'Town Plan', s: 'Servicio web', img: 'town-plan.webp', alt: 'Ilustración del plan Town de SmartPay para pueblos y municipios' },
];

// ─── SERVICIOS: una página por servicio ──────────────────────────────────────
// precio: 'accesos' | 'caravaning' | 'bascula' | 'qr'  (bloque de tarifas que se muestra)
export const SERVICIOS = [
  {
    slug: 'control-de-accesos', nombre: 'Control de accesos', icono: 'acceso', precio: 'accesos',
    title: 'Control de accesos con pago QR para parques naturales | SmartPay',
    desc: 'Barrera o acceso controlado con reserva online y pago QR desatendido para parques naturales, presas y espacios públicos. Desde 89 €/mes sin IVA.',
    h1: 'Control de accesos con pago QR para parques naturales',
    intro: 'Barrera o acceso controlado con reserva online. El visitante reserva y paga desde el móvil, muestra su QR en el tótem y la barrera se abre. Sin taquilla y sin personal en el acceso.',
    img: 'barrera-acceso-parque-natural.webp', alt: "Barrera automática con tótem SmartPay de pago QR y farola solar en el acceso a un parque natural",
    frase: ['Sin taquilla.', 'Sin colas.', 'Solo entra quien ha reservado.'],
    h2Pasos: 'Cómo funciona el control de accesos con QR',
    pasos: [
      { t: 'Reserva online', d: 'El visitante elige día y reserva su entrada o plaza desde el móvil.' },
      { t: 'Pago seguro', d: 'Paga con tarjeta bancaria en la web, con la máxima seguridad.' },
      { t: 'Escanea su QR', d: 'Al llegar, muestra el QR de la reserva en el lector del tótem.' },
      { t: 'La barrera se abre', d: 'Solo entra quien ha reservado, y tú controlas el aforo.' },
    ],
    h2Usos: 'Dónde encaja el control de accesos',
    usos: ['Parques naturales', 'Presas y embalses', 'Zonas con aforo restringido', 'Pistas y caminos forestales', 'Recintos municipales', 'Aparcamientos de montaña'],
    faqs: [
      { p: '¿Puedo limitar el aforo?', r: 'Sí.', d: 'Controla los aforos en zonas con acceso restringido: solo pasa quien tiene reserva.' },
      { p: '¿Hace falta personal en el acceso?', r: 'No.', d: 'El cobro es desatendido. La barrera se abre con el QR de la reserva.' },
      { p: '¿Lo puedo gestionar a distancia?', r: 'Sí, desde el cloud.', d: 'Los terminales están conectados y se gestionan de forma remota por internet.' },
    ],
  },
  {
    slug: 'parking', nombre: 'Parking', icono: 'parking', precio: 'caravaning',
    title: 'Parking con pago QR y reserva online | SmartPay',
    desc: 'Cobra el aparcamiento sin personal: reserva online, pago QR desde el móvil o tarjeta en TPV. Para ayuntamientos, áreas de autocaravanas y operadores.',
    h1: 'Parking con pago QR y reserva online',
    intro: 'Convierte un aparcamiento en una fuente de ingresos sencilla de gestionar. El conductor reserva o paga desde el móvil escaneando un QR, sin parquímetros complicados ni personal.',
    img: 'parking-caravanas-totem-pago.webp', alt: "Tótem de pago SmartPay en un parking de caravanas junto a la señalización de una estación de montaña",
    frase: ['Aparca.', 'Escanea.', 'Paga desde el móvil.'],
    h2Pasos: 'Cómo funciona el parking con pago QR',
    pasos: [
      { t: 'Configuras el parking', d: 'Plazas, horarios y tarifas según tu espacio.' },
      { t: 'El conductor reserva', d: 'Reserva online o paga al llegar escaneando el QR.' },
      { t: 'Paga con el móvil', d: 'Pago con tarjeta en el móvil o con tarjeta física en el TPV.' },
      { t: 'Tú cobras', d: 'Sin efectivo que recoger y con todo registrado.' },
    ],
    h2Usos: 'Dónde encaja el parking con QR',
    usos: ['Aparcamientos municipales', 'Áreas de autocaravanas', 'Parkings de playa', 'Accesos a parques naturales', 'Eventos y festivales', 'Parkings privados'],
    faqs: [
      { p: '¿Necesito un parquímetro?', r: 'No.', d: 'Basta con un QR de pago o un terminal SmartPay, según el tipo de parking.' },
      { p: '¿Se puede reservar plaza?', r: 'Sí.', d: 'Control de accesos y parking con reserva online.' },
      { p: '¿Cómo paga el usuario?', r: 'Con el móvil.', d: 'Escanea el QR y paga con tarjeta. También con tarjeta física en el TPV.' },
    ],
  },
  {
    slug: 'reserva-caravaning-pernocta', nombre: 'Reserva de caravaning (pernocta)', corto: 'Pernocta', icono: 'caravana', precio: 'caravaning',
    title: 'Reserva de pernocta para áreas de autocaravanas | SmartPay',
    desc: 'Reserva online y pago de pernocta para áreas de autocaravanas y caravaning. Cobro desatendido con QR para ayuntamientos y operadores. Packs desde 49 €/mes.',
    h1: 'Reserva de pernocta para áreas de autocaravanas',
    intro: 'Los autocaravanistas reservan su plaza y pagan la noche desde el móvil. Tú conviertes un área de pernocta en una fuente de ingresos recurrente, sin recepción y sin papeleo.',
    img: 'acceso-parking-caravanas-barrera.webp', alt: "Barrera de acceso a un parking de caravanas con reserva y pago QR SmartPay, junto a una furgoneta DASTIONS",
    frase: ['Reserva la plaza.', 'Paga la noche.', 'Duerme tranquilo.'],
    h2Pasos: 'Cómo funciona la reserva de pernocta',
    pasos: [
      { t: 'Publicas tus plazas', d: 'Configura plazas, noches y servicios incluidos.' },
      { t: 'El viajero reserva', d: 'Elige fecha y paga online antes de llegar o al llegar.' },
      { t: 'Accede con su QR', d: 'La reserva le da acceso al área y a los servicios contratados.' },
      { t: 'Tú lo ves todo', d: 'Ocupación y cobros conectados en el cloud.' },
    ],
    h2Usos: 'Dónde encaja la reserva de pernocta',
    usos: ['Áreas de autocaravanas municipales', 'Áreas de caravaning privadas', 'Parques naturales', 'Campings y áreas de servicio', 'Zonas de costa', 'Pueblos de interior'],
    faqs: [
      { p: '¿Puedo sumar agua y luz a la pernocta?', r: 'Sí.', d: 'Activa solo lo que necesites hoy y amplía con agua, luz, aire o lavaderos.' },
      { p: '¿Cuánto cuesta?', r: 'Desde 49 €/mes.', d: 'Pack Arranque con Café: 1 servicio incluido. Servicios adicionales a 19 €/mes, sin IVA.' },
      { p: '¿Necesito recepción?', r: 'No.', d: 'Reserva, pago y acceso funcionan solos, a cualquier hora.' },
    ],
  },
  {
    slug: 'servicio-de-agua', nombre: 'Servicio de agua', corto: 'Agua', icono: 'agua', precio: 'caravaning',
    title: 'Servicio de agua de pago con QR para autocaravanas | SmartPay',
    desc: 'Cobra el llenado de agua en áreas de autocaravanas con pago QR desatendido. Módulo de bomba de agua disponible. Para ayuntamientos y áreas de servicio.',
    h1: 'Servicio de agua de pago con QR para autocaravanas',
    intro: 'Cobro por uso de agua en áreas de caravaning y servicios públicos. El usuario escanea el QR, paga y el agua sale. Disponible con módulo de bomba de agua.',
    img: 'borne-agua-vaciado-autocaravanas.webp', alt: "Borne de agua y vaciado de aguas negras para autocaravanas con pago QR y contactless SmartPay",
    frase: ['Escanea.', 'Paga.', 'El agua sale.'],
    h2Pasos: 'Cómo funciona el servicio de agua con QR',
    pasos: [
      { t: 'Instalas el punto', d: 'Terminal SmartPay y, si hace falta, módulo de bomba de agua.' },
      { t: 'El usuario escanea', d: 'Lee el QR del punto de agua con su móvil.' },
      { t: 'Paga el servicio', d: 'Pago con tarjeta en el móvil, sin monedas ni fichas.' },
      { t: 'Se activa el agua', d: 'El servicio se habilita al confirmarse el pago.' },
    ],
    h2Usos: 'Dónde encaja el servicio de agua',
    usos: ['Áreas de autocaravanas', 'Puntos de vaciado y llenado', 'Sistemas de riego', 'Huertos municipales', 'Fuentes de servicio', 'Puertos deportivos'],
    faqs: [
      { p: '¿Sirve también para riego?', r: 'Sí.', d: 'El sistema está adaptado también a sistemas de riego y servicios públicos.' },
      { p: '¿Hay que cambiar la instalación?', r: 'Depende.', d: 'Existe un módulo de bomba de agua como accesorio. Te asesoramos según tu punto.' },
      { p: '¿Se cobra con monedas?', r: 'No.', d: 'Pago con el móvil por QR o con tarjeta. Sin efectivo que recoger.' },
    ],
  },
  {
    slug: 'puntos-de-luz', nombre: 'Puntos de luz', corto: 'Luz', icono: 'luz', precio: 'caravaning',
    title: 'Puntos de luz de pago con QR para autocaravanas | SmartPay',
    desc: 'Cobra la electricidad en áreas de autocaravanas con pago QR. Contador de energía de 16 A a 120 A, cobro desatendido por uso. Packs desde 49 €/mes.',
    h1: 'Puntos de luz de pago con QR para autocaravanas',
    intro: 'Cobro por uso de energía con contador de 16 A a 120 A. El autocaravanista conecta, escanea el QR y paga la luz que necesita, sin depender de nadie.',
    img: 'borne-luz-azul-autocaravanas.webp', alt: "Tótem de luz azul con cuatro tomas eléctricas y pago QR SmartPay en un área de autocaravanas",
    frase: ['Conecta.', 'Escanea.', 'Paga solo lo que gasta.'],
    h2Pasos: 'Cómo funcionan los puntos de luz con QR',
    pasos: [
      { t: 'Contador de energía', d: 'Medición de 16 A a 120 A en cada punto.' },
      { t: 'El usuario conecta', d: 'Enchufa su vehículo al punto de luz.' },
      { t: 'Escanea y paga', d: 'Paga desde el móvil de forma fácil y segura.' },
      { t: 'Energía activa', d: 'El punto se habilita tras el pago.' },
    ],
    h2Usos: 'Dónde encajan los puntos de luz',
    usos: ['Áreas de autocaravanas', 'Campings', 'Puertos deportivos', 'Mercados y ferias', 'Recintos de eventos', 'Zonas de servicio municipales'],
    faqs: [
      { p: '¿Qué potencia admite?', r: '16 A a 120 A.', d: 'Contador de energía de 16 A a 120 A, según la instalación.' },
      { p: '¿Funciona sin red eléctrica en el terminal?', r: 'Con módulo solar.', d: 'Existe un módulo solar como accesorio para el terminal. Consulta tu caso.' },
      { p: '¿Puedo combinarlo con agua y pernocta?', r: 'Sí.', d: 'Pack Trío Rueda Feliz: 3 servicios incluidos por 99 €/mes, sin IVA.' },
    ],
  },
  {
    slug: 'servicio-de-aire', nombre: 'Servicio de aire', corto: 'Aire', icono: 'aire', precio: 'caravaning',
    title: 'Aire de pago con QR para gasolineras y áreas | SmartPay',
    desc: 'Cobra el inflado de neumáticos con pago QR desatendido en gasolineras, áreas de autoservicio y áreas de autocaravanas. Sin monedas, desde el móvil.',
    h1: 'Servicio de aire de pago con QR',
    intro: 'Cobro por uso de aire en gasolineras, áreas de autoservicio y áreas de caravaning. El conductor escanea el QR, paga con el móvil y el compresor se activa.',
    img: 'servicio-aire-inflado-neumaticos.webp', alt: "Poste de aire para inflado de neumáticos con manómetro y manguera en una estación de servicio",
    frase: ['Sin monedas.', 'Sin fichas.', 'Aire cuando lo necesitas.'],
    h2Pasos: 'Cómo funciona el servicio de aire con QR',
    pasos: [
      { t: 'Conectas el compresor', d: 'SmartPay controla el servicio de aire.' },
      { t: 'El conductor escanea', d: 'Lee el QR del punto de aire.' },
      { t: 'Paga con el móvil', d: 'Pago con tarjeta, rápido y seguro.' },
      { t: 'Se activa el aire', d: 'El servicio funciona el tiempo pagado.' },
    ],
    h2Usos: 'Dónde encaja el servicio de aire',
    usos: ['Gasolineras', 'Áreas de autoservicio', 'Áreas de autocaravanas', 'Talleres', 'Lavaderos', 'Parkings'],
    faqs: [
      { p: '¿Se necesita personal?', r: 'No.', d: 'Servicio desatendido: el cliente paga y usa el aire solo.' },
      { p: '¿Admite tarjeta física?', r: 'Sí.', d: 'Con TPV lector de tarjetas bancarias, además del pago QR.' },
      { p: '¿Puedo sumar otros servicios?', r: 'Sí.', d: 'Amplía a agua, lavado u otros servicios cuando lo necesites.' },
    ],
  },
  {
    slug: 'lavaderos', nombre: 'Lavaderos', corto: 'Lavaderos', icono: 'lavado', precio: 'qr',
    title: 'Pago QR para lavaderos de coches y autocaravanas | SmartPay',
    desc: 'Cobro desatendido para lavaderos de coches y autocaravanas: pago QR desde el móvil o tarjeta en TPV, tickets y facturas. Sin monedas ni fichas.',
    h1: 'Pago QR para lavaderos de coches y autocaravanas',
    intro: 'Conecta tu lavadero a SmartPay: el cliente paga el programa desde el móvil o con tarjeta, recibe su ticket y lava. Sin cambio de monedas ni fichas.',
    img: 'lavadero-coches.webp', alt: 'Coche dentro de un túnel de lavado con cepillos rojos, servicio de lavado con pago QR',
    frase: ['Elige el programa.', 'Paga con el móvil.', 'A lavar.'],
    h2Pasos: 'Cómo funciona el lavadero con pago QR',
    pasos: [
      { t: 'Conectas el lavadero', d: 'Box, túnel o puente de lavado.' },
      { t: 'El cliente escanea', d: 'Lee el QR del box o usa el terminal.' },
      { t: 'Paga y recibe ticket', d: 'Impresora integrada y factura sencilla.' },
      { t: 'El programa arranca', d: 'Sin fichas ni monedas.' },
    ],
    h2Usos: 'Dónde encaja el pago en lavaderos',
    usos: ['Lavaderos de coches', 'Lavado de autocaravanas', 'Gasolineras', 'Áreas de autoservicio', 'Lavado de camiones', 'Aspiradores'],
    faqs: [
      { p: '¿Puedo dar factura?', r: 'Sí.', d: 'Tickets y facturas: impresora integrada y solicitud de factura sencilla.' },
      { p: '¿Resiste el exterior?', r: 'Sí.', d: 'Diseño antivandálico, pensado para reducir daños ocasionales.' },
      { p: '¿Cuánto cuesta?', r: 'Desde 19 €/mes.', d: 'QR de pago o TPV desde 19 €/mes por servicio, sin IVA.' },
    ],
  },
  {
    slug: 'ticketing-eventos', nombre: 'Ticketing para eventos', corto: 'Ticketing', icono: 'ticket', precio: 'qr',
    title: 'Ticketing con QR para eventos y festivales | SmartPay',
    desc: 'Venta de tickets y control de aforo con QR para eventos, festivales y recintos temporales. Pago desde el móvil y acceso con código QR.',
    h1: 'Ticketing con QR para eventos y festivales',
    intro: 'Vende entradas, cobra servicios y controla el aforo en eventos y zonas con aforo restringido. El asistente compra desde el móvil y entra con su QR.',
    img: 'app-panel-movil-es.webp', alt: "Móvil con la app SmartPay: panel de control con ingresos, aforo, consumo de agua y luz y estado de los servicios", contain: true,
    frase: ['Compra la entrada.', 'Enseña el QR.', 'Disfruta.'],
    h2Pasos: 'Cómo funciona el ticketing con QR',
    pasos: [
      { t: 'Creas el evento', d: 'Entradas, horarios y aforo máximo.' },
      { t: 'El asistente compra', d: 'Paga desde el móvil con tarjeta.' },
      { t: 'Recibe su QR', d: 'La entrada llega al móvil como código QR.' },
      { t: 'Control de acceso', d: 'Se valida en la entrada y se controla el aforo.' },
    ],
    h2Usos: 'Dónde encaja el ticketing',
    usos: ['Festivales', 'Fiestas mayores', 'Recintos temporales', 'Ferias y mercados', 'Visitas guiadas', 'Donativos y actos benéficos'],
    faqs: [
      { p: '¿Controla el aforo?', r: 'Sí.', d: 'Controles de aforo en eventos y zonas con aforo restringido.' },
      { p: '¿Sirve para donativos?', r: 'Sí.', d: 'También para donaciones en centros benéficos.' },
      { p: '¿Cuánto cuesta?', r: 'Desde 19 €/mes.', d: 'QR de pago para servicios digitales: 19 €/mes, sin IVA, más comisiones por pago.' },
    ],
  },
  {
    slug: 'basculas-de-camiones', nombre: 'Básculas de camiones', corto: 'Básculas', icono: 'bascula', precio: 'bascula',
    title: 'Pago en básculas de camiones y básculas municipales | SmartPay',
    desc: 'Cobro desatendido de pesadas en básculas de camiones y básculas municipales: TPV lector de tarjetas, pago QR y ticket impreso. Desde 19 €/mes.',
    h1: 'Pago en básculas de camiones y básculas municipales',
    intro: 'El transportista pesa, paga con tarjeta o con el móvil y se lleva su ticket. Ideal para básculas públicas y municipales que funcionan sin personal.',
    img: 'bascula-camiones-control-barrera.webp', alt: "Camión sobre una báscula de pesaje con barrera y sistema de control SmartPay",
    frase: ['Pesa.', 'Paga.', 'Ticket en mano.'],
    h2Pasos: 'Cómo funciona el pago en la báscula',
    pasos: [
      { t: 'El camión pesa', d: 'La báscula registra la pesada.' },
      { t: 'Paga en el terminal', d: 'TPV lector de tarjetas bancarias o QR.' },
      { t: 'Ticket impreso', d: 'Impresora integrada y factura sencilla.' },
      { t: 'Todo registrado', d: 'Pesadas y cobros conectados en el cloud.' },
    ],
    h2Usos: 'Dónde encaja el pago en básculas',
    usos: ['Básculas municipales', 'Básculas públicas', 'Cooperativas agrícolas', 'Canteras y áridos', 'Plantas de reciclaje', 'Polígonos industriales'],
    faqs: [
      { p: '¿Acepta tarjeta física?', r: 'Sí.', d: 'TPV lector de tarjetas bancarias: 19 €/mes con 1 servicio incluido, sin IVA.' },
      { p: '¿Da ticket?', r: 'Sí.', d: 'Impresora integrada en el terminal. Factura bajo solicitud.' },
      { p: '¿Necesito a alguien en la báscula?', r: 'No.', d: 'La pesada y el cobro funcionan de forma desatendida.' },
    ],
  },
  {
    slug: 'servicios-desatendidos', nombre: 'Servicios desatendidos', corto: 'Desatendidos', icono: 'qr', precio: 'qr',
    title: 'Servicios desatendidos con pago QR | SmartPay',
    desc: 'Plataforma de pago QR para servicios públicos desatendidos: riego, accesos, donativos, básculas y más. Cobra sin personal y mejora la atención ciudadana.',
    h1: 'Servicios desatendidos con pago QR para servicios públicos',
    intro: 'Cobra servicios sin depender de personal presencial y con una operativa simple para el usuario final. Una plataforma de gestión para servicios públicos que mejora la atención ciudadana.',
    img: 'totem-lector-qr-reserva.webp', alt: "Usuario escaneando el QR de su reserva en el lector de un tótem SmartPay",
    frase: ['Sin horarios.', 'Sin personal.', 'Servicio abierto siempre.'],
    h2Pasos: 'Cómo funcionan los servicios desatendidos',
    pasos: [
      { t: 'Eliges el servicio', d: 'Agua, riego, accesos, donativos, básculas…' },
      { t: 'Colocas el QR o terminal', d: 'Exterior estándar o en pared, fácil de instalar.' },
      { t: 'El ciudadano paga', d: 'Desde el móvil, de forma fácil y segura.' },
      { t: 'Gestionas en remoto', d: 'Accesibilidad remota por internet.' },
    ],
    h2Usos: 'Dónde encajan los servicios desatendidos',
    usos: ['Ayuntamientos', 'Sistemas de riego', 'Donativos', 'Áreas de autoservicio', 'Gasolineras', 'Operadores privados'],
    faqs: [
      { p: '¿Qué servicios puedo cobrar?', r: 'Casi cualquiera.', d: 'Abierto a diferentes necesidades: si tu servicio se puede activar, se puede cobrar.' },
      { p: '¿Es seguro?', r: 'Sí.', d: 'Pago con tarjeta bancaria y web con la máxima prioridad en seguridad.' },
      { p: '¿Y si quiero algo a medida?', r: 'Lo hablamos.', d: 'Te ayudamos a plantear una propuesta personalizada.' },
    ],
  },
];
