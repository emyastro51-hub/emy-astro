"""English texts of the extra search pages (tools/build-seo.py).

Written for the site by Claude, not taken from the owner's book, so they live in
the public repo. New pages are English (and later other languages) only: the
owner's Arabic content is never changed (owner, 2026-12-22).
"""

SIGNS = {'aries': 'Aries', 'taurus': 'Taurus', 'gemini': 'Gemini', 'cancer': 'Cancer', 'leo': 'Leo', 'virgo': 'Virgo',
         'libra': 'Libra', 'scorpio': 'Scorpio', 'sagittarius': 'Sagittarius', 'capricorn': 'Capricorn',
         'aquarius': 'Aquarius', 'pisces': 'Pisces'}
PLANETS = {'mercury': 'Mercury', 'venus': 'Venus', 'mars': 'Mars', 'jupiter': 'Jupiter', 'saturn': 'Saturn',
           'uranus': 'Uranus', 'neptune': 'Neptune', 'pluto': 'Pluto', 'chiron': 'Chiron'}

UI = {
    'home': 'Home',
    'skyToday': "Today's Sky",
    'chartCta': 'Calculate your birth chart',
    'dailyCta': 'Your daily horoscope',
    'todayCta': "Today's sky",
    'tzET': 'All times are Eastern Time (ET).',
    'tzLocal': 'Times are shown in your local time ({zone}).',
    'faq': 'Frequently asked questions',
    'calendars': '2027 astrology calendars',
    'mercuryLink': 'Mercury retrograde 2027: dates and shadow periods',
    'moonLink': 'Full Moon and New Moon calendar 2027, with eclipses',
}

# ------------------------------------------------------------------ Mercury retrograde
MERC = {
    'title': 'Mercury Retrograde 2027: Dates, Times and Shadow Periods | Emy Astro',
    'description': ('All three Mercury retrogrades of 2027 with exact dates and times, the signs they fall in, '
                    'the pre-shadow and post-shadow periods, and what each one means for you.'),
    'h1': 'Mercury Retrograde 2027',
    'lead': ('Mercury turns retrograde {count} in 2027: {list}. '
             'Below are the exact dates and times, the shadow periods around each one, '
             'the other planets that turn retrograde this year, and what each period asks of you.'),
    'period': 'Retrograde',
    'shadow': 'Shadow period',
    'stationsR': 'Retrograde',
    'stationsD': 'Direct',
    'pre': 'Pre-shadow',
    'post': 'Post-shadow',
    'tableTitle': 'All 2027 Mercury retrograde dates',
    'colEvent': 'Event', 'colWhen': 'Date and time', 'colWhere': 'Position',
    'whatTitle': 'What is Mercury retrograde?',
    'what': [
        ('Three or four times a year, Mercury seems to slow down, stop and move backwards through the zodiac for about '
         'three weeks. It does not really reverse: Earth simply overtakes it on the inside track, the way a faster car '
         'makes a slower one look like it is rolling back.'),
        ('In astrology Mercury rules thinking, talking, writing, travel, contracts and technology. When it is retrograde, '
         'these areas ask for a second look. Messages go astray, plans need revising and people from the past get in '
         'touch. It is a time to review, repair and reconnect rather than to launch something brand new.'),
    ],
    'shadowTitle': 'What are the shadow periods?',
    'shadowText': ('The pre-shadow starts when Mercury first reaches the degree where it will later turn direct. '
                   'From then on, the themes of the retrograde begin to appear. The post-shadow ends when Mercury '
                   'moves past the degree where it turned retrograde, and only then is the cycle complete. Many '
                   'astrologers wait for the post-shadow to end before signing important papers or buying electronics.'),
    'inSign': 'Mercury retrograde in {sign}',
    'backInto': 'Mercury backs into {sign} on {date} and finishes its retrograde there.',
    'doTitle': 'What to do while Mercury is retrograde',
    'do': ['Finish projects you already started before beginning new ones.',
           'Re-read emails, contracts and messages before you send or sign them.',
           'Back up your phone and computer, and keep your devices updated.',
           'Leave extra time for travel and double-check bookings and tickets.',
           'Reconnect with old friends and give unfinished conversations a second chance.'],
    'avoidTitle': 'What to avoid if you can',
    'avoid': ['Signing a long-term contract you have not read carefully.',
              'Buying a new phone, laptop or car on impulse.',
              'Making a big decision based on a rumour or a single message.',
              'Launching a website, product or business on the day Mercury stations.'],
    'othersTitle': 'Other planets retrograde in 2027',
    'colPlanet': 'Planet', 'colStart': 'Retrograde from', 'colEnd': 'Direct on', 'colSigns': 'Sign',
    'noVenus': 'Venus does not turn retrograde in 2027. Its next retrograde begins in 2028.',
    'ctaText': ('Mercury retrograde touches a different part of life for each person, depending on the house it falls '
                'in. Draw your free birth chart to see which house Mercury moves through in your chart.'),
    'faqs': [
        ('How many times is Mercury retrograde in 2027?',
         'Mercury is retrograde {count} in 2027: {list}.'),
        ('When is the first Mercury retrograde of 2027?',
         'The first Mercury retrograde of 2027 begins on {first_r} and ends when Mercury turns direct on {first_d}.'),
        ('When does Mercury go direct in 2027?',
         'Mercury turns direct on {all_d}.'),
        ('Is Venus retrograde in 2027?',
         'No. Venus does not turn retrograde at any point in 2027.'),
        ('What is the Mercury retrograde shadow?',
         ('It is the stretch of time before and after the retrograde when Mercury moves over the same degrees of the '
          'zodiac. The pre-shadow starts when Mercury first reaches the degree where it will turn direct, and the '
          'post-shadow ends when it passes the degree where it turned retrograde.')),
    ],
}

