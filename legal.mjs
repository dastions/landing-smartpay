// Página legal de la web SmartPay: aviso legal, privacidad y cookies, en los 4 idiomas.
// Titular: Digital Application Solutions SL (datos tomados del aviso legal de dastions.com).
// Si cambia algo (dirección, email de privacidad, se añade analítica…), se edita aquí y se ejecuta node build.mjs.

export const TITULAR = {
  nombre: 'DIGITAL APPLICATION SOLUTIONS SL',
  comercial: 'DASTIONS · SmartPay',
  nif: 'B72926538',
  domicilio: 'Calle Pi i Maragall 10, Esc. A, Baix 2a, 43007 Tarragona (España)',
  telefono: '977 131 206',
  email: 'support@dastions.com',
};

const D = t => `<ul class="legal-datos">
  <li><b>${t[0]}</b>${TITULAR.nombre}</li>
  <li><b>${t[1]}</b>${TITULAR.comercial}</li>
  <li><b>NIF</b>${TITULAR.nif}</li>
  <li><b>${t[2]}</b>${TITULAR.domicilio}</li>
  <li><b>${t[3]}</b><a href="tel:+34977131206">${TITULAR.telefono}</a></li>
  <li><b>Email</b><a href="mailto:${TITULAR.email}">${TITULAR.email}</a></li>
</ul>`;

