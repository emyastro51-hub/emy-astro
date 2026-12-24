// Site search: the magnifier in the header opens it; results appear on every keystroke.
// It is forgiving on purpose: half-typed words (عقر → العقرب), spelling mistakes (عكرب, scorpo),
// Arabic letter variants (أ/ا, ة/ه, ى/ي, ق/ك as people type in Iraq), words typed with the
// keyboard in the wrong language (hgurvf → العقرب), synonyms (حب → التوافق and «العقرب: الحب»),
// and "my sign" (برجي) answered from the visitor's saved birth date.
// The index is chart/data/search/<lang>.json, built by tools/build-search.py.

const LANG = document.documentElement.lang || 'ar';
const up = /\/(en|es|fr|pt|de|tr|it|id|ru|zh|ja|hi|ko|pl|vi)\//.test(location.pathname) ? '../' : '';
const RECENT = 'emy-search';

const TEXTS = {
  ar: { label: 'البحث', placeholder: 'ابحث: برجك، الأسعار، التوافق…', cancel: 'إلغاء', recent: 'عمليات البحث الأخيرة',
    clear: 'مسح', popular: 'الأكثر بحثاً', none: 'لا توجد نتائج لـ «{q}»', noneHint: 'جرّب كلمة ثانية، أو اسألنا مباشرة:',
    contact: 'تواصل عبر تلغرام', mine: 'برجك: {name}', mineSub: 'حسب تاريخ ميلادك المحفوظ',
    popularList: ['برجك اليوم', 'استخرج خريطتك', 'التوافق', 'الأسعار', 'الأبراج', 'الدورة'] },
  en: { label: 'Search', placeholder: 'Search: your sign, prices, compatibility…', cancel: 'Cancel', recent: 'Recent searches',
    clear: 'Clear', popular: 'Popular', none: 'No results for “{q}”', noneHint: 'Try another word, or ask us directly:',
    contact: 'Contact on Telegram', mine: 'Your sign: {name}', mineSub: 'From your saved birth date',
    popularList: ['Daily horoscope', 'Birth chart', 'Compatibility', 'Prices', 'Zodiac signs', 'Course'] },
  es: { label: 'Buscar', placeholder: 'Busca: tu signo, precios, compatibilidad…', cancel: 'Cancelar', recent: 'Búsquedas recientes',
    clear: 'Borrar', popular: 'Lo más buscado', none: 'No hay resultados para «{q}»', noneHint: 'Prueba otra palabra o pregúntanos directamente:',
    contact: 'Contacto por Telegram', mine: 'Tu signo: {name}', mineSub: 'Según tu fecha de nacimiento guardada',
    popularList: ['Horóscopo', 'Carta natal', 'Compatibilidad', 'Precios', 'Signos', 'Curso'] },
  fr: { label: 'Rechercher', placeholder: 'Rechercher\u00a0: votre signe, tarifs, compatibilité…', cancel: 'Annuler', recent: 'Recherches récentes',
    clear: 'Effacer', popular: 'Les plus recherchés', none: 'Aucun résultat pour «\u00a0{q}\u00a0»', noneHint: 'Essayez un autre mot, ou demandez-nous directement\u00a0:',
    contact: 'Contact sur Telegram', mine: 'Votre signe\u00a0: {name}', mineSub: 'D’après votre date de naissance enregistrée',
    popularList: ['Horoscope', 'Thème natal', 'Compatibilité', 'Tarifs', 'Signes', 'Cours'] },
  pt: { label: 'Buscar', placeholder: 'Busque: o seu signo, preços, compatibilidade…', cancel: 'Cancelar', recent: 'Buscas recentes',
    clear: 'Limpar', popular: 'Mais buscados', none: 'Nenhum resultado para “{q}”', noneHint: 'Tente outra palavra ou pergunte direto para nós:',
    contact: 'Contato pelo Telegram', mine: 'O seu signo: {name}', mineSub: 'Pela sua data de nascimento salva',
    popularList: ['Horóscopo', 'Mapa astral', 'Compatibilidade', 'Preços', 'Signos', 'Curso'] },
  de: { label: 'Suchen', placeholder: 'Suche: dein Sternzeichen, Preise, Kompatibilität…', cancel: 'Abbrechen', recent: 'Letzte Suchen',
    clear: 'Löschen', popular: 'Oft gesucht', none: 'Keine Ergebnisse für „{q}“', noneHint: 'Versuch ein anderes Wort oder frag uns direkt:',
    contact: 'Kontakt über Telegram', mine: 'Dein Sternzeichen: {name}', mineSub: 'Nach deinem gespeicherten Geburtsdatum',
    popularList: ['Horoskop', 'Geburtshoroskop', 'Kompatibilität', 'Preise', 'Sternzeichen', 'Kurs'] },
  tr: { label: 'Ara', placeholder: 'Ara: burcun, fiyatlar, uyum…', cancel: 'Vazgeç', recent: 'Son aramalar',
    clear: 'Temizle', popular: 'En çok arananlar', none: '“{q}” için sonuç yok', noneHint: 'Başka bir kelime dene ya da bize doğrudan sor:',
    contact: 'Telegram’dan iletişim', mine: 'Burcun: {name}', mineSub: 'Kayıtlı doğum tarihine göre',
    popularList: ['Günlük burç', 'Doğum haritası', 'Uyum', 'Fiyatlar', 'Burçlar', 'Kurs'] },
  it: { label: 'Cerca', placeholder: 'Cerca: il tuo segno, prezzi, compatibilità…', cancel: 'Annulla', recent: 'Ricerche recenti',
    clear: 'Cancella', popular: 'Le più cercate', none: 'Nessun risultato per “{q}”', noneHint: 'Prova un’altra parola o chiedici direttamente:',
    contact: 'Contatto su Telegram', mine: 'Il tuo segno: {name}', mineSub: 'Dalla data di nascita che hai salvato',
    popularList: ['Oroscopo', 'Tema natale', 'Compatibilità', 'Prezzi', 'Segni zodiacali', 'Corso'] },
  id: { label: 'Cari', placeholder: 'Cari: zodiakmu, harga, kecocokan…', cancel: 'Batal', recent: 'Pencarian terakhir',
    clear: 'Hapus', popular: 'Paling dicari', none: 'Tidak ada hasil untuk “{q}”', noneHint: 'Coba kata lain atau tanya kami langsung:',
    contact: 'Hubungi lewat Telegram', mine: 'Zodiakmu: {name}', mineSub: 'Dari tanggal lahir yang kamu simpan',
    popularList: ['Ramalan harian', 'Peta kelahiran', 'Kecocokan', 'Harga', 'Zodiak', 'Kursus'] },
  ru: { label: 'Поиск', placeholder: 'Поиск: ваш знак, цены, совместимость…', cancel: 'Отмена', recent: 'Недавние запросы',
    clear: 'Очистить', popular: 'Популярное', none: 'Ничего не найдено по запросу «{q}»', noneHint: 'Попробуйте другое слово или спросите нас напрямую:',
    contact: 'Написать в Telegram', mine: 'Ваш знак: {name}', mineSub: 'По сохранённой дате рождения',
    popularList: ['Гороскоп', 'Натальная карта', 'Совместимость', 'Цены', 'Знаки зодиака', 'Курс'] },
  zh: { label: '搜索', placeholder: '搜索：你的星座、价格、配对…', cancel: '取消', recent: '最近搜索',
    clear: '清除', popular: '热门搜索', none: '没有找到“{q}”的结果', noneHint: '换个词试试，或者直接问我们：',
    contact: '通过 Telegram 联系', mine: '你的星座：{name}', mineSub: '根据你保存的出生日期',
    popularList: ['每日运势', '出生星盘', '星座配对', '价格', '十二星座', '课程'] },
  ja: { label: '検索', placeholder: '検索：あなたの星座、料金、相性…', cancel: 'キャンセル', recent: '最近の検索',
    clear: 'クリア', popular: 'よく検索される言葉', none: '「{q}」に一致する結果はありません', noneHint: '別の言葉で試すか、直接お問い合わせください：',
    contact: 'Telegram で問い合わせ', mine: 'あなたの星座：{name}', mineSub: '保存した生年月日から',
    popularList: ['今日の運勢', 'ホロスコープ', '相性', '料金', '12星座', '講座'] },
  hi: { label: 'खोजें', placeholder: 'खोजें: आपकी राशि, दाम, अनुकूलता…', cancel: 'रद्द करें', recent: 'हाल की खोजें',
    clear: 'मिटाएँ', popular: 'सबसे ज़्यादा खोजे गए', none: '“{q}” के लिए कोई नतीजा नहीं मिला', noneHint: 'कोई दूसरा शब्द आज़माएँ या हमसे सीधे पूछें:',
    contact: 'Telegram पर संपर्क करें', mine: 'आपकी राशि: {name}', mineSub: 'आपकी सहेजी गई जन्म तिथि के अनुसार',
    popularList: ['आज का राशिफल', 'जन्म कुंडली', 'अनुकूलता', 'दाम', 'राशियाँ', 'कोर्स'] },
  ko: { label: '검색', placeholder: '검색: 내 별자리, 가격, 궁합…', cancel: '취소', recent: '최근 검색',
    clear: '지우기', popular: '인기', none: '“{q}” 검색 결과가 없습니다', noneHint: '다른 단어로 검색하거나 직접 문의하세요:',
    contact: '텔레그램 문의', mine: '내 별자리: {name}', mineSub: '저장한 생년월일 기준',
    popularList: ['오늘의 운세', '출생 차트', '궁합', '가격', '별자리', '강좌'] },
  pl: { label: 'Szukaj', placeholder: 'Szukaj: mój znak, ceny, dopasowanie…', cancel: 'Anuluj', recent: 'Ostatnie wyszukiwania',
    clear: 'Wyczyść', popular: 'Popularne', none: 'Brak wyników dla „{q}”', noneHint: 'Spróbuj innego słowa lub napisz do nas:',
    contact: 'Kontakt na Telegramie', mine: 'Mój znak: {name}', mineSub: 'Na podstawie zapisanej daty urodzenia',
    popularList: ['Horoskop na dziś', 'Horoskop urodzeniowy', 'Dopasowanie', 'Ceny', 'Znaki zodiaku', 'Kurs'] },
  vi: { label: 'Tìm kiếm', placeholder: 'Tìm: cung của tôi, giá, hợp đôi…', cancel: 'Hủy', recent: 'Tìm kiếm gần đây',
    clear: 'Xóa', popular: 'Phổ biến', none: 'Không có kết quả cho “{q}”', noneHint: 'Thử từ khác hoặc nhắn cho chúng tôi:',
    contact: 'Liên hệ qua Telegram', mine: 'Cung của tôi: {name}', mineSub: 'Theo ngày sinh đã lưu',
    popularList: ['Tử vi hôm nay', 'Bản đồ sao', 'Hợp đôi', 'Giá', 'Cung hoàng đạo', 'Khóa học'] },
};
const T = TEXTS[LANG] || TEXTS.en;
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ------------------------------------------------------------------ normalising and matching