# Mercury retrograde through each sign: what it reviews
MERC_SIGN = {
    'aries': ('Patience is the lesson. Old arguments flare up quickly and impulsive words are hard to take back. '
              'Use this time to rethink how you go after what you want, and to restart a personal project that stalled.'),
    'taurus': ('Money talks and practical plans come back for review. Check bills, payments and purchases twice. '
               'It is a good time to rethink your budget and what you truly value, not to rush a big buy.'),
    'gemini': ('Mercury is at home here, so the classic mix-ups multiply: missed calls, crossed messages, delayed '
               'deliveries. Slow down, listen fully and finish the conversations you left halfway.'),
    'cancer': ('Family, home and memories take centre stage. Old feelings resurface and relatives may get in touch. '
               'Repairs at home, unfinished family talks and healing the past all go well now.'),
    'leo': ('Creative work, romance and self-expression ask for a rewrite. An old flame may return, and a creative '
            'project you shelved deserves a second look. Think before you post or perform.'),
    'virgo': ('Work routines, health habits and daily details are under review. Fix the systems that keep failing, '
              'reorganise your schedule and book the check-up you have been putting off.'),
    'libra': ('Relationships and agreements come back for renegotiation. Misunderstandings with partners are likely, '
              'so say what you mean clearly. Avoid signing partnership contracts in a hurry.'),
    'scorpio': ('Secrets, shared money and deep feelings surface. Something hidden may come to light. Review debts, '
                'loans and joint accounts, and let honest conversations clear the air.'),
    'sagittarius': ('Travel plans, studies and beliefs need revising. Expect delays on long trips and paperwork for '
                    'courses or visas. Return to a book, a teacher or a course you left unfinished.'),
    'capricorn': ('Career plans and long-term goals come up for review. A decision at work may be delayed or '
                  'reversed. Revisit your ambitions and rebuild the plan step by step instead of forcing it.'),
    'aquarius': ('Friendships, groups and technology are in focus. Online accounts, apps and gadgets may glitch, and '
                 'old friends reappear. Rethink which communities and goals still fit you.'),
    'pisces': ('Thoughts turn dreamy and details slip away. Confusion is easy, so write things down. Intuition, '
               'dreams and quiet reflection are strong now, and creative or spiritual work flows well.'),
}

