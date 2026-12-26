export const LINKS = {
  googleForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSd3HIA1XhI3tuh8MQL43cpDHWOjITD3oCGHdYa-9cnr1cQIGA/viewform",
  whatsapp:
    "https://wa.me/5491159073399?text=Hola%20Administraci%C3%B3n%20Rafael%20Delgado%20Olivieri%2C%20quisiera%20solicitar%20informaci%C3%B3n%20para%20nuestro%20consorcio.",
  whatsappRaw: "https://wa.me/5491159073399",
  email: "mailto:adm.delgadoolivieri@gmail.com",
  maps: "https://www.google.com/maps/search/?api=1&query=Cerrito+146,+Ciudad+Autonoma+de+Buenos+Aires",
};

export const DRONE_ZONES = [
  {
    id: "azotea",
    code: "Nivel 04 · Azotea",
    short: "Azotea y babetas",
    alt: "31,2 m",
    tag: "Dron exterior · Preventivo",
    severity: "med",
    title: "Cargas perimetrales, remates y babetas de terraza",
    desc: "Sobrevuelo de proximidad sobre azotea, encuentros de membrana geotextil y sectores detrás del tanque de reserva para anticipar filtraciones sin andamios iniciales.",
    bullets: [
      "Detección de paños sin membrana o con desnivel de drenaje",
      "Revisión visual de muros de carga, aleros y sujeción de antenas",
      "Documentación fotográfica HD sin cargo para el consorcio",
    ],
  },
  {
    id: "medianera",
    code: "Nivel 03 · Piso 7",
    short: "Medianera norte",
    alt: "24,5 m",
    tag: "Dron exterior · Prioridad alta",
    severity: "high",
    title: "Grietas y rajaduras en paños de medianera",
    desc: "Inspección de medianeras y contrafrentes expuestos a lluvia donde la falta de impermeabilización o fisuras en el revoque generan humedades en departamentos.",
    bullets: [
      "Relevamiento de paños completos sin alquiler previo de silletas",
      "Segmentación entre revoques flojos urgentes y pintura programable",
      "Base técnica para pedir presupuestos comparables a precio de mercado",
    ],
  },
  {
    id: "fachada",
    code: "Nivel 02 · Piso 5",
    short: "Fachada Ley 6116",
    alt: "16,8 m",
    tag: "Ley 6116 (ex 257) · Seguridad",
    severity: "high",
    title: "Frentines de balcón, celosías oxidadas y aleros",
    desc: "Control visual del frente hacia vía pública detectando microfisuras en balcones, bisagras oxidadas o elementos próximos a desprenderse.",
    bullets: [
      "Alineado al cumplimiento obligatorio de Conservación de Fachadas CABA",
      "Prevención de riesgos a personas y vía pública antes de intimaciones",
      "Validación directa con Ing. Civil Estructuralista UBA",
    ],
  },
  {
    id: "aireluz",
    code: "Nivel 01 · Aire y luz",
    short: "Pozos de aire y luz",
    alt: "9,4 m",
    tag: "Dron exterior · Difícil acceso",
    severity: "med",
    title: "Pozos de aire y luz y patios internos",
    desc: "Evaluación en zonas inaccesibles desde planta baja para verificar revoques, bajadas pluviales y presencia de elementos riesgosos hacia patios.",
    bullets: [
      "Cobertura visual completa de fachadas internas y contrafrentes",
      "Cruce directo con las filtraciones reportadas por los vecinos",
      "Incluido sin costo adicional en nuestra gestión",
    ],
  },
];

