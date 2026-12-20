#!/usr/bin/env python3
"""Turn Emy's book text into chart/data/readings/ar.json, word for word.

Input: the book exported with `pdftotext -enc UTF-8 book.pdf raw.txt`, then
repaired by tools/fix-book-text.py (pdftotext reverses the lam-alef ligature).

Output keys (all text kept exactly as written in the book):
  asc[sign]                 Ascendant sign
  signHouse[sign][house]    sign on a house cusp
  ruler[house][house]       ruler of house N placed in house M
  sign[planet][sign]        planet in a sign (the Sun uses the sign chapter)
  house[planet][house]      planet in a house
Usage: build-readings.py fixed.txt out.json
"""
import json, re, sys

SIGNS = {'الحمل': 'aries', 'الثور': 'taurus', 'الجوزاء': 'gemini', 'السرطان': 'cancer',
         'الأسد': 'leo', 'الاسد': 'leo', 'العذراء': 'virgo', 'الميزان': 'libra', 'العقرب': 'scorpio',
         'القوس': 'sagittarius', 'الجدي': 'capricorn', 'الدلو': 'aquarius', 'الحوت': 'pisces'}
HOUSES = {'الأول': 1, 'الاول': 1, 'الثاني': 2, 'الثالث': 3, 'الرابع': 4, 'الخامس': 5, 'السادس': 6,
          'السابع': 7, 'الثامن': 8, 'التاسع': 9, 'العاشر': 10, 'الحادي عشر': 11, 'الثاني عشر': 12}
PLANETS = {'الشمس': 'sun', 'القمر': 'moon', 'عطارد': 'mercury', 'الزهرة': 'venus', 'المريخ': 'mars',
           'المشتري': 'jupiter', 'زحل': 'saturn', 'أورانوس': 'uranus', 'اورانوس': 'uranus',
           'نبتون': 'neptune', 'بلوتو': 'pluto', 'كايرون': 'chiron', 'ليليث': 'lilith', 'جونو': 'juno',
           'العقدة الشمالية': 'node', 'العقدة الجنوبية': 'southnode', 'سهم السعادة': 'fortune',
           'سيريس': 'ceres', 'فيستا': 'vesta', 'ڤيستا': 'vesta', 'بالاس': 'pallas'}

alt = lambda d: '|'.join(sorted(map(re.escape, d), key=len, reverse=True))
S, H, P = alt(SIGNS), alt(HOUSES), alt(PLANETS)
END = r'[\s\W]*$'

PATTERNS = [
    ('asc', re.compile(rf'^طالع ({S}){END}')),
    ('sunsign', re.compile(rf'^برج او شمس ({S}){END}')),
    ('signHouse', re.compile(rf'^(?:برج )?({S}) (?:في |ب)(?:ال)?بيت ({H}){END}')),
    ('rulerAsc', re.compile(rf'^حاكم الطالع (?:بالطالع او بالبيت الأول|(?:في |ب)(?:ال)?بيت ({H})){END}')),
    ('ruler', re.compile(rf'^حاكم البيت ({H}) (?:في |ب)(?:ال)?بيت ({H}){END}')),
    ('planetSign', re.compile(rf'^({P}) (?:في برج|ببرج|في) ({S}){END}')),
    ('planetHouse', re.compile(rf'^({P}) (?:في |ب)(?:ال)?بيت ({H}){END}')),
]
# chapter titles: they end the paragraph before them and are not readings
STOP = re.compile(rf'^(?:({P}|برج ({S})|حاكم .*) (?:في |ب)(?:ال)?(?:ابراج|بيوت)|الطالع|الابراج بالبيوت'
                  rf'|صفات.*الابراج|درجة الكوكب|تراجع الكوكب.*|الكويكب في البرج.*|الاتصالات.*'
                  rf'|الكويكبات|الكواكب ومعانيها|البيوت ومعانيها|الاوتاد الاربعة){END}')