// letters people use for the same sound; Iraqi spelling writes ق and گ as ك (كوكل، عكرب)
const LETTERS = { 'ى': 'ي', 'ة': 'ه', 'ق': 'ك', 'گ': 'ك', 'ک': 'ك', 'چ': 'ج', 'پ': 'ب', 'ڤ': 'ف', 'ژ': 'ز', 'ی': 'ي', 'ۀ': 'ه' };
export function norm(s) {
  return String(s || '').toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')          // accents, harakat, hamza marks, tatweel
    .normalize('NFC')                                                   // Japanese kana and other scripts back together
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .replace(/[ىةقگکچپڤژیۀ]/g, (c) => LETTERS[c])
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').trim();                      // \p{M}: Hindi vowel signs stay in the word
}

const AR = /[\u0600-\u06ff]/;
// the same word with or without "ال" and "my/your" endings (برجي، برجك) compares equal
function stem(w) {
  if (AR.test(w)) {
    w = w.replace(/^(وال|بال|فال|كال)(?=..)/, '').replace(/^لل(?=..)/, '').replace(/^ال(?=..)/, '');
    if (w.length >= 4) w = w.replace(/[يك]$/, '');
    return w;
  }
  return w.length > 4 ? w.replace(/(es|s)$/, '') : w;
}

