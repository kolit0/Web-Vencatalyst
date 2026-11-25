import type { CategoryMeta } from '../data/categories';
import {
  fetchCategoryProducts,
  getApiBaseUrl,
  getAuthUrl,
  normalizeProduct,
  readDevStore,
  writeDevStore,
  type Product,
} from '../lib/products-api';

interface AdminSession {
  username: string;
  token: string;
  mode: 'api' | 'dev';
}

const SESSION_KEY = 'vencatalyst_admin_session_v1';

function setupDialogLightDismiss(dialog: HTMLDialogElement) {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const outside = (e: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };
  let downOut = false;
  dialog.addEventListener('pointerdown', (e) => {
    downOut = outside(e);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (downOut && outside(e)) dialog.close('cancel');
  });
}

function attachValidation(form: HTMLFormElement) {
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirty = new WeakMap<HTMLElement, { interacted: boolean; blurred: boolean }>();
  const controls = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    'input[required], textarea[required]',
  );

  const linkError = (el: HTMLElement, shown: boolean) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const syncControl = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const valid = el.validity.valid;
    el.setAttribute('aria-invalid', valid ? 'false' : 'true');
    linkError(el, !valid);
    if (!supportsUserInvalid) {
      el.classList.toggle('user-invalid-fallback', !valid);
      el.classList.toggle('user-valid-fallback', valid);
    }
  };

  controls.forEach((el) => el.setAttribute('aria-invalid', 'false'));

  const onEvent = (event: Event) => {
    const t = event.target;
    if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) || !t.required) return;
    const state = dirty.get(t) || { interacted: false, blurred: false };
    if (event.type === 'input') {
      state.interacted = true;
      dirty.set(t, state);
      if (state.blurred) syncControl(t);
    } else if (event.type === 'blur') {
      state.blurred = true;
      dirty.set(t, state);
      if (state.interacted) syncControl(t);
    }
  };

  form.addEventListener('blur', onEvent, true);
  form.addEventListener('input', onEvent);

  return {
    validateAll(): boolean {
      let firstInvalid: HTMLElement | null = null;
      controls.forEach((el) => {
        dirty.set(el, { interacted: true, blurred: true });
        syncControl(el);
        if (!el.validity.valid && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) {
        (firstInvalid as HTMLElement).focus();
        return false;
      }
      return true;
    },
    resetValidation() {
      controls.forEach((el) => {
        dirty.delete(el);
        el.setAttribute('aria-invalid', 'false');
        el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
        linkError(el, false);
      });
    },
  };
}

export function initAdminCrud(): void {
  const loginSection = document.getElementById('admin-login-section');
  const dashboardSection = document.getElementById('admin-dashboard-section');
  const loginForm = document.getElementById('admin-login-form') as HTMLFormElement | null;
  const loginFeedback = document.getElementById('admin-login-feedback');
  const loginSubmit = document.getElementById('admin-login-submit') as HTMLButtonElement | null;
  const devDemoBtn = document.getElementById('admin-dev-demo-btn') as HTMLButtonElement | null;

  const modeBadge = document.getElementById('admin-mode-badge');
  const userLabel = document.getElementById('admin-user-label');
  const publicLink = document.getElementById('admin-public-link') as HTMLAnchorElement | null;
  const logoutBtn = document.getElementById('admin-logout-btn');
  const newBtn = document.getElementById('admin-new-btn');
  const searchInput = document.getElementById('admin-search') as HTMLInputElement | null;
  const countEl = document.getElementById('admin-count');
  const statusMsg = document.getElementById('admin-status-msg');
  const listEl = document.getElementById('admin-products-list');
  const tabs = document.querySelectorAll<HTMLButtonElement>('[data-admin-tab]');

  const formDialog = document.getElementById('admin-form-dialog') as HTMLDialogElement | null;
  const formTitle = document.getElementById('admin-form-title');
  const productForm = document.getElementById('admin-product-form') as HTMLFormElement | null;
  const formCancel = document.getElementById('admin-form-cancel');
  const formSave = document.getElementById('admin-form-save') as HTMLButtonElement | null;

  const idInput = document.getElementById('crud-product-id') as HTMLInputElement | null;
  const titleInput = document.getElementById('crud-title') as HTMLInputElement | null;
  const presInput = document.getElementById('crud-presentation') as HTMLInputElement | null;
  const descInput = document.getElementById('crud-description') as HTMLTextAreaElement | null;

  const deleteDialog = document.getElementById('admin-delete-dialog') as HTMLDialogElement | null;
  const deleteDesc = document.getElementById('admin-delete-desc');

  if (!loginSection || !dashboardSection || !loginForm || !productForm) return;

  if (import.meta.env.DEV && devDemoBtn) {
    devDemoBtn.classList.remove('hidden');
  }

  if (formDialog) {
    setupDialogLightDismiss(formDialog);
    formDialog.addEventListener('close', () => {
      formDialog.returnValue = '';
    });
  }
  if (deleteDialog) {
    setupDialogLightDismiss(deleteDialog);
  }

  const loginValidator = attachValidation(loginForm);
  const crudValidator = attachValidation(productForm);

  let session: AdminSession | null = null;
  let activeSlug: CategoryMeta['apiSlug'] = 'alimento';
  let activeRouteSlug = 'Alimentos';
  let currentItems: Product[] = [];
  let pendingDeleteProduct: Product | null = null;

  function readSession(): AdminSession | null {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as AdminSession) : null;
    } catch {
      return null;
    }
  }

  function saveSession(next: AdminSession | null) {
    session = next;
    try {
      if (next) sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
      else sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  }

  function showBoxMessage(el: HTMLElement | null, kind: 'ok' | 'err', text: string) {
    if (!el) return;
    el.classList.remove(
      'hidden',
      'border-emerald-500/40',
      'bg-emerald-500/10',
      'text-emerald-200',
      'border-brand-500/50',
      'bg-brand-500/10',
      'text-brand-400',
    );
    el.classList.add(
      kind === 'ok' ? 'border-emerald-500/40' : 'border-brand-500/50',
      kind === 'ok' ? 'bg-emerald-500/10' : 'bg-brand-500/10',
      kind === 'ok' ? 'text-emerald-200' : 'text-brand-400',
    );
    el.textContent = text;
  }

  function enterDashboard() {
    if (!session) return;
    loginSection!.classList.add('hidden');
    dashboardSection!.classList.remove('hidden');
    if (userLabel) {
      userLabel.textContent = `Sesión iniciada como ${session.username}`;
    }
    if (modeBadge) {
      modeBadge.textContent =
        session.mode === 'dev' ? 'Modo Demo Local (DEV)' : 'PostgreSQL en vivo';
    }
    loadCategory();
  }

  function exitDashboard() {
    saveSession(null);
    dashboardSection!.classList.add('hidden');
    loginSection!.classList.remove('hidden');
    loginForm!.reset();
    loginValidator.resetValidation();
  }

  function renderList(items: Product[]) {
    if (!listEl) return;
    listEl.replaceChildren();
    if (countEl) {
      countEl.textContent = `${items.length} ${items.length === 1 ? 'producto' : 'productos'}`;
    }

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className =
        'col-span-full rounded-2xl border border-white/10 bg-ink-950/80 p-8 text-center text-sm text-silver-400';
      empty.textContent = 'No hay productos en esta categoría con el filtro actual.';
      listEl.append(empty);
      return;
    }

    for (const item of items) {
      const card = document.createElement('article');
      card.className =
        'flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-ink-950/90 p-5';

      const header = document.createElement('div');
      header.className = 'flex items-start justify-between gap-4';

      const textWrap = document.createElement('div');
      const h2 = document.createElement('h2');
      h2.className = 'font-display text-lg font-bold text-white';
      h2.textContent = item.title;

      const pres = document.createElement('p');
      pres.className = 'mt-1 text-xs font-semibold text-brand-400';
      pres.textContent = item.presentation;

      const desc = document.createElement('p');
      desc.className = 'mt-2 line-clamp-2 text-xs leading-relaxed text-silver-400';
      desc.textContent = item.description;

      textWrap.append(h2, pres, desc);
      header.append(textWrap);

      if (item.imageProduct) {
        const thumb = document.createElement('img');
        thumb.src = item.imageProduct;
        thumb.alt = item.title;
        thumb.className =
          'size-14 shrink-0 rounded-xl border border-white/10 bg-white object-contain p-1';
        header.append(thumb);
      }

      const actions = document.createElement('div');
      actions.className = 'flex items-center justify-between border-t border-white/10 pt-3';

      const meta = document.createElement('span');
      meta.className = 'font-mono text-[11px] text-silver-400';
      meta.textContent =
        item.fichaPdf || item.hojaPdf ? `ID #${item.id} · PDF adjunto` : `ID #${item.id}`;

      const btnGroup = document.createElement('div');
      btnGroup.className = 'flex items-center gap-2';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className =
        'rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-silver-200 hover:border-white/35 hover:text-white';
      editBtn.textContent = 'Editar';
      editBtn.addEventListener('click', () => openEditModal(item));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className =
        'rounded-lg border border-brand-500/35 bg-brand-500/10 px-3 py-1.5 text-xs font-semibold text-brand-400 hover:bg-brand-500 hover:text-white';
      delBtn.textContent = 'Eliminar';
      delBtn.addEventListener('click', () => openDeleteModal(item));

      btnGroup.append(editBtn, delBtn);
      actions.append(meta, btnGroup);
      card.append(header, actions);
      listEl.append(card);
    }
  }

  function applySearch() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    if (!q) {
      renderList(currentItems);
      return;
    }
    renderList(
      currentItems.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.presentation.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q),
      ),
    );
  }

  async function loadCategory(preserveStatus = false) {
    if (!preserveStatus) statusMsg?.classList.add('hidden');
    if (session?.mode === 'dev') {
      const store = readDevStore();
      currentItems = store[activeSlug] ?? [];
      applySearch();
      return;
    }

    const res = await fetchCategoryProducts(activeSlug);
    if (res.status === 'error') {
      showBoxMessage(statusMsg, 'err', res.message);
      currentItems = [];
      applySearch();
      return;
    }
    currentItems = res.items;
    applySearch();
  }

  function openCreateModal() {
    if (!formDialog || !productForm) return;
    productForm.reset();
    crudValidator.resetValidation();
    if (idInput) idInput.value = '';
    if (formTitle) formTitle.textContent = 'Nuevo Producto';
    formDialog.showModal();
  }

  function openEditModal(item: Product) {
    if (!formDialog || !productForm) return;
    productForm.reset();
    crudValidator.resetValidation();
    if (idInput) idInput.value = String(item.id);
    if (titleInput) titleInput.value = item.title;
    if (presInput) presInput.value = item.presentation;
    if (descInput) descInput.value = item.description;
    if (formTitle) formTitle.textContent = `Editar: ${item.title}`;
    formDialog.showModal();
  }

  function openDeleteModal(item: Product) {
    if (!deleteDialog || !deleteDesc) return;
    pendingDeleteProduct = item;
    deleteDesc.textContent = `Se eliminará "${item.title}" (${item.presentation}) de la categoría actual.`;
    deleteDialog.showModal();
  }

  deleteDialog?.addEventListener('close', async () => {
    const choice = deleteDialog.returnValue;
    deleteDialog.returnValue = '';
    const target = pendingDeleteProduct;
    pendingDeleteProduct = null;
    if (choice !== 'delete' || !target || !session) return;

    if (session.mode === 'dev') {
      const store = readDevStore();
      store[activeSlug] = (store[activeSlug] ?? []).filter((p) => p.id !== target.id);
      writeDevStore(store);
      showBoxMessage(statusMsg, 'ok', `Producto "${target.title}" eliminado en modo demo local.`);
      loadCategory();
      return;
    }

    try {
      const endpoint = `${getApiBaseUrl()}/${activeSlug}/${target.id}/`;
      const headers: Record<string, string> = session.token
        ? { Authorization: `Token ${session.token}` }
        : {};

      let resp = await fetch(endpoint, { method: 'DELETE', headers });

      // Fallback vía POST estándar para hostings cPanel/LiteSpeed que bloquean DELETE o headers override
      if ([403, 405, 406, 501].includes(resp.status)) {
        resp = await fetch(`${endpoint}eliminar/`, {
          method: 'POST',
          headers,
        });
      }

      if (!resp.ok) {
        const detail = await resp.text().catch(() => '');
        throw new Error(`HTTP ${resp.status}${detail ? `: ${detail.slice(0, 140)}` : ''}`);
      }
      await loadCategory(true);
      showBoxMessage(statusMsg, 'ok', `Producto "${target.title}" eliminado de PostgreSQL.`);
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Error de red';
      showBoxMessage(
        statusMsg,
        'err',
        `No se pudo eliminar en el servidor (${reason}). Verifica permisos/método DELETE en cPanel o Django.`,
      );
    }
  });

  productForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!crudValidator.validateAll() || !session) return;

    const editingId = idInput?.value ? Number(idInput.value) : null;
    const titleVal = titleInput?.value.trim() || '';
    const presVal = presInput?.value.trim() || '';
    const descVal = descInput?.value.trim() || '';

    if (formSave) formSave.disabled = true;

    try {
      if (session.mode === 'dev') {
        const store = readDevStore();
        const list = store[activeSlug] ?? [];
        if (editingId) {
          store[activeSlug] = list.map((p) =>
            p.id === editingId
              ? { ...p, title: titleVal, presentation: presVal, description: descVal }
              : p,
          );
          showBoxMessage(statusMsg, 'ok', `Producto "${titleVal}" actualizado en modo demo local.`);
        } else {
          const nextId = list.reduce((max, p) => Math.max(max, p.id), 0) + 1;
          store[activeSlug] = [
            ...list,
            {
              id: nextId,
              title: titleVal,
              presentation: presVal,
              description: descVal,
              imageProduct: null,
              imageDanger: null,
              fichaPdf: null,
              hojaPdf: null,
            },
          ];
          showBoxMessage(statusMsg, 'ok', `Producto "${titleVal}" creado en modo demo local.`);
        }
        writeDevStore(store);
        formDialog?.close();
        loadCategory();
        return;
      }

      const fd = new FormData();
      fd.append('title', titleVal);
      fd.append('presentation', presVal);
      fd.append('description', descVal);

      for (const fieldName of ['imageProduct', 'imageDanger', 'fichaPdf', 'hojaPdf']) {
        const input = productForm.elements.namedItem(fieldName) as HTMLInputElement | null;
        if (input?.files?.[0]) {
          fd.append(fieldName, input.files[0]);
        }
      }

      const url = editingId
        ? `${getApiBaseUrl()}/${activeSlug}/${editingId}/`
        : `${getApiBaseUrl()}/${activeSlug}/`;
      const method = editingId ? 'PATCH' : 'POST';

      const baseHeaders: Record<string, string> = session.token
        ? { Authorization: `Token ${session.token}` }
        : {};

      let resp = await fetch(url, {
        method,
        headers: baseHeaders,
        body: fd,
      });

      if (editingId && [403, 405, 406, 501].includes(resp.status)) {
        resp = await fetch(`${url}actualizar/`, {
          method: 'POST',
          headers: baseHeaders,
          body: fd,
        });
      }

      if (!resp.ok) {
        const detail = await resp.text().catch(() => '');
        throw new Error(`HTTP ${resp.status}${detail ? `: ${detail.slice(0, 140)}` : ''}`);
      }
      const saved = normalizeProduct(await resp.json());
      formDialog?.close();
      await loadCategory(true);
      showBoxMessage(
        statusMsg,
        'ok',
        `Producto "${saved.title}" ${editingId ? 'actualizado' : 'creado'} en PostgreSQL.`,
      );
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Error de red';
      showBoxMessage(
        statusMsg,
        'err',
        `Error al guardar en la API (${reason}). Verifica conexión, CORS y token de Django.`,
      );
    } finally {
      if (formSave) formSave.disabled = false;
    }
  });

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!loginValidator.validateAll()) return;

    const username =
      (loginForm.elements.namedItem('username') as HTMLInputElement)?.value.trim() || '';
    const password =
      (loginForm.elements.namedItem('password') as HTMLInputElement)?.value || '';

    if (loginSubmit) loginSubmit.disabled = true;
    loginFeedback?.classList.add('hidden');

    try {
      const resp = await fetch(getAuthUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!resp.ok) {
        if (resp.status === 400 || resp.status === 401 || resp.status === 403) {
          showBoxMessage(loginFeedback, 'err', 'Usuario o contraseña incorrectos.');
          return;
        }
        throw new Error(`HTTP ${resp.status}`);
      }

      const data = await resp.json();
      const token = String(data.token || data.key || data.access || '');
      saveSession({ username, token, mode: 'api' });
      enterDashboard();
    } catch {
      showBoxMessage(
        loginFeedback,
        'err',
        import.meta.env.DEV
          ? 'No se pudo contactar con el endpoint de login remoto (CORS/red en local). Usa "Entrar en Modo Demo Local (DEV)" para probar el CRUD.'
          : 'No se pudo validar el inicio de sesión contra el servidor.',
      );
    } finally {
      if (loginSubmit) loginSubmit.disabled = false;
    }
  });

  devDemoBtn?.addEventListener('click', () => {
    if (!import.meta.env.DEV) return;
    saveSession({ username: 'kolit0 (DEV)', token: 'dev-local', mode: 'dev' });
    enterDashboard();
  });

  logoutBtn?.addEventListener('click', exitDashboard);
  newBtn?.addEventListener('click', openCreateModal);
  formCancel?.addEventListener('click', () => formDialog?.close());
  searchInput?.addEventListener('input', applySearch);

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const slug = tab.dataset.adminTab as CategoryMeta['apiSlug'] | undefined;
      const routeSlug = tab.dataset.routeSlug || 'Alimentos';
      if (!slug) return;
      activeSlug = slug;
      activeRouteSlug = routeSlug;
      if (publicLink) publicLink.href = `/Productos/${activeRouteSlug}`;

      tabs.forEach((other) => {
        const isCurrent = other === tab;
        other.setAttribute('aria-selected', String(isCurrent));
        other.classList.toggle('border-brand-500', isCurrent);
        other.classList.toggle('bg-brand-500', isCurrent);
        other.classList.toggle('text-white', isCurrent);
        other.classList.toggle('border-white/15', !isCurrent);
        other.classList.toggle('bg-white/5', !isCurrent);
        other.classList.toggle('text-silver-200', !isCurrent);
      });

      loadCategory();
    });
  });

  const existing = readSession();
  if (existing) {
    session = existing;
    enterDashboard();
  }
}
