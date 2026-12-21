#!/usr/bin/env python3
"""Zodiac sign pages: signs.html (the 12 signs as circles) and sign-<id>.html.

    python3 tools/build-i18n.py      (builds these too, after the other pages)

For every language with signs/data/<lang>.json this writes signs.html and the
12 sign pages: Arabic in the repo root, the others in <lang>/. Head, menu and
footer come from that language's built today.html, so they always match the
rest of the site.

signs/ (texts and glyph images) and the generated pages are git-ignored: the
texts are written from the owner’s material, so they reach Netlify only in the zip.
"""
import json
import os
import re

IDS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
       'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces']
ELEMENTS = ['fire', 'earth', 'air', 'water']
MODES = ['cardinal', 'fixed', 'mutable']
RULER = {'aries': 'mars', 'taurus': 'venus', 'gemini': 'mercury', 'cancer': 'moon', 'leo': 'sun',
         'virgo': 'mercury', 'libra': 'venus', 'scorpio': 'pluto', 'sagittarius': 'jupiter',
         'capricorn': 'saturn', 'aquarius': 'uranus', 'pisces': 'neptune'}
CSS = 'chart/css/signs.css?v=2'
TG = 'https://t.me/iplan4'
QUOTES = {'en': ('“', '”'), 'fr': ('«\u00a0', '\u00a0»')}


def element(i):
    return ELEMENTS[IDS.index(i) % 4]


def mode(i):
    return MODES[IDS.index(i) % 3]


