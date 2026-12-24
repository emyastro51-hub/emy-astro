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
    <div class="telegram-heading-row"><h2 id="telegram-heading">Otwórz Telegram</h2><form method="dialog"><button class="telegram-close" aria-label="Zamknij" type="submit">×</button></form></div>
    <p id="telegram-status" role="status" aria-live="polite">Próba otwarcia aplikacji Telegram</p>
    <p>Rezerwacja: <bdi dir="ltr">@iplan4</bdi></p>
    <div class="telegram-options-actions">
      <a id="telegram-retry" class="book" href="tg://resolve?domain=iplan4">Otwórz aplikację Telegram</a>
      <a id="telegram-browser" href="https://t.me/iplan4" target="_blank" rel="noopener noreferrer">Otwórz link w przeglądarce</a>
      <a id="telegram-web" href="https://web.telegram.org/" target="_blank" rel="noopener noreferrer">Użyj Telegram Web</a>
      <button id="telegram-copy" type="button">Kopiuj nazwę użytkownika do rezerwacji</button>
    </div>
    <textarea id="telegram-manual" aria-label="Szczegóły rezerwacji do skopiowania" readonly hidden></textarea>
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
    if (dialog.open) status.textContent = 'Jeśli aplikacja się nie otwiera, użyj jednej z poniższych opcji';
  }
  function attempt(target) {
    current = target;
    cancelFallback();
    const androidChrome = /Android/i.test(navigator.userAgent) && /Chrome\//i.test(navigator.userAgent) && !/; wv\)/i.test(navigator.userAgent);
    retry.href = target.app;
    browser.href = target.web;
    copy.textContent = target.draft ? 'Kopiuj szczegóły zamówienia i nazwę użytkownika' : 'Kopiuj nazwę użytkownika do rezerwacji';
    manual.value = target.draft ? '@iplan4\n\n' + target.draft : '@iplan4';
    manual.hidden = true;
    copyStatus.textContent = '';
    status.textContent = 'Próba otwarcia aplikacji Telegram';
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
        status.textContent = 'Jeśli aplikacja się nie otwiera, użyj linku w przeglądarce lub skopiuj szczegóły zamówienia';
        if (dialog.open && !document.hidden && document.hasFocus() && Date.now() - started < 3500) {
          location.assign(target.web);
        }
      }, 1900);
    }
    try { location.assign(launchURL(target, androidChrome)); }
    catch {
      cancelFallback();
      status.textContent = 'Nie udało się otworzyć aplikacji. Możesz otworzyć link w przeglądarce lub użyć Telegram Web';
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelFallback();
    else if (dialog.open) status.textContent = 'Jeśli aplikacja się nie otwiera, użyj jednej z poniższych opcji';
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
    status.textContent = 'Jeśli aplikacja się nie otwiera, użyj linku w przeglądarce';
  });
  browser.addEventListener('click', cancelFallback);
  dialog.querySelector('#telegram-web').addEventListener('click', cancelFallback);
  copy.addEventListener('click', async () => {
    cancelFallback();
    const draft = manual.value;
    try {
      await navigator.clipboard.writeText(draft);
      if (manual.value === draft) copyStatus.textContent = current?.draft ? 'Skopiowano. Wyszukaj @iplan4 i wklej szczegóły zamówienia' : 'Skopiowano nazwę @iplan4';
    } catch {
      if (manual.value !== draft) return;
      manual.hidden = false;
      manual.focus();
      manual.select();
      copyStatus.textContent = 'Zaznacz tekst i skopiuj go ręcznie';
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