export const ENGINEER_ZONES = [
  {
    id: "azotea-maquinas",
    code: "01 · Azotea",
    short: "Ascensores y azotea",
    tag: "Seguridad crítica · ART y GCBA",
    severity: "high",
    title: "Sala de máquinas de ascensores, azotea y tanques",
    desc: "Control de guarda hombre reglamentario ART en escalera marinera, barandas en aleros, contactores protegidos, ganchos de izado, tableros sin cables expuestos y manija accesible.",
    bullets: [
      "Verificación de obleas QR, luz de emergencia y vencimiento de matafuego CO2",
      "Control de puertas tijera irreglamentarias y retiro de elementos en desuso",
      "Estado de tanques de reserva, tapas de inspección y control bromatológico",
    ],
  },
  {
    id: "fachada-medianeras",
    code: "02 · Exterior",
    short: "Fachada y unidades",
    tag: "Ley 6116 (ex 257) · Relevamiento",
    severity: "high",
    title: "Frente, contrafrentes, pozos de aire y unidades visitadas",
    desc: "Inspección de microfisuras en balcones, aleros con riesgo de caída, paños de medianeras y visita a unidades afectadas por filtraciones para determinar origen común o privado.",
    bullets: [
      "Informe ilustrado (hasta 36 págs. con fotos reales y demarcación)",
      "Planilla inicial a propietarios para relevar problemas dentro de cada UF",
      "Diagnóstico firmado por Ingeniero Civil Estructuralista (UBA) matriculado",
    ],
  },
  {
    id: "escaleras-hall",
    code: "03 · Circulación",
    short: "Escaleras y hall",
    tag: "Evacuación · Seguridad edilicia",
    severity: "med",
    title: "Pozo de escaleras, palieres y hall de entrada",
    desc: "Evaluación de luminarias de emergencia, cartelería de salida, calados antideslizantes, cielorrasos, escalones de servicio y despeje de vías de escape.",
    bullets: [
      "Control de recarga de matafuegos e instalaciones fijas contra incendio",
      "Relevamiento de filtraciones en pisos superiores de escalera",
      "Seguimiento semanal presencial del Administrador e inspector técnico",
    ],
  },
  {
    id: "subsuelo-gas-luz",
    code: "04 · Subsuelo A",
    short: "Gas y medidores PAT",
    tag: "Riesgo eléctrico y gas · Prioritario",
    severity: "high",
    title: "Sala de medidores de gas y tableros eléctricos",
    desc: "Verificación de artefacto de luz antiexplosivo en sala de gas, tapas en nichos de medidores, protección de dispositivos NH, eliminación de cables expuestos y medición de jabalina PAT.",
    bullets: [
      "Rotulado claro de cada circuito y separación de tableros de servicios",
      "Control de puesta a tierra (jabalina PAT) y disyuntores reglamentarios",
      "Retiro de objetos acopiados y conductos anulados en subsuelos",
    ],
  },
  {
    id: "subsuelo-hormigon",
    code: "05 · Subsuelo B",
    short: "Cisterna, bombas y caldera",
    tag: "Estructura de hormigón · Servicios centrales",
    severity: "high",
    title: "Estructura de hormigón armado, cisterna, bombas y caldera",
    desc: "Diagnóstico estructural de columnas de apoyo del tanque cisterna y subsuelo, bombas con ciclador automático y guardamotor, tapa segura de pozo de bombeo y refractarios de caldera.",
    bullets: [
      "Detección temprana de armaduras expuestas o pérdidas en tanque cisterna",
      "Recomendación de ciclador automático + guardamotor ante baja tensión",
      "Mantenimiento de caldera y termotanque previo a la temporada invernal",
    ],
  },
];

export const CABA_CERTS = [
  "Medición de jabalina de puesta a tierra (PAT)",
  "Curso de seguridad e higiene (SERACARH)",
  "Examen anual de medicina laboral (encargados)",
  "DDJJ TAD CABA · Registro de Empleadores",
  "Certificado de conservación de fachadas (Ley 6116)",
  "Control bromatológico y limpieza de tanques",
  "Certificado y libro de ascensores",
  "Certificado de artefactos térmicos / calderas",
];