const STOP = new Set(('في من عن على الى ال شنو شلون شو كيف ليش ما هو هي اريد ابي بدي ابغى شي عندكم عندك و او يا لو مع هل كم ' +
  'the a an of in on for my me i is to how what and with de la el los las le les des du en un una une mi mis mon ma mes y et que').split(' ').map((w) => stem(norm(w))));

// Chinese and Japanese have no spaces: a run of their letters is cut into overlapping pairs (狮子座 → 狮子 子座),
// so 狮子座爱情 finds the Leo love part and half a word still matches
const CJK = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/;
const RUNS = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]+|[^\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]+/g;
function seg(w) {
  if (!CJK.test(w)) return [w];
  const out = [];
  for (const run of w.match(RUNS)) {
    if (!CJK.test(run) || run.length < 2) { out.push(run); continue; }
    for (let i = 0; i < run.length - 1; i++) out.push(run.slice(i, i + 2));
  }
  return out;
}
const words = (s) => norm(s).split(' ').filter(Boolean).flatMap(seg).map(stem);

// Damerau–Levenshtein distance, stopping early once it is over the limit
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev2 = new Array(b.length + 1), prev = new Array(b.length + 1), cur = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    cur[0] = i;
    let rowMin = cur[0];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    for (let j = 0; j <= b.length; j++) { prev2[j] = prev[j]; prev[j] = cur[j]; }
  }
  return prev[b.length];
}

