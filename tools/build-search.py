#!/usr/bin/env python3
"""Site search index: chart/data/search/<lang>.json, read by chart/js/search.js.

    python3 tools/build-i18n.py      (builds this too, after the other pages)

Every entry is something a visitor can land on: a page, a part of a page, a priced service from the
catalog, a question from a page's FAQ, a zodiac sign or one part of a sign page. Each entry carries the
words people type for it (synonyms, dialect spellings, other languages) so search.js can match intent,
half-typed words and spelling mistakes. Fields: t title, s subtitle, u link (relative to the language
folder), k keywords, n words of which one must also match (sign parts),
w weight (how often it is what people want), i icon.
"""
import json
import os
import re
import subprocess

IDS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
       'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces']

# sign names as people type them, in every language (Arabic with and without "ال", dialect forms)
SIGN_WORDS = {
    'aries': 'الحمل حمل برج الحمل aries bélier belier tela áries aries widder koç koc ariete овен 白羊 白羊座 おひつじ座 おひつじ 牡羊座 मेष',
    'taurus': 'الثور ثور برج الثور taurus tauro taureau touro stier boğa boga toro телец 金牛 金牛座 おうし座 おうし 牡牛座 वृषभ वृष',
    'gemini': 'الجوزاء جوزاء الجوزا برج الجوزاء التوأم gemini géminis geminis gémeaux gemeaux gêmeos gemeos zwillinge ikizler gemelli близнецы 双子 双子座 ふたご座 ふたご मिथुन',
    'cancer': 'السرطان سرطان برج السرطان cancer cáncer câncer cancer krebs yengeç yengec cancro рак 巨蟹 巨蟹座 かに座 かに 蟹座 कर्क',
    'leo': 'الأسد اسد الاسد برج الاسد leo lion leão leao löwe lowe loewe aslan leone лев 狮子 狮子座 しし座 しし 獅子座 सिंह',
    'virgo': 'العذراء عذراء العذرا برج العذراء virgo vierge virgem jungfrau başak basak vergine дева 处女 处女座 おとめ座 おとめ 乙女座 कन्या',
    'libra': 'الميزان ميزان برج الميزان libra balance libra waage terazi bilancia весы 天秤 天秤座 てんびん座 てんびん तुला',
    'scorpio': 'العقرب عقرب عكرب برج العقرب scorpio scorpion escorpio escorpião escorpiao skorpion akrep scorpione скорпион 天蝎 天蝎座 さそり座 さそり 蠍座 वृश्चिक',
    'sagittarius': 'القوس قوس الرامي برج القوس sagittarius sagitario sagittaire sagitário sagitario schütze schutze yay sagittario sagitarius стрелец 射手 射手座 いて座 いて धनु',
    'capricorn': 'الجدي جدي برج الجدي capricorn capricornio capricorne capricórnio capricornio steinbock oğlak oglak capricorno kaprikornus козерог 摩羯 摩羯座 魔羯座 やぎ座 やぎ 山羊座 मकर',
    'aquarius': 'الدلو دلو برج الدلو aquarius acuario verseau aquário aquario wassermann kova acquario водолей 水瓶 水瓶座 みずがめ座 みずがめ कुंभ कुम्भ',
    'pisces': 'الحوت حوت برج الحوت pisces piscis poissons peixes fische balık balik pesci рыбы 双鱼 双鱼座 うお座 うお 魚座 मीन',
}