def main():
    text = open(sys.argv[1], encoding='utf-8').read()
    pages = text.split('\f')
    # readings run from the Ascendant chapter to the aspects chapter
    lines = []
    for p in pages[7:112]:
        for line in p.split('\n'):
            s = line.strip()
            if not s or s == 'Emy Astro' or re.fullmatch(r'\d+', s):
                continue
            lines.append(s)

    out = {'asc': {}, 'signHouse': {}, 'ruler': {}, 'sign': {}, 'house': {}}
    current, buf, started = None, [], False

    def flush():
        if current and buf:
            kind, keys = current
            body = re.sub(r'\s+', ' ', ' '.join(buf)).strip()
            node = out[kind]
            for k in keys[:-1]:
                node = node.setdefault(k, {})
            if keys[-1] in node:
                node[keys[-1]] += ' ' + body  # a heading repeated in the book: keep both parts
            else:
                node[keys[-1]] = body

    def filled(h):
        node = out[h[0]]
        for k in h[1]:
            if not isinstance(node, dict) or k not in node:
                return False
            node = node[k]
        return True

    for s in lines:
        if s == 'الطالع':
            started = True
        if s.startswith('الاتصالات بالخريطة'):
            break  # aspects chapter: not part of the free reading
        if not started:
            continue
        hit = None
        inline = False
        for kind, rx in PATTERNS:
            m = rx.match(s)
            if not m:
                # the book sometimes runs a heading straight into its paragraph
                m = re.compile(rx.pattern.replace(END, r' ')).match(s)
                inline = bool(m)
            if m:
                g = m.groups()
                if kind == 'asc':
                    hit = ('asc', [SIGNS[g[0]]])
                elif kind == 'sunsign':
                    hit = ('sign', ['sun', SIGNS[g[0]]])
                elif kind == 'signHouse':
                    hit = ('signHouse', [SIGNS[g[0]], str(HOUSES[g[1]])])
                elif kind == 'rulerAsc':
                    hit = ('ruler', ['1', str(HOUSES[g[0]]) if g[0] else '1'])
                elif kind == 'ruler':
                    hit = ('ruler', [str(HOUSES[g[0]]), str(HOUSES[g[1]])])
                elif kind == 'planetSign':
                    hit = ('sign', [PLANETS[g[0]], SIGNS[g[1]]])
                elif kind == 'planetHouse':
                    hit = ('house', [PLANETS[g[0]], str(HOUSES[g[1]])])
                break
        if hit and inline:
            if hit == current and not buf:
                buf.append(s)          # paragraph that opens by repeating its heading
            elif not filled(hit):
                flush()
                current, buf = hit, [s]
            elif current:
                buf.append(s)          # an ordinary line that happens to start like a heading
        elif hit:
            flush()
            current, buf = hit, []
        elif STOP.match(s):
            flush()
            current, buf = None, []
        elif current:
            buf.append(s)
    flush()

    json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    # report what is missing
    signs = sorted(set(SIGNS.values()))
    missing = []
    missing += [f'asc/{s}' for s in signs if s not in out['asc']]
    missing += [f'signHouse/{s}/{h}' for s in signs for h in range(1, 13) if str(h) not in out['signHouse'].get(s, {})]
    missing += [f'ruler/{a}/{b}' for a in range(1, 13) for b in range(1, 13) if str(b) not in out['ruler'].get(str(a), {})]
    for p in sorted(set(PLANETS.values())):
        missing += [f'sign/{p}/{s}' for s in signs if s not in out['sign'].get(p, {})]
        missing += [f'house/{p}/{h}' for h in range(1, 13) if str(h) not in out['house'].get(p, {})]
    def count(x):
        return len(x.split()) if isinstance(x, str) else sum(count(v) for v in x.values())
    words = count(out)
    print('missing:', len(missing), missing[:60])
    print('words:', words)


main()