export const PRIORITY_LOGIC = [
  {
    step: "1°",
    title: "Seguridad y vía pública",
    desc: "Todo lo que involucre riesgo para personas, vecinos o terceros (desprendimientos, electricidad, gas, hormigón, guarda hombre ART).",
  },
  {
    step: "2°",
    title: "De arriba hacia abajo",
    desc: "Primero azotea, remates, tanques y medianeras superiores para cortar cualquier ingreso de agua desde su origen.",
  },
  {
    step: "3°",
    title: "De afuera hacia adentro",
    desc: "Una vez resuelta la envolvente exterior y filtraciones, se ejecutan reparaciones de palieres, hall e interiores.",
  },
];

export const ROADMAP_STEPS = [
  {
    num: "01",
    title: "Relevamiento con dron e ingeniero",
    desc: "Inspección ocular de espacios comunes, planilla por unidad y vuelo de dron exterior sin costo.",
  },
  {
    num: "02",
    title: "Informe técnico documentado",
    desc: "Entrega del informe ilustrado con orden de prioridades y auditoría de las 8 certificaciones CABA.",
  },
  {
    num: "03",
    title: "Asamblea y presupuestos",
    desc: "El propio Consejo solicita cotizaciones a valores de mercado y la asamblea aprueba el orden de obras.",
  },
  {
    num: "04",
    title: "Ejecución y conformidad",
    desc: "Visitas semanales en persona y pago de facturas solo contra certificado de conformidad firmado.",
  },
];

// 100% fictitious illustrative executive model matching the real 2-page Rendición de Cuentas Power BI structure
export const DASHBOARD_SAMPLE = {
  periodLabel: "Modelo ilustrativo con cifras ficticias · Período cuatrimestral",
  kpis: [
    { label: "Saldo inicial", value: 250000, prefix: "$ ", sub: "Inicio del período", accent: "navy" },
    { label: "Total ingresos cobranzas", value: 38800000, prefix: "$ ", sub: "4 meses conciliados", accent: "blue" },
    { label: "Total egresos período", value: 37950000, prefix: "$ ", sub: "100% bancarizado", accent: "alert" },
    { label: "Movimientos extras", value: -50000, prefix: "$ ", sub: "Ajustes y comisiones", accent: "gold" },
    { label: "Morosidad monitoreada", value: 3, suffix: " UF", sub: "Seguimiento activo legal", accent: "slate" },
    { label: "Saldo final (disponib.)", value: 1050000, prefix: "$ ", sub: "Conciliado c/ extracto", accent: "olive" },
  ],
  months: [
    { m: "Mes 1", ing: 9.2, egr: 8.7, saldo: 0.75, ingStr: "$ 9.200.000", egrStr: "$ 8.700.000", saldoStr: "$ 750.000" },
    { m: "Mes 2", ing: 9.6, egr: 9.5, saldo: 0.85, ingStr: "$ 9.600.000", egrStr: "$ 9.500.000", saldoStr: "$ 850.000" },
    { m: "Mes 3", ing: 9.8, egr: 9.95, saldo: 0.7, ingStr: "$ 9.800.000", egrStr: "$ 9.950.000", saldoStr: "$ 700.000" },
    { m: "Mes 4", ing: 10.2, egr: 9.8, saldo: 1.05, ingStr: "$ 10.200.000", egrStr: "$ 9.800.000", saldoStr: "$ 1.050.000" },
  ],
  origenAplicacion: [
    { label: "Saldo inicial del período", val: "$ 250.000", tone: "normal" },
    { label: "(+) Total ingresos por cobranzas", val: "$ 38.800.000", tone: "blue" },
    { label: "(+) Movimientos extras y ajustes", val: "-$ 50.000", tone: "gold" },
    { label: "(−) Total egresos abonados del período", val: "$ 37.950.000", tone: "alert" },
    { label: "(=) Saldo final conciliado", val: "$ 1.050.000", tone: "olive" },
  ],
  indicadoresClave: [
    { k: "Promedio mensual de ingresos", v: "$ 9.700.000" },
    { k: "Promedio mensual de egresos", v: "$ 9.487.500" },
    { k: "Rubro de gasto más significativo", v: "Remuneraciones y cargas sociales (32%)" },
    { k: "Forma de pago por comprobante", v: "Transferencia, débito o cheque/eCheq registrado" },
    { k: "Acceso a facturas del período", v: "Código QR impreso (Res. DI-2024-1146)" },
  ],
};

