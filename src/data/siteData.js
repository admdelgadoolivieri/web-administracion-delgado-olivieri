/* Textos y datos del sitio. Escribir como si lo leyera alguien que nunca integró
   un Consejo: frases cortas, sin siglas ni palabras de obra o de expediente. */

export const LINKS = {
  googleForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSd3HIA1XhI3tuh8MQL43cpDHWOjITD3oCGHdYa-9cnr1cQIGA/viewform",
  whatsapp:
    "https://wa.me/5491159073399?text=Hola%20Administraci%C3%B3n%20Rafael%20Delgado%20Olivieri%2C%20quisiera%20solicitar%20informaci%C3%B3n%20para%20nuestro%20consorcio.",
  whatsappRaw: "https://wa.me/5491159073399",
  email: "mailto:adm.delgadoolivieri@gmail.com",
  maps: "https://www.google.com/maps/search/?api=1&query=Cerrito+146,+Ciudad+Autonoma+de+Buenos+Aires",
  registryCaba: "https://buscador-admin-consorcio.buenosaires.gob.ar/administradores",
  registryPba: "https://dppj-ui.mjus.gba.gob.ar/dppj-cn-ui/p/adm-consorcios",
};

export const STEPS = [
  {
    title: "Revisamos el edificio",
    desc: "Un ingeniero recorre los espacios comunes y cada propietario informa los problemas de su unidad.",
  },
  {
    title: "Ordenamos las prioridades",
    desc: "Recibís un informe con fotos: qué es urgente, qué es obligatorio y qué puede esperar.",
  },
  {
    title: "La asamblea decide",
    desc: "El Consejo puede pedir sus propios presupuestos. La asamblea aprueba qué se hace y en qué orden.",
  },
  {
    title: "Controlamos el trabajo",
    desc: "Visitamos el edificio todas las semanas y pagamos cuando el trabajo está conforme.",
  },
];

/* Mismo orden que las zonas dibujadas en BuildingSection.jsx, de arriba hacia abajo */
export const INSPECTION_ZONES = [
  { name: "Azotea y tanques", desc: "Filtraciones, barandas y agua potable." },
  {
    name: "Frente y medianeras",
    desc: "Grietas, revoques flojos y balcones con riesgo para la calle.",
  },
  {
    name: "Ascensores, escaleras y hall",
    desc: "Seguridad del ascensor, luces de emergencia, matafuegos y carteles de salida.",
  },
  { name: "Gas y electricidad", desc: "Medidores, tableros y cables a la vista." },
  { name: "Cisterna, bombas y caldera", desc: "Pérdidas, desgaste y mantenimiento." },
];

/* Ejemplos de informes: todo ficticio. No cargar datos de consorcios reales. */
export const WORKS_SAMPLE = [
  { icon: "repair", text: "Cambio de cables del ascensor", done: true },
  { icon: "water", text: "Limpieza y análisis de los tanques de agua", done: true },
  { icon: "paint", text: "Impermeabilización de la terraza", done: true },
  { icon: "paper", text: "Certificado de conservación de la fachada", done: true },
  { icon: "paint", text: "Pintura del hall y los pasillos", done: false },
];

export const UNITS_SAMPLE = [
  {
    unit: "Departamento A",
    problem: "Humedad en el techo del baño",
    cause: "Viene del departamento de arriba.",
    payer: "El propietario de arriba",
    done: false,
  },
  {
    unit: "Departamento B",
    problem: "Caño general roto dentro de la pared",
    cause: "Es una parte común del edificio.",
    payer: "El consorcio",
    done: true,
  },
  {
    unit: "Departamento C",
    problem: "Mancha de humedad en el dormitorio",
    cause: "Falta revisar de dónde viene.",
    payer: "A definir",
    done: false,
  },
];

/* Los saldos y los totales se calculan solos. Los rubros tienen que sumar los
   egresos del último mes. */
export const ACCOUNTS_SAMPLE = {
  opening: 600000,
  months: [
    { name: "Ene", income: 4210000, expense: 4050000 },
    { name: "Feb", income: 4325000, expense: 4465000 },
    { name: "Mar", income: 4455000, expense: 4175000 },
    { name: "Abr", income: 4390000, expense: 4510000 },
    { name: "May", income: 4620000, expense: 4380000 },
    { name: "Jun", income: 4575000, expense: 4705000 },
    { name: "Jul", income: 4800000, expense: 4590000 },
    { name: "Ago", income: 4740000, expense: 4975000 },
    { name: "Sep", income: 4935000, expense: 4610000 },
    { name: "Oct", income: 4880000, expense: 4820000 },
    { name: "Nov", income: 5150000, expense: 4675000 },
  ],
  arrears: { total: 740000, units: 3 },
  expensesByItem: [
    { name: "Remuneraciones y cargas sociales", value: 2103750 },
    { name: "Mantenimiento de partes comunes", value: 1168750 },
    { name: "Servicios públicos", value: 607750 },
    { name: "Gastos de administración", value: 514250 },
    { name: "Seguros", value: 187000 },
    { name: "Gastos bancarios", value: 93500 },
  ],
};

