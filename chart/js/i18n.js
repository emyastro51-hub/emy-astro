// Every visible word of the chart page, in Arabic and English.

export const SIGNS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
  'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];

export const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

const AR_ORDINAL = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع',
  'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر'];

const T = {
  ar: {
    dir: 'rtl', locale: 'ar-IQ-u-nu-latn', other: 'English',
    title: 'خريطتك الفلكية', titleTag: 'خريطتك الفلكية المجانية | المحللة ايـمـي',
    intro: 'احسب خريطتك الميلادية بدقة عالية، بنفس طريقة المواقع العالمية.',
    name: 'الاسم', namePh: 'اختياري',
    date: 'تاريخ الولادة', day: 'اليوم', month: 'الشهر', year: 'السنة',
    time: 'ساعة الولادة', hour: 'الساعة', minute: 'الدقيقة',
    unknownTime: 'ما أعرف ساعة الولادة',
    place: 'مكان الولادة', placePh: 'اكتب اسم المدينة، مثلاً: بغداد',
    noCity: 'ما لقينا مدينة بهذا الاسم. جرّب تكتبها بطريقة ثانية أو بالإنكليزي.',
    searching: 'جاري البحث…',
    pickCity: 'اختر مدينة الولادة من القائمة',
    tz: 'فرق التوقيت', tzAuto: 'تلقائي', edit: 'تعديل', manual: 'إدخال يدوي',
    lat: 'خط العرض', lon: 'خط الطول', offset: 'فرق التوقيت عن غرينتش (ساعات)',
    north: 'شمال', south: 'جنوب', east: 'شرق', west: 'غرب',
    draw: 'ارسم الخريطة', loading: 'جاري تجهيز الحسابات…',
    selectHint: 'اضغط على أي كوكب حتى تشوف موقعه',
    houseSystem: 'نظام البيوت',
    save: 'حفظ', saved: 'انحفظت الخريطة', share: 'مشاركة', linkCopied: 'انسخ الرابط',
    download: 'تنزيل صورة', newChart: 'خريطة جديدة', myCharts: 'خرائطي المحفوظة',
    noSaved: 'ما عندك خرائط محفوظة بعد.', del: 'حذف', open: 'فتح',
    tCusps: 'الأبراج على البيوت', tSigns: 'الكواكب في الأبراج',
    tHouses: 'الكواكب في البيوت', tAspects: 'الاتصالات',
    house: 'البيت', cusp: 'بداية البيت', sign: 'البرج', position: 'الموقع', planet: 'الكوكب',
    aspect: 'الاتصال', orb: 'الأورب', applying: 'تطبيقي', separating: 'انفصالي',
    aspectList: 'عرض كل الاتصالات كقائمة',
    retro: 'متراجع', noHouses: 'بدون ساعة الولادة ما نكدر نحسب الطالع والبيوت، والقمر ممكن يكون بفرق كم درجة.',
    polar: 'نظام البيوت هذا ما يشتغل قرب القطبين، فاستخدمنا بورفيري.',
    errEngine: 'صار خطأ بتحميل الحسابات. حدّث الصفحة وجرّب مرة ثانية.',
    errDate: 'تأكد من التاريخ: لازم يكون بين سنة 1800 و2399.',
    credits: 'الحسابات بواسطة Swiss Ephemeris من Astrodienst (رخصة AGPL)، وبيانات المدن من GeoNames.',
    source: 'الكود المصدري للموقع',
    book: 'تريد تحليل خريطتك بالتفصيل؟ احجز عبر تلغرام',
    utc: 'GMT', ut: 'بتوقيت غرينتش',
    houseName: (n) => `البيت ${AR_ORDINAL[n]}`,
    inHouse: (n) => `في البيت ${AR_ORDINAL[n]}`,
  },
  en: {
    dir: 'ltr', locale: 'en-US', other: 'عربي',
    title: 'Your Birth Chart', titleTag: 'Free Birth Chart Calculator | Emy Astro',
    intro: 'Calculate your natal chart with high precision, the same way the big astrology sites do.',
    name: 'Name', namePh: 'Optional',
    date: 'Date of birth', day: 'Day', month: 'Month', year: 'Year',
    time: 'Time of birth', hour: 'Hour', minute: 'Minute',
    unknownTime: "I don't know my birth time",
    place: 'Place of birth', placePh: 'Type a city, e.g. London',
    noCity: 'No city found with this name. Try another spelling.',
    searching: 'Searching…',
    pickCity: 'Choose your birth city from the list',
    tz: 'Time zone', tzAuto: 'automatic', edit: 'Edit', manual: 'Enter manually',
    lat: 'Latitude', lon: 'Longitude', offset: 'Offset from UTC (hours)',
    north: 'N', south: 'S', east: 'E', west: 'W',
    draw: 'Draw the chart', loading: 'Preparing the calculations…',
    selectHint: 'Select an object to display more information',
    houseSystem: 'House system',
    save: 'Save', saved: 'Chart saved', share: 'Share', linkCopied: 'Link copied',
    download: 'Download image', newChart: 'New chart', myCharts: 'My saved charts',
    noSaved: 'No saved charts yet.', del: 'Delete', open: 'Open',
    tCusps: 'Signs on the house cusps', tSigns: 'Planets in signs',
    tHouses: 'Planets in houses', tAspects: 'Aspects',
    house: 'House', cusp: 'Cusp', sign: 'Sign', position: 'Position', planet: 'Planet',
    aspect: 'Aspect', orb: 'Orb', applying: 'applying', separating: 'separating',
    aspectList: 'Show all aspects as a list',
    retro: 'retrograde', noHouses: 'Without the birth time the Ascendant and houses cannot be calculated, and the Moon may be off by a few degrees.',
    polar: 'This house system does not work near the poles, so Porphyry was used.',
    errEngine: 'The calculations failed to load. Refresh the page and try again.',
    errDate: 'Check the date: it must be between 1800 and 2399.',
    credits: 'Calculations by the Swiss Ephemeris from Astrodienst (AGPL licence); city data from GeoNames.',
    source: 'Source code of this site',
    book: 'Want a detailed reading of your chart? Book on Telegram',
    utc: 'UTC', ut: 'UT',
    houseName: (n) => `House ${ROMAN[n]}`,
    inHouse: (n) => `in House ${ROMAN[n]}`,
  },
};

