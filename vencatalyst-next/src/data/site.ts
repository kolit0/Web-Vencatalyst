export interface NavItem {
  label: string;
  href: string;
  matchPath?: string;
}

export interface ServicePillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  imageKey: 'maquinaria' | 'banner-productos' | 'laboratorio';
  imageAlt: string;
}

export interface ProductLine {
  code: string;
  name: string;
  registered: boolean;
  tag: string;
  summary: string;
}

export const SITE = {
  name: 'Vencatalyst',
  legalName: 'Vencatalyst C.A.',
  tagline: 'Especialistas en compuestos químicos industriales',
  description:
    'Fabricación de compuestos químicos especializados: bactericidas, fungicidas, alguicidas, inhibidores de corrosión e incrustación, floculantes, antiespumantes, desengrasantes, surfactantes, dispersantes y desmoldantes.',
  url: 'https://vencatalyst.com.ve',
  web3formsKey:
    import.meta.env.PUBLIC_WEB3FORMS_KEY ||
    '6b0755ff-8807-4cb8-ac43-586512582587',
  contact: {
    addressLine1:
      'Urb. Industrial El Recreo, 1era. Av. c/c “D”, Parcela I-186, Galpón No. 87-261.',
    addressLine2: 'Flor Amarillo, Valencia — Edo. Carabobo, Venezuela.',
    phone: '(0241) 833-6097',
    phoneHref: 'tel:+582418336097',
    email: 'info@vencatalyst.com.ve',
    emailHref: 'mailto:info@vencatalyst.com.ve',
    whatsappDisplay: '+58 412-734-0992',
    whatsappBase: 'https://wa.me/+584127340992',
    whatsappDefault:
      'https://wa.me/+584127340992?text=Buen%20d%C3%ADa%2C%20estoy%20solicitando%20informaci%C3%B3n',
    instagram:
      'https://www.instagram.com/vencatalyst?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
    instagramHandle: '@vencatalyst',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '/', matchPath: '/' },
  { label: 'Servicios', href: '/#Servicios' },
  { label: 'Productos', href: '/Productos', matchPath: '/Productos' },
  { label: 'Contacto', href: '/#Contacto' },
];

export const INDUSTRIES: string[] = [
  'Agricultura',
  'Industria de Alimentos',
  'Pulpa y Papel',
  'Pinturas y Recubrimientos',
  'Textiles',
  'Plásticos',
  'Petroquímica',
  'Petrolera',
  'Centrales Azucareros',
  'Destilerías',
  'Aserraderos',
  'Tratamiento de Aguas',
];

export const MANIFESTO_METRICS = [
  { value: '06', label: 'Líneas Químicas Propias' },
  { value: '05', label: 'Categorías de Aplicación' },
  { value: '12+', label: 'Sectores Industriales' },
  { value: '03', label: 'Pilares: Maquila · I+D · Lab' },
] as const;

export const SERVICES: ServicePillar[] = [
  {
    index: '01',
    title: 'Maquila',
    subtitle: 'Manufactura bajo especificación',
    description:
      'Infraestructura equipada en Valencia para procesos químicos controlados, formulación por lote y acondicionamiento en múltiples presentaciones.',
    items: [
      'Reacciones Homogéneas',
      'Neutralización',
      'Mezclas Sólidas',
      'Mezclas Líquidas',
      'Envasado',
      'Ensacado',
    ],
    imageKey: 'maquinaria',
    imageAlt: 'Tanques de almacenamiento y equipos dosificadores en planta Vencatalyst',
  },
  {
    index: '02',
    title: 'Investigación y Desarrollo',
    subtitle: 'Ingeniería química a la medida',
    description:
      'Diseño y optimización de formulaciones especializadas adaptadas a las condiciones operativas, materias primas y exigencias de cada proceso industrial.',
    items: [
      'Investigación Independiente',
      'Desarrollo Conjunto con Planta Cliente',
      'Desarrollo de Productos “Tailor Made”',
    ],
    imageKey: 'banner-productos',
    imageAlt: 'Especialista químico realizando titulaciones y pruebas de formulación en laboratorio',
  },
  {
    index: '03',
    title: 'Laboratorio',
    subtitle: 'Control y trazabilidad analítica',
    description:
      'Soporte técnico continuo para asegurar estabilidad, pureza, desempeño y cumplimiento fisicoquímico en cada lote fabricado.',
    items: ['Gestión de Servicios Analíticos'],
    imageKey: 'laboratorio',
    imageAlt: 'Área de almacenamiento e identificación de tambores industriales Vencatalyst',
  },
];

export const PRODUCT_LINES: ProductLine[] = [
  {
    code: 'LINEA 01',
    name: 'VENFOAM',
    registered: false,
    tag: 'Espumantes · Solventes',
    summary:
      'Espumantes, mezclas de solventes orgánicos, dispersantes de parafina y desmulsificantes formulados para operaciones exigentes.',
  },
  {
    code: 'LINEA 02',
    name: 'VENPERSE',
    registered: true,
    tag: 'Antiespumantes · Dispersantes',
    summary:
      'Control rápido y sostenido de espuma y estabilización de dispersiones en procesos acuosos, industriales y de manufactura.',
  },
  {
    code: 'LINEA 03',
    name: 'VENFLOC',
    registered: true,
    tag: 'Floculantes · Coagulantes',
    summary:
      'Agentes floculantes y coagulantes aniónicos, catiónicos y no iónicos para clarificación y separación sólido-líquido.',
  },
  {
    code: 'LINEA 04',
    name: 'VENTROL',
    registered: true,
    tag: 'Corrosión · Incrustación · O₂',
    summary:
      'Inhibidores y protectores contra incrustaciones y corrosión junto con secuestrantes de oxígeno (O₂) para calderas y circuitos.',
  },
  {
    code: 'LINEA 05',
    name: 'VENOIL',
    registered: false,
    tag: 'Asfaltenos · Parafinas',
    summary:
      'Dispersantes de asfaltenos, dispersantes de parafina y desmulsificantes especializados para la industria petrolera y petroquímica.',
  },
  {
    code: 'LINEA 06',
    name: 'VENSAN',
    registered: true,
    tag: 'Biocidas · Control Microbiano',
    summary:
      'Bactericidas, fungicidas y algicidas de amplio espectro para preservación industrial, sanitización y circuitos de agua.',
  },
];

export function buildWhatsappProductUrl(productTitle: string): string {
  const msg = `Buen día, estoy solicitando información y ficha técnica sobre el producto: ${productTitle}`;
  return `${SITE.contact.whatsappBase}?text=${encodeURIComponent(msg)}`;
}