# ------------------------------------------------------------------ Moon calendar
MOON = {
    'title': 'Full Moon and New Moon Calendar 2027 with Eclipses | Emy Astro',
    'description': ('Every New Moon and Full Moon of 2027 with exact dates, times and zodiac signs, the traditional '
                    'Full Moon names, and all five eclipses of the year.'),
    'h1': 'Full Moon and New Moon Calendar 2027',
    'lead': ('2027 has {new} New Moons, {full} Full Moons and {ecl} eclipses. '
             'Here is every lunation of the year with its exact time and zodiac sign, the traditional name of each '
             'Full Moon, and what the Moon asks of you in every sign.'),
    'newMoon': 'New Moon', 'fullMoon': 'Full Moon',
    'colDate': 'Date and time', 'colPhase': 'Moon', 'colSign': 'Sign', 'colTheme': 'Theme',
    'nextLabel': 'Next',
    'eclipseTitle': 'Eclipses in 2027',
    'eclipseLead': ('Eclipses are New and Full Moons that fall close to the lunar nodes. In astrology they mark turning '
                    'points: endings, sudden changes and new chapters that unfold over the following six months.'),
    'eclipseKind': {
        ('solar', 'total'): 'Total solar eclipse', ('solar', 'annular'): 'Annular solar eclipse',
        ('solar', 'hybrid'): 'Hybrid solar eclipse', ('solar', 'partial'): 'Partial solar eclipse',
        ('lunar', 'total'): 'Total lunar eclipse', ('lunar', 'partial'): 'Partial lunar eclipse',
        ('lunar', 'penumbral'): 'Penumbral lunar eclipse',
    },
    'eclipseIn': '{kind} in {sign}',
    'namesTitle': 'Full Moon names of 2027',
    'namesLead': 'Each Full Moon of the year carries a traditional name from North American and European folklore.',
    'newTitle': 'What the New Moon means',
    'newText': ('The New Moon is the dark start of the lunar month. It is the best time to set intentions, begin '
                'projects and plant seeds for the next four weeks. The sign it falls in shows which area of life is '
                'ready for a fresh start.'),
    'fullTitle': 'What the Full Moon means',
    'fullText': ('The Full Moon is the peak of the lunar month, when feelings run high and what you started two weeks '
                 'earlier comes to light. It is a time to celebrate, finish, release and let go of what no longer '
                 'serves you.'),
    'ctaText': ('Every New and Full Moon falls in a different house of your birth chart. Draw your free chart to see '
                'where each lunation lands for you.'),
    'faqs': [
        ('How many Full Moons are there in 2027?', 'There are {full} Full Moons in 2027, one in each month.'),
        ('Is there a blue moon in 2027?', '{blue}'),
        ('When is the total solar eclipse of 2027?', '{total}'),
        ('When is the first Full Moon of 2027?', 'The first Full Moon of 2027 is the {first_name} on {first_full}, in {first_sign}.'),
        ('When is the last New Moon of 2027?', 'The last New Moon of 2027 is on {last_new}, in {last_sign}.'),
    ],
    'blueNo': 'No. Every month of 2027 has only one Full Moon, so there is no monthly blue moon this year.',
    'blueYes': 'Yes. {month} has two Full Moons, and the second one is a blue moon.',
    'totalYes': 'The total solar eclipse of 2027 takes place on {date}, at the New Moon in {sign}.',
    'totalNo': 'There is no total solar eclipse in 2027.',
}

FULL_NAMES = ['Wolf Moon', 'Snow Moon', 'Worm Moon', 'Pink Moon', 'Flower Moon', 'Strawberry Moon', 'Buck Moon',
              'Sturgeon Moon', 'Harvest Moon', "Hunter's Moon", 'Beaver Moon', 'Cold Moon']
CORN_MOON = 'Corn Moon'   # September's name when October has the Harvest Moon

