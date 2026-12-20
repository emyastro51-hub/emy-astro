#!/usr/bin/env python3
"""Repair PDF-extraction damage in chart/data/readings/ar.json.

Run after build-readings.py:
    python3 tools/clean-readings.py chart/data/readings/ar.json

pdftotext breaks some Arabic words that end a line (tanween, hamza) and moves
them, and it puts commas and full stops before the space instead of after it.
Each fix below was checked against the printed page of the book; the wording
itself is kept exactly as Emy wrote it.
"""
import json
import re
import sys

# Sentences that pdftotext reordered (checked against the book's pages).
SPECIFIC = {
    'signHouse/leo/6': [
        ('لأن يكون الشخص راق وواضح. قائدًا في التفاصيل اليومية أو في الخدمة بشكل ٍ',
         'لأن يكون الشخص قائدًا في التفاصيل اليومية أو في الخدمة بشكل راقٍ وواضح.'),
    ],
    'signHouse/taurus/1': [('ب َن َفس', 'بنَفَس')],
    'sign/mars/leo': [
        ('ويكره أن يشعر ً تميزا عندما يغضب تكون ردة فعله بأنه مهمش أو غير مقدر عنده كرامة عالية '
         'وروح تنافسية ويحب أن يكون الأفضل أو الأكثر واضحة ودرامية أحيانًا',
         'ويكره أن يشعر بأنه مهمش أو غير مقدر عنده كرامة عالية وروح تنافسية ويحب أن يكون '
         'الأفضل أو الأكثر تميزًا عندما يغضب تكون ردة فعله واضحة ودرامية أحيانًا'),
    ],
    'sign/saturn/capricorn': [('ً زحل في برج الجدي قوي جدا', 'زحل في برج الجدي قوي جدًا')],
    'sign/pluto/libra': [('إعادة التوازن ً الشخص هنا يعيش علاقات قوية جدا',
                          'إعادة التوازن الشخص هنا يعيش علاقات قوية جدًا')],
    'sign/sun/aquarius': [('\ufe0e♒ ', ''), ('︎♒ ', '')],
    'house/sun/1': [
        ('يجب أن يكون له تأثير واضح ً مميزا سواء من خلال شكله أو طريقته بالكلام أو أسلوبه بالحياة '
         'أحيانًا غالبًا يهتم بصورته أمام الناس ويحرص أن يترك انطباعًا يكون واثقًا جدًا بنفسه',
         'يجب أن يكون له تأثير واضح غالبًا يهتم بصورته أمام الناس ويحرص أن يترك انطباعًا مميزًا '
         'سواء من خلال شكله أو طريقته بالكلام أو أسلوبه بالحياة أحيانًا يكون واثقًا جدًا بنفسه'),
    ],
    'house/sun/4': [
        ('أن يصنع اسمًا عائليًا ً ً مشروطا. مميزا وإذا كانت الشمس متعبة قد تظهر مشاكل مع الأب '
         'أو إحساس بأن الحب داخل البيت كان',
         'أن يصنع اسمًا عائليًا مميزًا وإذا كانت الشمس متعبة قد تظهر مشاكل مع الأب '
         'أو إحساس بأن الحب داخل البيت كان مشروطًا.'),
    ],
}

# Word-level breakage that is the same everywhere.
GENERAL = [
    ('شيًئ ا', 'شيئًا'),
    ('مليًئ ا', 'مليئًا'),
    ('بناًء', 'بناءً'),
    ('جًدا', 'جدًا'),
    (' ُت', ' تُ'),
    (' هلل ', ' لله '),
]


def walk(d, path=''):
    for k, v in d.items():
        key = f'{path}/{k}' if path else k
        if isinstance(v, dict):
            yield from walk(v, key)
        else:
            yield d, k, key, v


def main():
    file = sys.argv[1]
    data = json.load(open(file, encoding='utf-8'))
    changed = 0
    for parent, k, key, text in list(walk(data)):
        new = text
        for old, rep in SPECIFIC.get(key, []):
            if old in new:
                new = new.replace(old, rep)
            elif rep not in new:
                print('NOT FOUND', key, old[:40])
        for old, rep in GENERAL:
            new = new.replace(old, rep)
        # "word ،word" / "word .word" -> "word، word" / "word. word"
        new = re.sub(r' ([،.؛])(?=\S)', r'\1 ', new)
        new = re.sub(r' ([،.؛])$', r'\1', new)
        new = re.sub(r'  +', ' ', new).strip()
        if new != text:
            parent[k] = new
            changed += 1
    json.dump(data, open(file, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('entries changed:', changed)


main()