// how well one typed word q matches one indexed word t (0 … 1)
function wordScore(q, t) {
  if (q === t) return 1;
  if (t.startsWith(q)) return q.length >= 2 ? 0.72 + 0.25 * q.length / t.length : 0.25;
  if (q.length >= 4 && t.includes(q)) return 0.55;
  if (q.length < 3) return 0;
  const max = q.length >= 7 ? 2 : 1;
  const d = Math.min(distance(q, t, max), t.length > q.length ? distance(q, t.slice(0, q.length), max) : max + 1);
  if (d > max) return 0;
  if (q.length === 3) return d === 0 ? 0.6 : 0.3;
  return d === 1 ? 0.62 : 0.5;
}

// keys of the Arabic keyboard on an English layout, for words typed with the wrong keyboard
const KEYS = { q: 'ض', w: 'ص', e: 'ث', r: 'ق', t: 'ف', y: 'غ', u: 'ع', i: 'ه', o: 'خ', p: 'ح', '[': 'ج', ']': 'د',
  a: 'ش', s: 'س', d: 'ي', f: 'ب', g: 'ل', h: 'ا', j: 'ت', k: 'ن', l: 'م', ';': 'ك', "'": 'ط',
  z: 'ئ', x: 'ء', c: 'ؤ', v: 'ر', b: 'لا', n: 'ى', m: 'ة', ',': 'و', '.': 'ز', '/': 'ظ', '`': 'ذ' };
const BACK = Object.fromEntries(Object.entries(KEYS).filter(([, v]) => v.length === 1).map(([k, v]) => [v, k]));
const swapKeys = (s) => AR.test(s)
  ? [...s].map((c) => BACK[c] ?? c).join('')
  : [...s.toLowerCase()].map((c) => KEYS[c] ?? c).join('');

// ------------------------------------------------------------------ the index

let index = null;
let loading = null;
export function load() {
  if (!loading) {
    loading = fetch(`${up}chart/data/search/${LANG}.json`).then((r) => r.json()).then((d) => {
      index = d.e.map((e) => {
        const title = words(e.t);
        const rest = words(`${e.s} ${e.k}`);
        return { ...e, title, rest, need: e.n ? words(e.n) : null, nt: norm(e.t) };
      });
      return index;
    }).catch((err) => { loading = null; throw err; });
  }
  return loading;
}

// words that only say "zodiac" (rising sign, برج الطالع): they help when they match but never exclude
const SOFT = new Set(['برج', 'sign', 'signo', 'signe', 'zodiac', 'zodiaco', 'zodiaque', 'astrology', 'فلكي', 'فلك',
  'segno', 'zodiak', 'знак', 'зодиак', 'राशि'].map((w) => stem(norm(w))));

function scoreEntry(e, qs, phrase) {
  let sum = 0, missed = 0, counted = 0, needHit = !e.need;
  for (const q of qs) {
    let best = 0;
    for (const t of e.title) best = Math.max(best, wordScore(q, t) * 1.15);
    if (best < 1.1) for (const t of e.rest) best = Math.max(best, wordScore(q, t));
    if (e.need) {
      for (const t of e.need) {
        const s = wordScore(q, t);
        if (s >= 0.7) needHit = true;
        best = Math.max(best, s);
      }
    }
    if (best < 0.3 && SOFT.has(q) && qs.length > 1) continue;
    if (best < 0.3) missed++;
    sum += best;
    counted++;
  }
  if (!needHit || !counted) return 0;
  // every word should find something; one stray word is forgiven when the rest match well
  if (missed > (qs.length >= 3 ? 1 : 0)) return 0;
  let score = (sum / counted) * 10 - missed * 2;
  if (phrase && e.nt.startsWith(phrase)) score += 3;
  else if (phrase && phrase.length >= 3 && e.nt.includes(phrase)) score += 1.5;
  return score + (e.w || 1) * 0.8;
}

