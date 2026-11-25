import type { Product } from '../lib/products-api';
import type { CategoryMeta } from './categories';

/**
 * Datos de demostración utilizados EXCLUSIVAMENTE en entorno de desarrollo local (`import.meta.env.DEV`)
 * cuando el navegador bloquea la petición hacia la API Django de producción por política CORS
 * (`CORS_ALLOWED_ORIGINS = ["https://vencatalyst.com.ve"]`).
 *
 * En producción (`npm run build`), jamás se muestran datos ficticios si falla la API.
 */
export const DEMO_PRODUCTS: Record<CategoryMeta['apiSlug'], Product[]> = {
  alimento: [
    {
      id: 101,
      title: 'VENPERSE® AF-200',
      presentation: 'Carboya 20 L / Tambor 200 L',
      description:
        'Antiespumante emulsionado para control rápido de espuma en procesos de fermentación, lavado y concentración en la industria alimentaria.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
    {
      id: 102,
      title: 'VENSAN® FOOD-Q',
      presentation: 'Carboya 20 L / IBC 1000 L',
      description:
        'Bactericida y fungicida de amplio espectro formulado para desinfección de superficies, líneas de proceso y equipos en plantas de alimentos.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
  ],
  industrial: [
    {
      id: 201,
      title: 'VENFOAM DS-45',
      presentation: 'Tambor 200 L',
      description:
        'Espumante y mezcla de solventes orgánicos de alta eficiencia para limpieza técnica, remoción de hidrocarburos y desengrase industrial.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
    {
      id: 202,
      title: 'VENOIL ASP-90',
      presentation: 'Tambor 200 L / Granel',
      description:
        'Dispersante de asfaltenos, dispersante de parafina y desmulsificante especializado para aplicaciones petroleras y petroquímicas.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
  ],
  pintura: [
    {
      id: 301,
      title: 'VENPERSE® D-110',
      presentation: 'Cuñete 20 kg / Tambor 200 kg',
      description:
        'Agente dispersante y humectante polimérico que reduce el tiempo de molienda y mejora la estabilidad cromática en pinturas base agua.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
    {
      id: 302,
      title: 'VENSAN® IN-CAN 15',
      presentation: 'Carboya 20 L / Tambor 200 L',
      description:
        'Biocida preservante en envase para protección duradera contra bacterias y hongos en emulsiones, recubrimientos y adhesivos.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
  ],
  calderas: [
    {
      id: 401,
      title: 'VENTROL® OX-30',
      presentation: 'Carboya 25 kg / Tambor 220 kg',
      description:
        'Secuestrante de oxígeno disuelto (O₂) de acción rápida para prevenir corrosión por picadura en calderas de baja, media y alta presión.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
    {
      id: 402,
      title: 'VENTROL® IN-85',
      presentation: 'Carboya 25 kg / Tambor 220 kg',
      description:
        'Inhibidor multifuncional de incrustaciones y corrosión con dispersante polimérico para mantener limpias las superficies de transferencia térmica.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
  ],
  agua: [
    {
      id: 501,
      title: 'VENFLOC® AN-40',
      presentation: 'Saco 25 kg / Big Bag',
      description:
        'Floculante aniónico de alto peso molecular para clarificación de aguas industriales, separación sólido-líquido y espesamiento de lodos.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
    {
      id: 502,
      title: 'VENSAN® ALG-70',
      presentation: 'Carboya 20 L / Tambor 200 L',
      description:
        'Alguicida y bactericida no oxidante para control microbiológico en torres de enfriamiento y circuitos cerrados de recirculación.',
      imageProduct: null,
      imageDanger: null,
      fichaPdf: null,
      hojaPdf: null,
    },
  ],
};