NEW_THEME = {
    'aries': 'Start something bold and take the first step yourself.',
    'taurus': 'Plant seeds for money, comfort and steady growth.',
    'gemini': 'Begin a course, a conversation or a writing project.',
    'cancer': 'Fresh start at home and with family; nurture yourself.',
    'leo': 'Launch a creative project and let yourself be seen.',
    'virgo': 'New habits for health, work and daily order.',
    'libra': 'Fresh start in love and partnerships; seek balance.',
    'scorpio': 'Deep renewal; let go of fear and transform.',
    'sagittarius': 'Plan a trip, a study or a new adventure.',
    'capricorn': 'Set serious goals for career and the year ahead.',
    'aquarius': 'Join new groups and start an original idea.',
    'pisces': 'Dream, pray, create and listen to your intuition.',
}
FULL_THEME = {
    'aries': 'Courage peaks; release anger and act for yourself.',
    'taurus': 'Money and security matters come to a head.',
    'gemini': 'News arrives; finish talks and paperwork.',
    'cancer': 'Emotions run high; family matters come to light.',
    'leo': 'Recognition for your efforts; follow your heart.',
    'virgo': 'Work and health results show; clear the clutter.',
    'libra': 'Relationships reach a turning point; restore balance.',
    'scorpio': 'Secrets surface; let go of what you hold too tight.',
    'sagittarius': 'Truth comes out; a journey or lesson completes.',
    'capricorn': 'Career results appear; responsibilities peak.',
    'aquarius': 'Friendships and freedom; break an old pattern.',
    'pisces': 'Endings and forgiveness; rest and let go.',
}
ECLIPSE_THEME = {
    'solar': ('A solar eclipse is a supercharged New Moon: a door opens, often suddenly. What begins now in the area '
              'of life ruled by {sign} grows over the next six months.'),
    'lunar': ('A lunar eclipse is a supercharged Full Moon: something reaches its end or comes to light. Matters '
              'connected to {sign} reach a turning point.'),
}

# ------------------------------------------------------------------ sign calculators
UI.update({
    'birthChart': 'Birth Chart',
    'calculators': 'Free sign calculators',
    'name': 'Name', 'optional': 'Optional', 'dob': 'Date of birth', 'tob': 'Time of birth',
    'day': 'Day', 'month': 'Month', 'year': 'Year', 'hour': 'Hour', 'minute': 'Minute',
    'unknown': "I don't know the birth time", 'pob': 'Place of birth',
    'cityPh': 'Type the city name, e.g. New York',
    'cityErr': 'Please choose the city of birth from the list.',
    'cityHint': 'The place of birth is optional when the birth time is unknown.',
    'loading': 'Calculating…',
})

CALC_JS = {
    'your': 'Your {point} sign is {sign}',
    'points': {'asc': 'Rising', 'moon': 'Moon', 'venus': 'Venus', 'sun': 'Sun'},
    'or': 'or',
    'changed': 'It changed signs on your birthday. Add your birth time to know which one is yours.',
    'needTime': 'Your rising sign needs the exact time and city of birth. Add them above to see it.',
    'more': 'More about {sign}',
    'resultTitle': 'Your result',
    'fullChart': 'See your full birth chart',
    'badDate': 'Please check the date of birth.',
    'error': 'Something went wrong. Please try again.',
}

