// Language of the site: follows the visitor's choice, otherwise their phone or browser.
// Loaded at the top of <head> so a visitor is moved to their language before the page paints.
(function () {
  var LANGS = ['ar', 'en'];      // languages that have pages (tools/build-i18n.py)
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
    if (current !== 'ar') parts.pop();              // leave /en/
    var path = parts.join('/') + '/' + (lang === 'ar' ? '' : lang + '/') + page;
    return path + location.search + location.hash;
  }

  var want = preferred();
  if (want !== current && !BOT.test(navigator.userAgent)) {
    location.replace(urlFor(want));
    return;
  }

  document.addEventListener('DOMContentLoaded', function () {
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
