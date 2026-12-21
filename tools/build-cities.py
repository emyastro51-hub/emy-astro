#!/usr/bin/env python3
"""Build the city search index for chart.html from GeoNames data.

Input files (from https://download.geonames.org/export/dump/):
  cities500.txt, admin1CodesASCII.txt, and ar_names.txt, which holds the
  Arabic rows of alternateNamesV2.txt:
    unzip -p alternateNamesV2.zip alternateNamesV2.txt | awk -F'\t' '$3=="ar"' > ar_names.txt

Output (in OUT_DIR):
  meta.json      admin regions, time zones and the list of shard prefixes,
                 each with the pack that holds it
  p/<n>.json     packs: {prefix: rows} for neighbouring prefixes, about
                 PACK_BYTES each, so the site has a few hundred files instead
                 of thousands (much quicker to upload) while a search still
                 downloads only one small pack

Each shard row: [key, nameEn, nameAr, adminIdx, lat, lon, tzIdx, population].
A prefix with too many rows is split into longer prefixes; its own file then
keeps only the most populated places, for short queries.

Region names are searchable too: a province or state name (Babil, Dhi Qar,
California) leads to its biggest place (Al Hillah, Nasiriyah, Los Angeles),
unless a place in that region already carries the name.

GeoNames data is CC BY 4.0 (credit shown on the page).
"""
import json, os, re, sys, unicodedata
from collections import defaultdict

SRC, OUT_DIR = sys.argv[1], sys.argv[2]
MIN_PREFIX = 2      # shortest search the page sends
MAX_ROWS = 800      # split a prefix above this many rows
TOP_ROWS = 60       # rows kept in a split prefix's own file
PACK_BYTES = 120_000  # target size of one pack file (about 30-45 KB compressed)

AR_MARKS = re.compile('[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]')
AR_MAP = str.maketrans({'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ة': 'ه', 'ى': 'ي',
                        'ؤ': 'و', 'ئ': 'ي', 'ک': 'ك', 'ی': 'ي'})
LAT_MAP = str.maketrans({'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'ø': 'o', 'ł': 'l', 'đ': 'd',
                         'ı': 'i', 'þ': 'th', 'ð': 'd'})
ARTICLE = re.compile(r'^(?:al|el|ad|ar|as|at|az|an|ash|ath|adh|ud|ul)[ \-]+|^ال')