CALCS = {
    'rising-sign-calculator.html': {
        'want': 'asc', 'timeRequired': True, 'button': 'Find my rising sign',
        'link': 'Rising sign calculator',
        'title': 'Rising Sign Calculator: Find Your Ascendant Free | Emy Astro',
        'description': ('Find your rising sign (Ascendant) free in seconds. Enter your birth date, exact time and '
                        'city to see your rising sign, its degree and what it says about you.'),
        'h1': 'Rising Sign Calculator',
        'lead': ('Your rising sign, or Ascendant, is the zodiac sign that was rising on the eastern horizon at the '
                 'moment you were born. It shapes your first impression, your style and the way you meet the world. '
                 'Enter your birth details to find yours.'),
        'sections': [
            ('What is a rising sign?', [
                ('The rising sign is the doorway of your birth chart. While your Sun sign describes who you are at '
                 'the core, your rising sign describes how you come across: your body language, your first reactions '
                 'and the impression people have before they really know you.'),
                ('It also sets up the twelve houses of your chart, so it decides which area of life each planet '
                 'falls in. That is why astrologers ask for your rising sign before anything else.'),
            ]),
            ('Why your birth time matters', [
                ('The Ascendant moves through all twelve signs in a single day, changing sign about every two hours. '
                 'Two people born on the same day in the same city can have completely different rising signs. '
                 'Use the time written on your birth certificate if you can, and choose the city where you were born, '
                 'not where you live now.'),
                ('The calculator works out the time zone and daylight saving time of your birth place for you, '
                 'including historical changes, so you only need the local clock time.'),
            ]),
            ('Rising sign, Sun sign and Moon sign', [
                ('Your Sun sign is your core identity and purpose, your Moon sign is your emotional world and what '
                 'you need to feel safe, and your rising sign is your outer style. Together they are called the Big '
                 'Three, and they describe you far better than your Sun sign alone.'),
            ]),
        ],
        'listTitle': 'The 12 rising signs at a glance',
        'list': {
            'aries': 'Direct, energetic and quick to act; people see a confident starter.',
            'taurus': 'Calm, steady and warm; a grounded presence with natural charm.',
            'gemini': 'Curious, chatty and youthful; quick wit and lively eyes.',
            'cancer': 'Gentle, caring and protective; people feel safe around you.',
            'leo': 'Warm, bright and noticed; a natural presence in any room.',
            'virgo': 'Neat, observant and helpful; calm, modest and precise.',
            'libra': 'Charming, polite and stylish; you put people at ease.',
            'scorpio': 'Intense, private and magnetic; a deep and steady gaze.',
            'sagittarius': 'Friendly, open and adventurous; an easy laugh and big plans.',
            'capricorn': 'Serious, capable and reserved; people trust you early.',
            'aquarius': 'Original, friendly and a little unusual; you stand apart.',
            'pisces': 'Soft, dreamy and kind; a gentle, artistic aura.',
        },
        'faqs': [
            ('How do I find my rising sign?',
             'Enter your date of birth, the exact time and the city where you were born. The calculator works out '
             'the sign that was rising on the eastern horizon at that moment, which is your rising sign.'),
            ('Can I find my rising sign without my birth time?',
             'Not reliably. The rising sign changes about every two hours, so without the birth time it could be '
             'almost any sign. If you know roughly when you were born, try the earliest and latest times to see '
             'whether the sign changes.'),
            ('Is my rising sign more important than my Sun sign?',
             'Neither is more important. The Sun is your core self and the rising sign is how you meet the world. '
             'Many astrologers read the daily horoscope for both your Sun sign and your rising sign.'),
            ('Why does another website show a different rising sign?',
             'Almost always because of the birth time or the time zone. A wrong daylight saving setting moves the '
             'chart by an hour. This calculator uses the historical time zone rules of your birth city.'),
        ],
    },
    'moon-sign-calculator.html': {
        'want': 'moon', 'timeRequired': False, 'button': 'Find my Moon sign',
        'link': 'Moon sign calculator',
        'title': 'Moon Sign Calculator: What Is My Moon Sign? | Emy Astro',
        'description': ('Find your Moon sign free. Enter your date of birth to see the sign the Moon was in when '
                        'you were born and what it says about your emotions and needs.'),
        'h1': 'Moon Sign Calculator',
        'lead': ('Your Moon sign shows your emotional nature: what you need to feel safe, how you react under '
                 'stress and what comforts you. Enter your birth details to find the sign the Moon was in when you '
                 'were born.'),
        'sections': [
            ('What is a Moon sign?', [
                ('The Moon is the fastest body in the sky and the most personal one in your chart. It describes your '
                 'moods, your instincts, your memories and the way you care for others and want to be cared for.'),
                ('People often feel their Moon sign describes them better than their Sun sign, especially in close '
                 'relationships and at home.'),
            ]),
            ('Do I need my birth time?', [
                ('Usually not. The Moon stays in each sign for about two and a half days, so the date alone is often '
                 'enough. If the Moon changed signs on your birthday, the calculator shows both possible signs, and '
                 'your birth time tells you which one is yours.'),
            ]),
        ],
        'listTitle': 'The 12 Moon signs at a glance',
        'list': {
            'aries': 'Quick feelings that flare and pass; you need freedom and action.',
            'taurus': 'Calm and loyal; you need comfort, touch and stability.',
            'gemini': 'You process feelings by talking; you need variety and conversation.',
            'cancer': 'Deep and caring; you need home, family and closeness.',
            'leo': 'Warm and generous; you need to feel appreciated and admired.',
            'virgo': 'Practical and attentive; you show love through help and care.',
            'libra': 'Gentle and fair; you need harmony and a loving partner.',
            'scorpio': 'Intense and private; you need trust and deep loyalty.',
            'sagittarius': 'Optimistic and free; you need space, travel and meaning.',
            'capricorn': 'Reserved and responsible; you need respect and security.',
            'aquarius': 'Independent and friendly; you need freedom and understanding.',
            'pisces': 'Sensitive and intuitive; you need calm, art and compassion.',
        },
        'faqs': [
            ('How do I find my Moon sign?',
             'Enter your date of birth. If you know your birth time and city, add them for the most exact result.'),
            ('Can I find my Moon sign without a birth time?',
             'Yes, in most cases. The Moon spends about two and a half days in each sign. If it changed signs on your '
             'birthday, you will see both signs, and your birth time decides between them.'),
            ('What is the difference between a Sun sign and a Moon sign?',
             'The Sun sign is your identity and purpose; the Moon sign is your emotional self and what you need to '
             'feel at home. Reading both gives a much fuller picture.'),
        ],
    },
    'venus-sign-calculator.html': {
        'want': 'venus', 'timeRequired': False, 'button': 'Find my Venus sign',
        'link': 'Venus sign calculator',
        'title': 'Venus Sign Calculator: Your Love Style in Astrology | Emy Astro',
        'description': ('Find your Venus sign free and learn how you love, what attracts you and what you need in a '
                        'relationship. Enter your date of birth to see it.'),
        'h1': 'Venus Sign Calculator',
        'lead': ('Venus shows how you love: what attracts you, how you show affection, your taste and the way you '
                 'enjoy life and money. Enter your birth date to find your Venus sign.'),
        'sections': [
            ('What is a Venus sign?', [
                ('Venus is the planet of love, beauty and pleasure. Its sign in your chart describes your romantic '
                 'style, what you find beautiful and how you want to be treated in a relationship.'),
                ('Comparing Venus signs is one of the first things astrologers look at in compatibility, because it '
                 'shows whether two people express love in the same language.'),
            ]),
            ('Do I need my birth time?', [
                ('No. Venus stays in a sign for about a month, and sometimes much longer, so your date of birth is '
                 'enough. On the rare day Venus changed signs, the calculator shows both options.'),
            ]),
        ],
        'listTitle': 'The 12 Venus signs at a glance',
        'list': {
            'aries': 'Bold and direct in love; you enjoy the chase and honesty.',
            'taurus': 'Loyal and sensual; you love comfort, touch and gifts.',
            'gemini': 'Playful and curious; you fall for a sharp mind and good talk.',
            'cancer': 'Tender and devoted; you love by caring and protecting.',
            'leo': 'Romantic and generous; you love grand gestures and admiration.',
            'virgo': 'Thoughtful and loyal; you show love through acts of service.',
            'libra': 'Charming and romantic; you love beauty, balance and partnership.',
            'scorpio': 'Deep and passionate; you want total trust and loyalty.',
            'sagittarius': 'Free and fun; you love adventure, laughter and honesty.',
            'capricorn': 'Serious and faithful; you build love to last.',
            'aquarius': 'Friendly and unusual; you need friendship and freedom first.',
            'pisces': 'Dreamy and selfless; you love with your whole heart.',
        },
        'faqs': [
            ('How do I find my Venus sign?', 'Enter your date of birth. The calculator finds the sign Venus was in on that day.'),
            ('What does my Venus sign say about love?',
             'It shows what attracts you, how you express affection and what makes you feel loved. It is one of the '
             'most useful placements for understanding relationships.'),
            ('Can my Venus sign be the same as my Sun sign?',
             'Yes, often. Venus never moves far from the Sun, so it is always in your Sun sign or within two signs '
             'of it.'),
        ],
    },
    'big-three-calculator.html': {
        'want': 'sun,moon,asc', 'timeRequired': False, 'button': 'Find my Big Three',
        'link': 'Big Three calculator (Sun, Moon and rising)',
        'title': 'Big Three Calculator: Sun, Moon and Rising Signs | Emy Astro',
        'description': ('Find your Big Three free: your Sun, Moon and rising signs, with what each one means. Enter '
                        'your date, time and place of birth.'),
        'h1': 'Big Three Calculator',
        'lead': ('Your Big Three are your Sun, Moon and rising signs, the three pillars of your birth chart. Enter '
                 'your birth details to find all three at once and read what each one says about you.'),
        'sections': [
            ('What are the Big Three?', [
                ('The Sun sign is your core self: your identity, purpose and the energy you shine. The Moon sign is '
                 'your inner world: emotions, instincts and what you need to feel safe. The rising sign is your outer '
                 'self: the impression you make and the way you start things.'),
                ('Knowing all three explains why two people with the same Sun sign can be so different.'),
            ]),
            ('What you need', [
                ('Your date of birth gives your Sun and usually your Moon sign. Your rising sign needs the exact birth '
                 'time and the city where you were born. Without a birth time you will still see your Sun and Moon.'),
            ]),
        ],
        'listTitle': None,
        'list': None,
        'faqs': [
            ('What are my Big Three in astrology?',
             'Your Sun sign, your Moon sign and your rising sign (Ascendant). Together they describe your core, your '
             'emotions and your outer style.'),
            ('Which of the Big Three is the most important?',
             'All three matter. The Sun is the centre of the chart, the Moon is the most personal point and the '
             'rising sign sets up the houses, so astrologers always read them together.'),
            ('Can I find my Big Three without a birth time?',
             'You can find your Sun sign and usually your Moon sign. The rising sign needs the exact time of birth.'),
        ],
    },
}

