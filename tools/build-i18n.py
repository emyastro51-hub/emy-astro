#!/usr/bin/env python3
"""Build the translated copies of the site from the Arabic pages.

    python3 tools/build-i18n.py

The Arabic pages in the repo root are the originals and are never translated.
For every language in LANGS this writes <lang>/<page>.html and <lang>/<script>.js,
replacing each Arabic text with its entry in i18n/<lang>/*.txt.
It also rewrites the language menu (between <!--lang--> and <!--/lang-->)
in every page, so adding a language updates all menus.

Dictionary format (i18n/<lang>/*.txt):
    @@ <Arabic text exactly as in the page or script>
    => <translation>
    @@re <regular expression>
    => <replacement, \\1 for groups>
Lines starting with ######## are comments. A key that contains "<" is an
HTML fragment and is replaced as a whole before anything else.

The build stops with a list of every Arabic text that has no translation.
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = ['index.html', 'chart.html', 'daily.html', 'compat.html', 'today.html', 'tarot.html', 'numerology.html', 'matrix.html', 'course.html', 'charts.html', 'booking.html', 'privacy.html', 'account.html']
SCRIPTS = ['pricing.js', 'course.js', 'catalog.js', 'menu.js', 'guide.js', 'order.js',
           'currency.js', 'telegram-launch.js']
# Every language that has pages on the site, in menu order. 'ar' is the original.
LANGS = {
    'ar': {'name': 'العربية', 'dir': 'rtl', 'code': 'ع'},
    'en': {'name': 'English', 'dir': 'ltr', 'code': 'EN'},
    'es': {'name': 'Español', 'dir': 'ltr', 'code': 'ES'},
    'fr': {'name': 'Français', 'dir': 'ltr', 'code': 'FR'},
    'pt': {'name': 'Português', 'dir': 'ltr', 'code': 'PT'},
    'de': {'name': 'Deutsch', 'dir': 'ltr', 'code': 'DE'},
    'tr': {'name': 'Türkçe', 'dir': 'ltr', 'code': 'TR'},
    'it': {'name': 'Italiano', 'dir': 'ltr', 'code': 'IT'},
    'id': {'name': 'Bahasa Indonesia', 'dir': 'ltr', 'code': 'ID'},
    'ru': {'name': 'Русский', 'dir': 'ltr', 'code': 'RU'},
    'zh': {'name': '中文', 'dir': 'ltr', 'code': '中'},
    'ja': {'name': '日本語', 'dir': 'ltr', 'code': '日'},
    'hi': {'name': 'हिन्दी', 'dir': 'ltr', 'code': 'हि'},
    'ko': {'name': '한국어', 'dir': 'ltr', 'code': '한'},
    'pl': {'name': 'Polski', 'dir': 'ltr', 'code': 'PL'},
    'vi': {'name': 'Tiếng Việt', 'dir': 'ltr', 'code': 'VI'},
}
MENU_LABEL = {'ar': 'اللغة', 'en': 'Language', 'es': 'Idioma', 'fr': 'Langue', 'pt': 'Idioma', 'de': 'Sprache', 'tr': 'Dil',
              'it': 'Lingua', 'id': 'Bahasa', 'ru': 'Язык', 'zh': '语言', 'ja': '言語', 'hi': 'भाषा', 'ko': '언어', 'pl': 'Język', 'vi': 'Ngôn ngữ'}
# the words on the language button (owner, 2026-12-22: one button that says "تغيير اللغة")
CHANGE_LABEL = {'ar': 'تغيير اللغة', 'en': 'Change language', 'es': 'Cambiar idioma', 'fr': 'Changer de langue',
                'pt': 'Mudar idioma', 'de': 'Sprache ändern', 'tr': 'Dili değiştir', 'it': 'Cambia lingua',
                'id': 'Ganti bahasa', 'ru': 'Сменить язык', 'zh': '切换语言', 'ja': '言語を変更', 'hi': 'भाषा बदलें', 'ko': '언어 변경', 'pl': 'Zmień język', 'vi': 'Đổi ngôn ngữ'}
SITE = 'https://emyastro.com/'
DEFAULT_LANG = 'en'   # for visitors whose language has no pages (x-default)

AR = re.compile(r'[\u0600-\u06FF]')
GLOBE = ('<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" '
         'stroke-width="1.6"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20'
         'M12 2a15 15 0 0 0 0 20"/></svg>')


# ---------------------------------------------------------------- dictionary

class Dictionary:
    def __init__(self, lang):
        self.exact, self.norm, self.regex, self.fragments = {}, {}, [], []
        for path in sorted(glob.glob(os.path.join(ROOT, 'i18n', lang, '*.txt'))):
            key = None
            for n, line in enumerate(open(path, encoding='utf-8').read().split('\n'), 1):
                if line.startswith('########') or (not line.strip() and key is None):
                    continue
                if line.startswith('@@re '):
                    key = ('re', line[5:])
                elif line.startswith('@@ '):
                    key = ('text', line[3:])
                elif line.startswith('=>') and key:
                    value = line[3:]
                    kind, k = key
                    if kind == 're':
                        self.regex.append((re.compile(k), value))
                    else:
                        if '<' in k:            # also replaced as a whole inside pages
                            self.fragments.append((k, value))
                        self.exact[k] = value
                        self.norm[' '.join(k.split())] = value
                    key = None
                elif line.strip():
                    sys.exit(f'{path}:{n}: unexpected line: {line[:60]}')
        self.missing = {}

    def get(self, text):
        """Translation of text, keeping its surrounding whitespace; None if unknown."""
        if text in self.exact:
            return self.exact[text]
        core = ' '.join(text.split())
        lead = text[:len(text) - len(text.lstrip())]
        trail = text[len(text.rstrip()):]
        if core in self.norm:
            return lead + self.norm[core] + trail
        for rx, rep in self.regex:
            if rx.search(core):
                return lead + rx.sub(rep, core) + trail
        return None

    def need(self, text, where):
        self.missing.setdefault(' '.join(text.split()), where)


# ---------------------------------------------------------------- markup

TAG = re.compile(r'<!--.*?-->|<[^>]*>', re.S)
ATTR = re.compile(r'''(\s[\w:-]+)=("([^"]*)"|'([^']*)')''')


def translate_tag(tag, d, where, fix_path):
    if tag.startswith('<!--'):
        return tag

    def attr(m):
        name, quoted = m.group(1), m.group(2)
        q = quoted[0]
        value = m.group(3) if m.group(3) is not None else m.group(4)
        n = name.strip().lower()
        if n in ('data-ar', 'data-en'):
            return ''
        if AR.search(value):
            # attribute values inside JS strings carry escaped quotes
            t = d.get(value.replace('\\', ''))
            if t is None:
                d.need(value, where)
                t = value
            value = t
        if n == 'dir' and value == 'rtl':
            value = 'ltr'
        if fix_path and n in ('href', 'src'):
            value = fix_path(value)
        return f'{name}={q}{value}{q}'
    return ATTR.sub(attr, tag)


def translate_markup(src, d, where, fix_path=None):
    """Translate text and attributes of an HTML string (a page or a JS string)."""
    out, pos = [], 0
    for m in TAG.finditer(src):
        out.append(translate_text(src[pos:m.start()], d, where))
        out.append(translate_tag(m.group(0), d, where, fix_path))
        pos = m.end()
    out.append(translate_text(src[pos:], d, where))
    return ''.join(out)


def translate_text(text, d, where):
    if not AR.search(text):
        return text
    t = d.get(text)
    if t is None:
        d.need(text, where)
        return text
    return t


# ---------------------------------------------------------------- scripts

def js_literals(src):
    """Yield (start, end) of every string and template literal, skipping comments and regexes."""
    i, n, prev = 0, len(src), ''
    while i < n:
        c = src[i]
        if c in ' \t\r\n':
            i += 1
            continue
        if src.startswith('//', i):
            i = src.find('\n', i) if src.find('\n', i) >= 0 else n
            continue
        if src.startswith('/*', i):
            i = src.find('*/', i + 2) + 2
            continue
        if c in '\'"`':
            j = i + 1
            depth = 0
            while j < n:
                if src[j] == '\\':
                    j += 2
                    continue
                if c == '`' and src.startswith('${', j):
                    depth += 1
                    j += 2
                    continue
                if c == '`' and depth and src[j] == '}':
                    depth -= 1
                elif src[j] == c and not depth:
                    break
                j += 1
            yield i, j + 1
            i, prev = j + 1, c
            continue
        if c == '/' and (not prev or prev in '(,=:[!&|?{};+-*%<>~^' or prev == 'return'):
            j = i + 1
            cls = False
            while j < n and (src[j] != '/' or cls):
                if src[j] == '\\':
                    j += 1
                elif src[j] == '[':
                    cls = True
                elif src[j] == ']':
                    cls = False
                j += 1
            i, prev = j + 1, ')'
            continue
        m = re.match(r'[A-Za-z_$][\w$]*', src[i:])
        if m:
            prev = m.group(0) if m.group(0) == 'return' else 'a'
            i += len(m.group(0))
            continue
        prev = c
        i += 1


def fix_js_paths(s):
    s = re.sub(r'''(["'])(reviews/)''', r'\1../\2', s)
    s = re.sub(r'''(src=\\?["'])(?!https?:|data:|/|\.\./|#)([\w./-]+\.(?:jpe?g|png|webp|svg))''', r'\1../\2', s)
    return s


def translate_js(src, d, where):
    out, pos = [], 0
    for a, b in js_literals(src):
        lit = src[a:b]
        if not AR.search(lit):
            continue
        q, inner = lit[0], lit[1:-1]
        t = d.get(inner)
        if t is None:
            t = translate_markup(inner, d, where)
        if q in '\'"':
            t = re.sub(r'(?<!\\)' + q, '\\' + q, t)
        t = t.replace('dir="rtl"', 'dir="ltr"').replace('dir=\\"rtl\\"', 'dir=\\"ltr\\"')
        out.append(src[pos:a])
        out.append(q + t + q)
        pos = b
    out.append(src[pos:])
    return fix_js_paths(''.join(out))


# ---------------------------------------------------------------- pages

def lang_menu(lang, page):
    """The language menu for one page in one language (same markup in every language)."""
    up = '' if lang == 'ar' else '../'
    name = '' if page == 'index.html' else page
    items = []
    for code, info in LANGS.items():
        href = up + ('' if code == 'ar' else code + '/') + name or './'
        cur = ' aria-current="true"' if code == lang else ''
        items.append(f'<a href="{href}" hreflang="{code}" lang="{code}" dir="{info["dir"]}"'
                     f' data-lang="{code}"{cur}>{info["name"]}</a>')
    return (f'<!--lang--><details class="lang-switch"><summary>'
            f'{GLOBE}<span>{CHANGE_LABEL.get(lang, "Change language")}</span></summary><div class="lang-menu">'
            + ''.join(items) + '</div></details><!--/lang-->')


LANG_BLOCK = re.compile(r'<!--lang-->.*?<!--/lang-->', re.S)
ALT_BLOCK = re.compile(r'<!--alt-->.*?<!--/alt-->', re.S)
SEO_BLOCK = re.compile(r'<!--seo-->.*?<!--/seo-->', re.S)
SEO = json.load(open(os.path.join(ROOT, 'i18n', 'seo.json'), encoding='utf-8'))
SOCIAL = ['https://www.tiktok.com/@7.7ue', 'https://t.me/iplan4']


def page_url(lang, page):
    name = '' if page == 'index.html' else page[:-5]
    return SITE + ('' if lang == 'ar' else lang + '/') + name


def esc(t):
    return t.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;')


def seo_block(lang, page):
    """Title, description, social cards and structured data (schema.org) for one page."""
    meta, site = SEO['pages'][page][lang], SEO['site'][lang]
    # share image in the page language, or the English one until a translated image exists
    og = lang if os.path.exists(os.path.join(ROOT, 'og', f'{lang}.jpg')) else 'en'
    url, image = page_url(lang, page), SITE + f'og/{og}.jpg'
    tags = [f'<title>{esc(meta["title"])}</title>',
            f'<meta name="description" content="{esc(meta["description"])}">',
            '<meta name="robots" content="index,follow,max-image-preview:large">',
            '<meta property="og:type" content="website">',
            f'<meta property="og:site_name" content="{esc(site["name"])}">',
            f'<meta property="og:locale" content="{site["locale"]}">']
    tags += [f'<meta property="og:locale:alternate" content="{SEO["site"][c]["locale"]}">' for c in LANGS if c != lang]
    tags += [f'<meta property="og:url" content="{url}">',
             f'<meta property="og:title" content="{esc(meta["title"])}">',
             f'<meta property="og:description" content="{esc(meta["description"])}">',
             f'<meta property="og:image" content="{image}">',
             '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
             f'<meta property="og:image:alt" content="{esc(site["imageAlt"])}">',
             '<meta name="twitter:card" content="summary_large_image">',
             f'<meta name="twitter:title" content="{esc(meta["title"])}">',
             f'<meta name="twitter:description" content="{esc(meta["description"])}">',
             f'<meta name="twitter:image" content="{image}">']
    person = {'@type': 'Person', '@id': SITE + '#emy', 'name': site['person'], 'email': 'mailto:emyastro51@gmail.com',
              'alternateName': sorted({SEO['site'][c]['name'] for c in LANGS} - {site['person']}),
              'jobTitle': site['job'], 'url': page_url(lang, 'index.html'), 'image': SITE + 'emy.jpeg', 'sameAs': SOCIAL}
    graph = [{'@type': 'WebSite', '@id': SITE + '#website', 'url': SITE, 'name': SEO['site']['ar']['name'],
              'alternateName': SEO['site']['en']['name'], 'inLanguage': list(LANGS), 'publisher': {'@id': SITE + '#emy'}},
             person,
             {'@type': 'WebPage', '@id': url + '#webpage', 'url': url, 'name': meta['title'], 'description': meta['description'],
              'inLanguage': lang, 'isPartOf': {'@id': SITE + '#website'}, 'about': {'@id': SITE + '#emy'},
              'primaryImageOfPage': image}]
    if page in ('index.html', 'charts.html'):
        person['hasOfferCatalog'] = {'@type': 'OfferCatalog', 'name': SEO['pages']['charts.html'][lang]['title'].split(' | ')[0],
                                     'itemListElement': [{'@type': 'Offer', 'itemOffered': {'@type': 'Service', 'name': n,
                                                          'provider': {'@id': SITE + '#emy'}}} for n in SEO['services'][lang]]}
    if page == 'index.html':
        b = SEO['book'][lang]
        graph.append({'@type': 'Book', 'name': b['name'], 'description': b['description'], 'author': {'@id': SITE + '#emy'},
                      'numberOfPages': 145, 'bookFormat': 'https://schema.org/EBook', 'inLanguage': ['ar', 'en'], 'url': url})
    if page == 'course.html':
        c = SEO['course'][lang]
        graph.append({'@type': 'Course', 'name': c['name'], 'description': meta['description'], 'teaches': c['teaches'],
                      'inLanguage': 'ar', 'educationalLevel': 'Beginner', 'url': url,
                      'provider': {'@type': 'Person', 'name': site['person'], 'url': page_url(lang, 'index.html')}})
    if page in ('chart.html', 'daily.html', 'compat.html', 'today.html', 'numerology.html', 'tarot.html', 'matrix.html'):
        app = SEO[{'chart.html': 'app', 'daily.html': 'dailyApp', 'compat.html': 'compatApp', 'today.html': 'todayApp',
                   'numerology.html': 'numerologyApp', 'tarot.html': 'tarotApp', 'matrix.html': 'matrixApp'}[page]][lang]
        graph.append({'@type': 'WebApplication', 'name': app['name'], 'url': url, 'description': meta['description'],
                      'applicationCategory': 'LifestyleApplication', 'operatingSystem': 'Any', 'inLanguage': lang,
                      'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'USD'},
                      'author': {'@id': SITE + '#emy'}})
    if page != 'index.html':
        graph.append({'@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': site['home'], 'item': page_url(lang, 'index.html')},
            {'@type': 'ListItem', 'position': 2, 'name': meta['title'].split(' | ')[0], 'item': url}]})
    ld = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, separators=(',', ':'))
    tags.append('<script type="application/ld+json">' + ld.replace('</', '<\\/') + '</script>')
    return '<!--seo-->' + '\n'.join(tags) + '<!--/seo-->'


def alt_links(lang, page):
    """Canonical and hreflang links (clean URLs, as Netlify serves them)."""
    name = '' if page == 'index.html' else page[:-5]
    url = lambda code: SITE + ('' if code == 'ar' else code + '/') + name
    links = [f'<link rel="canonical" href="{url(lang)}">']
    links += [f'<link rel="alternate" hreflang="{code}" href="{url(code)}">' for code in LANGS]
    links.append(f'<link rel="alternate" hreflang="x-default" href="{url(DEFAULT_LANG)}">')
    return '<!--alt-->' + ''.join(links) + '<!--/alt-->'


def page_fix_path(own_scripts):
    def fix(v):
        if not v or re.match(r'^(#|https?:|mailto:|tel:|tg:|data:|//|\.\./)', v):
            return v
        base = v.split('?')[0].split('#')[0]
        if base in ('', './', '.') or base.endswith('.html') or base in own_scripts:
            return v
        return '../' + v
    return fix


def build_page(page, lang, d):
    src = open(os.path.join(ROOT, page), encoding='utf-8').read()
    src = LANG_BLOCK.sub(lambda m: lang_menu(lang, page), src)
    src = ALT_BLOCK.sub(lambda m: alt_links(lang, page), src)
    src = SEO_BLOCK.sub(lambda m: seo_block(lang, page), src)
    for k, v in d.fragments:
        src = src.replace(k, v)
    src = re.sub(r'<html lang="ar" dir="rtl">', f'<html lang="{lang}" dir="{LANGS[lang]["dir"]}">', src)
    fix = page_fix_path(set(SCRIPTS) | {'manifest.webmanifest'})
    out, pos = [], 0
    for m in re.finditer(r'(<script\b[^>]*>)(.*?)(</script>)|(<style\b[^>]*>.*?</style>)|<!--lang-->.*?<!--/lang-->|<!--alt-->.*?<!--/alt-->|<!--seo-->.*?<!--/seo-->', src, re.S):
        out.append(translate_markup(src[pos:m.start()], d, page, fix))
        if m.group(1):
            out.append(translate_tag(m.group(1), d, page, fix))
            out.append(translate_js(m.group(2), d, page))
            out.append(m.group(3))
        else:
            out.append(m.group(0))
        pos = m.end()
    out.append(translate_markup(src[pos:], d, page, fix))
    return ''.join(out)


def main():
    # keep the menus of the Arabic originals up to date
    for page in PAGES:
        path = os.path.join(ROOT, page)
        src = open(path, encoding='utf-8').read()
        new = LANG_BLOCK.sub(lambda m: lang_menu('ar', page), src)
        new = ALT_BLOCK.sub(lambda m: alt_links('ar', page), new)
        new = SEO_BLOCK.sub(lambda m: seo_block('ar', page), new)
        if new != src:
            open(path, 'w', encoding='utf-8').write(new)
    missing = 0
    for lang in LANGS:
        if lang == 'ar':
            continue
        d = Dictionary(lang)
        os.makedirs(os.path.join(ROOT, lang), exist_ok=True)
        for page in PAGES:
            html = build_page(page, lang, d)
            open(os.path.join(ROOT, lang, page), 'w', encoding='utf-8').write(html)
        # the app manifest of this language: same app, translated name, opens the language's home page
        man = json.load(open(os.path.join(ROOT, 'manifest.webmanifest'), encoding='utf-8'))
        for key in ('name', 'short_name', 'description'):
            t = d.get(man[key])
            if t is None:
                d.need(man[key], 'manifest.webmanifest')
            else:
                man[key] = t
        man.update(lang=lang, dir=LANGS[lang]['dir'], start_url='./', scope='../')
        for icon in man['icons']:
            icon['src'] = '../' + icon['src']
        json.dump(man, open(os.path.join(ROOT, lang, 'manifest.webmanifest'), 'w', encoding='utf-8'),
                  ensure_ascii=False, indent=2)
        for script in SCRIPTS:
            js = translate_js(open(os.path.join(ROOT, script), encoding='utf-8').read(), d, script)
            open(os.path.join(ROOT, lang, script), 'w', encoding='utf-8').write(js)
        # anything Arabic left outside the language menu is a missing translation
        for f in PAGES + SCRIPTS:
            text = SEO_BLOCK.sub('', LANG_BLOCK.sub('', open(os.path.join(ROOT, lang, f), encoding='utf-8').read()))
            for line in text.split('\n'):
                if AR.search(line):
                    d.need(re.sub(r'\s+', ' ', line.strip())[:140], f + ' (left in output)')
        for text, where in d.missing.items():
            print(f'[{lang}] {where}: {text}')
        missing += len(d.missing)
        print(f'{lang}: {len(PAGES)} pages, {len(SCRIPTS)} scripts, {len(d.missing)} missing')
    signs = build_signs()
    extra = build_seo()
    build_search()
    write_sitemap(PAGES + signs, extra)
    sys.exit(1 if missing else 0)


def build_signs():
    """The zodiac sign pages (tools/build-signs.py), when their texts are present."""
    import importlib.util
    spec = importlib.util.spec_from_file_location('build_signs', os.path.join(ROOT, 'tools', 'build-signs.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.build(sys.modules[__name__])


def build_seo():
    """English-only search pages (tools/build-seo.py): the 2027 calendars and more."""
    import importlib.util
    spec = importlib.util.spec_from_file_location('build_seo', os.path.join(ROOT, 'tools', 'build-seo.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.build(sys.modules[__name__])


def build_search():
    """The site search index (tools/build-search.py), after the pages and sign pages exist."""
    import importlib.util
    spec = importlib.util.spec_from_file_location('build_search', os.path.join(ROOT, 'tools', 'build-search.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    mod.build(sys.modules[__name__])


def write_sitemap(pages, extra=()):
    """sitemap.xml: every page in every language, each with its language alternates;
    extra = [(page, [languages])] for pages that exist in some languages only."""
    import datetime
    today = datetime.date.today().isoformat()
    rows = ['<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for page in pages:
        for lang in LANGS:
            rows.append(f'  <url><loc>{page_url(lang, page)}</loc><lastmod>{today}</lastmod>')
            for code in LANGS:
                rows.append(f'    <xhtml:link rel="alternate" hreflang="{code}" href="{page_url(code, page)}"/>')
            rows.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{page_url(DEFAULT_LANG, page)}"/>')
            rows.append('  </url>')
    for page, langs in extra:
        for lang in langs:
            rows.append(f'  <url><loc>{page_url(lang, page)}</loc><lastmod>{today}</lastmod>')
            for code in langs:
                rows.append(f'    <xhtml:link rel="alternate" hreflang="{code}" href="{page_url(code, page)}"/>')
            rows.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{page_url("en" if "en" in langs else langs[0], page)}"/>')
            rows.append('  </url>')
    rows.append('</urlset>')
    open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write('\n'.join(rows) + '\n')


if __name__ == '__main__':
    main()