# parts of a sign page and the words that ask for them
SIGN_PARTS = {
    'love': {'ar': 'حب الحب عاطفة عاطفي علاقة علاقات زواج الزواج شريك رومانسية غرام حبيب ارتباط',
             'en': 'love relationship relationships marriage partner romance dating',
             'es': 'amor pareja relación relaciones matrimonio romance',
             'fr': 'amour couple relation relations mariage romance',
               'pt': 'amor casal relacionamento relacionamentos casamento parceiro romance', 'de': 'liebe beziehung beziehungen ehe partner romantik', 'tr': 'aşk ask ilişki iliski ilişkiler evlilik partner romantizm sevgili', 'it': 'amore coppia relazione relazioni matrimonio partner romanticismo', 'id': 'cinta asmara hubungan pasangan pernikahan jodoh romantis', 'ru': 'любовь отношения брак партнёр партнер романтика', 'zh': '爱情 恋爱 感情 婚姻 伴侣', 'ja': '恋愛 愛情 結婚 パートナー 恋', 'hi': 'प्यार प्रेम रिश्ता रिश्ते शादी विवाह साथी'},
    'work': {'ar': 'شغل الشغل عمل العمل مهنة مهن وظيفة وظايف فلوس مال دراسة تخصص نجاح',
             'en': 'work career job jobs money profession success',
             'es': 'trabajo carrera empleo profesión dinero',
             'fr': 'travail carrière métier métiers argent emploi',
               'pt': 'trabalho carreira emprego profissão profissões dinheiro', 'de': 'arbeit beruf berufe karriere job geld', 'tr': 'iş is kariyer meslek meslekler para', 'it': 'lavoro carriera professione professioni soldi denaro successo', 'id': 'kerja pekerjaan karier karir profesi uang sukses', 'ru': 'работа карьера профессия профессии деньги успех', 'zh': '工作 事业 职业 金钱 财运', 'ja': '仕事 キャリア 職業 お金 金運', 'hi': 'काम करियर नौकरी पेशा पैसा सफलता'},
    'health': {'ar': 'صحة الصحة مرض امراض جسم', 'en': 'health body', 'es': 'salud cuerpo', 'fr': 'santé corps',
               'pt': 'saúde saude corpo', 'de': 'gesundheit körper', 'tr': 'sağlık saglik beden', 'it': 'salute corpo', 'id': 'kesehatan tubuh', 'ru': 'здоровье тело', 'zh': '健康 身体', 'ja': '健康 体', 'hi': 'सेहत स्वास्थ्य शरीर'},
    'appearance': {'ar': 'شكل الشكل مظهر المظهر ملابس ستايل جمال الوان لون', 'en': 'look looks appearance style colour color',
                   'es': 'aspecto físico estilo color', 'fr': 'apparence physique style couleur',
               'pt': 'aparência físico estilo cor', 'de': 'aussehen stil farbe', 'tr': 'görünüş görünüm stil renk', 'it': 'aspetto stile colore colori', 'id': 'penampilan gaya warna', 'ru': 'внешность стиль цвет', 'zh': '外表 外貌 风格 颜色', 'ja': '外見 見た目 スタイル 色', 'hi': 'रूप दिखावट स्टाइल रंग'},
    'hobbies': {'ar': 'هوايات هواية رياضة', 'en': 'hobbies hobby sport', 'es': 'aficiones hobby deporte', 'fr': 'loisirs sport',
               'pt': 'hobbies passatempos esporte', 'de': 'hobbys freizeit sport', 'tr': 'hobiler hobi spor', 'it': 'hobby passatempi sport', 'id': 'hobi olahraga', 'ru': 'хобби увлечения спорт', 'zh': '爱好 兴趣 运动', 'ja': '趣味 スポーツ', 'hi': 'शौक़ शौक खेल'},
    'food': {'ar': 'اكل الاكل طعام اكلات مطبخ', 'en': 'food eat diet', 'es': 'comida alimentación', 'fr': 'alimentation nourriture cuisine',
               'pt': 'comida alimentação', 'de': 'essen ernährung', 'tr': 'yemek beslenme', 'it': 'cibo cucina alimentazione', 'id': 'makanan makan', 'ru': 'еда питание кухня', 'zh': '饮食 食物 美食', 'ja': '食べ物 食事 料理', 'hi': 'खाना भोजन आहार'},
    'personality': {'ar': 'شخصية الشخصية صفات طباع طبع', 'en': 'personality traits character', 'es': 'personalidad carácter rasgos',
                    'fr': 'personnalité caractère traits',
               'pt': 'personalidade caráter traços', 'de': 'persönlichkeit charakter eigenschaften', 'tr': 'kişilik kisilik karakter özellikler', 'it': 'personalità carattere tratti', 'id': 'kepribadian sifat karakter', 'ru': 'характер личность черты', 'zh': '性格 个性 特点', 'ja': '性格 特徴', 'hi': 'व्यक्तित्व स्वभाव गुण'},
    'traits': {'ar': 'ايجابيات سلبيات عيوب مميزات حسنات', 'en': 'strengths weaknesses flaws', 'es': 'fortalezas defectos',
               'fr': 'qualités défauts',
               'pt': 'qualidades defeitos', 'de': 'stärken schwächen', 'tr': 'güçlü zayıf yönler', 'it': 'pregi difetti', 'id': 'kelebihan kekurangan', 'ru': 'достоинства недостатки сильные слабые', 'zh': '优点 缺点', 'ja': '長所 短所', 'hi': 'खूबियाँ कमियाँ'},
    'nature': {'ar': 'عنصر العنصر كوكب حاكم ناري ترابي هوائي مائي', 'en': 'element ruler planet ruling', 'es': 'elemento regente planeta',
               'fr': 'élément maître planète',
               'pt': 'elemento regente planeta', 'de': 'element herrscher planet', 'tr': 'element yönetici gezegen', 'it': 'elemento pianeta governatore', 'id': 'elemen planet penguasa', 'ru': 'стихия управитель планета', 'zh': '元素 守护星 行星', 'ja': 'エレメント 支配星 守護星 惑星', 'hi': 'तत्व स्वामी ग्रह'},
}
PART_TITLE = {'personality': 'personality', 'traits': 'keywords', 'love': 'love', 'work': 'work', 'nature': 'nature',
              'appearance': 'appearance', 'health': 'health', 'hobbies': 'hobbies', 'food': 'food'}