export const EIGHT_RULES = [
  { num: "01", cat: "obras gobierno", tag: "Ley 941/3254", title: "Presupuestos solicitados por el propio Consejo", body: "Una premisa central de nuestra gestión es que el propio Consejo de Propietarios solicite presupuestos a los contratistas que considere eficientes, demostrando independencia total." },
  { num: "02", cat: "obras finanzas", tag: "Sin sobreprecios", title: "Precios estándar de mercado", body: "Cotejamos referencias de mercado para cada tarea garantizando que el importe, la calidad y los materiales se mantengan siempre en parámetros justos." },
  { num: "03", cat: "obras gobierno", tag: "Consenso", title: "No cambiamos proveedores que funcionan bien", body: "Todo proveedor que cumple se conserva. Si alguno baja la calidad del servicio, se evalúa y consensúa el reemplazo junto al Consejo de Propietarios." },
  { num: "04", cat: "obras finanzas", tag: "Control de obra", title: "Conformidad firmada antes de cada pago", body: "El contratista debe presentar el certificado de «Conformidad de los trabajos realizados» firmado por el propietario/inquilino y/o validación técnica antes de cobrar su factura." },
  { num: "05", cat: "finanzas", tag: "Art. 9 inc. H", title: "Cero manejo de dinero en efectivo", body: "Por seguridad y cumplimiento legal, la Administración no recibe ni entrega efectivo: las expensas se depositan en la cuenta del consorcio y los pagos son 100% bancarizados, por transferencia, débito o cheque/eCheq registrado en la liquidación." },
  { num: "06", cat: "gobierno", tag: "Sin trabas", title: "Continuidad a consideración en cada asamblea", body: "Ponemos nuestra continuidad a votación en cada asamblea ordinaria o extraordinaria: la permanencia depende únicamente del desempeño real." },
  { num: "07", cat: "finanzas gobierno", tag: "Conciliación", title: "Extracto y conciliación bancaria mensual en Excel", body: "Enviamos al Consejo el extracto bancario y un Excel conciliado indicando a qué unidad corresponde cada ingreso y a qué proveedor cada egreso, más cheques no debitados." },
  { num: "08", cat: "obras", tag: "Presencia", title: "Visitas semanales y criterio claro en recepción", body: "Realizamos visitas semanales personales con nuestro inspector técnico y definimos protocolos claros con encargado, empresa de limpieza o colaboradores en emergencias." },
];

export const BROADCAST_SAMPLES = [
  {
    chip: "Corte programado",
    text: "Estimados: mañana de 9:00 a 10:00 h se realizará el cambio de una llave de paso en una columna de agua. Recomendamos tomar previsiones.",
  },
  {
    chip: "Expensas con QR",
    text: "Estimados: ya está disponible la liquidación en consorcioenred.com, con código QR a todas las facturas del período y conciliación bancaria adjunta.",
  },
  {
    chip: "Visita técnica",
    text: "Estimados: hoy jueves 15:00 h realizaremos la visita semanal del Administrador junto a nuestro equipo de ingeniería para supervisar trabajos en azotea.",
  },
];

export const TEAM = [
  {
    area: "Ingeniería y arquitectura",
    members: [
      "Ingeniero Civil Estructuralista (UBA) matriculado",
      "Arquitecto asesor en conservación edilicia y obras",
      "Relevamientos fotográficos, informes técnicos y dirección de reparaciones",
    ],
  },
  {
    area: "Área contable",
    members: [
      "Contadores públicos especializados en propiedad horizontal",
      "Auditoría de balances, liquidación de sueldos y conciliación bancaria",
      "Cumplimiento tributario y laboral (ARCA / SUTERH / FATERYH)",
    ],
  },
  {
    area: "Área legal",
    members: [
      "Abogados especialistas en propiedad horizontal y derecho laboral",
      "Gestión de morosidad, mediaciones y reclamos ante aseguradoras",
      "Interpretación de Reglamentos de Copropiedad y defensa del consorcio",
    ],
  },
];