function rank(query) {
  const all = words(query);
  let qs = all.filter((w) => !STOP.has(w));
  if (!qs.length) qs = all;
  if (!qs.length) return [];
  const phrase = norm(query);
  const out = [];
  for (const e of index) {
    const s = scoreEntry(e, qs, phrase);
    if (s >= 6) out.push([s, e]);
  }
  out.sort((a, b) => b[0] - a[0]);
  return out;
}

// the visitor's own sun sign, from the birth date saved by the daily, chart or compatibility page
const STARTS = [[1, 20, 'aquarius'], [2, 19, 'pisces'], [3, 21, 'aries'], [4, 20, 'taurus'], [5, 21, 'gemini'], [6, 21, 'cancer'],
  [7, 23, 'leo'], [8, 23, 'virgo'], [9, 23, 'libra'], [10, 23, 'scorpio'], [11, 22, 'sagittarius'], [12, 22, 'capricorn']];
function mySign() {
  try {
    const me = JSON.parse(localStorage.getItem('emy-me'));
    if (!me || !me.mo || !me.d) return null;
    let id = 'capricorn';
    for (const [m, d, sid] of STARTS) if (me.mo > m || (me.mo === m && me.d >= d)) id = sid;
    return id;
  } catch { return null; }
}
const MINE = new Set(['برج', 'برجي', 'برجك', 'حظي', 'sign', 'signo', 'signe', 'zodiac', 'segno', 'zodiak', 'zodiakku', 'знак', 'राशि'].map((w) => stem(norm(w))));

export function search(query) {
  if (!index) return [];
  let res = rank(query);
  // typed with the wrong keyboard? try the other layout and keep whichever understands it better
  const swapped = swapKeys(query);
  if (swapped !== query && (!res.length || res[0][0] < 9)) {
    const alt = rank(swapped);
    if (alt.length && (!res.length || alt[0][0] > res[0][0] + 1)) res = alt;
  }
  let list = res.map(([, e]) => e);
  // "my sign" (برجي، برجي بالحب): answer with the visitor's own sign when we know their birth date
  const qs = words(query);
  const sid = qs.some((w) => MINE.has(w)) ? mySign() : null;
  const sign = sid && index.find((e) => e.i === 'sign:' + sid);
  if (sign) {
    const rest = norm(query).split(' ').filter((w) => !MINE.has(stem(w))).join(' ');
    if (rest) {                                     // "my sign + love": that part of their own sign page
      const own = rank(`${sign.k.split(' ')[0]} ${rest}`).map(([, e]) => e).filter((e) => e.i === sign.i);
      list = [...own, ...list];
    } else {
      list.unshift({ ...sign, t: T.mine.replace('{name}', sign.t), s: T.mineSub, mine: true });
    }
  }
  const seen = new Set();
  return list.filter((e) => (seen.has(e.u + e.t) ? false : seen.add(e.u + e.t))).slice(0, 8);
}

// ------------------------------------------------------------------ the search screen

const ICONS = {
  moon: '<path d="M19.5 14.6A7.8 7.8 0 1 1 9.4 4.5a6.2 6.2 0 0 0 10.1 10.1Z"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
  rings: '<circle cx="9" cy="12" r="5.6"/><circle cx="15" cy="12" r="5.6"/>',
  tag: '<path d="M3.5 12.2V4.6a1.1 1.1 0 0 1 1.1-1.1h7.6l8.3 8.3a1.1 1.1 0 0 1 0 1.6l-7 7a1.1 1.1 0 0 1-1.6 0Z"/><circle cx="8" cy="8" r="1.6"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5Z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  book: '<path d="M12 6C9 3.5 5 3.5 3 4.5v14c2-1 6-1 9 1.5 3-2.5 7-2.5 9-1.5v-14c-2-1-6-1-9 1.5ZM12 6v14"/>',
  star: '<path d="m12 3 2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6-4.5-4 6-.6Z"/>',
  user: '<circle cx="12" cy="8.2" r="3.9"/><path d="M4.6 20.2c1.3-3.6 4.2-5.5 7.4-5.5s6.1 1.9 7.4 5.5"/>',
  send: '<path d="M21 4 3 11l6.5 2.5L12 20l3-5.5L21 4ZM9.5 13.5 21 4"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4Z"/>',
  faq: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.8v.2"/>',
};
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
function iconOf(e) {
  if (e.i && e.i.startsWith('sign:')) return `<img alt="" src="${up}signs/${e.i.slice(5)}.webp" width="34" height="34" loading="lazy">`;
  return svg(ICONS[e.i] || ICONS.star);
}

let box, input, body;

