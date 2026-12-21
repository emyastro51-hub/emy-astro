// Language of the site: follows the visitor's choice, otherwise their phone or browser.
// Loaded at the top of <head> so a visitor is moved to their language before the page paints.
(function () {
  var LANGS = ['ar', 'en', 'es', 'fr'];      // languages that have pages (tools/build-i18n.py)
  var KEY = 'emy-lang';
  var html = document.documentElement;
  var current = (html.lang || 'ar').slice(0, 2).toLowerCase();
  // Arab-world time zones: visitors there get Arabic even when their phone is set to English.
  var ARAB_TZ = /^(Asia\/(Baghdad|Riyadh|Kuwait|Qatar|Bahrain|Dubai|Muscat|Aden|Amman|Damascus|Beirut|Gaza|Hebron)|Africa\/(Cairo|Khartoum|Tripoli|Tunis|Algiers|Casablanca|El_Aaiun|Nouakchott|Djibouti|Mogadishu))$/;
  var BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|lighthouse/i;

  function saved() {
    try { var s = localStorage.getItem(KEY); return LANGS.indexOf(s) >= 0 ? s : null; } catch (e) { return null; }
  }
  function remember(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  function preferred() {
    var s = saved();
    if (s) return s;
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (ARAB_TZ.test(tz)) return 'ar';
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    var codes = [];
    for (var i = 0; i < list.length; i++) codes.push(String(list[i]).slice(0, 2).toLowerCase());
    if (codes.indexOf('ar') >= 0) return 'ar';
    for (var j = 0; j < codes.length; j++) if (LANGS.indexOf(codes[j]) >= 0) return codes[j];
    return 'en';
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
  if (want !== current && !BOT.test(navigator.userAgent)) {
    location.replace(urlFor(want));
    return;
  }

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

  // Phone tab bar (five sections, like shopping apps): marks the section of this page and opens each
  // section's sheet of pages. The account sheet also holds the language choice, cloned from the globe menu.
  function tabbar() {
    var bar = document.querySelector('.tabbar');
    if (!bar) return;
    var back = document.querySelector('.sheet-back');
    var page = location.pathname.split('/').pop() || 'index.html';
    var group = /^(chart|signs|sign-)/.test(page) ? 'chart' : page === 'compat.html' ? 'compat'
      : /^(daily|today)\./.test(page) ? 'today' : page === 'privacy.html' ? 'account'
      : /^(course|charts|booking)\./.test(page) ? 'prices' : '';
    var tabs = bar.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].getAttribute('data-group') === group) { tabs[i].classList.add('on'); tabs[i].setAttribute('aria-current', 'page'); }
    }
    var open = null;
    function close() {
      if (!open) return;
      open.sheet.hidden = true;
      back.hidden = true;
      open.tab.setAttribute('aria-expanded', 'false');
      open.tab.classList.remove('open');
      open = null;
    }
    function show(tab) {
      var sheet = document.getElementById(tab.getAttribute('data-sheet'));
      if (!sheet) return;
      if (open && open.sheet === sheet) { close(); return; }
      close();
      sheet.hidden = false;
      back.hidden = false;
      tab.setAttribute('aria-expanded', 'true');
      tab.classList.add('open');
      open = { sheet: sheet, tab: tab };
    }
    for (var j = 0; j < tabs.length; j++) {
      if (tabs[j].hasAttribute('data-sheet')) tabs[j].addEventListener('click', function () { show(this); });
    }
    back.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    // a link to a part of this same page (./#prices on the homepage) just closes the sheet and scrolls
    var items = document.querySelectorAll('.sheet a');
    for (var k = 0; k < items.length; k++) items[k].addEventListener('click', close);
    // languages, from the globe menu
    var box = document.querySelector('.sheet-langs');
    var src = document.querySelectorAll('.head-actions .lang-switch a[data-lang]');
    if (box && src.length) {
      for (var m = 0; m < src.length; m++) {
        var a = src[m].cloneNode(true);
        a.className = 'sheet-lang' + (a.getAttribute('data-lang') === current ? ' on' : '');
        a.addEventListener('click', function (e) {
          var lang = this.getAttribute('data-lang');
          remember(lang);
          e.preventDefault();
          location.href = urlFor(lang);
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
          location.href = urlFor(lang);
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