def h(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def pages():
    return ['signs.html'] + [f'sign-{i}.html' for i in IDS]


def langs(bi):
    return [l for l in bi.LANGS if os.path.exists(os.path.join(bi.ROOT, 'signs', 'data', l + '.json'))]


def register_seo(bi, lang, data):
    """Titles and descriptions of the sign pages, in the shape build-i18n's seo_block reads."""
    ui = data['ui']
    pages_seo = bi.SEO['pages']
    pages_seo.setdefault('signs.html', {})[lang] = {'title': ui['indexTitle'], 'description': ui['indexDesc']}
    for i in IDS:
        s = data['signs'][i]
        fill = lambda t: t.replace('{sign}', s['name']).replace('{the}', s.get('the', s['name'])).replace('{of}', s.get('of', s['name']))
        pages_seo.setdefault(f'sign-{i}.html', {})[lang] = {'title': fill(ui['titleTag']), 'description': fill(ui['descTag'])}


def template(bi, lang, page):
    """Head and footer of this language's today.html, re-targeted at one sign page."""
    path = os.path.join(bi.ROOT, 'today.html' if lang == 'ar' else os.path.join(lang, 'today.html'))
    src = open(path, encoding='utf-8').read()
    head, tail = src[:src.index('<main')], src[src.index('</main>') + len('</main>'):]
    head = bi.SEO_BLOCK.sub(lambda m: bi.seo_block(lang, page), head)
    head = bi.ALT_BLOCK.sub(lambda m: bi.alt_links(lang, page), head)
    head = bi.LANG_BLOCK.sub(lambda m: bi.lang_menu(lang, page), head)
    tail = bi.LANG_BLOCK.sub(lambda m: bi.lang_menu(lang, page), tail)
    up = '' if lang == 'ar' else '../'
    # sign pages belong to the chart section: use the chart page's section tabs (phones)
    chart = open(os.path.join(bi.ROOT, 'chart.html' if lang == 'ar' else os.path.join(lang, 'chart.html')), encoding='utf-8').read()
    m = re.search(r'<!--sub-->.*?<!--/sub-->', chart, re.S)
    head = re.sub(r'<!--sub-->.*?<!--/sub-->', lambda _: m.group(0) if m else '', head, flags=re.S)
    # today.html's own styles and script are not needed here
    head = re.sub(r'<link rel="stylesheet" href="(?:\.\./)?chart/css/(?:chart|compat|today)\.css[^"]*">\n?', '', head)
    head = re.sub(r'<link rel="modulepreload"[^>]*>\n?', '', head)
    head = head.replace('</head>', f'<link rel="stylesheet" href="{up}{CSS}">\n</head>') if '</head>' in head else head
    if CSS not in head:
        head = re.sub(r'(<link rel="stylesheet" href="(?:\.\./)?style\.css[^"]*">)', rf'\1\n<link rel="stylesheet" href="{up}{CSS}">', head)
    tail = re.sub(r'<script type="module" src="[^"]*today\.js[^"]*"></script>\n?', '', tail)
    # menu: the signs tab is the current one
    head = head.replace(' aria-current="page"', '')
    head = re.sub(r'(<a href="signs\.html")', r'\1 aria-current="page"', head, count=1)
    return head, tail, up


# day/month of each sign's first and last day, shown inside the circles (short enough to fit)
SPAN = {'aries': '21/3 – 19/4', 'taurus': '20/4 – 20/5', 'gemini': '21/5 – 20/6', 'cancer': '21/6 – 22/7',
        'leo': '23/7 – 22/8', 'virgo': '23/8 – 22/9', 'libra': '23/9 – 22/10', 'scorpio': '23/10 – 21/11',
        'sagittarius': '22/11 – 21/12', 'capricorn': '22/12 – 19/1', 'aquarius': '20/1 – 18/2', 'pisces': '19/2 – 20/3'}


def circle(data, i, up, cls=''):
    """One sign as a round badge: glyph, name and dates all inside the circle."""
    s = data['signs'][i]
    dates = '' if cls else f'<small>{SPAN[i]}</small>'
    return (f'<li><a class="sign-circle{cls}" href="sign-{i}.html" title="{h(s["name"])}: {h(s["dates"])}">'
            f'<span class="sign-disc"><img src="{up}signs/{i}.webp" alt="" width="256" height="256" loading="lazy" decoding="async">'
            f'<b>{h(s["name"])}</b>{dates}</span></a></li>')


def index_main(bi, lang, data, up):
    ui = data['ui']
    grid = ''.join(circle(data, i, up) for i in IDS)
    return (f'<main class="wrap signs-main">\n'
            f'<h1>{h(ui["h1"])}</h1>\n<p class="signs-lead">{h(ui["intro"])}</p>\n'
            f'<ul class="sign-grid" aria-label="{h(ui["pick"])}">{grid}</ul>\n'
            f'<p class="signs-links"><a class="s-btn" href="chart.html">{h(ui["chartCta"])}</a>'
            f'<a class="s-btn alt" href="daily.html">{h(ui["dailyCta"])}</a></p>\n'
            f'<a class="s-cta" href="{TG}" target="_blank" rel="noopener noreferrer">{h(ui["cta"])}</a>\n'
            f'</main>')


def paras(items):
    return ''.join(f'<p>{h(p)}</p>' for p in items)


def sign_main(bi, lang, data, i, up):
    ui, s = data['ui'], data['signs'][i]
    name = s['name']
    the = s.get('the', name)          # French needs the article: le Bélier, les Gémeaux
    forms = {'{sign}': name, '{the}': the, '{The}': the[:1].upper() + the[1:], '{of}': s.get('of', name)}

    def fill(t):
        for k, v in forms.items():
            t = t.replace(k, v)
        return t
    el, md = element(i), mode(i)
    others = [data['signs'][o].get('the', data['signs'][o]['name']) for o in IDS if element(o) == el and o != i]
    cap = (lambda t: t) if lang == 'ar' else (lambda t: t[:1].upper() + t[1:])
    colon = '\u00a0:' if lang == 'fr' else ':'
    planet = ui['planets'][RULER[i]]
    home = bi.SEO['site'][lang]['home']
    crumbs = (f'<nav class="s-crumbs" aria-label="breadcrumb"><a href="./">{h(home)}</a><span aria-hidden="true">›</span>'
              f'<a href="signs.html">{h(ui["h1"])}</a><span aria-hidden="true">›</span><span>{h(name)}</span></nav>')
    tags = ''.join(f'<span>{h(t)}</span>' for t in (ui['tags'][el], ui['tags'][md], ui['rulerTag'].replace('{planet}', planet)))
    hero = (f'<div class="s-hero"><img class="s-glyph" src="{up}signs/{i}.webp" alt="{h(fill(ui["glyphAlt"]))}" width="256" height="256">'
            f'<div><h1>{h(fill(ui["signName"]))}</h1><p class="s-dates">{h(ui["dates"].replace("{dates}", s["dates"]))}</p>'
            f'<p class="s-tags">{tags}</p></div></div>')
    q = QUOTES.get(lang, ('«', '»'))
    jump_ids = ['love', 'work', 'appearance', 'health', 'hobbies', 'food']
    jump = ''.join(f'<a href="#{k}">{h(ui[k])}</a>' for k in jump_ids)
    sec = lambda k, title, body, cls='': f'<section id="{k}" class="s-sec{cls}"><h2>{h(title)}</h2>{body}</section>'
    traits = (f'<p class="s-motto"><small>{h(ui["motto"])}</small><b>{q[0]}{h(s["motto"])}{q[1]}</b></p>'
              f'<dl class="s-traits"><div><dt>{h(ui["positive"])}</dt><dd>{h(cap(s["positive"]))}</dd></div>'
              f'<div class="neg"><dt>{h(ui["negative"])}</dt><dd>{h(cap(s["negative"]))}</dd></div></dl>')
    nature = (f'<p>{h(fill(data["elements"][el]).replace("{others}", ui["and"].join(others)))}</p>'
              f'<p>{h(data["modes"][md])}</p><p>{h(s["ruler"])}</p>')
    work = paras(s['work']) + f'<p class="s-jobs"><b>{h(ui["jobs"])}{colon}</b> {h(s["jobs"])}</p>'
    body = ''.join([
        sec('personality', fill(ui['personality']), paras(s['personality'])),
        sec('traits', ui['keywords'], traits),
        sec('love', ui['love'], paras(s['love'])),
        sec('work', ui['work'], work),
        sec('nature', ui['nature'], nature),
        sec('appearance', ui['appearance'], paras(s['appearance'])),
        sec('health', ui['health'], paras(s['health'])),
        sec('hobbies', ui['hobbies'], paras(s['hobbies'])),
        sec('food', ui['food'], paras(s['food'])),
    ])
    rest = ''.join(circle(data, o, up, ' mini') for o in IDS if o != i)
    return (f'<main class="wrap signs-main sign-page">\n{crumbs}\n{hero}\n'
            f'<p class="s-intro">{h(fill(ui["intro2"]))}</p>\n'
            f'<nav class="s-jump" aria-label="{h(fill(ui["signName"]))}">{jump}</nav>\n'
            f'{body}\n'
            f'<p class="signs-links"><a class="s-btn" href="chart.html">{h(ui["chartCta"])}</a>'
            f'<a class="s-btn alt" href="daily.html">{h(ui["dailyCta"])}</a></p>\n'
            f'<a class="s-cta" href="{TG}" target="_blank" rel="noopener noreferrer">{h(ui["cta"])}</a>\n'
            f'<section class="s-others"><h2>{h(ui["otherSigns"])}</h2><ul class="sign-grid mini">{rest}</ul>'
            f'<p><a class="s-back" href="signs.html">{h(ui["back"])}</a></p></section>\n'
            f'</main>')


def build(bi):
    """Write the sign pages for every language that has texts; return the page names."""
    done = langs(bi)
    if not done:
        return []
    data = {l: json.load(open(os.path.join(bi.ROOT, 'signs', 'data', l + '.json'), encoding='utf-8')) for l in done}
    for l in done:
        register_seo(bi, l, data[l])
    for l in done:
        out_dir = bi.ROOT if l == 'ar' else os.path.join(bi.ROOT, l)
        for page in pages():
            head, tail, up = template(bi, l, page)
            if page == 'signs.html':
                main = index_main(bi, l, data[l], up)
            else:
                main = sign_main(bi, l, data[l], page[5:-5], up)
            html = head + main + tail
            open(os.path.join(out_dir, page), 'w', encoding='utf-8').write(html)
    print(f'signs: {len(pages())} pages in {", ".join(done)}')
    return pages() if set(done) == set(bi.LANGS) else []


if __name__ == '__main__':
    os.execvp('python3', ['python3', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build-i18n.py')])
