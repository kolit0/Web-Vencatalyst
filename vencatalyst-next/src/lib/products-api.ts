import type { CategoryMeta } from '../data/categories';
import { DEMO_PRODUCTS } from '../data/demo-products';

export interface Product {
  id: number;
  title: string;
  presentation: string;
  description: string;
  imageProduct: string | null;
  imageDanger: string | null;
  fichaPdf: string | null;
  hojaPdf: string | null;
}

export type ProductsFetchResult =
  | { status: 'ok'; items: Product[]; source: 'api' }
  | { status: 'demo'; items: Product[]; source: 'dev-fallback'; reason: string }
  | { status: 'error'; items: []; message: string };

const DEFAULT_API_BASE = 'https://vencatalyst.com.ve/ApiDB/apiDB';
const DEFAULT_MEDIA_BASE = 'https://vencatalyst.com.ve';
const DEFAULT_AUTH_URL = 'https://vencatalyst.com.ve/ApiDB/apiDB/auth/login/';
const DEV_STORE_KEY = 'vencatalyst_dev_catalog_v1';

export function getApiBaseUrl(): string {
  const configured = import.meta.env.PUBLIC_API_BASE_URL;
  return (configured || DEFAULT_API_BASE).replace(/\/+$/, '');
}

export function getAuthUrl(): string {
  return import.meta.env.PUBLIC_AUTH_URL || DEFAULT_AUTH_URL;
}

export function getMediaBaseUrl(): string {
  const configured = import.meta.env.PUBLIC_MEDIA_BASE_URL;
  return (configured || DEFAULT_MEDIA_BASE).replace(/\/+$/, '');
}

export function resolveMediaUrl(rawPath: string | null | undefined): string | null {
  if (!rawPath || typeof rawPath !== 'string') return null;
  const trimmed = rawPath.trim();
  if (!trimmed) return null;
  if (/^(https?:|data:|blob:)/i.test(trimmed)) return trimmed;
  const base = getMediaBaseUrl();
  return `${base}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`;
}

export function normalizeProduct(raw: Record<string, unknown>): Product {
  return {
    id: Number(raw.id ?? 0),
    title: String(raw.title ?? 'Producto sin título'),
    presentation: String(raw.presentation ?? 'Consultar presentación'),
    description: String(raw.description ?? ''),
    imageProduct: resolveMediaUrl(raw.imageProduct as string | null),
    imageDanger: resolveMediaUrl(raw.imageDanger as string | null),
    fichaPdf: resolveMediaUrl(raw.fichaPdf as string | null),
    hojaPdf: resolveMediaUrl(raw.hojaPdf as string | null),
  };
}

export function readDevStore(): Record<CategoryMeta['apiSlug'], Product[]> {
  try {
    const raw = localStorage.getItem(DEV_STORE_KEY);
    if (raw) {
      return JSON.parse(raw) as Record<CategoryMeta['apiSlug'], Product[]>;
    }
  } catch {
    // ignore storage parse failure
  }
  const seeded = structuredClone(DEMO_PRODUCTS);
  try {
    localStorage.setItem(DEV_STORE_KEY, JSON.stringify(seeded));
  } catch {
    // ignore quota error
  }
  return seeded;
}

export function writeDevStore(store: Record<CategoryMeta['apiSlug'], Product[]>): void {
  try {
    localStorage.setItem(DEV_STORE_KEY, JSON.stringify(store));
  } catch {
    // ignore quota error
  }
}

export async function fetchCategoryProducts(
  apiSlug: CategoryMeta['apiSlug'],
  signal?: AbortSignal,
): Promise<ProductsFetchResult> {
  const endpoint = `${getApiBaseUrl()}/${apiSlug}/`;

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} al consultar ${endpoint}`);
    }

    const payload = await response.json();
    const list: Record<string, unknown>[] = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.results)
        ? payload.results
        : [];

    return {
      status: 'ok',
      items: list.map(normalizeProduct),
      source: 'api',
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }

    const reason =
      err instanceof Error ? err.message : 'No fue posible conectar con la base de datos.';

    if (import.meta.env.DEV) {
      const store = readDevStore();
      return {
        status: 'demo',
        items: store[apiSlug] ?? [],
        source: 'dev-fallback',
        reason,
      };
    }

    return {
      status: 'error',
      items: [],
      message:
        'No se pudieron cargar los productos desde la base de datos en este momento. Intenta actualizar o contáctanos por WhatsApp.',
    };
  }
}
