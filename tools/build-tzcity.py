#!/usr/bin/env python3
"""Pick one city for every time zone in the city data, so the chart page can open on
the visitor's own city without asking them: the browser tells us its time zone.

Rule: the city the zone is named after (Asia/Riyadh -> Riyadh) when it is a big city
of that zone, else the zone's biggest city. A few capitals are set by hand.

Writes chart/data/cities/tz-city.json:
  { "Asia/Baghdad": [name, nameAr, region, regionAr, cc, lat, lon], ... }
Run after tools/build-cities.py.
"""
import glob
import json
import os
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'chart', 'data', 'cities')

# capitals whose official city is smaller than a suburb in GeoNames
BY_HAND = {'Asia/Kuwait': 'Kuwait City', 'Asia/Bahrain': 'Manama', 'Asia/Aden': 'Sanaa'}


def main():
    meta = json.load(open(os.path.join(DATA, 'meta.json'), encoding='utf-8'))
    cities = {}  # one entry per city
    for f in glob.glob(os.path.join(DATA, 'p', '*.json')):
        for rows in json.load(open(f, encoding='utf-8')).values():
            for r in rows:
                cities[(r[1], r[4], r[5])] = r
    by_tz = {}
    for r in cities.values():
        by_tz.setdefault(meta['tz'][r[6]], []).append(r)

    out = {}
    for tz, rows in sorted(by_tz.items()):
        rows.sort(key=lambda r: -r[7])
        pick = rows[0]
        want = BY_HAND.get(tz) or tz.split('/')[-1].replace('_', ' ')
        named = [r for r in rows if r[1].lower() == want.lower() or r[1].lower() == want.lower() + ' city']
        if named and (tz in BY_HAND or named[0][7] >= pick[7] * 0.25):
            pick = named[0]
        cc, region, region_ar = meta['admins'][pick[3]]
        out[tz] = [pick[1], pick[2] or '', region, region_ar or '', cc, pick[4], pick[5]]
    path = os.path.join(DATA, 'tz-city.json')
    with open(path, 'w', encoding='utf-8') as fh:
        json.dump(out, fh, ensure_ascii=False, separators=(',', ':'))
    print(f'{len(out)} zones -> {path} ({os.path.getsize(path) // 1024} KB)')
    for z in ['Asia/Baghdad', 'Asia/Riyadh', 'Asia/Kuwait', 'Asia/Bahrain', 'Asia/Aden', 'Asia/Damascus',
              'America/New_York', 'Europe/London', 'Asia/Kolkata', 'Africa/Cairo']:
        print(' ', z, out.get(z, ['-'])[:2])


if __name__ == '__main__':
    main()