def norm(s):
    """Same rules as normalize() in chart/js/cities.js. Keep the two in step."""
    s = s.lower().translate(LAT_MAP)
    s = unicodedata.normalize('NFD', s)
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn' or '\u0600' <= c <= '\u06ff')
    s = AR_MARKS.sub('', s).translate(AR_MAP)
    s = re.sub(r"[’'`ʻʼ‘.,()]", '', s)
    s = re.sub(r'[\-_/]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def keys_for(*names):
    out = set()
    for n in names:
        if not n:
            continue
        k = norm(n)
        if len(k) >= MIN_PREFIX:
            out.add(k)
            bare = ARTICLE.sub('', k)
            if len(bare) >= MIN_PREFIX:
                out.add(bare)
    return out


def best_arabic(rows):
    """Pick the Arabic display name: preferred, then short, then any current one."""
    good = [r for r in rows if r[7] != '1' and r[8] != '1'] or rows
    for test in (lambda r: r[5] == '1', lambda r: r[6] == '1', lambda r: True):
        for r in good:
            if test(r):
                return r[3].strip('\u200e\u200f ')
    return ''


def main():
    ar = defaultdict(list)
    with open(os.path.join(SRC, 'ar_names.txt'), encoding='utf-8') as f:
        for line in f:
            r = line.rstrip('\n').split('\t')
            r += [''] * (10 - len(r))
            ar[r[1]].append(r)

    admins, admin_idx, admin_names = [], {}, {}
    with open(os.path.join(SRC, 'admin1CodesASCII.txt'), encoding='utf-8') as f:
        for line in f:
            code, name, ascii_name, gid = line.rstrip('\n').split('\t')
            admin_idx[code] = len(admins)
            name_ar = re.sub('^محافظة ', '', best_arabic(ar.get(gid, [])))
            admins.append([code.split('.')[0], name, name_ar])
            ar_all = [re.sub('^(محافظة|ولاية|مقاطعة|إقليم|منطقة) ', '', r[3]) for r in ar.get(gid, []) if r[8] != '1']
            admin_names[len(admins) - 1] = keys_for(name, ascii_name, name_ar, *ar_all)

    tzs, tz_idx = [], {}
    buckets = defaultdict(list)
    region_keys, biggest = defaultdict(set), {}
    with open(os.path.join(SRC, 'cities500.txt'), encoding='utf-8') as f:
        for line in f:
            c = line.rstrip('\n').split('\t')
            gid, name, ascii_name, cc, a1, pop, tz = c[0], c[1], c[2], c[8], c[10], int(c[14] or 0), c[17]
            # skip city districts and historical or abandoned places
            if not tz or c[7] in ('PPLX', 'PPLH', 'PPLQ', 'PPLW'):
                continue
            akey = f'{cc}.{a1}'
            if akey not in admin_idx:  # place with no known region: keep the country
                admin_idx[akey] = len(admins)
                admins.append([cc, '', ''])
            if tz not in tz_idx:
                tz_idx[tz] = len(tzs)
                tzs.append(tz)
            ar_rows = ar.get(gid, [])
            name_ar = best_arabic(ar_rows)
            ar_all = [r[3] for r in ar_rows if r[8] != '1']
            row = [name, name_ar, admin_idx[akey], round(float(c[4]), 4),
                   round(float(c[5]), 4), tz_idx[tz], pop]
            keys = keys_for(name, ascii_name, *ar_all)
            for k in keys:
                buckets[k[:MIN_PREFIX]].append([k] + row)
            a = admin_idx[akey]
            region_keys[a] |= keys
            if a not in biggest or pop > biggest[a][6]:
                biggest[a] = row

    # a region's own name leads to its biggest place
    aliases = 0
    for a, keys in admin_names.items():
        if a not in biggest:
            continue
        for k in keys - region_keys[a]:
            buckets[k[:MIN_PREFIX]].append([k] + biggest[a])
            aliases += 1

    shards = {}  # prefix -> (rows, split)

    def write(prefix, rows, split):
        rows.sort(key=lambda r: (-r[7], r[0]))
        if split:  # keep one row per place, most populated first
            seen, top = set(), []
            for r in rows:
                if (r[1], r[3]) not in seen:
                    seen.add((r[1], r[3]))
                    top.append(r)
                if len(top) == TOP_ROWS:
                    break
            rows = top
        shards[prefix] = (rows, split)

    def place(prefix, rows):
        if len(rows) <= MAX_ROWS:
            write(prefix, rows, False)
            return
        longer, done = defaultdict(list), []
        for r in rows:
            (longer[r[0][:len(prefix) + 1]] if len(r[0]) > len(prefix) else done).append(r)
        if done:  # the prefix is itself a full key: it stays findable via its own file
            longer[prefix + '\u0000'] = done
        write(prefix, rows, True)
        for p, rs in longer.items():
            if p.endswith('\u0000'):
                write(p, rs, False)
            else:
                place(p, rs)

    for p, rows in buckets.items():
        place(p, rows)

    # neighbouring prefixes share a pack, so typing on ("sa", "sal", "salm") usually
    # stays in a pack that is already downloaded
    os.makedirs(os.path.join(OUT_DIR, 'p'), exist_ok=True)
    prefixes, pack, size, n = [], {}, 0, 0

    def flush():
        nonlocal pack, size, n
        if pack:
            with open(os.path.join(OUT_DIR, 'p', f'{n}.json'), 'w', encoding='utf-8') as f:
                json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
            n += 1
        pack, size = {}, 0

    for prefix in sorted(shards):
        rows, split = shards[prefix]
        bytes_ = len(json.dumps(rows, ensure_ascii=False, separators=(',', ':')).encode())
        if pack and size + bytes_ > PACK_BYTES:
            flush()
        pack[prefix] = rows
        size += bytes_
        prefixes.append([prefix, 1 if split else 0, n])
    flush()

    meta = {'admins': admins, 'tz': tzs, 'prefixes': prefixes}
    with open(os.path.join(OUT_DIR, 'meta.json'), 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False, separators=(',', ':'))
    print(len(prefixes), 'shards in', n, 'packs,', len(admins), 'regions,', len(tzs), 'time zones,', aliases, 'region names')


main()