// 100% generic illustrative operational models faithful to the Administration's real reporting templates
export const WORK_PLAN_SAMPLE = {
  progressPct: 100,
  completedCount: 7,
  totalCount: 7,
  approvedItems: [
    {
      category: "electric",
      text: "Ascensores: recambio preventivo de cables de tracción y prueba de dispositivos de seguridad.",
      status: "Ejecutado",
    },
    {
      category: "water",
      text: "Limpieza integral, desinfección y análisis bromatológico de tanque cisterna y reserva.",
      status: "Ejecutado",
    },
    {
      category: "water",
      text: "Mantenimiento preventivo, limpieza interna y cambio de ánodos en termotanques centrales.",
      status: "Ejecutado",
    },
    {
      category: "facade",
      text: "Conservación de fachada: reparación, pintura y presentación de Certificado ante AGC (Ley 6116).",
      status: "Ejecutado",
    },
    {
      category: "facade",
      text: "Impermeabilización integral de azotea, remates perimetrales y sellado de babetas.",
      status: "Ejecutado",
    },
    {
      category: "mech",
      text: "Reposición y calibración de bomba centrífuga con verificación eléctrica e hidráulica.",
      status: "Ejecutado",
    },
    {
      category: "cert",
      text: "Medición reglamentaria de jabalina de puesta a tierra (PAT) con protocolo vigente.",
      status: "Ejecutado",
    },
  ],
  extraItems: [
    {
      category: "mech",
      text: "Normalización del circuito de agua caliente central y válvulas reguladoras.",
      status: "Ejecutado",
    },
    {
      category: "unit",
      text: "Reparación de filtración originada en sector común y resarcimiento verificado.",
      status: "Ejecutado",
    },
    {
      category: "cert",
      text: "Daños eléctricos en bomba recuperados mediante gestión ante la póliza integral del consorcio.",
      status: "Ejecutado",
    },
  ],
  nextPlanItems: [
    {
      category: "water",
      text: "Mantenimiento preventivo anual de termotanques y recambio programado de ánodos.",
      status: "Pendiente",
    },
  ],
};

export const COMMON_AREAS_STAGES = [
  {
    id: "etapa1",
    label: "Etapa N° 1 · Prioridad inmediata (8 ítems)",
    short: "Etapa N° 1",
    summary: "Seguridad de instalaciones críticas, gas, electricidad, ascensores y normativa laboral (Res. SRT 900/2015 · Ley 19.587).",
    items: [
      { num: "01", text: "Sistema de agua caliente central: diagnóstico y ajuste integral ante cortes intermitentes." },
      { num: "02", text: "Caldera: puesta a punto previa al invierno (refractarios, aislación térmica, control eléctrico y despeje de sala)." },
      { num: "03", text: "Separación y rotulado de tableros de comando de bombas y servicios, sin cableado expuesto." },
      { num: "04", text: "Sala de máquinas de ascensores: protecciones de partes móviles, luz de emergencia, ganchos de izado y orden reglamentario." },
      { num: "05", text: "Sala de medidores de gas: reposición de luminaria verificando artefacto antiexplosivo reglamentario." },
      { num: "06", text: "Verificación y medición de puesta a tierra conforme Res. SRT N° 900/2015 y Ley Nacional N° 19.587." },
      { num: "07", text: "Revisión hidráulica y mecánica de bombas de impulsión ante vibraciones o ruidos anómalos." },
      { num: "08", text: "Reposición de cartelería fotoluminiscente de evacuación y salida en pisos y escaleras." },
    ],
  },
  {
    id: "etapa2",
    label: "Etapa N° 2 · Exterior, normativa y mejoras (10 ítems)",
    short: "Etapa N° 2",
    summary: "Prevención de riesgos hacia vía pública, modernización de ascensores, envolvente impermeable y recuperación de espacios comunes.",
    items: [
      { num: "01", text: "Retiro preventivo de elementos sueltos en altura con riesgo potencial hacia vía pública o patios." },
      { num: "02", text: "Verificación y puesta en servicio de la totalidad de las luces de emergencia del edificio." },
      { num: "03", text: "Modernización de tablero de maniobra y control de ascensor principal según informe del certificante." },
      { num: "04", text: "Adecuación reglamentaria de puertas de cabina y protecciones diferenciales en ascensor de servicio." },
      { num: "05", text: "Acceso seguro a tanques elevados: guardahombre en escalera marinera y baranda de protección." },
      { num: "06", text: "Adecuación de sala de medidores eléctricos: tapas de nichos, protecciones aislantes y actualización de tablero." },
      { num: "07", text: "Ejecución de tapa reglamentaria y plataforma segura sobre pozo de bombeo en subsuelo." },
      { num: "08", text: "Pintura de muros de carga, babetas y refuerzo de impermeabilización en accesos de azotea." },
      { num: "09", text: "Impermeabilización integral de medianeras y contrafrentes expuestos a lluvia." },
      { num: "10", text: "Puesta en valor, cielorrasos y pintura general de palieres y hall de entrada." },
    ],
  },
];

