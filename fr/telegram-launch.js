// Booking links remain HTTPS links for browsers without JavaScript.
(() => {
  function bookingTarget(href) {
    let url;
    try { url = new URL(href, location.href); } catch { return null; }
    const isWeb = url.protocol === 'https:' && url.hostname === 't.me' && url.pathname.replace(/\/$/, '') === '/iplan4';
    const isApp = url.protocol === 'tg:' && url.hostname === 'resolve' && url.searchParams.get('domain') === 'iplan4';
    if (!isWeb && !isApp) return null;
    const draft = url.searchParams.get('text') || '';
    const encoded = encodeURIComponent(draft);
    return {
      draft,
      web: 'https://t.me/iplan4' + (draft ? '?text=' + encoded : ''),
      app: 'tg://resolve?domain=iplan4' + (draft ? '&text=' + encoded : '')
    };
  }
  function launchURL(target, androidChrome) {
    if (!androidChrome) return target.app;
    return target.app.replace(/^tg:\/\//, 'intent://') +
      '#Intent;scheme=tg;S.browser_fallback_url=' + encodeURIComponent(target.web) + ';end';
  }
  const dialog = document.createElement('dialog');
  dialog.id = 'telegram-options';
  dialog.setAttribute('aria-labelledby', 'telegram-heading');
  dialog.innerHTML = `
    <div class="telegram-heading-row"><h2 id="telegram-heading">Ouvrir Telegram</h2><form method="dialog"><button class="telegram-close" aria-label="Fermer" type="submit">×</button></form></div>
    <p id="telegram-status" role="status" aria-live="polite">Ouverture de l'application Telegram</p>
    <p>Réserver avec <bdi dir="ltr">@iplan4</bdi></p>
    <div class="telegram-options-actions">
      <a id="telegram-retry" class="book" href="tg://resolve?domain=iplan4">Ouvrir l'application Telegram</a>
      <a id="telegram-browser" href="https://t.me/iplan4" target="_blank" rel="noopener noreferrer">Ouvrir le lien dans le navigateur</a>
      <a id="telegram-web" href="https://web.telegram.org/" target="_blank" rel="noopener noreferrer">Utiliser Telegram Web</a>
      <button id="telegram-copy" type="button">Copier le nom d'utilisateur pour réserver</button>
    </div>
    <textarea id="telegram-manual" aria-label="Détails de la réservation à copier" readonly hidden></textarea>
    <p id="telegram-copy-status" role="status" aria-live="polite"></p>
  `;
  document.body.append(dialog);
  const status = dialog.querySelector('#telegram-status');
  const retry = dialog.querySelector('#telegram-retry');
  const browser = dialog.querySelector('#telegram-browser');
  const copy = dialog.querySelector('#telegram-copy');
  const manual = dialog.querySelector('#telegram-manual');
  const copyStatus = dialog.querySelector('#telegram-copy-status');
  let current = null, timer = 0;
  const cancelFallback = () => { clearTimeout(timer); timer = 0; };
  function fallbackMessage() {
    if (dialog.open) status.textContent = 'Si l\'application ne s\'ouvre pas, utilisez l\'une des options ci-dessous';
  }
  function attempt(target) {
    current = target;
    cancelFallback();
    const androidChrome = /Android/i.test(navigator.userAgent) && /Chrome\//i.test(navigator.userAgent) && !/; wv\)/i.test(navigator.userAgent);
    retry.href = target.app;
    browser.href = target.web;
    copy.textContent = target.draft ? 'Copier les détails de la commande et le nom d\'utilisateur' : 'Copier le nom d\'utilisateur pour réserver';
    manual.value = target.draft ? '@iplan4\n\n' + target.draft : '@iplan4';
    manual.hidden = true;
    copyStatus.textContent = '';
    status.textContent = 'Ouverture de l\'application Telegram';
    if (!dialog.open) dialog.showModal();
    const started = Date.now();
    // Android Chrome supports automatic web fallback in the intent URL.
    // Other browsers cannot reliably detect app installation. Only redirect
    // automatically when the page stays visible and focused, and never
    // redirect after the app launches or the visitor leaves the page.
    if (androidChrome) {
      timer = setTimeout(fallbackMessage, 1900);
    } else {
      timer = setTimeout(() => {
        timer = 0;
        status.textContent = 'Si l\'application ne s\'ouvre pas, utilisez le lien dans le navigateur ou copiez les détails de la commande';
        if (dialog.open && !document.hidden && document.hasFocus() && Date.now() - started < 3500) {
          location.assign(target.web);
        }
      }, 1900);
    }
    try { location.assign(launchURL(target, androidChrome)); }
    catch {
      cancelFallback();
      status.textContent = 'Impossible d\'ouvrir l\'application. Vous pouvez ouvrir le lien dans le navigateur ou utiliser Telegram Web';
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelFallback();
    else if (dialog.open) status.textContent = 'Si l\'application ne s\'ouvre pas, utilisez l\'une des options ci-dessous';
  });
  window.addEventListener('blur', cancelFallback);
  window.addEventListener('focus', fallbackMessage);
  window.addEventListener('pagehide', cancelFallback);
  dialog.addEventListener('close', cancelFallback);
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  retry.addEventListener('click', e => {
    e.preventDefault();
    if (!current) return;
    cancelFallback();
    try { location.assign(current.app); } catch {}
    status.textContent = 'Si l\'application ne s\'ouvre pas, utilisez le lien dans le navigateur';
  });
  browser.addEventListener('click', cancelFallback);
  dialog.querySelector('#telegram-web').addEventListener('click', cancelFallback);
  copy.addEventListener('click', async () => {
    cancelFallback();
    const draft = manual.value;
    try {
      await navigator.clipboard.writeText(draft);
      if (manual.value === draft) copyStatus.textContent = current?.draft ? 'Copié. Recherchez @iplan4 et collez les détails de la commande' : 'Nom d\'utilisateur @iplan4 copié';
    } catch {
      if (manual.value !== draft) return;
      manual.hidden = false;
      manual.focus();
      manual.select();
      copyStatus.textContent = 'Sélectionnez le texte et copiez-le manuellement';
    }
  });
  // Delegation covers dynamically generated catalog, guide and basket links,
  // while preserving earlier handlers that refresh prices or prevent expired bookings.
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest?.('a[href]');
    if (!link || dialog.contains(link)) return;
    const target = bookingTarget(link.href);
    if (!target) return;
    e.preventDefault();
    attempt(target);
  });
})();