function recents() { try { return JSON.parse(localStorage.getItem(RECENT)) || []; } catch { return []; } }
function remember(q) {
  q = q.trim();
  if (q.length < 2) return;
  const list = [q, ...recents().filter((x) => norm(x) !== norm(q))].slice(0, 8);
  try { localStorage.setItem(RECENT, JSON.stringify(list)); } catch { /* private mode */ }
}

function chips(list, cls) {
  return `<div class="srch-chips">${list.map((q) => `<button type="button" class="srch-chip ${cls}" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>`;
}

function render() {
  const q = input.value;
  if (!norm(q)) {
    const r = recents();
    body.innerHTML = (r.length ? `<div class="srch-head"><span>${esc(T.recent)}</span><button type="button" class="srch-clear">${esc(T.clear)}</button></div>${chips(r, 'recent')}` : '') +
      `<div class="srch-head"><span>${esc(T.popular)}</span></div>${chips(T.popularList, 'pop')}`;
    return;
  }
  if (!index) { load().then(render).catch(() => {}); return; }
  const list = search(q);
  if (!list.length) {
    body.innerHTML = `<p class="srch-none">${esc(T.none.replace('{q}', q.trim()))}</p><p class="srch-hint">${esc(T.noneHint)}</p>` +
      `<a class="srch-item" href="https://t.me/iplan4" target="_blank" rel="noopener noreferrer"><span class="srch-ic">${svg(ICONS.send)}</span><span><b>${esc(T.contact)}</b><small dir="ltr">@iplan4</small></span></a>` +
      `<div class="srch-head"><span>${esc(T.popular)}</span></div>${chips(T.popularList, 'pop')}`;
    return;
  }
  body.innerHTML = list.map((e, i) => {
    const ext = /^https?:/.test(e.u);
    return `<a class="srch-item${i === 0 ? ' first' : ''}${e.mine ? ' mine' : ''}" href="${esc(e.u)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>` +
      `<span class="srch-ic">${iconOf(e)}</span><span><b>${esc(e.t)}</b>${e.s ? `<small>${esc(e.s)}</small>` : ''}</span></a>`;
  }).join('');
}

function build() {
  box = document.createElement('div');
  box.className = 'srch';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', T.label);
  box.innerHTML = `<div class="srch-panel"><div class="srch-bar"><span class="srch-glass">${svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>')}</span>` +
    `<input type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T.label)}" placeholder="${esc(T.placeholder)}">` +
    `<button type="button" class="srch-cancel">${esc(T.cancel)}</button></div><div class="srch-body" role="listbox"></div></div>`;
  document.body.appendChild(box);
  input = box.querySelector('input');
  body = box.querySelector('.srch-body');
  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = body.querySelector('.srch-item');
      if (first) { e.preventDefault(); remember(input.value); first.click(); }
    }
  });
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('.srch-cancel')) { close(); return; }
    const chip = e.target.closest('.srch-chip');
    if (chip) { input.value = chip.dataset.q; render(); input.focus(); return; }
    if (e.target.closest('.srch-clear')) { try { localStorage.removeItem(RECENT); } catch { /* ignore */ } render(); return; }
    const item = e.target.closest('.srch-item');
    if (item) {
      remember(input.value);
      const href = item.getAttribute('href');
      if (href === '#acct') {                       // the account: the phone tab, or the header button on computers
        e.preventDefault();
        close();
        (document.querySelector('.tab[data-group="account"]')?.offsetParent ? document.querySelector('.tab[data-group="account"]')
          : document.querySelector('.acct-btn'))?.click();
        return;
      }
      if (href.startsWith('./#') && /(^|\/)(index\.html)?$/.test(location.pathname)) close();   // same page: just scroll there
    }
  });
}

export function open(q = '') {
  if (!box) build();
  load().then(render).catch(() => {});
  box.hidden = false;
  document.documentElement.classList.add('srch-open');
  input.value = q;
  render();
  input.focus();
}

function close() {
  if (!box || box.hidden) return;
  box.hidden = true;
  document.documentElement.classList.remove('srch-open');
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.search-btn');
  if (btn) { e.preventDefault(); open(); }
});
// fetch the index as soon as the visitor reaches for the magnifier
document.addEventListener('pointerdown', (e) => { if (e.target.closest('.search-btn')) load().catch(() => {}); }, { passive: true });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') close();
  if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName || '') && !document.activeElement?.isContentEditable) {
    e.preventDefault();
    open();
  }
});
for (const b of document.querySelectorAll('.search-btn')) b.setAttribute('aria-label', T.label);