export const COMMITMENTS = [
  {
    title: "El Consejo puede pedir presupuestos",
    desc: "Buscamos precios de mercado y, si un proveedor trabaja bien, se queda.",
  },
  {
    title: "No manejamos efectivo",
    desc: "Todo pasa por la cuenta bancaria del consorcio: transferencia, débito o cheque, siempre registrado en la liquidación.",
  },
  {
    title: "Primero la conformidad, después el pago",
    desc: "Firma el propietario o inquilino, o verificamos el trabajo nosotros.",
  },
  {
    title: "El banco, a la vista",
    desc: "El Consejo puede recibir todos los meses el extracto, con el detalle de cada ingreso y cada pago.",
  },
  {
    title: "La asamblea decide si seguimos",
    desc: "En cada asamblea ponemos nuestra continuidad a consideración.",
  },
  {
    title: "Visitas todas las semanas",
    desc: "Vamos en persona a ver el edificio y el avance de los trabajos.",
  },
];

export const TEAM_AREAS = [
  {
    title: "Ingeniería y arquitectura",
    desc: "Ingeniero civil estructuralista (UBA) y perito oficial de justicia, y arquitecto asesor en obras.",
  },
  {
    title: "Contabilidad",
    desc: "Contadores públicos especializados en consorcios: sueldos, balances e impuestos.",
  },
  {
    title: "Legales",
    desc: "Abogados en propiedad horizontal y derecho laboral: deudas, mediaciones y seguros.",
  },
];

export const TERMS = [
  {
    term: "Honorarios",
    desc: "Según la tabla de CAPHAI, la cámara del sector, sin IVA adicional. Se actualizan cada cuatro meses.",
  },
  {
    term: "Incluido",
    desc: "Asistencia a asambleas, mediaciones y conciliaciones laborales.",
  },
  {
    term: "Adicionales",
    desc: "Los trámites que se cobran aparte se detallan por escrito en el presupuesto.",
  },
  {
    term: "Seguro",
    desc: "Responsabilidad civil profesional vigente, con Federación Patronal Seguros.",
  },
  {
    term: "Referencias",
    desc: "Te pasamos contactos de Consejos de edificios que administramos. Calificación 5,0 en Google Maps.",
  },
];

/* Opiniones reales de Google Maps para el carrusel, copiadas tal cual:
   { author, year, text }. Si se acorta una, marcar el corte con […]. Hacen falta al menos
   tres; con menos, el carrusel no aparece. */
export const TESTIMONIALS = [
  {
    author: "Graciela Berniell",
    year: 2025,
    text: "Es la mejor administración que tuve en todos mis años de consorcista e integrante de consejos de administración en diferentes edificios. Expeditivo, honesto, responde todo siempre, organizado y responsable. Integro dos consorcios con esta administración y todos los vecinos están absolutamente conformes con el.",
  },
  {
    author: "Diego Fernandez",
    year: 2026,
    text: "Excelente administración. […] Rafael y equipo ordenaron y solucionaron muchos problemas. Siempre muy claro y educado. Buena organización y disponibilidad.",
  },
  {
    author: "María Celia Valloire",
    year: 2025,
    text: "Excelente administración!! Todas las administraciones anteriores fueron un problema. Rafael y su equipo de trabajo se encargaron de solucionar muchos temas que venían pendientes desde hace muchisimos años. […] Además logró generar el consenso necesario entre los copropietarios para realizar importantes mejoras, lo cual no es tarea fácil. Recomendadísimo!!",
  },
  {
    author: "Eugenia Passerini",
    year: 2026,
    text: "Lo recomiendo 100%. Su gestión es clara y efectiva y mantiene contacto directo con los propietarios.",
  },
  {
    author: "Guillermina Providenti",
    year: 2025,
    text: "Empezó hace poco como administrador en el edificio, y en este escaso tiempo hizo más que todas las administraciones anteriores juntas. Proactivo, idóneo y dedicado. Supervisa personalmente los trabajos o hace el seguimiento necesario para confirmar que haya quedado bien. Responde super rápido a las consultas. Es muy detallista y responsable. Lo super recomiendo!",
  },
  {
    author: "Maria Paola Barbara",
    year: 2025,
    text: "Cambiamos hace pocos meses a esta Administración y rápidamente notamos la diferencia […]. Muy eficiente y claro en lo que respecta a las reuniones de consorcio, solicitud de presupuestos y contratación para arreglos necesarios, evaluación del estado del edificio para organizar prioridades, etc. […] Muy prolijo en relación a los libros contables […].",
  },
  {
    author: "Maria Spina",
    year: 2025,
    text: "Excelente administración. Respuestas rápidas y eficientes a todas las consultas. Dio resultados a temas que por años no se resolvían. Estuvo atento a todos los requerimientos y necesidades de los vecinos. Trabajo muy profesional. Quisiera que continuara administrando el edificio.",
  },
];