export const UNIT_WORKS_SAMPLE = {
  dependencies: [
    { id: "dep-1", from: "Unidad superior", to: "Unidad A", targetUnit: "Unidad A", note: "Filtración de origen privativo desde piso superior" },
    { id: "dep-2", from: "Unidad lindera", to: "Unidad C", targetUnit: "Unidad C", note: "Adecuación previa de llave de paso en unidad contigua" },
  ],
  rows: [
    {
      unit: "Local PB",
      rubro: "Humedad",
      desc: "Revisión de mancha de humedad en sector posterior.",
      cause: "A corroborar in situ con prueba hidráulica",
      status: "Pendiente",
      tone: "pending",
      depId: null,
    },
    {
      unit: "Unidad A",
      rubro: "Humedad · Plomería",
      desc: "Humedad en cielorraso de baño y verificación de presión de agua.",
      cause: "Origen privativo en unidad superior (a cargo de su propietario).",
      status: "Pendiente",
      tone: "pending",
      depId: "dep-1",
    },
    {
      unit: "Unidad B",
      rubro: "Albañilería",
      desc: "Fisura superficial en revoque de ambiente principal.",
      cause: "A corroborar in situ si corresponde a parte común o mantenimiento interno",
      status: "Pendiente",
      tone: "pending",
      depId: null,
    },
    {
      unit: "Unidad C",
      rubro: "Plomería",
      desc: "Filtración intermitente en tabique lindero de sector húmedo.",
      cause: "Origen privativo: pérdida en llave de paso de unidad lindera.",
      status: "Pendiente",
      tone: "pending",
      depId: "dep-2",
    },
    {
      unit: "Unidad D",
      rubro: "Envolvente",
      desc: "Humedad en muro exterior orientada a fachada o terraza.",
      cause: "Asociado al plan de impermeabilización exterior, a corroborar in situ.",
      status: "Pendiente",
      tone: "pending",
      depId: null,
    },
    {
      unit: "Unidad E",
      rubro: "Plomería",
      desc: "Evaluación de reintegro por reparación de cañería troncal común.",
      cause: "Trabajos ya verificados; documentación respaldatoria en revisión.",
      status: "Resarcimiento pendiente",
      tone: "reimburse",
      depId: null,
    },
  ],
  disclaimer:
    "Sin reconocer hechos ni derechos, la lista de trabajos pendientes en unidades corresponde a lo reportado por propietarios y se corrobora in situ en cada unidad. El consorcio sólo cubre daños de índole consorcial suscitados por humedades o filtraciones de cosas y partes comunes, no así falta de mantenimiento o vetustez.",
};