const NAMES = {
  ar: {
    sun: 'الشمس', moon: 'القمر', mercury: 'عطارد', venus: 'الزهرة', mars: 'المريخ',
    jupiter: 'المشتري', saturn: 'زحل', uranus: 'أورانوس', neptune: 'نبتون', pluto: 'بلوتو',
    chiron: 'كايرون', ceres: 'سيريس', pallas: 'بالاس', juno: 'جونو', vesta: 'فيستا',
    lilith: 'ليليث', node: 'العقدة الشمالية', fortune: 'سهم السعادة', vertex: 'الفيرتكس',
    eastpoint: 'نقطة الشرق', asc: 'الطالع', mc: 'وسط السماء',
    aries: 'الحمل', taurus: 'الثور', gemini: 'الجوزاء', cancer: 'السرطان', leo: 'الأسد',
    virgo: 'العذراء', libra: 'الميزان', scorpio: 'العقرب', sagittarius: 'القوس',
    capricorn: 'الجدي', aquarius: 'الدلو', pisces: 'الحوت',
    conjunction: 'اقتران', opposition: 'تقابل', trine: 'تثليث', square: 'تربيع',
    sextile: 'تسديس', quincunx: 'كوينكونكس', semisextile: 'نصف تسديس',
    semisquare: 'نصف تربيع', sesquiquadrate: 'تربيع ونصف',
  },
  en: {
    sun: 'Sun', moon: 'Moon', mercury: 'Mercury', venus: 'Venus', mars: 'Mars',
    jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uranus', neptune: 'Neptune', pluto: 'Pluto',
    chiron: 'Chiron', ceres: 'Ceres', pallas: 'Pallas', juno: 'Juno', vesta: 'Vesta',
    lilith: 'Lilith', node: 'North Node', fortune: 'Part of Fortune', vertex: 'Vertex',
    eastpoint: 'East Point', asc: 'Ascendant', mc: 'Midheaven',
    aries: 'Aries', taurus: 'Taurus', gemini: 'Gemini', cancer: 'Cancer', leo: 'Leo',
    virgo: 'Virgo', libra: 'Libra', scorpio: 'Scorpio', sagittarius: 'Sagittarius',
    capricorn: 'Capricorn', aquarius: 'Aquarius', pisces: 'Pisces',
    conjunction: 'Conjunction', opposition: 'Opposition', trine: 'Trine', square: 'Square',
    sextile: 'Sextile', quincunx: 'Quincunx', semisextile: 'Semi-sextile',
    semisquare: 'Semi-square', sesquiquadrate: 'Sesquiquadrate',
  },
};

let lang = 'ar';
try {
  const saved = localStorage.getItem('emy-chart-lang');
  if (saved === 'ar' || saved === 'en') lang = saved;
} catch { /* storage blocked: keep Arabic */ }

export const getLang = () => lang;
export function setLang(l) {
  lang = l;
  try { localStorage.setItem('emy-chart-lang', l); } catch { /* ignore */ }
}
export const t = (key) => T[lang][key];
export const nameOf = (key) => NAMES[lang][key] || key;
