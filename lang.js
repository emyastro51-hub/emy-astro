// Language of the site: follows the visitor's choice, otherwise their phone or browser.
// Loaded at the top of <head> so a visitor is moved to their language before the page paints.
(function () {
  var LANGS = ['ar', 'en', 'es', 'fr', 'pt', 'de', 'tr', 'it', 'id', 'ru', 'zh', 'ja', 'hi', 'ko', 'pl', 'vi'];      // languages that have pages (tools/build-i18n.py)
  var KEY = 'emy-lang';
  var html = document.documentElement;
  var current = (html.lang || 'ar').slice(0, 2).toLowerCase();
  // pages that exist in some languages only (the English search pages) list them on this script tag:
  // the visitor stays on the page, and the language menu leads to each language's nearest page
  var me = document.currentScript;
  var ONLY = me && me.getAttribute('data-langs') ? me.getAttribute('data-langs').split(',') : null;
  var has = function (lang) { return !ONLY || ONLY.indexOf(lang) >= 0; };
  // Arab-world time zones: visitors there get Arabic when their phone is in English (or a language
  // the site does not have), unless they changed the phone to English themselves.
  var ARAB_TZ = /^(Asia\/(Baghdad|Riyadh|Kuwait|Qatar|Bahrain|Dubai|Muscat|Aden|Amman|Damascus|Beirut|Gaza|Hebron)|Africa\/(Cairo|Khartoum|Tripoli|Tunis|Algiers|Casablanca|El_Aaiun|Nouakchott|Djibouti|Mogadishu))$/;
  var BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|lighthouse/i;

  var PHONE = 'emy-phone';                    // the phone's language at the last visit
  function saved() {
    try { var s = localStorage.getItem(KEY); return LANGS.indexOf(s) >= 0 ? s : null; } catch (e) { return null; }
  }
  function remember(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  // The phone's (or browser's) languages as two-letter codes, most preferred first.
  function phoneCodes() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    var codes = [];
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i]).slice(0, 2).toLowerCase();
      codes.push(c === 'in' ? 'id' : c);              // old Android code for Indonesian
    }
    return codes;
  }
  // The first phone language the site has, or null.
  function fromPhone(codes) {
    for (var j = 0; j < codes.length; j++) if (LANGS.indexOf(codes[j]) >= 0) return codes[j];
    return null;
  }
  // Both settings work and the latest change wins: a language picked on the site is kept until the
  // phone's own language is changed; then the site follows the phone (owner, 2026-12-21).
  function preferred() {
    var codes = phoneCodes(), phone = codes[0] || '', last = null;
    try { last = localStorage.getItem(PHONE); localStorage.setItem(PHONE, phone); } catch (e) {}
    if (last && phone && last !== phone) {
      var now = fromPhone(codes);
      if (now) { remember(now); return now; }
    }
    var s = saved();
    if (s) return s;
    if (codes.indexOf('ar') >= 0) return 'ar';
    var first = fromPhone(codes);
    if (first && first !== 'en') return first;
    // English is the factory setting on many phones in the Arab world, so there it means Arabic
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (ARAB_TZ.test(tz)) return 'ar';
    return first || 'en';
  }
  function urlFor(lang) {
    var parts = location.pathname.split('/');
    var page = parts.pop();
    if (page === 'index.html') page = '';
    if (current !== 'ar') parts.pop();              // leave /en/, /es/, /fr/
    var path = parts.join('/') + '/' + (lang === 'ar' ? '' : lang + '/') + page;
    return path + location.search + location.hash;
  }

  var want = preferred();
  if (want !== current && has(want) && !BOT.test(navigator.userAgent)) {
    location.replace(urlFor(want));
    return;
  }
  // the phone's language changed while the page is open
  window.addEventListener('languagechange', function () {
    var lang = preferred();
    if (lang !== current && has(lang)) location.replace(urlFor(lang));
  });

  // Arrows at the ends of the scrolling page menu, shown only on a side that has hidden tabs,
  // so visitors see there are more tabs; tapping one scrolls the row.
  function menuArrows(strip) {
    if (!strip || !strip.scrollBy) return;
    var wrap = document.createElement('div');
    wrap.className = 'links-wrap';
    strip.parentNode.insertBefore(wrap, strip);
    wrap.appendChild(strip);
    var rtl = getComputedStyle(strip).direction === 'rtl';
    function arrow(cls, toEnd) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'links-more ' + cls;
      b.tabIndex = -1;
      b.setAttribute('aria-hidden', 'true');
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
      b.addEventListener('click', function () {
        var step = strip.clientWidth * 0.7 * (toEnd ? 1 : -1) * (rtl ? -1 : 1);
        strip.scrollBy({ left: step, behavior: 'smooth' });
      });
      wrap.appendChild(b);
    }
    arrow('to-start', false);
    arrow('to-end', true);
    function update() {
      var max = strip.scrollWidth - strip.clientWidth, pos = Math.abs(strip.scrollLeft);
      wrap.className = 'links-wrap' + (max > 4 && pos > 4 ? ' can-start' : '') + (max > 4 && pos < max - 4 ? ' can-end' : '');
    }
    strip.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return update;
  }

  // Phone tab bar (five sections, like shopping apps): every tab is a page. Marks the section of this
  // page and, inside a section, the current page in the section tabs at the top. The account page
  // gets the language choice, copied from the globe menu.
  function tabbar() {
    var bar = document.querySelector('.tabbar');
    if (!bar) return;
    // clean addresses (/daily) and file names (daily.html) both work
    var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
    var group = /^(chart|signs|sign-|matrix$)|calculator$/.test(page) ? 'chart' : /^compat$|compatibility$/.test(page) ? 'compat'
      : /^(daily|today|numerology|tarot)$|retrograde|calendar|horoscope-today|life-path|tarot/.test(page) ? 'today' : /^(account|privacy)$/.test(page) ? 'account' : 'prices';
    var tabs = bar.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute('data-group') === group) { tabs[i].classList.add('on'); tabs[i].setAttribute('aria-current', 'page'); }
    }
    var here = /^sign-/.test(page) ? 'signs.html' : page === 'index' ? './#prices' : page + '.html';
    var subs = document.querySelectorAll('.subtabs a');
    for (var j = 0; j < subs.length; j++) {
      if (subs[j].getAttribute('href') === here) { subs[j].classList.add('on'); subs[j].setAttribute('aria-current', 'page'); }
    }
    // the account page: one "change language" button that opens the list (owner, 2026-12-22)
    var box = document.querySelector('.acct-langs');
    var src = document.querySelectorAll('.head-actions .lang-switch a[data-lang]');
    if (box && src.length) {
      var label = document.querySelector('.head-actions .lang-switch summary span');
      var globe = document.querySelector('.head-actions .lang-switch summary svg');
      var pick = document.createElement('details');
      pick.className = 'acct-pick';
      var sum = document.createElement('summary');
      if (globe) sum.appendChild(globe.cloneNode(true));
      var t = document.createElement('b');
      t.textContent = label ? label.textContent : 'Change language';
      sum.appendChild(t);
      for (var k = 0; k < src.length; k++) {
        if (src[k].getAttribute('data-lang') === current) {
          var cur = document.createElement('span');
          cur.className = 'acct-cur';
          cur.textContent = src[k].textContent;
          sum.appendChild(cur);
        }
      }
      pick.appendChild(sum);
      box.parentNode.insertBefore(pick, box);
      pick.appendChild(box);
      for (var m = 0; m < src.length; m++) {
        var a = src[m].cloneNode(true);
        a.className = 'acct-lang' + (a.getAttribute('data-lang') === current ? ' on' : '');
        a.addEventListener('click', function (e) {
          var lang = this.getAttribute('data-lang');
          remember(lang);
          e.preventDefault();
          location.href = has(lang) ? urlFor(lang) : this.href;
        });
        box.appendChild(a);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    tabbar();
    // on phones the page menu is one scrolling row: show arrows where tabs are hidden and bring the
    // current page's tab into view (again on load, in case the styles arrived after this event)
    var update = menuArrows(document.querySelector('header .links'));
    var centred = false;
    function centreCurrent() {
      var cur = document.querySelector('header .links a[aria-current]');
      if (!centred && cur && cur.parentNode.scrollWidth > cur.parentNode.clientWidth) {
        var box = cur.parentNode;
        box.scrollLeft += cur.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - cur.offsetWidth) / 2;
        centred = true;
      }
      if (update) update();
    }
    centreCurrent();
    window.addEventListener('load', centreCurrent);
    var menus = document.querySelectorAll('.lang-switch');
    for (var i = 0; i < menus.length; i++) {
      var links = menus[i].querySelectorAll('a[data-lang]');
      for (var j = 0; j < links.length; j++) {
        links[j].addEventListener('click', function (e) {
          var lang = this.getAttribute('data-lang');
          remember(lang);
          e.preventDefault();
          location.href = has(lang) ? urlFor(lang) : this.href;
        });
      }
    }
    // close an open menu when tapping elsewhere or pressing Escape
    document.addEventListener('click', function (e) {
      for (var i = 0; i < menus.length; i++) if (!menus[i].contains(e.target)) menus[i].open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      for (var i = 0; i < menus.length; i++) if (menus[i].open) { menus[i].open = false; menus[i].querySelector('summary').focus(); }
    });
  });
})();
