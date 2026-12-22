#!/usr/bin/env python3
"""Extra search pages, in English (and later other languages) only:

    en/mercury-retrograde-2027.html   Mercury retrograde dates, shadows, other retrogrades
    en/moon-calendar-2027.html        every New and Full Moon, Full Moon names, eclipses

Run by tools/build-i18n.py after the other pages. The sky events come from the
Swiss Ephemeris (tools/calc-year.mjs, needs node). Head, menu and footer come
from the language's built page of the same section, like the sign pages.

The owner's Arabic content is never changed and these pages have no Arabic
version (owner, 2026-12-22). In the language menu, languages without the page
link to the nearest page they have.
"""
import datetime
import importlib.util
import json
import os
import re
import subprocess
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))
IDS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
       'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces']
CSS = ['chart/css/signs.css?v=4', 'chart/css/seo.css?v=3']
YEAR = 2027
ZONE = {'en': ZoneInfo('America/New_York')}


def h(t):
    return str(t).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')


def load_pairs(lang):
    spec = importlib.util.spec_from_file_location(f'seo_pairs_{lang}', os.path.join(HERE, f'seo_pairs_{lang}.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def load_text(lang):
    spec = importlib.util.spec_from_file_location(f'seo_text_{lang}', os.path.join(HERE, f'seo_text_{lang}.py'))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


# ---------------------------------------------------------------- pages and their languages

# page -> (section page it belongs to, languages it exists in)
PAGES = {
    f'mercury-retrograde-{YEAR}.html': ('today.html', ['en']),
    f'moon-calendar-{YEAR}.html': ('today.html', ['en']),
    'rising-sign-calculator.html': ('chart.html', ['en']),
    'moon-sign-calculator.html': ('chart.html', ['en']),
    'venus-sign-calculator.html': ('chart.html', ['en']),
    'big-three-calculator.html': ('chart.html', ['en']),
}
PAGES.update({f'{sid}-horoscope-today.html': ('daily.html', ['en']) for sid in IDS})
PAIR_LIST = [(a, b) for i, a in enumerate(IDS) for b in IDS[i:]]
PAGES.update({f'{a}-and-{b}-compatibility.html': ('compat.html', ['en']) for a, b in PAIR_LIST})
PAGES.update({f'{sid}-compatibility.html': ('compat.html', ['en']) for sid in IDS})
ELEMENTS = ['fire', 'earth', 'air', 'water']
DAILY_JS = 'chart/js/sign-daily.js?v=1'
CALC_JS = 'chart/js/calc.js?v=1'


def alt_links(bi, lang, page, langs):
    links = [f'<link rel="canonical" href="{bi.page_url(lang, page)}">']
    links += [f'<link rel="alternate" hreflang="{c}" href="{bi.page_url(c, page)}">' for c in langs]
    links.append(f'<link rel="alternate" hreflang="x-default" href="{bi.page_url("en" if "en" in langs else langs[0], page)}">')
    return '<!--alt-->' + ''.join(links) + '<!--/alt-->'


def lang_menu(bi, lang, page, langs, fallback):
    """The language menu: languages without this page link to their nearest page."""
    up = '' if lang == 'ar' else '../'
    items = []
    for code, info in bi.LANGS.items():
        target = page if code in langs else fallback
        name = '' if target == 'index.html' else target
        href = up + ('' if code == 'ar' else code + '/') + name or './'
        cur = ' aria-current="true"' if code == lang else ''
        items.append(f'<a href="{href}" hreflang="{code}" lang="{code}" dir="{info["dir"]}"'
                     f' data-lang="{code}"{cur}>{info["name"]}</a>')
    return (f'<!--lang--><details class="lang-switch"><summary aria-label="{bi.MENU_LABEL.get(lang, "Language")}">'
            f'{bi.GLOBE}<span>{bi.LANGS[lang]["code"]}</span></summary><div class="lang-menu">'
            + ''.join(items) + '</div></details><!--/lang-->')


def template(bi, lang, page):
    section, langs = PAGES[page]
    path = os.path.join(bi.ROOT, section if lang == 'ar' else os.path.join(lang, section))
    src = open(path, encoding='utf-8').read()
    head, tail = src[:src.index('<main')], src[src.index('</main>') + len('</main>'):]
    head = bi.SEO_BLOCK.sub(lambda m: bi.seo_block(lang, page), head)
    head = bi.ALT_BLOCK.sub(lambda m: alt_links(bi, lang, page, langs), head)
    menu = lang_menu(bi, lang, page, langs, section)
    head = bi.LANG_BLOCK.sub(lambda m: menu, head)
    tail = bi.LANG_BLOCK.sub(lambda m: menu, tail)
    up = '' if lang == 'ar' else '../'
    # the section page's own styles and scripts are not needed here (calculators keep the form styles)
    drop = {'chart.html': '(?:compat|today|daily)', 'daily.html': '(?:today)'}.get(section, '(?:chart|compat|today|daily)')
    head = re.sub(r'<link rel="stylesheet" href="(?:\.\./)?chart/css/' + drop + r'\.css[^"]*">\n?', '', head)
    head = re.sub(r'<link rel="modulepreload"[^>]*>\n?', '', head)
    links = ''.join(f'<link rel="stylesheet" href="{up}{c}">\n' for c in CSS)
    head = re.sub(r'(<link rel="stylesheet" href="(?:\.\./)?style\.css[^"]*">\n?)', lambda m: m.group(1) + links, head, count=1)
    tail = re.sub(r'<script type="module" src="[^"]*chart/js/(?:today|app|compat|daily)\.js[^"]*"></script>\n?', '', tail)
    head = head.replace(' aria-current="page"', '')
    # lang.js must not send visitors to a language this page does not have
    head = re.sub(r'(<script src="(?:\.\./)?lang\.js[^"]*")>', lambda m: f'{m.group(1)} data-langs="{",".join(langs)}">', head, count=1)
    return head, tail, up


def register_seo(bi, lang, page, title, description):
    bi.SEO['pages'].setdefault(page, {})[lang] = {'title': title, 'description': description}


# ---------------------------------------------------------------- times and positions

def sky(year):
    out = subprocess.run(['node', os.path.join(HERE, 'calc-year.mjs'), str(year)], capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


class Fmt:
    """Dates in the page's reference time zone (Eastern Time for English); the page script
    rewrites them in the visitor's own zone."""

    def __init__(self, lang):
        self.zone = ZONE[lang]

    def dt(self, ms):
        return datetime.datetime.fromtimestamp(ms / 1000, self.zone)

    def stamp(self, ms):
        d = self.dt(ms)
        ampm = 'AM' if d.hour < 12 else 'PM'
        return f'{d:%a}, {d:%b} {d.day}, {d.hour % 12 or 12}:{d:%M} {ampm} {d.tzname()}'

    def long(self, ms):
        d = self.dt(ms)
        return f'{d:%B} {d.day}, {d.year}'

    def short(self, ms):
        d = self.dt(ms)
        return f'{d:%b} {d.day}'

    def tag(self, ms, kind):
        iso = datetime.datetime.fromtimestamp(ms / 1000, datetime.timezone.utc).strftime('%Y-%m-%dT%H:%MZ')
        text = {'dt': self.stamp, 'long': self.long, 'short': self.short}[kind](ms)
        return f'<time datetime="{iso}" data-t="{ms}" data-f="{kind}">{h(text)}</time>'


def degree(lon, T):
    lon %= 360
    d, m = int(lon % 30), int(round((lon % 1) * 60))
    if m == 60:
        d, m = d + 1, 0
    return f'{d}°{m:02d}′ {T.SIGNS[IDS[int(lon // 30)]]}'


def sign_of(lon):
    return IDS[int((lon % 360) // 30)]


def sign_img(up, sid):
    return f'<img class="seo-sign" src="{up}signs/{sid}.webp" alt="" width="22" height="22" loading="lazy" decoding="async">'


# the visitor's own time zone (no layout change: same format and length)
LOCAL_SCRIPT = """<script>(function(){try{var z=Intl.DateTimeFormat().resolvedOptions().timeZone;var now=Date.now();
var n=document.querySelector('.seo-luna li[data-t]');document.querySelectorAll('.seo-luna li[data-t]').forEach(function(li){if(n&&+n.dataset.t<now)n=li});
if(n&&+n.dataset.t>=now)n.classList.add('next');
if(!z||z==='%(zone)s')return;
var F={dt:new Intl.DateTimeFormat('%(loc)s',{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'}),
long:new Intl.DateTimeFormat('%(loc)s',{month:'long',day:'numeric',year:'numeric'}),short:new Intl.DateTimeFormat('%(loc)s',{month:'short',day:'numeric'})};
document.querySelectorAll('main time[data-t]').forEach(function(e){if(e.closest('.seo-faq'))return;e.textContent=F[e.dataset.f].format(new Date(+e.dataset.t))});
var t=document.getElementById('tz-note');if(t)t.textContent=t.dataset.local.replace('{zone}',z.replace(/_/g,' '))}catch(e){}})()</script>"""


def local_script(lang):
    return LOCAL_SCRIPT % {'zone': ZONE[lang].key, 'loc': {'en': 'en-US'}[lang]}


def faq_block(T, items):
    """Visible questions and the matching FAQPage structured data."""
    body = ''.join(f'<details><summary>{h(q)}</summary><p>{h(a)}</p></details>' for q, a in items)
    ld = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in items]}
    js = json.dumps(ld, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    return (f'<section class="seo-sec seo-faq"><h2>{h(T.UI["faq"])}</h2>{body}</section>\n'
            f'<script type="application/ld+json">{js}</script>')


def crumbs(bi, T, lang, title):
    return (f'<nav class="s-crumbs" aria-label="breadcrumb"><a href="./">{h(T.UI["home"])}</a><span aria-hidden="true">›</span>'
            f'<a href="today.html">{h(T.UI["skyToday"])}</a><span aria-hidden="true">›</span><span>{h(title)}</span></nav>')


def more_links(T, current):
    items = [(f'mercury-retrograde-{YEAR}.html', T.UI['mercuryLink']), (f'moon-calendar-{YEAR}.html', T.UI['moonLink'])]
    lis = ''.join(f'<li><a href="{p}">{h(t)}</a></li>' for p, t in items if p != current)
    return f'<section class="seo-sec seo-more"><h2>{h(T.UI["calendars"])}</h2><ul>{lis}</ul></section>'


def cta(T, text):
    return (f'<p class="seo-lead" style="margin-top:18px">{h(text)}</p>'
            f'<p class="signs-links"><a class="s-btn" href="chart.html">{h(T.UI["chartCta"])}</a>'
            f'<a class="s-btn alt" href="daily.html">{h(T.UI["dailyCta"])}</a></p>')


def and_list(items):
    return items[0] if len(items) == 1 else ', '.join(items[:-1]) + ' and ' + items[-1]


# ---------------------------------------------------------------- Mercury retrograde

def mercury_page(bi, lang, T, data, up):
    M, F = T.MERC, Fmt(lang)
    periods = [p for p in data['stations']['mercury'] if F.dt(p['r']['t']).year == YEAR]
    names = lambda p: [T.SIGNS[sign_of(p['r']['lon'])]] + [T.SIGNS[IDS[i['sign']]] for i in p['ingress']]
    span = lambda p: f'{F.long(p["r"]["t"]).rsplit(",", 1)[0]} to {F.long(p["d"]["t"]).rsplit(",", 1)[0]}'
    listing = [f'{span(p)} in {and_list(names(p))}' for p in periods]
    cards, rows, sections = [], [], []
    for p in periods:
        rs, ds = sign_of(p['r']['lon']), sign_of(p['d']['lon'])
        title = f'{M["inSign"].replace("{sign}", T.SIGNS[rs])}'
        signs = sign_img(up, rs) + h(T.SIGNS[rs]) + (' → ' + sign_img(up, ds) + h(T.SIGNS[ds]) if ds != rs else '')
        cards.append(f'<article class="seo-card"><h2>{h(title)}</h2>'
                     f'<p class="seo-range">{F.tag(p["r"]["t"], "short")} – {F.tag(p["d"]["t"], "short")}</p>'
                     f'<p>{signs}</p>'
                     f'<p class="seo-small">{h(M["shadow"])}: {F.tag(p["preShadow"], "short")} – {F.tag(p["postShadow"], "short")}</p></article>')
        rows.append(f'<tr class="seo-group"><td colspan="3">{h(title)}</td></tr>')
        for label, t, lon in ((M['pre'], p['preShadow'], p['d']['lon']), (M['stationsR'], p['r']['t'], p['r']['lon']),
                              (M['stationsD'], p['d']['t'], p['d']['lon']), (M['post'], p['postShadow'], p['r']['lon'])):
            rows.append(f'<tr><td>{h(label)}</td><td class="nw">{F.tag(t, "dt")}</td><td class="nw">{h(degree(lon, T))}</td></tr>')
        back = ''
        if p['ingress']:
            i = p['ingress'][0]
            back = f'<p>{h(M["backInto"].replace("{sign}", T.SIGNS[IDS[i["sign"]]]).split("{date}")[0])}{F.tag(i["t"], "long")}{h(M["backInto"].split("{date}")[1])}</p>'
        sections.append(f'<section class="seo-sec"><h2>{h(title)}: {F.tag(p["r"]["t"], "short")} – {F.tag(p["d"]["t"], "short")}</h2>'
                        f'<p>{h(T.MERC_SIGN[rs])}</p>{back}</section>')
    table = (f'<section class="seo-sec"><h2>{h(M["tableTitle"])}</h2><div class="seo-table-wrap"><table class="seo-table">'
             f'<thead><tr><th>{h(M["colEvent"])}</th><th>{h(M["colWhen"])}</th><th>{h(M["colWhere"])}</th></tr></thead>'
             f'<tbody>{"".join(rows)}</tbody></table></div></section>')
    # the other planets
    orows = []
    venus = False
    for pid in ['venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'chiron']:
        for p in data['stations'].get(pid, []):
            venus = venus or pid == 'venus'
            ss = [sign_of(p['r']['lon'])] + [IDS[i['sign']] for i in p['ingress']]
            orows.append(f'<tr><td>{h(T.PLANETS[pid])}</td><td class="nw">{F.tag(p["r"]["t"], "long")}</td>'
                         f'<td class="nw">{F.tag(p["d"]["t"], "long")}</td><td>{h(" → ".join(T.SIGNS[s] for s in ss))}</td></tr>')
    others = (f'<section class="seo-sec"><h2>{h(M["othersTitle"])}</h2><div class="seo-table-wrap"><table class="seo-table">'
              f'<thead><tr><th>{h(M["colPlanet"])}</th><th>{h(M["colStart"])}</th><th>{h(M["colEnd"])}</th><th>{h(M["colSigns"])}</th></tr></thead>'
              f'<tbody>{"".join(orows)}</tbody></table></div>' + ('' if venus else f'<p>{h(M["noVenus"])}</p>') + '</section>')
    fill = {'{count}': {1: 'once', 2: 'twice', 3: 'three times', 4: 'four times'}.get(len(periods), f'{len(periods)} times'),
            '{list}': '; '.join(listing[:-1]) + '; and ' + listing[-1] if len(listing) > 2 else and_list(listing),
            '{first_r}': F.long(periods[0]['r']['t']), '{first_d}': F.long(periods[0]['d']['t']),
            '{all_d}': and_list([F.long(p['d']['t']) for p in periods])}

    def f(t):
        for k, v in fill.items():
            t = t.replace(k, v)
        return t
    faqs = [(f(q), f(a)) for q, a in M['faqs']]
    if venus:
        faqs = [x for x in faqs if 'Venus' not in x[0]]
    lead = f(M['lead'])
    return (f'<main class="wrap seo-main">\n{crumbs(bi, T, lang, M["h1"])}\n<h1>{h(M["h1"])}</h1>\n'
            f'<p class="seo-lead">{h(lead)}</p>\n'
            f'<p class="seo-tz" id="tz-note" data-local="{h(T.UI["tzLocal"])}">{h(T.UI["tzET"])}</p>\n'
            f'<div class="seo-cards">{"".join(cards)}</div>\n{table}\n'
            f'<section class="seo-sec"><h2>{h(M["whatTitle"])}</h2>{"".join(f"<p>{h(x)}</p>" for x in M["what"])}</section>\n'
            f'<section class="seo-sec"><h2>{h(M["shadowTitle"])}</h2><p>{h(M["shadowText"])}</p></section>\n'
            + '\n'.join(sections) +
            f'\n<section class="seo-sec"><h2>{h(M["doTitle"])}</h2><ul>{"".join(f"<li>{h(x)}</li>" for x in M["do"])}</ul>'
            f'<h2>{h(M["avoidTitle"])}</h2><ul>{"".join(f"<li>{h(x)}</li>" for x in M["avoid"])}</ul></section>\n'
            f'{others}\n{cta(T, M["ctaText"])}\n{faq_block(T, faqs)}\n{more_links(T, f"mercury-retrograde-{YEAR}.html")}\n'
            f'{local_script(lang)}\n</main>')


# ---------------------------------------------------------------- Moon calendar

def moon_page(bi, lang, T, data, up):
    M, F = T.MOON, Fmt(lang)
    lun = data['lunations']
    fulls = [l for l in lun if l['kind'] == 'full']
    news = [l for l in lun if l['kind'] == 'new']
    # Harvest Moon: the Full Moon closest to the September equinox
    eq = next(s['t'] for s in data['seasons'] if s['sign'] == 6)
    harvest = min(fulls, key=lambda l: abs(l['t'] - eq))
    names = {}
    for l in fulls:
        mo = F.dt(l['t']).month
        names[l['t']] = T.FULL_NAMES[mo - 1]
    if F.dt(harvest['t']).month == 10:     # October's Full Moon is the Harvest Moon, September keeps the Corn Moon
        for l in fulls:
            mo = F.dt(l['t']).month
            if mo == 9:
                names[l['t']] = T.CORN_MOON
            if mo == 10:
                names[l['t']] = T.FULL_NAMES[8]
    else:
        names[harvest['t']] = T.FULL_NAMES[8]
    items = []
    for l in lun:
        sid = sign_of(l['lon'])
        kind = M['newMoon'] if l['kind'] == 'new' else M['fullMoon']
        nm = f' · {h(names[l["t"]])}' if l['kind'] == 'full' else ''
        badge = ''
        if l.get('eclipse'):
            body = 'solar' if l['kind'] == 'new' else 'lunar'
            badge = f'<span class="seo-badge">{h(M["eclipseKind"][(body, l["eclipse"])])}</span>'
        theme = (T.NEW_THEME if l['kind'] == 'new' else T.FULL_THEME)[sid]
        items.append(f'<li data-t="{l["t"]}"><span class="ph {l["kind"]}" aria-hidden="true"></span>'
                     f'<span class="t">{F.tag(l["t"], "dt")}</span>'
                     f'<span class="w"><b>{h(kind)} in {h(T.SIGNS[sid])}</b>{nm} · {h(degree(l["lon"], T).split(" ")[0])}{badge}</span>'
                     f'<span class="th">{h(theme)}</span></li>')
    # eclipses
    ecl = []
    for e in data['eclipses']:
        l = min(lun, key=lambda x: abs(x['t'] - e['t']))
        sid = sign_of(l['lon'])
        ecl.append(f'<li><b>{F.tag(e["t"], "long")}</b>: {h(M["eclipseIn"].replace("{kind}", M["eclipseKind"][(e["body"], e["kind"])]).replace("{sign}", T.SIGNS[sid]))}. '
                   f'{h(T.ECLIPSE_THEME[e["body"]].replace("{sign}", T.SIGNS[sid]))}</li>')
    # Full Moon names table
    nrows = ''.join(f'<tr><td>{h(names[l["t"]])}</td><td class="nw">{F.tag(l["t"], "long")}</td>'
                    f'<td class="nw">{sign_img(up, sign_of(l["lon"]))}{h(T.SIGNS[sign_of(l["lon"])])}</td></tr>' for l in fulls)
    months = {}
    for l in fulls:
        months.setdefault(F.dt(l['t']).strftime('%B'), []).append(l)
    blue = [m for m, ls in months.items() if len(ls) > 1]
    total = [e for e in data['eclipses'] if e['body'] == 'solar' and e['kind'] == 'total']
    tl = min(lun, key=lambda x: abs(x['t'] - total[0]['t'])) if total else None
    fill = {'{full}': str(len(fulls)), '{new}': str(len(news)), '{ecl}': str(len(data['eclipses'])),
            '{blue}': M['blueYes'].replace('{month}', blue[0]) if blue else M['blueNo'],
            '{total}': (M['totalYes'].replace('{date}', F.long(total[0]['t'])).replace('{sign}', T.SIGNS[sign_of(tl['lon'])])
                        if total else M['totalNo']),
            '{first_name}': names[fulls[0]['t']], '{first_full}': F.long(fulls[0]['t']), '{first_sign}': T.SIGNS[sign_of(fulls[0]['lon'])],
            '{last_new}': F.long(news[-1]['t']), '{last_sign}': T.SIGNS[sign_of(news[-1]['lon'])]}

    def f(t):
        for k, v in fill.items():
            t = t.replace(k, v)
        return t
    faqs = [(f(q), f(a)) for q, a in M['faqs']]
    return (f'<main class="wrap seo-main">\n{crumbs(bi, T, lang, M["h1"])}\n<h1>{h(M["h1"])}</h1>\n'
            f'<p class="seo-lead">{h(f(M["lead"]))}</p>\n'
            f'<p class="seo-tz" id="tz-note" data-local="{h(T.UI["tzLocal"])}">{h(T.UI["tzET"])}</p>\n'
            f'<ol class="seo-luna">{"".join(items)}</ol>\n'
            f'<section class="seo-sec"><h2>{h(M["eclipseTitle"])}</h2><p>{h(M["eclipseLead"])}</p><ul>{"".join(ecl)}</ul></section>\n'
            f'<section class="seo-sec"><h2>{h(M["namesTitle"])}</h2><p>{h(M["namesLead"])}</p><div class="seo-table-wrap"><table class="seo-table">'
            f'<tbody>{nrows}</tbody></table></div></section>\n'
            f'<section class="seo-sec"><h2>{h(M["newTitle"])}</h2><p>{h(M["newText"])}</p></section>\n'
            f'<section class="seo-sec"><h2>{h(M["fullTitle"])}</h2><p>{h(M["fullText"])}</p></section>\n'
            f'{cta(T, M["ctaText"])}\n{faq_block(T, faqs)}\n{more_links(T, f"moon-calendar-{YEAR}.html")}\n'
            f'{local_script(lang)}\n</main>')



# ---------------------------------------------------------------- sign calculators

def calc_form(T, page, c):
    U = T.UI
    unknown = (f'<label class="check"{" hidden" if c["timeRequired"] else ""}><input id="a-unknown" type="checkbox"> '
               f'<span>{h(U["unknown"])}</span></label>')
    return (f'<form id="form" class="chart-form calc-form" novalidate autocomplete="off">'
            f'<input id="a-name" type="hidden">'
            f'<fieldset class="field"><legend>{h(U["dob"])}</legend><div class="row3">'
            f'<select id="a-day" aria-label="{h(U["day"])}"></select><select id="a-month" aria-label="{h(U["month"])}"></select>'
            f'<select id="a-year" aria-label="{h(U["year"])}"></select></div></fieldset>'
            f'<fieldset class="field time-row" id="a-time"><legend>{h(U["tob"])}</legend><div class="row2">'
            f'<select id="a-hour" aria-label="{h(U["hour"])}"></select><select id="a-minute" aria-label="{h(U["minute"])}"></select></div>'
            f'{unknown}</fieldset>'
            f'<div class="field city-field"><label for="a-city">{h(U["pob"])}</label><div class="combo">'
            f'<input id="a-city" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="a-suggest" '
            f'placeholder="{h(U["cityPh"])}" autocapitalize="off" spellcheck="false" enterkeyhint="search">'
            f'<ul id="a-suggest" class="suggest" role="listbox" hidden></ul></div>'
            f'<p id="a-city-err" class="err" hidden>{h(U["cityErr"])}</p>'
            f'<p id="a-city-hint" class="hint" hidden>{h(U["cityHint"])}</p></div>'
            f'<div class="actions"><button id="calc" class="draw" type="submit"><span>{h(c["button"])}</span></button></div>'
            f'<p id="loading" class="loading" hidden>{h(U["loading"])}</p></form>')


def calc_links(T, current):
    lis = ''.join(f'<li><a href="{p}">{h(c["link"])}</a></li>' for p, c in T.CALCS.items() if p != current)
    return f'<section class="seo-sec seo-more"><h2>{h(T.UI["calculators"])}</h2><ul>{lis}</ul></section>'


def calc_page(bi, lang, T, page, up):
    c = T.CALCS[page]
    words = dict(T.CALC_JS, signs=T.SIGNS)
    js = json.dumps(words, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    secs = ''.join(f'<section class="seo-sec"><h2>{h(t)}</h2>{"".join(f"<p>{h(x)}</p>" for x in ps)}</section>'
                   for t, ps in c['sections'])
    lst = ''
    if c.get('list'):
        rows = ''.join(f'<li>{sign_img(up, sid)}<b>{h(T.SIGNS[sid])}</b>: {h(c["list"][sid])}</li>' for sid in IDS)
        lst = f'<section class="seo-sec"><h2>{h(c["listTitle"])}</h2><ul class="calc-list">{rows}</ul></section>'
    crumb = (f'<nav class="s-crumbs" aria-label="breadcrumb"><a href="./">{h(T.UI["home"])}</a><span aria-hidden="true">›</span>'
             f'<a href="chart.html">{h(T.UI["birthChart"])}</a><span aria-hidden="true">›</span><span>{h(c["h1"])}</span></nav>')
    return (f'<main class="wrap seo-main calc-main" data-calc="{c["want"]}" data-up="{up}">\n{crumb}\n<h1>{h(c["h1"])}</h1>\n'
            f'<p class="seo-lead">{h(c["lead"])}</p>\n{calc_form(T, page, c)}\n'
            f'<section id="calc-result" class="calc-result" hidden aria-live="polite"></section>\n'
            f'{secs}\n{lst}\n{faq_block(T, c["faqs"])}\n{calc_links(T, page)}\n'
            f'<p class="signs-links"><a class="s-btn" href="chart.html">{h(T.UI["chartCta"])}</a>'
            f'<a class="s-btn alt" href="daily.html">{h(T.UI["dailyCta"])}</a></p>\n'
            f'<script type="application/json" id="calc-text">{js}</script>\n</main>')


# ---------------------------------------------------------------- "<sign> horoscope today"

def daily_page(bi, lang, T, sid, up):
    D, name = T.DAILY, T.SIGNS[sid]
    dates, element, ruler = T.SIGN_FACTS[sid]
    f = lambda t: t.replace('{sign}', name).replace('{dates}', dates).replace('{ruler}', ruler)
    crumb = (f'<nav class="s-crumbs" aria-label="breadcrumb"><a href="./">{h(T.UI["home"])}</a><span aria-hidden="true">›</span>'
             f'<a href="daily.html">{h(T.UI["dailyCta"])}</a><span aria-hidden="true">›</span><span>{h(f(D["h1"]))}</span></nav>')
    hero = (f'<div class="sd-hero"><img class="calc-sign" src="{up}signs/{sid}.webp" alt="" width="64" height="64">'
            f'<div><h1>{h(f(D["h1"]))}</h1><p class="seo-tz">{h(dates)}</p></div></div>')
    facts = (f'<dl class="sd-facts"><div><dt>{h(D["datesLabel"])}</dt><dd>{h(dates)}</dd></div>'
             f'<div><dt>{h(D["elementLabel"])}</dt><dd>{h(element)}</dd></div>'
             f'<div><dt>{h(D["rulerLabel"])}</dt><dd>{h(ruler[:1].upper() + ruler[1:])}</dd></div></dl>')
    others = ''.join(f'<li><a href="{o}-horoscope-today.html">{sign_img(up, o)}{h(T.SIGNS[o])}</a></li>' for o in IDS if o != sid)
    faqs = [(f(q), f(a)) for q, a in D['faqs']]
    return (f'<main class="wrap seo-main sd-main" data-sign="{sid}">\n{crumb}\n{hero}\n'
            f'<p class="seo-lead">{h(f(D["lead"]))}</p>\n'
            f'<div id="sd-box" class="daily sd-box" aria-live="polite"><p class="sd-loading">{h(D["loading"])}</p></div>\n'
            f'<p class="signs-links"><a class="s-btn" href="daily.html">{h(D["personalCta"])}</a>'
            f'<a class="s-btn alt" href="rising-sign-calculator.html">{h(D["risingCta"])}</a></p>\n'
            f'<section class="seo-sec"><h2>{h(D["howTitle"])}</h2><p>{h(f(D["how"]))}</p></section>\n'
            f'<section class="seo-sec"><h2>{h(D["personalTitle"])}</h2><p>{h(f(D["personal"]))}</p></section>\n'
            f'<section class="seo-sec"><h2>{h(f(D["aboutTitle"]))}</h2>{facts}<p>{h(T.SIGN_ABOUT[sid])}</p>'
            f'<p><a class="sd-more" href="sign-{sid}.html">{h(T.CALC_JS["more"].replace("{sign}", name))}</a></p></section>\n'
            f'{faq_block(T, faqs)}\n'
            f'<section class="seo-sec"><h2>{h(D["othersTitle"])}</h2><ul class="sd-others">{others}</ul></section>\n</main>')


# ---------------------------------------------------------------- sign-pair compatibility

def pair_page_name(a, b):
    a, b = sorted((a, b), key=IDS.index)
    return f'{a}-and-{b}-compatibility.html'


def pair_data(P, a, b):
    a, b = sorted((a, b), key=IDS.index)
    love, friend, trust, overall, overview, lov, talk, hard, tip = P.PAIRS[(a, b)]
    return dict(love=love, friendship=friend, trust=trust, overall=overall, overview=overview,
                loveText=lov, talk=talk, hard=hard, tip=tip)


def best_for(P, a, n=3):
    ranked = sorted((o for o in IDS), key=lambda o: -pair_data(P, a, o)['overall'])
    return ranked[:n], ranked


def scores_html(G, d):
    rows = ''.join(f'<div class="cp-row"><span>{h(G[k])}</span><b>{d[k]}%</b><i style="--w:{d[k]}%"></i></div>'
                   for k in ('overall', 'love', 'friendship', 'trust'))
    return f'<div class="cp-scores">{rows}</div>'


def pair_page(bi, lang, T, P, a, b, up):
    G = P.PAGE
    A, B = T.SIGNS[a], T.SIGNS[b]
    d = pair_data(P, a, b)
    f = lambda t: t.replace('{a}', A).replace('{b}', B)
    ea, eb = ELEMENTS[IDS.index(a) % 4], ELEMENTS[IDS.index(b) % 4]
    dist = (IDS.index(b) - IDS.index(a)) % 12
    angle = min(dist, 12 - dist)
    el = P.ELEMENT.get((ea, eb)) or P.ELEMENT[(eb, ea)]
    title = f(G['h1'])
    crumb = (f'<nav class="s-crumbs" aria-label="breadcrumb"><a href="./">{h(T.UI["home"])}</a><span aria-hidden="true">›</span>'
             f'<a href="{a}-compatibility.html">{h(f(G["hubH1"]))}</a><span aria-hidden="true">›</span><span>{h(title)}</span></nav>')
    big = lambda x: f'<img class="calc-sign" src="{up}signs/{x}.webp" alt="" width="64" height="64">'
    hero = f'<div class="cp-hero">{big(a)}<span class="cp-plus" aria-hidden="true">+</span>{big(b)}</div>'
    best_a = [T.SIGNS[o] for o in best_for(P, a)[0]]
    first = d['overview'].split('. ')[0].rstrip('.') + '.'
    same = a == b
    faqs = []
    for q, ans in (G['faqsSame'] if same else G['faqs']):
        ans = (ans.replace('{overview_first}', first).replace('{overall}', str(d['overall'])).replace('{tip}', d['tip'])
               .replace('{best_a}', and_list(best_a)))
        faqs.append((f(q), f(ans)))
    def links(x):
        X = T.SIGNS[x]
        lis = ''.join(f'<li><a href="{pair_page_name(x, o)}">{sign_img(up, o)}{h(X)} and {h(T.SIGNS[o])}</a></li>' for o in IDS)
        return f'<section class="seo-sec"><h2>{h(G["allWith"].replace("{a}", X))}</h2><ul class="sd-others">{lis}</ul></section>'
    sec = lambda t, body: f'<section class="seo-sec"><h2>{h(t)}</h2><p>{h(body)}</p></section>'
    return (f'<main class="wrap seo-main cp-main">\n{crumb}\n{hero}\n<h1>{h(title)}</h1>\n'
            f'<p class="seo-lead">{h(d["overview"])}</p>\n'
            f'<section class="seo-sec"><h2>{h(G["scoreTitle"])}</h2>{scores_html(G, d)}</section>\n'
            + sec(f(G['loveTitle']), d['loveText']) + sec(f(G['talkTitle']), d['talk'])
            + sec(f(G['hardTitle']), d['hard']) + sec(G['tipTitle'], d['tip']) +
            f'<section class="seo-sec"><h2>{h(G["whyTitle"])}</h2><p>{h(f(P.ANGLE[angle]))}</p><p>{h(el)}</p></section>\n'
            f'<p class="seo-lead" style="margin-top:18px">{h(G["ctaText"])}</p>'
            f'<p class="signs-links"><a class="s-btn" href="compat.html">{h(G["ctaBtn"])}</a>'
            f'<a class="s-btn alt" href="big-three-calculator.html">{h(G["bigThree"])}</a></p>\n'
            f'{faq_block(T, faqs)}\n{links(a)}\n{"" if same else links(b)}\n</main>')


def hub_page(bi, lang, T, P, a, up):
    G = P.PAGE
    A = T.SIGNS[a]
    best, ranked = best_for(P, a)
    crumb = (f'<nav class="s-crumbs" aria-label="breadcrumb"><a href="./">{h(T.UI["home"])}</a><span aria-hidden="true">›</span>'
             f'<a href="compat.html">{h(G["ctaBtn"])}</a><span aria-hidden="true">›</span><span>{h(G["hubH1"].replace("{a}", A))}</span></nav>')
    def item(o):
        d = pair_data(P, a, o)
        return (f'<li><a href="{pair_page_name(a, o)}">{sign_img(up, o)}<span>{h(A)} and {h(T.SIGNS[o])}</span>'
                f'<b>{d["overall"]}%</b></a><p>{h(d["overview"].split(". ")[0].rstrip(".") + ".")}</p></li>')
    return (f'<main class="wrap seo-main cp-main">\n{crumb}\n<div class="sd-hero"><img class="calc-sign" src="{up}signs/{a}.webp" alt="" width="64" height="64">'
            f'<div><h1>{h(G["hubH1"].replace("{a}", A))}</h1></div></div>\n'
            f'<p class="seo-lead">{h(G["hubLead"].replace("{a}", A))}</p>\n<p>{h(T.SIGN_ABOUT[a])}</p>\n'
            f'<section class="seo-sec"><h2>{h(G["best"].replace("{a}", A))}</h2><ol class="cp-list">{"".join(item(o) for o in best)}</ol></section>\n'
            f'<section class="seo-sec"><h2>{h(G["hubList"].replace("{a}", A))}</h2><ol class="cp-list">{"".join(item(o) for o in ranked)}</ol></section>\n'
            f'<p class="signs-links"><a class="s-btn" href="compat.html">{h(G["ctaBtn"])}</a>'
            f'<a class="s-btn alt" href="{a}-horoscope-today.html">{h(T.UI["signToday"].replace("{sign}", A))}</a></p>\n</main>')

# ---------------------------------------------------------------- links from existing pages

def link_block(T, up=''):
    """Links to the calendars, added to the language's today page (after it is built)."""
    return (f'<!--seo--><nav class="seo-links" aria-label="{h(T.UI["calendars"])}"><h2>{h(T.UI["calendars"])}</h2><ul>'
            f'<li><a href="mercury-retrograde-{YEAR}.html">{h(T.UI["mercuryLink"])}</a></li>'
            f'<li><a href="moon-calendar-{YEAR}.html">{h(T.UI["moonLink"])}</a></li></ul></nav><!--/seo-->')


def calc_block(T):
    lis = ''.join(f'<li><a href="{p}">{h(c["link"])}</a></li>' for p, c in T.CALCS.items())
    return (f'<!--seo--><nav class="seo-links" aria-label="{h(T.UI["calculators"])}"><h2>{h(T.UI["calculators"])}</h2>'
            f'<ul>{lis}</ul></nav><!--/seo-->')


def daily_block(T, up='../'):
    lis = ''.join(f'<li><a href="{sid}-horoscope-today.html">{sign_img(up, sid)}{h(T.SIGNS[sid])}</a></li>' for sid in IDS)
    return (f'<!--seo--><nav class="seo-links" aria-label="{h(T.UI["bySign"])}"><h2>{h(T.UI["bySign"])}</h2>'
            f'<ul class="sd-others">{lis}</ul></nav><!--/seo-->')


def sign_block(T, sid):
    t = T.UI['signToday'].replace('{sign}', T.SIGNS[sid])
    c = T.UI['signCompat'].replace('{sign}', T.SIGNS[sid])
    return (f'<!--seo--><nav class="seo-links" aria-label="{h(t)}"><ul>'
            f'<li><a href="{sid}-horoscope-today.html">{h(t)}</a></li>'
            f'<li><a href="{sid}-compatibility.html">{h(c)}</a></li></ul></nav><!--/seo-->')


def compat_block(T, up='../'):
    lis = ''.join(f'<li><a href="{sid}-compatibility.html">{sign_img(up, sid)}{h(T.SIGNS[sid])}</a></li>' for sid in IDS)
    return (f'<!--seo--><nav class="seo-links" aria-label="{h(T.UI["compatBySign"])}"><h2>{h(T.UI["compatBySign"])}</h2>'
            f'<ul class="sd-others">{lis}</ul></nav><!--/seo-->')


def add_links(bi, lang, T):
    targets = [('today.html', link_block(T), 'today'), ('chart.html', calc_block(T), 'chart'), ('daily.html', daily_block(T), 'daily'),
               ('compat.html', compat_block(T), 'compat')]
    targets += [(f'sign-{sid}.html', sign_block(T, sid), 'signs') for sid in IDS
                if os.path.exists(os.path.join(bi.ROOT, lang, f'sign-{sid}.html'))]
    for page, block, after in targets:
        path = os.path.join(bi.ROOT, lang, page)
        src = open(path, encoding='utf-8').read()
        src = re.sub(r'<!--seo--><nav class="seo-links".*?<!--/seo-->\n?', '', src, flags=re.S)
        i = src.index('</main>')
        src = src[:i] + block + '\n' + src[i:]
        css = '<link rel="stylesheet" href="../chart/css/seo.css?v=3">'
        if css not in src and after == 'signs':
            src = re.sub(r'(<link rel="stylesheet" href="\.\./chart/css/signs\.css[^"]*">)', lambda m: m.group(1) + '\n' + css, src, count=1)
        if css not in src:
            src = re.sub(r'(<link rel="stylesheet" href="\.\./chart/css/' + after + r'\.css[^"]*">)', lambda m: m.group(1) + '\n' + css, src, count=1)
        open(path, 'w', encoding='utf-8').write(src)


# ---------------------------------------------------------------- build

def build(bi):
    """Write the pages; return [(page, [languages])] for the sitemap."""
    data = sky(YEAR)
    texts = {'en': load_text('en')}
    builders = {f'mercury-retrograde-{YEAR}.html': lambda b, l, T, up: mercury_page(b, l, T, data, up),
                f'moon-calendar-{YEAR}.html': lambda b, l, T, up: moon_page(b, l, T, data, up)}
    meta = {f'mercury-retrograde-{YEAR}.html': lambda T: T.MERC, f'moon-calendar-{YEAR}.html': lambda T: T.MOON}
    for page in texts['en'].CALCS:
        builders[page] = (lambda p: lambda b, l, T, up: calc_page(b, l, T, p, up))(page)
        meta[page] = (lambda p: lambda T: T.CALCS[p])(page)
    pairs_en = load_pairs('en')
    for a, b in PAIR_LIST:
        page = f'{a}-and-{b}-compatibility.html'
        builders[page] = (lambda x, y: lambda bb, l, T, up: pair_page(bb, l, T, pairs_en, x, y, up))(a, b)
        meta[page] = (lambda x, y: lambda T: {
            'title': (pairs_en.PAGE['titleSame'] if x == y else pairs_en.PAGE['title']).replace('{a}', T.SIGNS[x]).replace('{b}', T.SIGNS[y]),
            'description': pairs_en.PAGE['description'].replace('{a}', T.SIGNS[x]).replace('{b}', T.SIGNS[y])})(a, b)
    for sid in IDS:
        page = f'{sid}-compatibility.html'
        builders[page] = (lambda x: lambda bb, l, T, up: hub_page(bb, l, T, pairs_en, x, up))(sid)
        meta[page] = (lambda x: lambda T: {'title': pairs_en.PAGE['hubTitle'].replace('{a}', T.SIGNS[x]),
                                            'description': pairs_en.PAGE['hubDescription'].replace('{a}', T.SIGNS[x])})(sid)
    for sid in IDS:
        page = f'{sid}-horoscope-today.html'
        builders[page] = (lambda x: lambda b, l, T, up: daily_page(b, l, T, x, up))(sid)
        meta[page] = (lambda x: lambda T: {k: T.DAILY[k].replace('{sign}', T.SIGNS[x]) for k in ('title', 'description')})(sid)
    for page in builders:
        for lang in PAGES[page][1]:
            m = meta[page](texts[lang])
            register_seo(bi, lang, page, m['title'], m['description'])
    for page, fn in builders.items():
        for lang in PAGES[page][1]:
            head, tail, up = template(bi, lang, page)
            if page in texts[lang].CALCS:
                tail = tail.replace('</body>', f'<script type="module" src="{up}{CALC_JS}"></script>\n</body>', 1)
            if page.endswith('-horoscope-today.html'):
                tail = tail.replace('</body>', f'<script type="module" src="{up}{DAILY_JS}"></script>\n</body>', 1)
            html = head + fn(bi, lang, texts[lang], up) + tail
            open(os.path.join(bi.ROOT, lang, page), 'w', encoding='utf-8').write(html)
    for lang, T in texts.items():
        add_links(bi, lang, T)
    print(f'seo pages: {", ".join(PAGES)} in {", ".join(texts)}')
    return [(p, PAGES[p][1]) for p in PAGES]


if __name__ == '__main__':
    os.execvp('python3', ['python3', os.path.join(HERE, 'build-i18n.py')])
