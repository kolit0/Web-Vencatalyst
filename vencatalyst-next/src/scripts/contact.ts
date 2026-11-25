export function initContactForm(): void {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  if (!form) return;

  const submitBtn = document.getElementById('contact-submit') as HTMLButtonElement | null;
  const submitLabel = document.getElementById('contact-submit-label');
  const feedback = document.getElementById('contact-feedback');
  const accessKey = form.dataset.web3formsKey || '6b0755ff-8807-4cb8-ac43-586512582587';

  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap<
    HTMLElement,
    { hasInteracted: boolean; hasBlurred: boolean }
  >();

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.className = 'visually-hidden';
  document.body.append(announcer);
  let announceTimer: number | undefined;

  const spokenText = (node: HTMLElement): string => {
    const copy = node.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy
      .querySelectorAll('[role="img"][aria-label]')
      .forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
    return (copy.textContent || '').replace(/\s+/g, ' ').trim();
  };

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

  const updateControlAriaAndFallback = (
    control: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
    announceError = false,
  ) => {
    const isValid = control.validity.valid;
    control.setAttribute('aria-invalid', isValid ? 'false' : 'true');
    linkError(control, !isValid);

    if (!supportsUserInvalid) {
      control.classList.toggle('user-invalid-fallback', !isValid);
      control.classList.toggle('user-valid-fallback', isValid);
    }

    if (!isValid && announceError && control.dataset.error) {
      const errorEl = document.getElementById(control.dataset.error);
      if (errorEl) {
        window.clearTimeout(announceTimer);
        announceTimer = window.setTimeout(() => {
          announcer.textContent = spokenText(errorEl);
        }, 120);
      }
    }
  };

  const controls = form.querySelectorAll<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >('input, select, textarea');

  controls.forEach((el) => {
    if (!el.hasAttribute('aria-invalid')) {
      el.setAttribute('aria-invalid', 'false');
    }
  });

  const handleInteraction = (event: Event) => {
    const target = event.target;
    if (
      !(
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      )
    ) {
      return;
    }

    if (event.type === 'input' || event.type === 'change') {
      const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(target, state);
      if (state.hasBlurred) {
        updateControlAriaAndFallback(target, false);
      }
    } else if (event.type === 'blur') {
      const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(target, state);
      if (state.hasInteracted) {
        updateControlAriaAndFallback(target, true);
      }
    }
  };

  form.addEventListener('blur', handleInteraction, true);
  form.addEventListener('input', handleInteraction);
  form.addEventListener('change', handleInteraction);

  const showFeedback = (kind: 'success' | 'error', text: string) => {
    if (!feedback) return;
    feedback.classList.remove(
      'hidden',
      'border-emerald-500/40',
      'bg-emerald-500/10',
      'text-emerald-200',
      'border-brand-500/50',
      'bg-brand-500/10',
      'text-brand-400',
    );
    if (kind === 'success') {
      feedback.classList.add('border-emerald-500/40', 'bg-emerald-500/10', 'text-emerald-200');
    } else {
      feedback.classList.add('border-brand-500/50', 'bg-brand-500/10', 'text-brand-400');
    }
    feedback.textContent = text;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    let firstInvalid: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null = null;
    controls.forEach((control) => {
      dirtyState.set(control, { hasInteracted: true, hasBlurred: true });
      updateControlAriaAndFallback(control, false);
      if (!control.validity.valid && !firstInvalid) {
        firstInvalid = control;
      }
    });

    if (firstInvalid) {
      (firstInvalid as HTMLElement).focus();
      showFeedback('error', 'Revisa los campos resaltados antes de enviar el mensaje.');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Enviando...';

    try {
      const formData = new FormData(form);
      formData.append('access_key', accessKey);
      const body = JSON.stringify(Object.fromEntries(formData));

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body,
      });

      const data = await response.json();
      if (data?.success) {
        showFeedback(
          'success',
          'Confirmado: tu mensaje fue enviado correctamente. Nuestro equipo responderá pronto.',
        );
        form.reset();
        controls.forEach((control) => {
          dirtyState.delete(control);
          control.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          control.setAttribute('aria-invalid', 'false');
          linkError(control, false);
        });
      } else {
        throw new Error(data?.message || 'Error al enviar el formulario.');
      }
    } catch {
      showFeedback(
        'error',
        'No se pudo enviar el mensaje ahora mismo. Escríbenos por WhatsApp o a info@vencatalyst.com.ve.',
      );
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Enviar Mensaje';
    }
  });
}
