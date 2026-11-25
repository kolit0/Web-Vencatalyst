export function initMobileDrawer(): void {
  const drawer = document.getElementById('mobile-drawer') as HTMLDialogElement | null;
  const openBtn = document.getElementById('drawer-open') as HTMLButtonElement | null;
  const closeBtn = document.getElementById('drawer-close') as HTMLButtonElement | null;
  if (!drawer || !openBtn || !closeBtn) return;

  const scroller = drawer.querySelector('.Drawer-scroller') as HTMLElement | null;
  const sheet = drawer.querySelector('.Drawer-sheet') as HTMLElement | null;
  if (!scroller || !sheet) return;

  async function openDrawer() {
    if (!drawer || !scroller) return;
    drawer.showModal();

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }

  function closeDrawer() {
    if (!scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }

  function onDrawerOpened() {
    openBtn?.setAttribute('aria-expanded', 'true');
  }

  function onDrawerClosed() {
    if (drawer?.open) {
      drawer.close();
    }
    openBtn?.setAttribute('aria-expanded', 'false');
  }

  const visibleThreshold = Math.max(0.001, 1 / Math.max(window.innerWidth, 320));
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio < visibleThreshold) onDrawerClosed();
      if (entry.intersectionRatio >= 0.99) onDrawerOpened();
    },
    { root: drawer, threshold: [visibleThreshold, 0.99] },
  );
  observer.observe(sheet);

  if (!CSS.supports('animation-timeline', 'scroll()')) {
    scroller.addEventListener(
      'scroll',
      () => {
        const width = sheet.offsetWidth || 1;
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
        drawer.style.setProperty('--drawer-backdrop', ratio.toFixed(3));
      },
      { passive: true },
    );
  }

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (event) => {
    if (!sheet.contains(event.target as Node)) {
      closeDrawer();
    }
  });

  drawer.addEventListener('cancel', (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  });

  sheet.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });
}