# pages and features: (key, link, weight, icon); titles and words per language below
PAGES = [
    ('daily', 'daily.html', 3, 'moon'), ('today', 'today.html', 2, 'moon'), ('chart', 'chart.html', 3, 'wheel'),
    ('tarot', 'tarot.html', 2, 'star'), ('numerology', 'numerology.html', 2, 'star'),
    ('compat', 'compat.html', 3, 'rings'), ('prices', './#prices', 3, 'tag'), ('course', 'course.html', 2, 'cap'),
    ('book', './#book', 2, 'book'), ('booking', 'booking.html', 2, 'tag'), ('charts', 'charts.html', 1, 'wheel'),
    ('reviews', './#reviews', 1, 'star'), ('signs', 'signs.html', 2, 'star'), ('account', 'account.html', 1, 'user'),
    ('privacy', 'privacy.html', 1, 'user'), ('contact', 'https://t.me/iplan4', 2, 'send'), ('home', './', 1, 'home'),
]
TEXT = {
    'ar': {
        'tarot': ('قراءة التاروت', 'ورقة اليوم ونعم أو لا وثلاث أوراق', 'تاروت التاروت تارو ورق التاروت ورقة اليوم بطاقة سحب ورقة نعم او لا نعم أو لا فتح الورق قراءة الورق الماضي الحاضر المستقبل tarot'),
        'numerology': ('رقم مسار الحياة', 'احسب رقمك في علم الأرقام ومعناه', 'رقم مسار الحياة رقمي رقم الحياة علم الارقام علم الأرقام الأرقام ارقام رقم الحظ رقم ميلادي حساب الرقم numerology life path'),
        'daily': ('برجك اليوم', 'توقعاتك اليومية محسوبة على خريطتك',
                  'توقعات توقعاتي اليوم ابراج اليوم برج اليوم حظك حظ برجي برجك يومي باجر غدا توقعات برجي اليومية horoscope daily'),
        'today': ('خريطة اليوم', 'القمر والكواكب المتراجعة وأحداث السماء اليوم',
                  'سماء اليوم القمر طور القمر البدر المحاق الهلال قمر جديد تراجع تراجعي متراجع رجوع عطارد الزهرة المريخ زحل الكواكب اتصالات عبور خسوف كسوف'),
        'chart': ('استخرج خريطتك', 'الخريطة الفلكية الميلادية مع القراءة',
                  'خريطة الخريطة خريطتي الخريطة الفلكية الخريطة الميلادية الميلادية فلكية ميلاد مولد ولادة طالع الطالع طالعي الصاعد البيوت بيت الكواكب استخراج حساب احسب الشمس القمر chart natal birth'),
        'compat': ('احسب التوافق بين شخصين', 'نسبة التوافق في الحب والتفاهم والاستقرار',
                   'التوافق توافق تطابق تناسب الحب حب زواج الزواج شريك حبيب حبيبي خطيب خطيبي نسبة علاقة ابراج متوافقة شخصين compatibility match'),
        'prices': ('الأسعار والباقات', 'كل خدمات التحليل الفلكي وأسعارها',
                   'الأسعار الاسعار سعر بكم كم تحليل قراءة قراءات باقات باقة خدمات خدمة عروض عرض خصم دولار دينار price prices'),
        'course': ('دورة تعليم الخرائط الفلكية', 'تعلّم تحليل الخريطة الميلادية',
                   'دورة الدورة كورس الكورس تعلم تعليم دروس دراسة الفلك علم الفلك تدريب course'),
        'book': ('الكتاب', 'دليلك لتحليل الخرائط الفلكية', 'كتاب الكتاب دليل دليلك الدليل الشامل pdf book'),
        'booking': ('دليل الحجز والدفع', 'طريقة الحجز ومعلومات الدفع',
                    'حجز احجز الحجز دفع الدفع طريقة الدفع زين كاش ماستر كارد فيزا تحويل كيف احجز اشتراك'),
        'charts': ('فوائد الخرائط', 'أنواع الخرائط الفلكية وفائدة كل وحدة', 'فوائد فائدة لماذا ليش انواع الخرائط خرائط'),
        'reviews': ('آراء الزبائن', 'تجارب الزبائن مع القراءات', 'آراء اراء رأي تقييم تقييمات تجارب زبائن reviews'),
        'signs': ('الأبراج', 'صفات الأبراج الـ12 وتحليلها', 'الابراج ابراج صفات الابراج تحليل الابراج برج 12 zodiac signs'),
        'account': ('حسابي', 'تسجيل الدخول واللغة', 'حسابي حساب تسجيل الدخول دخول تسجيل كوكل جوجل google خروج اللغة لغة انكليزي english'),
        'privacy': ('سياسة الخصوصية', 'ما يحفظه الموقع وكيف تحذفه', 'الخصوصية خصوصية سياسة بياناتي معلوماتي حذف privacy'),
        'contact': ('تواصل عبر تلغرام', '@iplan4', 'تواصل تلغرام تليجرام تلكرام تلي رقم ايميل دعم مساعدة سؤال استفسار telegram'),
        'home': ('الصفحة الرئيسية', 'المحللة ايمي', 'الرئيسية الصفحة الرئيسية البداية home'),
        'faq': 'سؤال', 'price': 'السعر', 'sign': 'برج {name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
    'en': {
        'tarot': ('Tarot reading', 'Card of the day, yes or no and three cards', 'tarot reading card cards card of the day yes or no daily tarot draw spread past present future meanings'),
        'numerology': ('Life path number', 'Your numerology number and its meaning', 'life path number numerology number calculator lucky number destiny master number 11 22 33'),
        'daily': ('Daily horoscope', 'Your daily forecast from your own chart',
                  'horoscope horoscopes today daily my sign forecast forecasts tomorrow luck astrology'),
        'today': ("Today's sky", 'The Moon, retrogrades and what the planets do today',
                  'sky today moon phase full new moon retrograde retrogrades mercury venus mars saturn planets aspects transits eclipse'),
        'chart': ('Birth chart calculator', 'Your natal chart with a free reading',
                  'chart birth natal calculator calculate ascendant rising houses planets sun moon horoscope'),
        'compat': ('Compatibility of two people', 'Your match score in love, understanding and stability',
                   'compatibility match love marriage partner couple relationship synastry two people'),
        'prices': ('Prices and packages', 'All astrology readings and their prices',
                   'price prices cost how much reading readings package packages services offer discount dollar'),
        'course': ('Astrology course', 'Learn to read the birth chart', 'course class learn learning lessons study astrology training'),
        'book': ('The book', 'Your guide to reading astrology charts', 'book guide pdf ebook'),
        'booking': ('How to book and pay', 'Booking steps and payment details', 'book booking pay payment card transfer how order'),
        'charts': ('Why read your chart', 'Types of charts and what each one shows', 'benefits why types charts'),
        'reviews': ('Client reviews', 'What clients say about their readings', 'reviews review testimonials feedback clients'),
        'signs': ('Zodiac signs', 'The traits of all 12 signs', 'zodiac signs sign traits star signs 12'),
        'account': ('My account', 'Sign in and language', 'account sign in login google logout language'),
        'privacy': ('Privacy policy', 'What the site keeps and how to delete it', 'privacy policy data delete'),
        'contact': ('Contact on Telegram', '@iplan4', 'contact telegram message help support question email'),
        'home': ('Home', 'Emy Astro', 'home start main'),
        'faq': 'Question', 'price': 'Price', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
    'es': {
        'tarot': ('Tarot', 'Carta del día, sí o no y tres cartas', 'tarot cartas carta del día sí o no tirada lectura pasado presente futuro significado'),
        'numerology': ('Número de camino de vida', 'Tu número en numerología y su significado', 'número camino de vida numerología calcular número del destino número maestro'),
        'daily': ('Horóscopo del día', 'Tu predicción diaria según tu carta',
                  'horóscopo horoscopo hoy diario mi signo predicción predicciones mañana suerte astrología'),
        'today': ('El cielo de hoy', 'La Luna, los retrógrados y lo que hacen hoy los planetas',
                  'cielo hoy luna fase llena nueva retrógrado retrogrado mercurio venus marte saturno planetas aspectos tránsitos eclipse'),
        'chart': ('Calcula tu carta natal', 'Tu carta natal con lectura gratuita',
                  'carta natal astral nacimiento calcular ascendente casas planetas sol luna'),
        'compat': ('Compatibilidad entre dos personas', 'Vuestra afinidad en el amor, el entendimiento y la estabilidad',
                   'compatibilidad afinidad amor pareja matrimonio relación sinastría dos personas'),
        'prices': ('Precios y paquetes', 'Todas las lecturas astrológicas y sus precios',
                   'precio precios cuánto cuesta lectura lecturas paquete paquetes servicios oferta descuento'),
        'course': ('Curso de astrología', 'Aprende a leer la carta natal', 'curso clases aprender estudiar astrología'),
        'book': ('El libro', 'Tu guía para leer cartas astrales', 'libro guía pdf'),
        'booking': ('Cómo reservar y pagar', 'Pasos de reserva y datos de pago', 'reservar reserva pagar pago tarjeta transferencia'),
        'charts': ('Para qué leer tu carta', 'Tipos de cartas y lo que muestra cada una', 'beneficios para qué tipos cartas'),
        'reviews': ('Opiniones de clientes', 'Lo que dicen los clientes de sus lecturas', 'opiniones reseñas testimonios clientes'),
        'signs': ('Signos del zodiaco', 'Los rasgos de los 12 signos', 'signos zodiaco signo rasgos 12'),
        'account': ('Mi cuenta', 'Iniciar sesión e idioma', 'cuenta iniciar sesión google cerrar idioma'),
        'privacy': ('Política de privacidad', 'Qué guarda el sitio y cómo borrarlo', 'privacidad datos borrar'),
        'contact': ('Contacto por Telegram', '@iplan4', 'contacto telegram mensaje ayuda soporte pregunta correo'),
        'home': ('Inicio', 'Emy Astro', 'inicio principal'),
        'faq': 'Pregunta', 'price': 'Precio', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
    'fr': {
        'tarot': ('Tirage de tarot', 'Carte du jour, oui ou non et trois cartes', 'tarot tirage carte du jour oui ou non cartes passé présent avenir signification'),
        'numerology': ('Chemin de vie', 'Votre nombre en numérologie et sa signification', 'chemin de vie numérologie nombre calcul nombre maître destin'),
        'daily': ('Horoscope du jour', 'Votre prévision du jour selon votre thème',
                  'horoscope jour aujourd hui quotidien mon signe prévision prévisions demain chance astrologie'),
        'today': ('Le ciel du jour', 'La Lune, les rétrogrades et ce que font les planètes aujourd’hui',
                  'ciel jour lune phase pleine nouvelle rétrograde retrograde mercure vénus mars saturne planètes aspects transits éclipse'),
        'chart': ('Calculez votre thème natal', 'Votre thème natal avec une lecture gratuite',
                  'thème theme natal astral naissance calcul calculer ascendant maisons planètes soleil lune'),
        'compat': ('Compatibilité de deux personnes', 'Votre affinité en amour, compréhension et stabilité',
                   'compatibilité compatibilite affinité amour couple mariage relation synastrie deux personnes'),
        'prices': ('Tarifs et formules', 'Toutes les lectures astrologiques et leurs prix',
                   'prix tarif tarifs combien lecture lectures formule formules services offre réduction'),
        'course': ("Cours d'astrologie", 'Apprenez à lire le thème natal', 'cours formation apprendre étudier astrologie'),
        'book': ('Le livre', 'Votre guide pour lire les thèmes astraux', 'livre guide pdf'),
        'booking': ('Réserver et payer', 'Étapes de réservation et paiement', 'réserver reservation payer paiement carte virement'),
        'charts': ('Pourquoi lire votre thème', 'Les types de thèmes et ce que chacun montre', 'avantages pourquoi types thèmes'),
        'reviews': ('Avis des clients', 'Ce que disent les clients de leurs lectures', 'avis témoignages clients'),
        'signs': ('Signes du zodiaque', 'Les traits des 12 signes', 'signes zodiaque signe traits 12'),
        'account': ('Mon compte', 'Connexion et langue', 'compte connexion google déconnexion langue'),
        'privacy': ('Politique de confidentialité', 'Ce que le site garde et comment le supprimer', 'confidentialité données supprimer'),
        'contact': ('Contact sur Telegram', '@iplan4', 'contact telegram message aide support question email'),
        'home': ('Accueil', 'Emy Astro', 'accueil principal'),
        'faq': 'Question', 'price': 'Prix', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}\u00a0: {part}',
    },
    'pt': {
        'tarot': ('Tarot', 'Carta do dia, sim ou não e três cartas', 'tarot cartas carta do dia sim ou não tiragem leitura passado presente futuro significado'),
        'numerology': ('Número do caminho de vida', 'Seu número na numerologia e o significado', 'número caminho de vida numerologia calcular número mestre destino'),
        'daily': ('Horóscopo do dia', 'A sua previsão diária pelo seu mapa',
                  'horóscopo horoscopo hoje diário meu signo previsão previsões amanhã sorte astrologia'),
        'today': ('O céu de hoje', 'A Lua, os retrógrados e o que os planetas fazem hoje',
                  'céu ceu hoje lua fase cheia nova retrógrado retrogrado mercúrio vênus marte saturno planetas aspectos trânsitos eclipse'),
        'chart': ('Calcule o seu mapa astral', 'O seu mapa natal com leitura gratuita',
                  'mapa astral natal nascimento calcular ascendente casas planetas sol lua'),
        'compat': ('Compatibilidade entre duas pessoas', 'A afinidade de vocês no amor, no entendimento e na estabilidade',
                   'compatibilidade afinidade amor casal casamento relacionamento sinastria duas pessoas'),
        'prices': ('Preços e pacotes', 'Todas as leituras astrológicas e os seus preços',
                   'preço preços quanto custa leitura leituras pacote pacotes serviços oferta desconto'),
        'course': ('Curso de astrologia', 'Aprenda a ler o mapa natal', 'curso aulas aprender estudar astrologia'),
        'book': ('O livro', 'O seu guia para ler mapas astrais', 'livro guia pdf'),
        'booking': ('Como reservar e pagar', 'Passos da reserva e dados de pagamento', 'reservar reserva pagar pagamento cartão transferência'),
        'charts': ('Por que ler o seu mapa', 'Tipos de mapas e o que cada um mostra', 'benefícios por que tipos mapas'),
        'reviews': ('Avaliações de clientes', 'O que os clientes dizem das suas leituras', 'avaliações depoimentos opiniões clientes'),
        'signs': ('Signos do zodíaco', 'As características dos 12 signos', 'signos zodíaco signo características 12'),
        'account': ('Minha conta', 'Entrar e idioma', 'conta entrar login google sair idioma'),
        'privacy': ('Política de privacidade', 'O que o site guarda e como apagar', 'privacidade dados apagar'),
        'contact': ('Contato pelo Telegram', '@iplan4', 'contato telegram mensagem ajuda suporte pergunta email'),
        'home': ('Início', 'Emy Astro', 'início inicio principal'),
        'faq': 'Pergunta', 'price': 'Preço', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
    'de': {
        'tarot': ('Tarot', 'Tageskarte, Ja oder Nein und drei Karten', 'tarot tarotkarten tageskarte ja nein legung karten vergangenheit gegenwart zukunft bedeutung'),
        'numerology': ('Lebenszahl', 'Deine Zahl in der Numerologie und ihre Bedeutung', 'lebenszahl numerologie zahl berechnen schicksalszahl meisterzahl'),
        'daily': ('Tageshoroskop', 'Deine tägliche Vorhersage nach deinem Horoskop',
                  'horoskop tageshoroskop heute täglich mein sternzeichen vorhersage prognose morgen glück astrologie'),
        'today': ('Der Himmel heute', 'Der Mond, die Rückläufigkeiten und was die Planeten heute tun',
                  'himmel heute mond phase vollmond neumond rückläufig ruecklaeufig merkur venus mars saturn planeten aspekte transite finsternis'),
        'chart': ('Berechne dein Geburtshoroskop', 'Dein Radix mit kostenloser Deutung',
                  'horoskop geburtshoroskop radix geburt berechnen aszendent häuser planeten sonne mond'),
        'compat': ('Kompatibilität zweier Menschen', 'Eure Übereinstimmung in Liebe, Verständnis und Stabilität',
                   'kompatibilität partnerschaft partner liebe paar ehe beziehung synastrie zwei menschen'),
        'prices': ('Preise und Pakete', 'Alle astrologischen Deutungen und ihre Preise',
                   'preis preise kosten wie viel deutung deutungen paket pakete leistungen angebot rabatt'),
        'course': ('Astrologie-Kurs', 'Lerne, das Geburtshoroskop zu deuten', 'kurs unterricht lernen studieren astrologie'),
        'book': ('Das Buch', 'Dein Leitfaden zur Deutung von Horoskopen', 'buch leitfaden pdf'),
        'booking': ('Buchen und bezahlen', 'Schritte der Buchung und Zahlungsdaten', 'buchen buchung bezahlen zahlung karte überweisung'),
        'charts': ('Warum dein Horoskop deuten', 'Arten von Horoskopen und was jedes zeigt', 'vorteile warum arten horoskope'),
        'reviews': ('Kundenbewertungen', 'Was Kunden über ihre Deutungen sagen', 'bewertungen erfahrungen meinungen kunden'),
        'signs': ('Sternzeichen', 'Die Eigenschaften aller 12 Zeichen', 'sternzeichen tierkreis zeichen eigenschaften 12'),
        'account': ('Mein Konto', 'Anmelden und Sprache', 'konto anmelden login google abmelden sprache'),
        'privacy': ('Datenschutzerklärung', 'Was die Website speichert und wie du es löschst', 'datenschutz daten löschen'),
        'contact': ('Kontakt über Telegram', '@iplan4', 'kontakt telegram nachricht hilfe support frage email'),
        'home': ('Startseite', 'Emy Astro', 'start startseite'),
        'faq': 'Frage', 'price': 'Preis', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
    'tr': {
        'tarot': ('Tarot falı', 'Günün kartı, evet hayır ve üç kart', 'tarot falı tarot kartı günün kartı evet hayır açılım geçmiş şimdi gelecek anlamı'),
        'numerology': ('Yaşam yolu sayısı', 'Numerolojideki sayın ve anlamı', 'yaşam yolu sayısı yasam yolu numeroloji sayı hesaplama usta sayı kader sayısı'),
        'daily': ('Günlük burç yorumu', 'Kendi haritana göre günlük öngörün',
                  'burç burc günlük gunluk bugün burcum yorum öngörü yarın şans astroloji'),
        'today': ('Bugünün göğü', 'Ay, retrolar ve gezegenlerin bugün yaptıkları',
                  'gökyüzü gok bugün ay evre dolunay yeniay retro merkür venüs mars satürn gezegenler açılar transit tutulma'),
        'chart': ('Doğum haritanı hesapla', 'Ücretsiz yorumlu doğum haritan',
                  'harita doğum dogum natal hesapla hesaplama yükselen yukselen evler gezegenler güneş ay'),
        'compat': ('İki kişinin uyumu', 'Aşkta, anlayışta ve istikrarda uyumunuz',
                   'uyum aşk ask partner çift evlilik ilişki sinastri iki kişi'),
        'prices': ('Fiyatlar ve paketler', 'Tüm astroloji yorumları ve fiyatları',
                   'fiyat fiyatlar ne kadar ücret yorum yorumlar paket paketler hizmetler teklif indirim'),
        'course': ('Astroloji kursu', 'Doğum haritasını okumayı öğren', 'kurs ders öğren eğitim astroloji'),
        'book': ('Kitap', 'Astroloji haritalarını okuma rehberin', 'kitap rehber pdf'),
        'booking': ('Nasıl rezervasyon yapılır ve ödenir', 'Rezervasyon adımları ve ödeme bilgileri', 'rezervasyon ödeme odeme kart havale sipariş'),
        'charts': ('Haritanı neden okutmalısın', 'Harita türleri ve her birinin gösterdikleri', 'faydalar neden türler haritalar'),
        'reviews': ('Müşteri yorumları', 'Müşterilerin yorumları hakkında söyledikleri', 'yorumlar değerlendirmeler müşteriler'),
        'signs': ('Burçlar', '12 burcun özellikleri', 'burçlar burc zodyak özellikler 12'),
        'account': ('Hesabım', 'Giriş ve dil', 'hesap giriş google çıkış dil'),
        'privacy': ('Gizlilik politikası', 'Sitenin sakladıkları ve nasıl silineceği', 'gizlilik veri sil'),
        'contact': ('Telegram’dan iletişim', '@iplan4', 'iletişim telegram mesaj yardım destek soru eposta'),
        'home': ('Ana sayfa', 'Emy Astro', 'ana sayfa başlangıç'),
        'faq': 'Soru', 'price': 'Fiyat', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
    'it': {
        'tarot': ('Tarocchi', 'Carta del giorno, sì o no e tre carte', 'tarocchi tarot carte carta del giorno sì o no stesa passato presente futuro significato'),
        'numerology': ('Numero del destino', 'Il tuo numero in numerologia e il suo significato', 'numero del destino sentiero di vita numerologia calcolo numero maestro'),
        'daily': ('Oroscopo del giorno', 'La tua previsione quotidiana dal tuo tema',
                  'oroscopo oggi giornaliero quotidiano mio segno previsione previsioni domani fortuna astrologia'),
        'today': ('Il cielo di oggi', 'La Luna, i retrogradi e cosa fanno i pianeti oggi',
                  'cielo oggi luna fase luna piena luna nuova retrogrado retrogradi mercurio venere marte saturno pianeti aspetti transiti eclissi'),
        'chart': ('Calcola il tuo tema natale', 'Il tuo tema natale con una lettura gratuita',
                  'tema natale nascita carta astrale calcola calcolo ascendente case pianeti sole luna'),
        'compat': ('Compatibilità di coppia', 'La vostra affinità in amore, intesa e stabilità',
                   'compatibilità affinità amore coppia matrimonio partner relazione sinastria due persone'),
        'prices': ('Prezzi e pacchetti', 'Tutte le letture astrologiche e i loro prezzi',
                   'prezzo prezzi costo quanto lettura letture pacchetto pacchetti servizi offerta sconto dollari'),
        'course': ('Corso di astrologia', 'Impara a leggere il tema natale', 'corso lezioni imparare studiare astrologia formazione'),
        'book': ('Il libro', 'La tua guida alla lettura dei temi astrali', 'libro guida pdf ebook'),
        'booking': ('Come prenotare e pagare', 'Passaggi per prenotare e dati di pagamento', 'prenotare prenotazione pagare pagamento carta bonifico ordine'),
        'charts': ('Perché leggere il tuo tema', 'I tipi di tema e cosa mostra ognuno', 'benefici perché tipi temi'),
        'reviews': ('Recensioni dei clienti', 'Cosa dicono i clienti delle loro letture', 'recensioni opinioni testimonianze clienti'),
        'signs': ('Segni zodiacali', 'Le caratteristiche dei 12 segni', 'segni zodiacali zodiaco segno caratteristiche 12'),
        'account': ('Account', 'Accesso e lingua', 'account accesso accedi google esci lingua'),
        'privacy': ('Informativa sulla privacy', 'Cosa conserva il sito e come cancellarlo', 'privacy dati cancellare'),
        'contact': ('Contatto su Telegram', '@iplan4', 'contatto contatti telegram messaggio aiuto supporto domanda email'),
        'home': ('Home', 'Emy Astro', 'home inizio pagina principale'),
        'faq': 'Domanda', 'price': 'Prezzo', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
    'id': {
        'tarot': ('Tarot', 'Kartu hari ini, ya atau tidak dan tiga kartu', 'tarot kartu kartu hari ini ya atau tidak bacaan masa lalu sekarang masa depan arti'),
        'numerology': ('Angka jalan hidup', 'Angkamu dalam numerologi dan artinya', 'angka jalan hidup numerologi hitung angka life path angka master'),
        'daily': ('Ramalan zodiak harian', 'Ramalan harianmu dari peta kelahiranmu sendiri',
                  'ramalan zodiak harian hari ini zodiakku ramalanku besok keberuntungan astrologi horoskop'),
        'today': ('Langit hari ini', 'Bulan, retrograde, dan apa yang dilakukan planet hari ini',
                  'langit hari ini bulan fase purnama bulan baru retrograde merkurius venus mars saturnus planet aspek transit gerhana'),
        'chart': ('Hitung peta kelahiranmu', 'Peta kelahiranmu dengan tafsiran gratis',
                  'peta kelahiran natal chart hitung ascendant rising rumah planet matahari bulan'),
        'compat': ('Kecocokan dua orang', 'Skor kecocokan kalian dalam cinta, pengertian, dan kestabilan',
                   'kecocokan cocok jodoh cinta pasangan pacar nikah pernikahan hubungan sinastri dua orang'),
        'prices': ('Harga dan paket', 'Semua pembacaan astrologi dan harganya',
                   'harga biaya berapa pembacaan paket layanan promo diskon dolar'),
        'course': ('Kursus astrologi', 'Belajar membaca peta kelahiran', 'kursus kelas belajar pelajaran astrologi pelatihan'),
        'book': ('Buku', 'Panduanmu membaca peta astrologi', 'buku panduan pdf ebook'),
        'booking': ('Cara memesan dan membayar', 'Langkah pemesanan dan info pembayaran', 'pesan pemesanan bayar pembayaran kartu transfer order'),
        'charts': ('Mengapa membaca peta kelahiranmu', 'Jenis-jenis peta dan apa yang ditunjukkan masing-masing', 'manfaat kenapa jenis peta'),
        'reviews': ('Ulasan klien', 'Apa kata klien tentang pembacaan mereka', 'ulasan testimoni review klien'),
        'signs': ('Zodiak', 'Sifat ke-12 zodiak', 'zodiak rasi bintang sifat 12'),
        'account': ('Akunku', 'Masuk dan bahasa', 'akun masuk login google keluar bahasa'),
        'privacy': ('Kebijakan privasi', 'Apa yang disimpan situs dan cara menghapusnya', 'privasi data hapus'),
        'contact': ('Hubungi lewat Telegram', '@iplan4', 'hubungi kontak telegram pesan bantuan dukungan pertanyaan email'),
        'home': ('Beranda', 'Emy Astro', 'beranda awal halaman utama'),
        'faq': 'Pertanyaan', 'price': 'Harga', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
    'ru': {
        'tarot': ('Таро', 'Карта дня, да или нет и три карты', 'таро карты таро карта дня да или нет расклад гадание прошлое настоящее будущее значение'),
        'numerology': ('Число жизненного пути', 'Ваше число в нумерологии и его значение', 'число жизненного пути нумерология число судьбы расчет мастер-число'),
        'daily': ('Гороскоп на сегодня', 'Ваш ежедневный прогноз по вашей карте',
                  'гороскоп сегодня ежедневный мой знак прогноз прогнозы завтра удача астрология'),
        'today': ('Небо сегодня', 'Луна, ретроградные планеты и что происходит на небе сегодня',
                  'небо сегодня луна фаза полнолуние новолуние ретроград ретроградный меркурий венера марс сатурн планеты аспекты транзиты затмение'),
        'chart': ('Рассчитать натальную карту', 'Ваша натальная карта с бесплатным толкованием',
                  'карта натальная рождения рассчитать расчёт асцендент дома планеты солнце луна гороскоп'),
        'compat': ('Совместимость двух людей', 'Ваша совместимость в любви, понимании и стабильности',
                   'совместимость любовь пара брак партнёр отношения синастрия двое'),
        'prices': ('Цены и пакеты', 'Все астрологические разборы и их цены',
                   'цена цены стоимость сколько разбор консультация пакет пакеты услуги скидка доллар'),
        'course': ('Курс астрологии', 'Научитесь читать натальную карту', 'курс обучение уроки учиться астрология'),
        'book': ('Книга', 'Ваш путеводитель по чтению астрологических карт', 'книга руководство pdf'),
        'booking': ('Как записаться и оплатить', 'Шаги записи и данные для оплаты', 'запись записаться оплата оплатить карта перевод заказ'),
        'charts': ('Зачем читать свою карту', 'Виды карт и что показывает каждая', 'польза зачем виды карты'),
        'reviews': ('Отзывы клиентов', 'Что клиенты говорят о своих разборах', 'отзывы отзыв клиенты'),
        'signs': ('Знаки зодиака', 'Черты всех 12 знаков', 'знаки зодиака зодиак знак черты 12'),
        'account': ('Аккаунт', 'Вход и язык', 'аккаунт вход войти google выйти язык'),
        'privacy': ('Политика конфиденциальности', 'Что хранит сайт и как это удалить', 'конфиденциальность данные удалить'),
        'contact': ('Написать в Telegram', '@iplan4', 'связаться контакт telegram телеграм сообщение помощь поддержка вопрос почта'),
        'home': ('Главная', 'Emy Astro', 'главная начало'),
        'faq': 'Вопрос', 'price': 'Цена', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
    'zh': {
        'tarot': ('塔罗牌', '每日一牌、是或否、三张牌', '塔罗 塔罗牌 每日一牌 是否 占卜 牌阵 过去 现在 未来 牌义'),
        'numerology': ('生命灵数', '你的数字命理与含义', '生命灵数 生命数字 数字命理 灵数 生命路径数 大师数'),
        'daily': ('每日星座运势', '根据你自己的星盘算出的每日运势',
                  '运势 每日 今日 今天 明天 我的星座 预测 运气 占星'),
        'today': ('今日星象', '月亮、逆行和行星今天的动态',
                  '星象 今天 月亮 月相 满月 新月 逆行 水逆 水星 金星 火星 土星 行星 相位 行运 日食 月食'),
        'chart': ('生成你的出生星盘', '你的出生星盘和免费解读',
                  '星盘 出生星盘 本命盘 计算 上升 上升星座 宫位 行星 太阳 月亮'),
        'compat': ('两人星座配对', '你们在爱情、理解和稳定上的契合度',
                   '配对 合盘 速配 爱情 恋爱 婚姻 伴侣 情侣 关系 两人'),
        'prices': ('价格与套餐', '所有占星解读和价格',
                   '价格 价钱 多少钱 费用 解读 套餐 服务 优惠 折扣 美元'),
        'course': ('占星课程', '学习解读出生星盘', '课程 学习 课 占星 培训'),
        'book': ('书籍', '你的星盘解读指南', '书 书籍 指南 pdf 电子书'),
        'booking': ('如何预约与付款', '预约步骤和付款信息', '预约 付款 支付 银行卡 转账 下单'),
        'charts': ('为什么要解读星盘', '星盘的种类和各自的作用', '好处 为什么 种类 星盘'),
        'reviews': ('客户评价', '客户对解读的评价', '评价 评论 好评 客户'),
        'signs': ('十二星座', '12 个星座的特点', '星座 十二星座 特点 性格 12'),
        'account': ('我的账户', '登录和语言', '账户 账号 登录 google 退出 语言'),
        'privacy': ('隐私政策', '网站保存什么以及如何删除', '隐私 数据 删除'),
        'contact': ('通过 Telegram 联系', '@iplan4', '联系 telegram 电报 消息 帮助 客服 问题 邮件'),
        'home': ('首页', 'Emy Astro', '首页 主页 开始'),
        'faq': '问题', 'price': '价格', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}：{part}',
    },
    'ja': {
        'tarot': ('タロット', '今日の一枚・イエスノー・3枚引き', 'タロット タロット占い 今日の一枚 イエスノー 3枚引き 過去 現在 未来 意味'),
        'numerology': ('ライフパスナンバー', '数秘術のあなたの数字と意味', 'ライフパスナンバー 数秘術 運命数 誕生数 計算 マスターナンバー'),
        'daily': ('今日の星占い', 'あなた自身のホロスコープから見た毎日の運勢',
                  '星占い 占い 運勢 今日 毎日 明日 私の星座 予報 運 占星術'),
        'today': ('今日の空', '月、逆行、そして今日の天体の動き',
                  '空 今日 月 月相 満月 新月 逆行 水星逆行 水星 金星 火星 土星 天体 アスペクト トランジット 日食 月食'),
        'chart': ('ホロスコープを作成', '無料の解説付きのあなたの出生図',
                  'ホロスコープ 出生図 ネイタルチャート 作成 計算 アセンダント ハウス 天体 太陽 月'),
        'compat': ('ふたりの相性', '恋愛、理解、安定でのふたりの相性',
                   '相性 相性占い 恋愛 結婚 パートナー カップル 関係 ふたり'),
        'prices': ('料金とプラン', 'すべての占星術リーディングと料金',
                   '料金 価格 値段 いくら リーディング プラン パッケージ サービス 割引 ドル'),
        'course': ('占星術講座', '出生図の読み方を学ぶ', '講座 コース レッスン 学ぶ 勉強 占星術'),
        'book': ('本', '占星術のホロスコープを読むためのガイド', '本 ガイド pdf 電子書籍'),
        'booking': ('予約とお支払いの方法', '予約の手順とお支払い情報', '予約 支払い お支払い カード 振込 注文'),
        'charts': ('ホロスコープを読む理由', 'ホロスコープの種類とそれぞれが示すこと', 'メリット 理由 種類 ホロスコープ'),
        'reviews': ('お客様の声', 'リーディングを受けたお客様の感想', '口コミ レビュー 感想 お客様'),
        'signs': ('12星座', '12星座それぞれの特徴', '星座 12星座 特徴 性格'),
        'account': ('マイページ', 'ログインと言語', 'アカウント ログイン google ログアウト 言語'),
        'privacy': ('プライバシーポリシー', 'サイトが保存するものと削除の方法', 'プライバシー データ 削除'),
        'contact': ('Telegram で問い合わせ', '@iplan4', '問い合わせ 連絡 telegram メッセージ ヘルプ サポート 質問 メール'),
        'home': ('ホーム', 'Emy Astro', 'ホーム トップ'),
        'faq': '質問', 'price': '料金', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}：{part}',
    },
    'hi': {
        'tarot': ('टैरो', 'आज का कार्ड, हाँ या ना और तीन कार्ड', 'टैरो टैरो कार्ड आज का कार्ड हाँ या ना रीडिंग अतीत वर्तमान भविष्य अर्थ'),
        'numerology': ('लाइफ पाथ नंबर', 'अंक ज्योतिष में आपका नंबर और उसका अर्थ', 'लाइफ पाथ नंबर अंक ज्योतिष मूलांक भाग्यांक नंबर निकालें मास्टर नंबर'),
        'daily': ('आज का राशिफल', 'आपकी अपनी कुंडली से बना रोज़ का राशिफल',
                  'राशिफल आज रोज़ाना दैनिक मेरी राशि भविष्यफल कल किस्मत भाग्य ज्योतिष'),
        'today': ('आज का आकाश', 'चंद्रमा, वक्री ग्रह और आज ग्रह क्या कर रहे हैं',
                  'आकाश आज चंद्रमा चाँद कला पूर्णिमा अमावस्या वक्री बुध शुक्र मंगल शनि ग्रह दृष्टि गोचर ग्रहण'),
        'chart': ('अपनी जन्म कुंडली बनाएँ', 'आपकी जन्म कुंडली, मुफ़्त फलादेश के साथ',
                  'कुंडली जन्म कुंडली जन्मपत्री बनाएँ गणना लग्न भाव ग्रह सूर्य चंद्रमा'),
        'compat': ('दो लोगों की अनुकूलता', 'प्यार, समझ और स्थिरता में आपकी अनुकूलता',
                   'अनुकूलता मिलान प्यार प्रेम शादी विवाह साथी जोड़ी रिश्ता दो लोग'),
        'prices': ('दाम और पैकेज', 'सभी ज्योतिषीय रीडिंग और उनके दाम',
                   'दाम कीमत शुल्क कितना रीडिंग पैकेज सेवाएँ ऑफ़र छूट डॉलर'),
        'course': ('ज्योतिष कोर्स', 'जन्म कुंडली पढ़ना सीखें', 'कोर्स क्लास सीखें पढ़ाई ज्योतिष प्रशिक्षण'),
        'book': ('किताब', 'ज्योतिषीय कुंडलियाँ पढ़ने की आपकी गाइड', 'किताब पुस्तक गाइड pdf'),
        'booking': ('बुकिंग और भुगतान कैसे करें', 'बुकिंग के कदम और भुगतान की जानकारी', 'बुकिंग बुक भुगतान पेमेंट कार्ड ट्रांसफ़र ऑर्डर'),
        'charts': ('अपनी कुंडली क्यों पढ़वाएँ', 'कुंडलियों के प्रकार और हर एक क्या दिखाती है', 'फ़ायदे क्यों प्रकार कुंडलियाँ'),
        'reviews': ('ग्राहकों की राय', 'ग्राहक अपनी रीडिंग के बारे में क्या कहते हैं', 'राय समीक्षा रिव्यू ग्राहक'),
        'signs': ('राशियाँ', 'सभी 12 राशियों की विशेषताएँ', 'राशियाँ राशि विशेषताएँ स्वभाव 12'),
        'account': ('मेरा खाता', 'साइन इन और भाषा', 'खाता साइन इन लॉगिन google साइन आउट भाषा'),
        'privacy': ('गोपनीयता नीति', 'साइट क्या सहेजती है और उसे कैसे हटाएँ', 'गोपनीयता डेटा हटाएँ'),
        'contact': ('Telegram पर संपर्क करें', '@iplan4', 'संपर्क telegram टेलीग्राम संदेश मदद सहायता सवाल ईमेल'),
        'home': ('होम', 'Emy Astro', 'होम मुख्य पेज शुरुआत'),
        'faq': 'सवाल', 'price': 'दाम', 'sign': '{name}', 'signSub': '{dates}', 'part': '{name}: {part}',
    },
}


def catalog(bi, lang):
    """Priced services from the (translated) catalog.js: [group, [[name, usd, ...], ...]]."""
    path = os.path.join(bi.ROOT, 'catalog.js' if lang == 'ar' else os.path.join(lang, 'catalog.js'))
    src = open(path, encoding='utf-8').read()
    cut = src.index('const groups=')
    js = src[:cut] + '\nconsole.log(JSON.stringify([...seasonalGroups,...regularGroups,bookGroup].map(g=>[g[0],g[2]])))'
    out = subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout
    return json.loads(out), cut


def faqs(bi, lang, page):
    path = os.path.join(bi.ROOT, page if lang == 'ar' else os.path.join(lang, page))
    if not os.path.exists(path):
        return []
    html = open(path, encoding='utf-8').read()
    return [re.sub(r'<[^>]+>', '', q).strip() for q in re.findall(r'<details class="r-sec"><summary>(.*?)</summary>', html)]


def build(bi):
    out_dir = os.path.join(bi.ROOT, 'chart', 'data', 'search')
    os.makedirs(out_dir, exist_ok=True)
    for lang in bi.LANGS:
        L = TEXT[lang]
        entries = []
        for key, url, w, icon in PAGES:
            t, s, k = L[key]
            entries.append({'t': t, 's': s, 'u': url, 'k': k, 'w': w, 'i': icon})
        # priced services: title, group and price; they all live in the price list of the homepage
        groups, _ = catalog(bi, lang)
        book_group = groups[-1][0]
        for group, items in groups:
            for item in items:
                name, usd = item[0], item[1]
                url = './#book' if group == book_group else './#prices'
                entries.append({'t': name, 's': f'{group} · \u2066${usd}\u2069', 'u': url, 'k': f'{group} {item[3] if len(item) > 3 else ""} {L["price"]}',
                                'w': 1, 'i': 'book' if group == book_group else 'tag'})
        # questions answered on pages
        for page in bi.PAGES:
            title = bi.SEO['pages'].get(page, {}).get(lang, {}).get('title', '').split(' | ')[0]
            for q in faqs(bi, lang, page):
                entries.append({'t': q, 's': title, 'u': page, 'k': '', 'w': 0.6, 'i': 'faq'})
        # zodiac signs and the parts of each sign page
        sign_file = os.path.join(bi.ROOT, 'signs', 'data', lang + '.json')
        if os.path.exists(sign_file):
            data = json.load(open(sign_file, encoding='utf-8'))
            ui = data['ui']
            for sid in IDS:
                s = data['signs'][sid]
                name = s['name']
                entries.append({'t': L['sign'].replace('{name}', name), 's': s['dates'], 'u': f'sign-{sid}.html',
                                'k': SIGN_WORDS[sid] + ' برج sign signo signe', 'w': 2.5, 'i': 'sign:' + sid})
                for part, words in SIGN_PARTS.items():
                    label = ui[PART_TITLE[part]].replace('{sign}', name).replace('{of}', s.get('of', name))
                    entries.append({'t': L['part'].replace('{name}', name).replace('{part}', label), 's': '',
                                    'u': f'sign-{sid}.html#{part}', 'k': SIGN_WORDS[sid], 'n': words[lang],
                                    'w': 1.5, 'i': 'sign:' + sid})
        path = os.path.join(out_dir, lang + '.json')
        json.dump({'v': 1, 'e': entries}, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'search: {len(entries)} entries per language')


if __name__ == '__main__':
    os.execvp('python3', ['python3', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build-i18n.py')])
