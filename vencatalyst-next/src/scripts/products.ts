import type { CategoryMeta } from '../data/categories';
import { buildWhatsappProductUrl } from '../data/site';
import { fetchCategoryProducts, type Product } from '../lib/products-api';

function setupDialogLightDismissFallback(dialog: HTMLDialogElement) {
  if ('closedBy' in HTMLDialogElement.prototype) return;

  const isOutside = (e: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e)) {
      dialog.close();
    }
  });
}

export function initProductCatalog(): void {
  const root = document.getElementById('product-catalog-root');
  if (!root) return;

  const apiSlug = root.dataset.apiSlug as CategoryMeta['apiSlug'] | undefined;
  const categoryTitle = root.dataset.categoryTitle || 'Productos';
  if (!apiSlug) return;

  const gridEl = document.getElementById('product-grid-state');
  const countEl = document.getElementById('product-count');
  const searchInput = document.getElementById('product-search') as HTMLInputElement | null;
  const refreshBtn = document.getElementById('product-refresh') as HTMLButtonElement | null;
  const devBanner = document.getElementById('product-dev-banner');

  const dialog = document.getElementById('product-dialog') as HTMLDialogElement | null;
  const dialogTitle = document.getElementById('product-dialog-title');
  const dialogCategory = document.getElementById('product-dialog-category');
  const dialogDesc = document.getElementById('product-dialog-desc');
  const dialogPres = document.getElementById('product-dialog-presentation');
  const dialogImgWrap = document.getElementById('product-dialog-img-wrap');
  const dialogImg = document.getElementById('product-dialog-image') as HTMLImageElement | null;
  const dialogDangerWrap = document.getElementById('product-dialog-danger-wrap');
  const dialogDanger = document.getElementById('product-dialog-danger') as HTMLImageElement | null;
  const dialogPdfs = document.getElementById('product-dialog-pdfs');
  const dialogWhatsapp = document.getElementById(
    'product-dialog-whatsapp',
  ) as HTMLAnchorElement | null;

  if (dialog) {
    setupDialogLightDismissFallback(dialog);
    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
    });
  }

  let allProducts: Product[] = [];
  let controller: AbortController | null = null;

  function openProductModal(product: Product) {
    if (!dialog) return;

    if (dialogTitle) dialogTitle.textContent = product.title;
    if (dialogCategory) dialogCategory.textContent = categoryTitle;
    if (dialogDesc) {
      dialogDesc.textContent =
        product.description || 'Consulta especificaciones técnicas directamente con nuestro equipo.';
    }
    if (dialogPres) {
      dialogPres.textContent = product.presentation || 'Consultar presentación disponible';
    }

    if (dialogImg && dialogImgWrap) {
      if (product.imageProduct) {
        dialogImg.src = product.imageProduct;
        dialogImg.alt = `Imagen de presentación de ${product.title}`;
        dialogImgWrap.classList.remove('hidden');
        dialogImgWrap.classList.add('flex');
      } else {
        dialogImg.removeAttribute('src');
        dialogImgWrap.classList.add('hidden');
        dialogImgWrap.classList.remove('flex');
      }
    }

    if (dialogDanger && dialogDangerWrap) {
      if (product.imageDanger) {
        dialogDanger.src = product.imageDanger;
        dialogDanger.alt = `Identificación de peligros de ${product.title}`;
        dialogDangerWrap.classList.remove('hidden');
        dialogDangerWrap.classList.add('flex');
      } else {
        dialogDanger.removeAttribute('src');
        dialogDangerWrap.classList.add('hidden');
        dialogDangerWrap.classList.remove('flex');
      }
    }

    if (dialogPdfs) {
      dialogPdfs.replaceChildren();
      const pdfEntries: { label: string; url: string | null }[] = [
        { label: 'Ficha Técnica (PDF)', url: product.fichaPdf },
        { label: 'Hoja de Seguridad (PDF)', url: product.hojaPdf },
      ];
      for (const entry of pdfEntries) {
        if (!entry.url) continue;
        const link = document.createElement('a');
        link.href = entry.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className =
          'inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-silver-50 transition-colors hover:border-brand-500 hover:bg-brand-500/20';
        link.textContent = entry.label;
        dialogPdfs.append(link);
      }
    }

    if (dialogWhatsapp) {
      dialogWhatsapp.href = buildWhatsappProductUrl(product.title);
    }

    dialog.showModal();
  }

  function renderCards(items: Product[]) {
    if (!gridEl) return;
    gridEl.replaceChildren();

    if (countEl) {
      countEl.textContent = `${items.length} ${items.length === 1 ? 'producto' : 'productos'}`;
    }

    if (items.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className =
        'col-span-full rounded-3xl border border-white/10 bg-ink-950/80 p-10 text-center';
      const title = document.createElement('h2');
      title.className = 'font-display text-xl font-bold text-white';
      title.textContent = searchInput?.value.trim()
        ? 'No hay coincidencias con tu búsqueda'
        : 'Aún no hay productos registrados en esta categoría';
      const sub = document.createElement('p');
      sub.className = 'mt-2 text-sm text-silver-400';
      sub.textContent = searchInput?.value.trim()
        ? 'Prueba con otro término o limpia el filtro.'
        : 'Los productos creados desde la base de datos aparecerán aquí automáticamente.';
      emptyBox.append(title, sub);
      gridEl.append(emptyBox);
      return;
    }

    for (const product of items) {
      const card = document.createElement('article');
      card.className =
        'spotlight-card group flex flex-col justify-between rounded-3xl border border-white/10 bg-ink-950/90 p-6 transition-colors duration-300 hover:border-brand-500/50';

      const top = document.createElement('div');

      if (product.imageProduct) {
        const thumbWrap = document.createElement('div');
        thumbWrap.className =
          'mb-5 flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/95 p-3';
        const img = document.createElement('img');
        img.src = product.imageProduct;
        img.alt = product.title;
        img.loading = 'lazy';
        img.className = 'max-h-28 w-auto object-contain';
        thumbWrap.append(img);
        top.append(thumbWrap);
      } else {
        const badge = document.createElement('span');
        badge.className =
          'inline-block rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-400';
        badge.textContent = categoryTitle;
        top.append(badge);
      }

      const h2 = document.createElement('h2');
      h2.className = 'mt-4 font-display text-2xl font-bold text-white';
      h2.textContent = product.title;

      const pres = document.createElement('p');
      pres.className = 'mt-1.5 text-xs font-medium uppercase tracking-wider text-brand-400';
      pres.textContent = product.presentation || 'Consultar presentación';

      const desc = document.createElement('p');
      desc.className = 'mt-3 line-clamp-3 text-sm leading-relaxed text-silver-400';
      desc.textContent = product.description || 'Compuesto químico industrial Vencatalyst.';

      top.append(h2, pres, desc);

      const footer = document.createElement('div');
      footer.className =
        'mt-6 flex items-center justify-between border-t border-white/10 pt-4 gap-3';

      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className =
        'inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-400';
      openBtn.textContent = 'Ver ficha completa';
      openBtn.addEventListener('click', () => openProductModal(product));

      const docsTag = document.createElement('span');
      docsTag.className = 'font-mono text-[11px] text-silver-400';
      const hasDocs = Boolean(product.fichaPdf || product.hojaPdf);
      docsTag.textContent = hasDocs ? 'PDF disponible' : `#${product.id}`;

      footer.append(openBtn, docsTag);
      card.append(top, footer);
      gridEl.append(card);
    }
  }

  function renderError(message: string) {
    if (!gridEl) return;
    gridEl.replaceChildren();
    if (countEl) countEl.textContent = 'Sin conexión';

    const box = document.createElement('div');
    box.className =
      'col-span-full rounded-3xl border border-brand-500/40 bg-brand-500/10 p-8 text-center';
    const h2 = document.createElement('h2');
    h2.className = 'font-display text-xl font-bold text-white';
    h2.textContent = 'No pudimos conectar con el catálogo';
    const p = document.createElement('p');
    p.className = 'mt-2 text-sm text-silver-200';
    p.textContent = message;
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className =
      'mt-5 inline-flex items-center rounded-xl bg-brand-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-400';
    retry.textContent = 'Reintentar';
    retry.addEventListener('click', loadProducts);
    box.append(h2, p, retry);
    gridEl.append(box);
  }

  function applySearch() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    if (!query) {
      renderCards(allProducts);
      return;
    }
    const filtered = allProducts.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.presentation.toLowerCase().includes(query),
    );
    renderCards(filtered);
  }

  async function loadProducts() {
    controller?.abort();
    controller = new AbortController();
    if (countEl) countEl.textContent = 'Actualizando...';
    devBanner?.classList.add('hidden');

    try {
      const result = await fetchCategoryProducts(apiSlug!, controller.signal);
      if (result.status === 'error') {
        renderError(result.message);
        return;
      }

      allProducts = result.items;

      if (result.status === 'demo' && devBanner) {
        devBanner.textContent =
          'Vista previa local (DEV): la API en producción bloquea orígenes localhost por política CORS. Se muestran productos de ejemplo; al desplegar en vencatalyst.com.ve cargará en tiempo real desde PostgreSQL.';
        devBanner.classList.remove('hidden');
      }

      applySearch();
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      renderError('Error inesperado al consultar la base de datos.');
    }
  }

  searchInput?.addEventListener('input', applySearch);
  refreshBtn?.addEventListener('click', loadProducts);

  loadProducts();
}
