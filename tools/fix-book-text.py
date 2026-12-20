#!/usr/bin/env python3
"""Repair Arabic text that pdftotext extracted from Emy's book.

pdftotext writes every lam-alef ligature backwards ("علاقة" comes out as
"عالقة") and splits tanween off its word. pypdf reads the same words in the
right order but loses the layout, so its words are used as a dictionary to
put each pdftotext word right. Usage: fix-book-text.py book.pdf raw.txt out.txt
"""
import itertools, re, sys, unicodedata
from collections import Counter
from pypdf import PdfReader

MAP = str.maketrans({'ی': 'ي', 'ھ': 'ه', 'ک': 'ك', 'ۀ': 'ة', 'ہ': 'ه', 'ے': 'ي'})


def norm(s):
    return unicodedata.normalize('NFKC', s).translate(MAP)


vocab = Counter()
for page in PdfReader(sys.argv[1]).pages:
    vocab.update(re.findall(r'[\u0600-\u06ff]+', norm(page.extract_text() or '')))

LIG = re.compile('([اأإآ])ل')


def fix_word(m):
    w = m.group(0)
    if w in vocab and not LIG.search(w):
        return w
    spots = [x.start() for x in LIG.finditer(w)][:6]
    best = None
    for flips in itertools.product((0, 1), repeat=len(spots)):
        cs = list(w)
        for flip, i in zip(flips, spots):
            if flip:
                cs[i], cs[i + 1] = cs[i + 1], cs[i]
        cand = ''.join(cs)
        if cand in vocab and (best is None or vocab[cand] > vocab[best]):
            best = cand
    return best or w


text = norm(open(sys.argv[2], encoding='utf-8').read())
# shadda split off its word: "يط ّفي" -> "يطفّي"
text = re.sub(r'(\S+) ّ(\S)(\S*)', lambda m: m.group(1) + m.group(2) + 'ّ' + m.group(3), text)
# and the rest of a word split off after its shadda: "يكوّ ن" -> "يكوّن"
text = re.sub(r"(\S+ّ) (\S)(?=\s)", r"\1\2", text)
text = re.sub(r'[\u0600-\u06ff]+', fix_word, text)
text = re.sub('[\u202a-\u202e\u200e\u200f]', '', text)


def tanween(m):
    a, b = m.group(1), m.group(2)
    return a + b[:-1] + 'ًا' if b.endswith('ا') else a + 'ً' + b


text = re.sub(r'(\S+) ً(\S*)', tanween, text).replace('اًل', 'لاً')
text = re.sub(r'(\S+ً) ا(?=\s)', r'\1ا', text)  # "فورً ا" -> "فورًا"
open(sys.argv[3], 'w', encoding='utf-8').write(text)
