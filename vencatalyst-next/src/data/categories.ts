export interface CategoryMeta {
  index: string;
  routeSlug: 'Alimentos' | 'Industrial' | 'Pinturas' | 'Calderas' | 'Aguas';
  apiSlug: 'alimento' | 'industrial' | 'pintura' | 'calderas' | 'agua';
  title: string;
  shortLabel: string;
  summary: string;
  applications: string[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    index: '01',
    routeSlug: 'Alimentos',
    apiSlug: 'alimento',
    title: 'Alimentos',
    shortLabel: 'Alimenticio',
    summary:
      'Compuestos de grado alimenticio, sanitizantes, antiespumantes y auxiliares de proceso para centrales azucareros, destilerías y plantas procesadoras.',
    applications: ['Centrales azucareros', 'Destilerías', 'Procesamiento de alimentos'],
  },
  {
    index: '02',
    routeSlug: 'Industrial',
    apiSlug: 'industrial',
    title: 'Industrial',
    shortLabel: 'Industrial',
    summary:
      'Desengrasantes, surfactantes, desmoldantes, dispersantes y formulaciones a la medida para manufactura, metalmecánica, papel, textil y petroquímica.',
    applications: ['Petroquímica y petrolera', 'Pulpa y papel', 'Manufactura general'],
  },
  {
    index: '03',
    routeSlug: 'Pinturas',
    apiSlug: 'pintura',
    title: 'Pinturas',
    shortLabel: 'Pinturero',
    summary:
      'Dispersantes, antiespumantes, biocidas en lata y aditivos reológicos de alto desempeño para recubrimientos arquitectónicos e industriales.',
    applications: ['Recubrimientos base agua', 'Pinturas base solvente', 'Tintas y resinas'],
  },
  {
    index: '04',
    routeSlug: 'Calderas',
    apiSlug: 'calderas',
    title: 'Calderas',
    shortLabel: 'Calderas',
    summary:
      'Inhibidores de corrosión e incrustación, secuestrantes de oxígeno (O₂) y acondicionadores de lodos para generación de vapor y líneas de condensado.',
    applications: ['Generadores de vapor', 'Líneas de condensado', 'Sistemas térmicos'],
  },
  {
    index: '05',
    routeSlug: 'Aguas',
    apiSlug: 'agua',
    title: 'Aguas',
    shortLabel: 'Tratamiento de Aguas',
    summary:
      'Coagulantes, floculantes aniónicos/catiónicos, alguicidas y bactericidas para torres de enfriamiento, aguas residuales y procesos industriales.',
    applications: ['Torres de enfriamiento', 'Efluentes industriales', 'Clarificación'],
  },
];

export function getCategoryByRouteSlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((cat) => cat.routeSlug.toLowerCase() === slug.toLowerCase());
}