# ------------------------------------------------------------------ "<sign> horoscope today"
DAILY = {
    'title': '{sign} Horoscope Today: Love, Work and Mood | Emy Astro',
    'description': ("Today's {sign} horoscope: your free daily reading for love, work, money and mood, worked out "
                    'from the real positions of the planets and updated every day.'),
    'h1': '{sign} Horoscope Today',
    'lead': ('Your free {sign} horoscope for today and tomorrow, worked out from where the planets really are and '
             'read through the houses of your sign. It changes every day with the sky.'),
    'loading': 'Reading the sky…',
    'howTitle': 'How this horoscope works',
    'how': ('Each day the Moon, Venus, Mars, Mercury, the Sun and Jupiter fall in a different house counted from '
            '{sign}. The Moon sets your mood, Venus your love life, Mars and Mercury your work and money, the Sun '
            'the theme of the month and Jupiter where luck is waiting. Nothing here is written by hand for a '
            'random day: it follows the real sky.'),
    'personalTitle': 'Make it personal',
    'personal': ('A Sun sign horoscope fits everyone born under {sign}. Your own birth chart is more exact: with your '
                 'birth time the houses start from your rising sign. Many people read both, their Sun sign and their '
                 'rising sign.'),
    'personalCta': 'Get your personal daily horoscope',
    'risingCta': 'Find your rising sign',
    'aboutTitle': 'About {sign}',
    'datesLabel': 'Dates', 'elementLabel': 'Element', 'rulerLabel': 'Ruling planet',
    'othersTitle': 'Horoscope today for the other signs',
    'faqs': [
        ('When is {sign} season?', '{sign} season runs from {dates} each year, while the Sun moves through {sign}.'),
        ("What is {sign}'s ruling planet?", "{sign}'s ruling planet is {ruler}."),
        ('Should I read the horoscope for my Sun sign or my rising sign?',
         'Read both. The Sun sign horoscope describes your inner focus for the day; the rising sign horoscope is '
         'often more accurate for events, because the houses of your chart start from your rising sign.'),
        ('How often is the {sign} horoscope updated?',
         'Every day. The reading is worked out from the positions of the planets for today and tomorrow, so it '
         'changes as the sky changes.'),
    ],
}
SIGN_FACTS = {
    'aries': ('March 21 to April 19', 'Fire', 'Mars'),
    'taurus': ('April 20 to May 20', 'Earth', 'Venus'),
    'gemini': ('May 21 to June 20', 'Air', 'Mercury'),
    'cancer': ('June 21 to July 22', 'Water', 'the Moon'),
    'leo': ('July 23 to August 22', 'Fire', 'the Sun'),
    'virgo': ('August 23 to September 22', 'Earth', 'Mercury'),
    'libra': ('September 23 to October 22', 'Air', 'Venus'),
    'scorpio': ('October 23 to November 21', 'Water', 'Pluto (traditionally Mars)'),
    'sagittarius': ('November 22 to December 21', 'Fire', 'Jupiter'),
    'capricorn': ('December 22 to January 19', 'Earth', 'Saturn'),
    'aquarius': ('January 20 to February 18', 'Air', 'Uranus (traditionally Saturn)'),
    'pisces': ('February 19 to March 20', 'Water', 'Neptune (traditionally Jupiter)'),
}
SIGN_ABOUT = {
    'aries': ('The first sign of the zodiac, Aries is pure beginning: brave, direct and impatient to act. People '
              'born under the Ram lead from the front, love a challenge and recover quickly from setbacks.'),
    'taurus': ('Taurus is the sign of steady growth and the good things in life. Patient, loyal and practical, the '
               'Bull builds slowly and holds on to what it values, from people to comfort and security.'),
    'gemini': ('Gemini is the curious mind of the zodiac. Quick, witty and endlessly social, the Twins love news, '
               'ideas and conversation, and they need variety the way others need sleep.'),
    'cancer': ('Cancer is the heart of the zodiac: protective, intuitive and deeply loyal to family and home. '
               'The Crab feels everything and remembers everything, and it cares for others by instinct.'),
    'leo': ('Leo is the sign of warmth, pride and creative fire. Generous and loyal, the Lion wants to shine and '
            'to make the people it loves shine too, and it brings joy wherever it goes.'),
    'virgo': ('Virgo is the sign of skill, service and fine detail. Thoughtful and modest, Virgo improves '
              'everything it touches and shows love through practical help and care.'),
    'libra': ('Libra is the sign of balance, beauty and partnership. Charming and fair, Libra looks for harmony in '
              'every relationship and finds it hard to choose when others might be hurt.'),
    'scorpio': ('Scorpio is the sign of depth, passion and transformation. Private and fiercely loyal, Scorpio '
                'never does anything halfway and sees what others try to hide.'),
    'sagittarius': ('Sagittarius is the sign of freedom, faith and adventure. Optimistic and honest, the Archer '
                    'is always aiming at the next horizon, a new place, a new idea or a bigger truth.'),
    'capricorn': ('Capricorn is the sign of ambition, discipline and lasting success. Serious but quietly funny, '
                  'the Goat climbs step by step and is built for the long run.'),
    'aquarius': ('Aquarius is the sign of the future, friendship and original ideas. Independent and humane, '
                 'Aquarius thinks for itself and wants a better world for everyone.'),
    'pisces': ('Pisces is the last sign of the zodiac: dreamy, compassionate and deeply intuitive. The Fish feel '
               'what others feel and find their strength in art, faith and kindness.'),
}

UI.update({'bySign': 'Horoscope today by sign', 'signToday': '{sign} horoscope today'})
UI.update({'signCompat': '{sign} compatibility with every sign', 'compatBySign': 'Zodiac compatibility by sign'})
