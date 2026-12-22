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