export const LEGAL = {
  es: {
    slug: 'legal', cookies: 'Política de cookies',
    title: 'Aviso legal, privacidad y cookies | SmartPay',
    desc: 'Aviso legal, política de privacidad y política de cookies de la web de SmartPay, de Digital Application Solutions SL (DASTIONS), Tarragona.',
    h1: 'Aviso legal, privacidad y cookies', act: 'Última actualización: diciembre de 2026',
    indice: ['Aviso legal', 'Privacidad', 'Cookies'],
    aviso: `
<p>Esta web informa sobre SmartPay, el sistema de cobro con QR para accesos, parkings, áreas de autocaravanas y servicios desatendidos que comercializa e instala DASTIONS. En cumplimiento de la Ley 34/2002 de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), estos son los datos del titular:</p>
${D(['Titular', 'Nombre comercial', 'Domicilio', 'Teléfono'])}
<h3>Uso de la web</h3>
<p>Quien navega por esta web acepta usarla de forma lícita y no dañar su funcionamiento ni sus contenidos. La información sobre servicios, productos y tarifas es orientativa: la oferta definitiva es la que figura en la propuesta o el contrato firmado con cada cliente.</p>
<p>La reserva y el pago de servicios a través de la app <a href="https://app.appsmartpay.com" target="_blank" rel="noopener">app.appsmartpay.com</a> se rigen por las condiciones y la política de privacidad que se muestran en la propia app.</p>
<h3>Propiedad intelectual</h3>
<p>Los textos, fotografías, diseño, logotipos y código de esta web pertenecen a Digital Application Solutions SL o se usan con autorización. No se pueden copiar, distribuir ni modificar sin permiso por escrito. Las marcas de terceros que puedan aparecer pertenecen a sus propietarios.</p>
<h3>Responsabilidad y enlaces</h3>
<p>Trabajamos para que la información sea correcta y esté actualizada, pero no podemos garantizar que la web esté libre de errores o interrupciones. Los enlaces a otras webs se ofrecen como ayuda; no controlamos su contenido y retiraremos cualquier enlace en cuanto sepamos que lleva a contenido ilícito.</p>
<h3>Ley aplicable</h3>
<p>Esta web se rige por la legislación española. Para cualquier controversia serán competentes los juzgados y tribunales que correspondan según la ley.</p>`,
    privacidad: `
<h3>Responsable del tratamiento</h3>
<p>${TITULAR.nombre} (NIF ${TITULAR.nif}), ${TITULAR.domicilio}. Contacto para cualquier tema de privacidad: <a href="mailto:${TITULAR.email}">${TITULAR.email}</a>.</p>
<h3>Qué datos tratamos y para qué</h3>
<p>Solo tratamos los datos que nos das tú al rellenar el formulario de contacto, escribirnos o llamarnos: nombre, empresa u organización, email, teléfono, el servicio que te interesa y tu mensaje. Los usamos para responder a tu consulta, preparar una propuesta y, si llegamos a trabajar juntos, gestionar la relación comercial. No hacemos perfiles ni tomamos decisiones automatizadas.</p>
<h3>Base legal</h3>
<p>Tu consentimiento al enviarnos la consulta y la aplicación, a petición tuya, de medidas precontractuales (artículo 6.1 a y b del Reglamento General de Protección de Datos). Puedes retirar el consentimiento cuando quieras.</p>
<h3>Cuánto tiempo los guardamos</h3>
<p>El tiempo necesario para atender tu consulta. Si te conviertes en cliente, durante la relación comercial y después los plazos que exige la ley (por ejemplo, fiscales y contables).</p>
<h3>A quién se comunican</h3>
<p>No vendemos ni cedemos tus datos a terceros, salvo obligación legal. Los proveedores que nos dan servicio de alojamiento web y correo pueden acceder a ellos solo para prestarnos ese servicio, con contrato y garantías.</p>
<h3>Tus derechos</h3>
<p>Puedes pedir el acceso, la rectificación o la supresión de tus datos, oponerte a su tratamiento, pedir su limitación o su portabilidad escribiendo a <a href="mailto:${TITULAR.email}">${TITULAR.email}</a>. Si crees que no hemos atendido bien tu petición, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>`,
    cookiesTxt: `
<p>Esta web <strong>no utiliza cookies</strong> de análisis, publicidad ni redes sociales, y no instala cookies propias. Por eso no te mostramos ningún aviso para aceptarlas.</p>
<p>Si entras en la app de reservas (app.appsmartpay.com), allí se aplica su propia política de cookies.</p>
<p>Si en el futuro añadimos herramientas que usen cookies no necesarias (por ejemplo, de estadísticas), te pediremos permiso antes y actualizaremos esta página.</p>`,
  },
  en: {
    slug: 'legal', cookies: 'Cookie policy',
    title: 'Legal notice, privacy and cookies | SmartPay',
    desc: 'Legal notice, privacy policy and cookie policy of the SmartPay website, run by Digital Application Solutions SL (DASTIONS), Tarragona, Spain.',
    h1: 'Legal notice, privacy and cookies', act: 'Last updated: December 2026',
    indice: ['Legal notice', 'Privacy', 'Cookies'],
    aviso: `
<p>This website provides information about SmartPay, the QR payment system for access control, car parks, motorhome areas and unattended services sold and installed by DASTIONS. In accordance with Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the owner's details are:</p>
${D(['Owner', 'Trade name', 'Registered address', 'Phone'])}
<h3>Use of the website</h3>
<p>By browsing this website you agree to use it lawfully and not to harm its operation or content. Information about services, products and prices is for guidance only: the final offer is the one set out in the proposal or contract signed with each customer.</p>
<p>Booking and paying for services through the <a href="https://app.appsmartpay.com" target="_blank" rel="noopener">app.appsmartpay.com</a> app is governed by the terms and privacy policy shown in the app itself.</p>
<h3>Intellectual property</h3>
<p>The texts, photographs, design, logos and code of this website belong to Digital Application Solutions SL or are used with permission. They may not be copied, distributed or modified without written permission. Any third-party trademarks belong to their owners.</p>
<h3>Liability and links</h3>
<p>We work to keep the information accurate and up to date, but we cannot guarantee that the website is free of errors or interruptions. Links to other websites are provided for convenience; we do not control their content and will remove any link as soon as we learn it leads to unlawful content.</p>
<h3>Applicable law</h3>
<p>This website is governed by Spanish law. Any dispute will be heard by the courts that have jurisdiction under the law.</p>`,
    privacidad: `
<h3>Data controller</h3>
<p>${TITULAR.nombre} (Tax ID ${TITULAR.nif}), ${TITULAR.domicilio}. Contact for any privacy matter: <a href="mailto:${TITULAR.email}">${TITULAR.email}</a>.</p>
<h3>What data we process and why</h3>
<p>We only process the data you give us when you fill in the contact form, email or call us: name, company or organisation, email, phone, the service you are interested in and your message. We use it to answer your enquiry, prepare a proposal and, if we end up working together, manage the business relationship. We do not build profiles or make automated decisions.</p>
<h3>Legal basis</h3>
<p>Your consent when you send us your enquiry, and steps taken at your request before entering into a contract (Article 6(1)(a) and (b) of the General Data Protection Regulation). You can withdraw your consent at any time.</p>
<h3>How long we keep it</h3>
<p>As long as needed to deal with your enquiry. If you become a customer, for the duration of the business relationship and then for the periods required by law (for example, tax and accounting).</p>
<h3>Who we share it with</h3>
<p>We do not sell or pass on your data to third parties unless required by law. Our web hosting and email providers may access it only to provide those services to us, under contract and with safeguards.</p>
<h3>Your rights</h3>
<p>You can request access to, rectification or erasure of your data, object to its processing, or request its restriction or portability by writing to <a href="mailto:${TITULAR.email}">${TITULAR.email}</a>. If you think we have not handled your request properly, you can complain to the Spanish Data Protection Agency (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>`,
    cookiesTxt: `
<p>This website <strong>does not use cookies</strong> for analytics, advertising or social media, and sets no cookies of its own. That is why you are not shown any notice to accept them.</p>
<p>If you go to the booking app (app.appsmartpay.com), its own cookie policy applies there.</p>
<p>If we ever add tools that use non-essential cookies (for example, for statistics), we will ask for your permission first and update this page.</p>`,
  },
  ca: {
    slug: 'legal', cookies: 'Política de galetes',
    title: 'Avís legal, privacitat i galetes | SmartPay',
    desc: 'Avís legal, política de privacitat i política de galetes del web de SmartPay, de Digital Application Solutions SL (DASTIONS), Tarragona.',
    h1: 'Avís legal, privacitat i galetes', act: 'Darrera actualització: desembre de 2026',
    indice: ['Avís legal', 'Privacitat', 'Galetes'],
    aviso: `
<p>Aquest web informa sobre SmartPay, el sistema de cobrament amb QR per a accessos, pàrquings, àrees d’autocaravanes i serveis desatesos que comercialitza i instal·la DASTIONS. En compliment de la Llei 34/2002 de Serveis de la Societat de la Informació i de Comerç Electrònic (LSSI-CE), aquestes són les dades del titular:</p>
${D(['Titular', 'Nom comercial', 'Domicili', 'Telèfon'])}
<h3>Ús del web</h3>
<p>Qui navega per aquest web accepta fer-ne un ús lícit i no perjudicar-ne el funcionament ni els continguts. La informació sobre serveis, productes i tarifes és orientativa: l’oferta definitiva és la que consta a la proposta o el contracte signat amb cada client.</p>
<p>La reserva i el pagament de serveis a través de l’app <a href="https://app.appsmartpay.com" target="_blank" rel="noopener">app.appsmartpay.com</a> es regeixen per les condicions i la política de privacitat que es mostren a la mateixa app.</p>
<h3>Propietat intel·lectual</h3>
<p>Els textos, fotografies, disseny, logotips i codi d’aquest web pertanyen a Digital Application Solutions SL o s’utilitzen amb autorització. No es poden copiar, distribuir ni modificar sense permís per escrit. Les marques de tercers que hi puguin aparèixer pertanyen als seus propietaris.</p>
<h3>Responsabilitat i enllaços</h3>
<p>Treballem perquè la informació sigui correcta i estigui actualitzada, però no podem garantir que el web estigui lliure d’errors o interrupcions. Els enllaços a altres webs s’ofereixen com a ajuda; no en controlem el contingut i retirarem qualsevol enllaç tan bon punt sapiguem que porta a contingut il·lícit.</p>
<h3>Llei aplicable</h3>
<p>Aquest web es regeix per la legislació espanyola. Per a qualsevol controvèrsia seran competents els jutjats i tribunals que corresponguin segons la llei.</p>`,
    privacidad: `
<h3>Responsable del tractament</h3>
<p>${TITULAR.nombre} (NIF ${TITULAR.nif}), ${TITULAR.domicilio}. Contacte per a qualsevol tema de privacitat: <a href="mailto:${TITULAR.email}">${TITULAR.email}</a>.</p>
<h3>Quines dades tractem i per a què</h3>
<p>Només tractem les dades que ens dones tu en omplir el formulari de contacte, escriure’ns o trucar-nos: nom, empresa o organització, correu, telèfon, el servei que t’interessa i el teu missatge. Les fem servir per respondre la teva consulta, preparar una proposta i, si acabem treballant junts, gestionar la relació comercial. No fem perfils ni prenem decisions automatitzades.</p>
<h3>Base legal</h3>
<p>El teu consentiment en enviar-nos la consulta i l’aplicació, a petició teva, de mesures precontractuals (article 6.1 a i b del Reglament General de Protecció de Dades). Pots retirar el consentiment quan vulguis.</p>
<h3>Quant de temps les guardem</h3>
<p>El temps necessari per atendre la teva consulta. Si et converteixes en client, durant la relació comercial i després els terminis que exigeix la llei (per exemple, fiscals i comptables).</p>
<h3>A qui es comuniquen</h3>
<p>No venem ni cedim les teves dades a tercers, tret d’obligació legal. Els proveïdors que ens donen servei d’allotjament web i correu hi poden accedir només per prestar-nos aquest servei, amb contracte i garanties.</p>
<h3>Els teus drets</h3>
<p>Pots demanar l’accés, la rectificació o la supressió de les teves dades, oposar-te al tractament, o demanar-ne la limitació o la portabilitat escrivint a <a href="mailto:${TITULAR.email}">${TITULAR.email}</a>. Si creus que no hem atès bé la teva petició, pots reclamar davant l’Agència Espanyola de Protecció de Dades (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>`,
    cookiesTxt: `
<p>Aquest web <strong>no utilitza galetes</strong> d’anàlisi, publicitat ni xarxes socials, i no n’instal·la de pròpies. Per això no et mostrem cap avís per acceptar-les.</p>
<p>Si entres a l’app de reserves (app.appsmartpay.com), allà s’aplica la seva pròpia política de galetes.</p>
<p>Si en el futur afegim eines que facin servir galetes no necessàries (per exemple, d’estadístiques), et demanarem permís abans i actualitzarem aquesta pàgina.</p>`,
  },
  fr: {
    slug: 'mentions-legales', cookies: 'Politique de cookies',
    title: 'Mentions légales, confidentialité et cookies | SmartPay',
    desc: 'Mentions légales, politique de confidentialité et politique de cookies du site SmartPay, édité par Digital Application Solutions SL (DASTIONS), Tarragone.',
    h1: 'Mentions légales, confidentialité et cookies', act: 'Dernière mise à jour : décembre 2026',
    indice: ['Mentions légales', 'Confidentialité', 'Cookies'],
    aviso: `
<p>Ce site présente SmartPay, le système de paiement par QR pour le contrôle d’accès, les parkings, les aires de camping-cars et les services sans personnel, commercialisé et installé par DASTIONS. Conformément à la loi espagnole 34/2002 sur les services de la société de l’information et le commerce électronique (LSSI-CE), voici les informations sur l’éditeur :</p>
${D(['Éditeur', 'Nom commercial', 'Siège social', 'Téléphone'])}
<h3>Utilisation du site</h3>
<p>En naviguant sur ce site, vous acceptez de l’utiliser de manière licite et de ne pas nuire à son fonctionnement ni à son contenu. Les informations sur les services, produits et tarifs sont indicatives : l’offre définitive est celle qui figure dans la proposition ou le contrat signé avec chaque client.</p>
<p>La réservation et le paiement de services via l’application <a href="https://app.appsmartpay.com" target="_blank" rel="noopener">app.appsmartpay.com</a> sont régis par les conditions et la politique de confidentialité affichées dans l’application elle-même.</p>
<h3>Propriété intellectuelle</h3>
<p>Les textes, photographies, design, logos et code de ce site appartiennent à Digital Application Solutions SL ou sont utilisés avec autorisation. Ils ne peuvent être copiés, diffusés ou modifiés sans autorisation écrite. Les marques de tiers pouvant apparaître appartiennent à leurs propriétaires.</p>
<h3>Responsabilité et liens</h3>
<p>Nous veillons à ce que les informations soient exactes et à jour, mais nous ne pouvons garantir que le site soit exempt d’erreurs ou d’interruptions. Les liens vers d’autres sites sont fournis à titre pratique ; nous n’en contrôlons pas le contenu et retirerons tout lien dès que nous apprendrons qu’il mène à un contenu illicite.</p>
<h3>Droit applicable</h3>
<p>Ce site est régi par le droit espagnol. Tout litige relèvera des tribunaux compétents selon la loi.</p>`,
    privacidad: `
<h3>Responsable du traitement</h3>
<p>${TITULAR.nombre} (NIF ${TITULAR.nif}), ${TITULAR.domicilio}. Contact pour toute question de confidentialité : <a href="mailto:${TITULAR.email}">${TITULAR.email}</a>.</p>
<h3>Quelles données et pourquoi</h3>
<p>Nous ne traitons que les données que vous nous communiquez en remplissant le formulaire de contact, en nous écrivant ou en nous appelant : nom, entreprise ou organisme, e-mail, téléphone, le service qui vous intéresse et votre message. Nous les utilisons pour répondre à votre demande, préparer une proposition et, si nous travaillons ensemble, gérer la relation commerciale. Nous ne faisons pas de profilage ni de décisions automatisées.</p>
<h3>Base légale</h3>
<p>Votre consentement lorsque vous nous envoyez votre demande, et les mesures précontractuelles prises à votre demande (article 6.1 a et b du Règlement général sur la protection des données). Vous pouvez retirer votre consentement à tout moment.</p>
<h3>Durée de conservation</h3>
<p>Le temps nécessaire pour traiter votre demande. Si vous devenez client, pendant la relation commerciale puis pendant les délais imposés par la loi (par exemple fiscaux et comptables).</p>
<h3>Destinataires</h3>
<p>Nous ne vendons ni ne cédons vos données à des tiers, sauf obligation légale. Nos prestataires d’hébergement web et de messagerie peuvent y accéder uniquement pour nous fournir ces services, sous contrat et avec des garanties.</p>
<h3>Vos droits</h3>
<p>Vous pouvez demander l’accès, la rectification ou l’effacement de vos données, vous opposer à leur traitement, ou en demander la limitation ou la portabilité en écrivant à <a href="mailto:${TITULAR.email}">${TITULAR.email}</a>. Si vous estimez que votre demande n’a pas été correctement traitée, vous pouvez saisir l’Agence espagnole de protection des données (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>`,
    cookiesTxt: `
<p>Ce site <strong>n’utilise pas de cookies</strong> d’analyse, de publicité ou de réseaux sociaux, et ne dépose aucun cookie propre. C’est pourquoi aucun bandeau ne vous demande de les accepter.</p>
<p>Si vous accédez à l’application de réservation (app.appsmartpay.com), sa propre politique de cookies s’y applique.</p>
<p>Si nous ajoutons un jour des outils utilisant des cookies non nécessaires (par exemple pour des statistiques), nous vous demanderons votre accord au préalable et mettrons cette page à jour.</p>`,
  },
};
