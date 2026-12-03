/* ============================================================================
   Seed Data (16 Real GitHub Repositories, Blogs, Tools, Thoughts, Inbox)
   & LocalStorage Persistence
============================================================================ */

const DEFAULT_DATA = {
  profile: {
    name: 'Abbosov Muhammadjon',
    role: 'Middle Full-stack Developer',
    location: 'Tashkent, Uzbekistan',
    avatar: 'assets/avatar.jpg',
  },

  projects: [
    {
      id: 'abduqodir-ai-portfolio',
      featured: true,
      category: 'Web',
      name: 'abduqodir_ai — AI Video Creator Portfolio & CMS',
      repo: 'https://abduqodirai.netlify.app',
      status: 'Client Production',
      badge: 'Hidden Admin • Telegram CMS',
      summary: {
        uz: 'AI video yaratuvchi Abduqodir Abdujalilov uchun buyurtma asosida yaratilgan zamonaviy portfolio: yashirin /#admin paneli, Telegram Bot CMS, jonli YouTube obunachi sinxronizatsiyasi va tezkor buyurtma formasi.',
        en: 'Custom client portfolio for AI video creator Abduqodir Abdujalilov featuring a hidden /#admin CMS, Telegram Bot management, live YouTube subscriber auto-sync, and instant inquiry alerts.',
      },
      details: {
        uz: 'Saytning minimalistik dizayni, ranglar uyg‘unligi va sahifa/bo‘limlar soni aynan mijozning o‘z xohishi va talabi asosida — ortiqcha shovqinsiz, tez va konversiyaga yo‘naltirilgan formatda ishlab chiqildi. Tashqi tomondan ixcham ko‘ringani bilan, orqa fonda kuchli serverless arxitektura ishlaydi: public interfeysda umuman tugmasi bo‘lmagan yashirin /#admin boshqaruv paneli (Hero, statistika, xizmatlar, natija rasmlari, platformalar va Inbox CRUD), telefon orqali saytni boshqarish va mijoz xabarlarini darhol qabul qilish uchun Telegram Bot CMS (/sync, /inbox, /addstat, /photo1), hamda Netlify Functions + Blobs kesh yordamida YouTube obunachilarini avtomatik yangilab turuvchi jonli modul. Live: abduqodirai.netlify.app | GitHub: github.com/abbosov1/client-portfolio',
        en: 'The clean minimalist design and exact single-page section layout were crafted strictly according to the client’s personal preferences for maximum speed and conversion. Under the hood runs a full serverless CMS on Netlify Functions & Blobs: a stealth /#admin dashboard (zero public buttons), a Telegram Bot CMS with instant client inquiry alerts and remote content updates, plus automated live YouTube subscriber syncing.',
      },
      stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Netlify Functions', 'Netlify Blobs', 'Telegram Bot API'],
      metric: 'Live + Bot CMS',
    },
    {
      id: 'sadoai',
      featured: true,
      category: 'AI/ML',
      name: 'SadoAI — Multilingual AI Voice Studio',
      repo: 'https://github.com/abbosov1/SadoAI',
      status: 'Production / Active',
      badge: 'Voice AI • TTS & Cloning',
      summary: {
        uz: 'O‘zbek, rus va ingliz tillaridagi matnni sun’iy ovozga aylantiruvchi va qisqa audio namunadan yangi ovoz klonlovchi AI studiya.',
        en: 'Multilingual AI voice studio converting Uzbek, Russian, and English text to speech with zero-shot voice cloning.',
      },
      details: {
        uz: 'OmniVoice, Kokoro ONNX, Chatterbox Uzbek va F5-TTS modellarini birlashtirgan yagona platforma. Tayyor ovozlar kutubxonasi, audio sintezi, ovoz klonlash, foydalanuvchi autentifikatsiyasi va rollarga asoslangan admin/CMS tizimiga ega.',
        en: 'Unifies OmniVoice, Kokoro ONNX, Chatterbox Uzbek, and F5-TTS engines. Features a voice library, synthesis pipeline, voice cloning, authentication, and role-based admin/CMS.',
      },
      stack: ['Python', 'FastAPI', 'SQLite', 'JavaScript', 'F5-TTS', 'Kokoro ONNX'],
      metric: '4 TTS Engines',
    },
    {
      id: 'miqdora',
      featured: true,
      category: 'Web',
      name: 'Miqdora (uzb-solutions-hub)',
      repo: 'https://github.com/abbosov1/uzb-solutions-hub',
      status: 'Active Product',
      badge: 'FinTech • AI Advisor',
      summary: {
        uz: 'O‘zbekiston oilalari uchun daromad-xarajat, qarz yuki, to‘y rejalashtirgich va AI-maslahatchini o‘z ichiga olgan moliya ilovasi.',
        en: 'Family finance platform tailored for Uzbekistan with income/expense tracking, debt analytics, wedding planner, and AI financial advisor.',
      },
      details: {
        uz: 'Oylik tushum va sarf balansini real vaqtda hisoblaydi. Qarzdorlik modulida daromadga nisbatan qarz yuki, to‘y rejalashtirgichida esa mehmonlar soni va xarajatlar bo‘yicha oylik jamg‘arma rejasi tuziladi. O‘zbek va rus tillarida ishlaydi.',
        en: 'Calculates monthly cashflow, debt-to-income ratio, and wedding budget savings targets. Includes persistent AI advisor chat history with UZ/RU localization.',
      },
      stack: ['React', 'TanStack Router', 'TypeScript', 'Supabase', 'Vite'],
      metric: 'UZ / RU + AI',
    },
    {
      id: 'unixon',
      featured: true,
      category: 'Web',
      name: 'Unixon — DTM Prep Platform',
      repo: 'https://github.com/abbosov1/unixon',
      status: 'Monorepo',
      badge: 'EdTech • Next.js 16',
      summary: {
        uz: 'O‘zbekiston abituriyentlari uchun DTM testlari, xatolar tahlili, grant/kontrakt kalkulyatori va AI yordamchi platformasi.',
        en: 'University admission & DTM exam preparation platform for Uzbekistan with analytics, grant/contract calculator, and AI tutor.',
      },
      details: {
        uz: 'Universitetlar katalogi, DTM testlari, urinishlar tarixi, xatolar ustida ishlash, kasbga yo‘naltirish va ko‘p darajali admin panellari. O‘zbek, rus va ingliz tillarini qo‘llab-quvvatlaydi.',
        en: 'Features university catalog, DTM practice tests, mistake review, career guidance, and multi-tier admin dashboards across UZ, RU, and EN.',
      },
      stack: ['Next.js 16', 'React 19', 'Express', 'MongoDB', 'Turborepo'],
      metric: '3 Languages',
    },
    {
      id: 'campus-chaos',
      featured: true,
      category: 'Mobile',
      name: 'Campus Chaos (party-game)',
      repo: 'https://github.com/abbosov1/party-game',
      status: 'Multiplayer',
      badge: 'React Native • WS',
      summary: {
        uz: 'Talabalar va do‘stlar uchun telefon orqali bitta xonaga ulanib o‘ynaladigan real-time Mafia/party mobil o‘yini.',
        en: 'Real-time multiplayer Mafia/party mobile game where friends join via short room codes with automated game master.',
      },
      details: {
        uz: 'WebSocket orqali FastAPI backend bilan doimiy sinxronizatsiya. Avtomatik game master, sinxron taymerlar, maxfiy rollar (Mafia, Doctor, Detective) va o‘yindan chiqqanlar uchun alohida "ghost" chat.',
        en: 'Real-time FastAPI WebSocket sync, automated game master, secret role distribution, synchronized timers, and dedicated ghost chat for eliminated players.',
      },
      stack: ['React Native', 'Expo', 'TypeScript', 'FastAPI', 'WebSocket'],
      metric: 'Real-Time WS',
    },
    {
      id: 'miami-music',
      featured: true,
      category: 'Web',
      name: 'Miami Music Records (Web + Bot)',
      repo: 'https://github.com/abbosov1/miami',
      status: 'Unified Deploy',
      badge: 'Full-Stack + Bot',
      summary: {
        uz: 'Musiqa labeli uchun ommaviy web-sayt, admin panel, YouTube sinxronizatsiya va demo qabul qiluvchi Telegram bot.',
        en: 'Unified music label platform combining a public showcase site, admin CMS, YouTube sync, and Telegram demo submission bot.',
      },
      details: {
        uz: 'Sayt artistlar, relizlar va playlistlarni ko‘rsatadi. Telegram bot artistlardan audio demo qabul qilib, sayt bilan umumiy PostgreSQL bazasiga saqlaydi.',
        en: 'Displays label artists, releases, and playlists while the aiogram bot collects artist audio demos directly into a shared PostgreSQL database.',
      },
      stack: ['Next.js', 'Prisma', 'PostgreSQL', 'Python', 'aiogram'],
      metric: 'Shared Postgres',
    },
    {
      id: 'royal-hotel',
      featured: true,
      category: 'Backend',
      name: 'Royal Tashkent Hotel Booking',
      repo: 'https://github.com/abbosov1/Royal-Tashkent-Hotel',
      status: 'Full-Stack',
      badge: 'FastAPI • Docker',
      summary: {
        uz: 'Mehmonxona xonalarini ko‘rish, sanalar bo‘yicha narx hisoblash, bron yaratish va admin boshqaruvi web-ilovasi.',
        en: 'Hotel room booking web application with dynamic pricing, guest cabinet, promo codes, and admin management.',
      },
      details: {
        uz: 'Ro‘yxatdan o‘tish/kirish, JWT cookie auth, email tasdiqlash, parol tiklash, promo-kodlar va ko‘p tilli interfeys. Administrator xonalar, bronlar va foydalanuvchilarni to‘liq boshqaradi.',
        en: 'Includes JWT cookie authentication, booking lifecycle management, promo codes, multilingual UI, and containerized Docker deployment.',
      },
      stack: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Jinja2', 'JWT', 'Docker'],
      metric: 'Dockerized',
    },
    {
      id: 'trade-xauusd',
      featured: false,
      category: 'AI/ML',
      name: 'Trade — XAU/USD Quant & Paper-Trading',
      repo: 'https://github.com/abbosov1/trade',
      status: 'Paper Mode Only',
      badge: 'Quant Research',
      summary: {
        uz: 'XAU/USD bozor ma’lumotlarini tahlil qilish, risk limitlarini hisoblash va paper-trading simulyatsiyasi platformasi (live trading o‘chiq).',
        en: 'XAU/USD market analysis, risk sizing, and paper-trading research terminal (live trading intentionally disabled).',
      },
      details: {
        uz: 'Tarixiy va kelayotgan bozor ma’lumotlari asosida signal va riskni baholaydi. Pozitsiya hajmi va risk limitlarini hisoblaydi. Real savdo roboti emas — quant tadqiqot va paper-trading terminali.',
        en: 'Analyzes gold/USD market regimes, calculates position sizing and risk limits, and visualizes signals on Lightweight Charts in strict paper-trading mode.',
      },
      stack: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Next.js', 'Lightweight Charts'],
      metric: 'Paper-Trading',
    },
    {
      id: 'unixon-platform',
      featured: false,
      category: 'Backend',
      name: 'unixon-platform — Unixon API Backend',
      repo: 'https://github.com/abbosov1/unixon-platform',
      status: 'Serverless API',
      badge: 'Node.js • MongoDB',
      summary: {
        uz: 'Unixon platformasining universitetlar, DTM testlari, OTP autentifikatsiya va rollarni boshqaruvchi serverless API backend’i.',
        en: 'Serverless REST API powering Unixon with university catalogs, DTM tests, email OTP, and scoped university admin roles.',
      },
      details: {
        uz: 'Zod validatsiyasi, JWT autentifikatsiya, email OTP va universitet administratori faqat o‘z universiteti ma’lumotlarini tahrirlay oladigan RBAC tizimiga ega.',
        en: 'Built with Zod validation, JWT auth, email OTP verification, and fine-grained RBAC deployed on Vercel Serverless.',
      },
      stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Zod'],
      metric: 'Vercel Serverless',
    },
    {
      id: 'ifs-classes',
      featured: false,
      category: 'Web',
      name: 'IFS-classes — Student Portal (Next.js)',
      repo: 'https://github.com/abbosov1/IFS-classes',
      status: 'Web + TG Alerts',
      badge: 'Next.js 14 • MongoDB',
      summary: {
        uz: 'IFS talabalari uchun haftalik dars jadvali, guruh/shaxsiy chat, sinfdoshlar va Telegram dars eslatmalari portali.',
        en: 'Student portal with weekly timetables, direct & group chat, classmate directory, and Telegram class start notifications.',
      },
      details: {
        uz: 'Talabalar dashboard’idan dars holatini kuzatadi, xabarlashadi va profilini boshqaradi. Admin jadvallarni boshqaradi, Telegram bot esa dars boshlanishi haqida ogohlantiradi.',
        en: 'Full student workspace with admin schedule controls and automated Telegram bot reminders before classes begin.',
      },
      stack: ['Next.js 14', 'React', 'TypeScript', 'MongoDB', 'Tailwind', 'Telegram Bot'],
      metric: 'TG Integrated',
    },
    {
      id: 'fastapi-ifs',
      featured: false,
      category: 'Backend',
      name: 'IFS Student Portal (FastAPI Variant)',
      repo: 'https://github.com/abbosov1/fastapi-postgres-jwt-app',
      status: 'Alt Architecture',
      badge: 'FastAPI • Postgres',
      summary: {
        uz: 'IFS talabalar portalining FastAPI + PostgreSQL varianti: jadval, davomat, uy vazifalari, tadbirlar va boy chat funksiyalari.',
        en: 'Alternative FastAPI + PostgreSQL implementation of IFS Student Portal with attendance, homework, events, and rich messaging.',
      },
      details: {
        uz: 'Xabarni tahrirlash, o‘chirish, forward, pin va reaction qilish imkoniyatlari, JWT cookie auth, cron eslatma endpointlari va Docker konfiguratsiyasi.',
        en: 'Supports message edit/delete/forward/pin/reactions, server-rendered Jinja2 + REST API, cron reminder endpoints, and Docker.',
      },
      stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'Jinja2', 'Docker'],
      metric: 'REST + SSR',
    },
    {
      id: 'schedule-bot',
      featured: false,
      category: 'Bots',
      name: 'schedule-bot — Smart Task Reminder Bot',
      repo: 'https://github.com/abbosov1/schedule-bot',
      status: 'Async Bot',
      badge: 'aiogram • Scheduler',
      summary: {
        uz: 'Vazifa yaratish, UTC vaqt mintaqasini moslash va kunlik/haftalik takroriy eslatmalar yuboruvchi ko‘p tilli Telegram bot.',
        en: 'Multilingual Telegram task scheduler bot supporting timezone-aware UTC normalization and daily/weekly recurring reminders.',
      },
      details: {
        uz: 'Foydalanuvchidan vazifa nomi, izoh, sana/vaqt va takrorlanish turini yig‘adi. Async scheduler bazadan vaqti kelgan eslatmalarni avtomatik yuboradi (UZ/RU/EN).',
        en: 'Built on aiogram and async SQLAlchemy with automated background scheduling across Uzbek, Russian, and English.',
      },
      stack: ['Python', 'aiogram', 'SQLAlchemy Async', 'PostgreSQL'],
      metric: 'UZ / RU / EN',
    },
    {
      id: 'miami-lable',
      featured: false,
      category: 'Bots',
      name: 'miami_lable — Music Demo Submission Bot',
      repo: 'https://github.com/abbosov1/miami_lable',
      status: 'Railway Worker',
      badge: 'aiogram 3 • asyncpg',
      summary: {
        uz: 'Artistlardan trek ma’lumoti va audio demo fayllarini Telegram orqali yig‘ib administratorga uzatuvchi bot.',
        en: 'Dedicated Telegram bot collecting artist metadata and audio demo submissions with automatic language detection.',
      },
      details: {
        uz: 'Telegram tiliga qarab avtomatik UZ/RU/EN interfeysda ishlaydi. Ma’lumotlarni PostgreSQL (asyncpg) bazasiga saqlaydi va Railway’da doimiy polling servisi sifatida joylashtiriladi.',
        en: 'Runs as a persistent Dockerized polling worker on Railway with asyncpg PostgreSQL storage.',
      },
      stack: ['Python', 'aiogram 3', 'PostgreSQL', 'asyncpg', 'Docker'],
      metric: '24/7 Worker',
    },
    {
      id: 'django-posts',
      featured: false,
      category: 'Backend',
      name: 'Django-posts-site — Blog CMS',
      repo: 'https://github.com/abbosov1/Django-posts-site',
      status: 'Web App',
      badge: 'Django • Jazzmin',
      summary: {
        uz: 'Kategoriyalar, teglar, qidiruv, sahifalash, ko‘rishlar hisoblagichi va CKEditor’ga ega Django blog platformasi.',
        en: 'Full-featured Django blog platform with categories, tags, search, pagination, view counter, and CKEditor.',
      },
      details: {
        uz: 'Foydalanuvchi ro‘yxatdan o‘tish shakli, boy matn muharriri (CKEditor), Pillow bilan rasm qayta ishlash va Jazzmin zamonaviy admin paneli.',
        en: 'Includes rich-text editing via CKEditor, Pillow image handling, user registration, and customized Jazzmin admin UI.',
      },
      stack: ['Python', 'Django', 'Pillow', 'CKEditor', 'Jazzmin'],
      metric: 'Full CMS',
    },
    {
      id: 'fastapi-crud',
      featured: false,
      category: 'Backend',
      name: 'FastAPI — CRUD & Learning Lab',
      repo: 'https://github.com/abbosov1/FastAPI',
      status: 'Study Prototype',
      badge: 'FastAPI • Pydantic',
      summary: {
        uz: 'FastAPI, SQLAlchemy va PostgreSQL asosida postlar uchun RESTful CRUD API va backend qaydlari.',
        en: 'Hands-on FastAPI & PostgreSQL learning prototype implementing full RESTful CRUD endpoints with Pydantic schemas.',
      },
      details: {
        uz: 'GET, POST, PUT, DELETE endpointlari, SQLAlchemy ORM modellari va ma’lumotlarni Pydantic bilan validatsiya qilish amaliyoti.',
        en: 'Covers REST lifecycle, SQLAlchemy ORM modeling, and strict request/response schema validation.',
      },
      stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Pydantic', 'psycopg2'],
      metric: 'Prototype',
    },
    {
      id: 'my-portfolio',
      featured: false,
      category: 'Web',
      name: 'my-portfolio — Previous Netlify Site',
      repo: 'https://github.com/abbosov1/my-portfolio',
      status: 'Legacy v1',
      badge: 'HTML/CSS/JS',
      summary: {
        uz: 'Netlify’da joylashtirilgan oldingi shaxsiy portfolio sayti: loyihalar, ko‘nikmalar, ta’lim, yutuqlar va aloqa bo‘limlari.',
        en: 'Previous personal portfolio hosted on Netlify featuring projects, skills, education, achievements, FAQ, and contact form.',
      },
      details: {
        uz: 'Sof HTML, CSS va Vanilla JavaScript yordamida yozilgan, tema almashtirgich va interaktiv menyuga ega boshlang‘ich portfolio.',
        en: 'Zero-dependency HTML/CSS/JS personal website configured for instant Netlify deployment.',
      },
      stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Netlify'],
      metric: 'abbosov.netlify.app',
    },
    {
      id: 'abbosov1-profile',
      featured: false,
      category: 'Web',
      name: 'abbosov1 — GitHub Developer Profile',
      repo: 'https://github.com/abbosov1/abbosov1',
      status: 'Profile README',
      badge: 'GitHub Profile',
      summary: {
        uz: 'GitHub profil sahifasidagi asosiy README, ko‘nikmalar statistikasi va loyihalarga yo‘naltiruvchi developer profili.',
        en: 'GitHub profile README repository showcasing bio, tech stack badges, and quick navigation to active repositories.',
      },
      details: {
        uz: 'github.com/abbosov1 sahifasining tashrif qog‘ozi — dasturchi profili va ochiq kodli faoliyat ko‘rsatkichlari.',
        en: 'Serves as the public developer landing card on github.com/abbosov1.',
      },
      stack: ['Markdown', 'GitHub Actions', 'Profile Stats'],
      metric: '17 Public Repos',
    },
  ],

  blogs: [
    {
      id: 'b_abduqodir_client',
      category: 'DevLog',
      date: '2026-12-03',
      readTime: '5 min',
      title: 'Mijoz loyihasi: AI Video Creator uchun yashirin Admin Panel va Telegram Bot CMS’li portfolio',
      excerpt: 'Abduqodir Abdujalilov (abduqodir_ai) uchun yaratilgan real buyurtma: mijoz xohishiga mos minimalistik dizayn ortida qanday kuchli serverless CMS va Telegram bot arxitekturasi ishlaydi?',
      content: 'Yaqinda AI video yaratuvchi Abduqodir Abdujalilov (@abduqodir_ai) uchun shaxsiy portfolio platformasini ishlab chiqib, production’ga chiqardik (abduqodirai.netlify.app).\n\nLoyihaning eng muhim jihati shundaki, saytning vizual dizayni, minimalistik uslubi hamda sahifalar va bo‘limlar soni aynan mijozning o‘z xohishi va talabiga qarab belgilandi. Kontent yaratuvchiga ortiqcha murakkab menyular emas, balki tashrif buyuruvchini bir necha soniyada natijalar bilan ishontiradigan va darhol buyurtma berishga olib keladigan ixcham, tez va toza sayt kerak edi.\n\nTashqi tomondan yengil va zamonaviy ko‘ringani bilan, orqa fonda to‘liq professional boshqaruv tizimini qurdik:\n• Yashirin Admin Panel (/#admin): oddiy tashrif buyuruvchilar uchun saytda birorta ham admin tugmasi yo‘q. Faqat egasi maxfiy manzil orqali kirib Hero matnlari, statistika, xizmatlar, isbot rasmlari, platformalar va mijozlardan kelgan Inbox xabarlarni o‘zgartira oladi.\n• Telegram Bot CMS va tezkor xabarnoma: saytdagi tezkor aloqa formasidan yuborilgan har bir buyurtma soniyalar ichida egasining Telegram botiga tushadi. Bundan tashqari, egasi kompyuterga o‘tirmasdan ham Telegram bot orqali (/sync, /addstat, /addservice, /photo1) saytdagi ma’lumot va rasmlarni yangilashi mumkin.\n• Avtomatik YouTube obunachi sinxronizatsiyasi: Netlify Functions va 1 soatlik Netlify Blobs kesh orqali YouTube kanaldagi obunachilar soni saytda qo‘lda kiritmasdan avtomatik yangilanib turadi.\n• Toza modulli arxitektura: hech qanday og‘ir freymvorksiz, sof HTML/CSS/JS modullarga ajratilgan, Light/Dark rejimli va mobil qurilmalarda chaqmoqdek tez ochiladigan kod.\n\nNatija — mijoz xohlaganidek didli va ixcham dizayn, hamda dasturchisiz ham yillar davomida oson boshqariladigan kuchli serverless tizim!',
      code: `// Netlify Function: Live YouTube Sync + Blobs Cache\nexport async function getLiveSocialStats({ forceRefresh = false } = {}) {\n  const cached = await store.get('social-stats-cache', { type: 'json' });\n  if (!forceRefresh && cached && Date.now() - cached.updatedAt < 3600_000) {\n    return { ...cached, fromCache: true };\n  }\n  const youtube = await fetchYouTubeSubscribers('AbduqodirAI');\n  const result = { youtube, updatedAt: Date.now() };\n  await store.setJSON('social-stats-cache', result);\n  return result;\n}`,
    },
    {
      id: 'b1',
      category: 'AI/ML',
      date: '2026-11-28',
      readTime: '6 min',
      title: 'SadoAI: O‘zbek tilida bir nechta TTS modellarni FastAPI’da birlashtirish',
      excerpt: 'OmniVoice, Kokoro ONNX, Chatterbox Uzbek va F5-TTS modellarini bitta asinxron inference pipeline’da boshqarish tajribasi.',
      content: 'Ko‘p tilli ovoz studiyasini qurishda eng katta muammo — har bir TTS modelining o‘ziga xos audio format, GPU xotira sarfi va kutish vaqtiga (latency) ega ekanligidir.\n\nSadoAI arxitekturasida biz umumiy Engine Interface yaratdik: FastAPI so‘rovni qabul qiladi, modelni lazy-load qiladi va tayyor WAV oqimini streaming orqali foydalanuvchiga qaytaradi.',
      code: `class BaseTTSEngine(Protocol):\n    async def synthesize(self, text: str, voice_id: str) -> bytes: ...\n\n@app.post("/api/v1/tts")\nasync def generate_speech(req: TTSRequest):\n    engine = engine_registry.get(req.engine)\n    audio_bytes = await engine.synthesize(req.text, req.voice_id)\n    return Response(content=audio_bytes, media_type="audio/wav")`,
    },
    {
      id: 'b2',
      category: 'Lifehack',
      date: '2026-11-18',
      readTime: '4 min',
      title: 'aiogram 3 + asyncpg: Telegram botlarni Docker’da 0% uzilishsiz yurgizish',
      excerpt: 'Miami Music demo bot va Schedule botda qo‘llangan connection pooling, graceful shutdown va UTC vaqt mintaqasi lifehacklari.',
      content: 'Telegram botlar 24/7 ishlaganda PostgreSQL ulanishlari uzilib qolishi yoki vaqt mintaqasi (UTC+5 vs UTC) aralashib ketishi tez-tez uchraydi.\n\nEng yaxshi yechim — barcha sanalarni bazada doim UTC (TIMESTAMPTZ) formatida saqlash, asyncpg pool’da min_size/max_size berish va bot to‘xtaganda on_shutdown hook orqali poolni toza yopish.',
      code: `async def on_startup(dp: Dispatcher):\n    dp["pool"] = await asyncpg.create_pool(\n        dsn=settings.DATABASE_URL, min_size=2, max_size=10\n    )\n\nasync def on_shutdown(dp: Dispatcher):\n    await dp["pool"].close()`,
    },
    {
      id: 'b3',
      category: 'Backend',
      date: '2026-11-05',
      readTime: '5 min',
      title: 'FastAPI + WebSocket bilan Real-Time Multiplayer (Campus Chaos)',
      excerpt: 'React Native Expo ilovasi bilan sinxron taymerlar, maxfiy rollar va ghost-chatni qanday muammosiz sinxronlash mumkin?',
      content: 'Party o‘yinlarida har bir o‘yinchining ekrani aynan bir soniyada yangilanishi kerak. Biz FastAPI ichida RoomManager klassini yozdik: har bir xona o‘zining WebSocket ulanishlar ro‘yxatini va server-side taymerini ushlab turadi.\n\nMaxfiy rollar (Mafia/Doctor/Detective) umumiy broadcast qilinmaydi — faqat tegishli player_id soketiga personal_message orqali yuboriladi.',
      code: `async def broadcast_room(self, room_code: str, payload: dict):\n    for ws in list(self.rooms.get(room_code, [])):\n        try:\n            await ws.send_json(payload)\n        except Exception:\n            self.disconnect(room_code, ws)`,
    },
    {
      id: 'b4',
      category: 'DevLog',
      date: '2026-10-22',
      readTime: '3 min',
      title: 'iOS Liquid Glass effektini WebGL’siz — faqat SVG feDisplacementMap bilan yaratish',
      excerpt: 'Sahifani og‘irlashtirmasdan haqiqiy optik sinish va suzib o‘tuvchi shisha linzalar (Glisse uslubi) qanday ishlaydi?',
      content: 'WebGL shaderlar mobil qurilmalarda batareyani tez tugatadi. Buning o‘rniga SVG feTurbulence + feDisplacementMap + CSS backdrop-filter kombinatsiyasi orqali yengil, 60 FPS tezlikda ishlaydigan Liquid Glass effektini olish mumkin.',
      code: `.liquid-pill-lens {\n  backdrop-filter: url(#liquid-glass-filter) blur(14px) saturate(220%);\n  transition: transform 0.58s cubic-bezier(0.32, 1.18, 0.36, 1);\n}`,
    },
    {
      id: 'b5',
      category: 'Lifehack',
      date: '2026-12-02',
      readTime: '4 min',
      title: 'Git lifehacklari: reflog, stash va cherry-pick bilan yo‘qolgan kodni 5 soniyada qaytarish',
      excerpt: 'Tasodifan git reset --hard qilib yubordingizmi? Vahimaga tushmang — Git ichida deyarli hech narsa darhol o‘chib ketmaydi.',
      content: 'Ko‘pchilik dasturchilar git reset --hard yoki noto‘g‘ri rebase qilganda soatlab yozgan kodi yo‘qoldi deb o‘ylaydi. Aslida Git barcha HEAD harakatlarini 30–90 kun davomida reflog jurnalida saqlaydi.\n\n1) git reflog orqali oldingi commit hash’ini toping va git reset --hard HEAD@{2} bilan bir soniyada qaytaring.\n2) Yarim qolgan ishni vaqtincha yashirish uchun git stash push -m "login-fix" ishlating.\n3) Boshqa branch’dagi faqat bitta kerakli commitni olish uchun git cherry-pick <hash> yetarli.',
      code: `# Yo'qolgan commitni topish va qaytarish\ngit reflog\ngit reset --hard HEAD@{2}\n\n# Faqat 1 ta commitni boshqa branchdan olish\ngit cherry-pick 8516c46`,
    },
    {
      id: 'b6',
      category: 'Lifehack',
      date: '2026-11-30',
      readTime: '4 min',
      title: 'Docker image hajmini 1.2GB dan 120MB gacha kichraytirish (Multi-Stage Build)',
      excerpt: 'FastAPI va Next.js loyihalarni Railway/VPS ga soniyalar ichida deploy qilish uchun eng samarali Dockerfile lifehacki.',
      content: 'Oddiy python:3.12 image’i 1GB dan oshadi, ustiga gcc va build kutubxonalari qo‘shilsa container juda og‘irlashib ketadi.\n\nYechim — Multi-Stage Build: 1-bosqichda (builder) barcha paketlarni wheel yoki virtual environment’ga o‘rnatasiz, 2-bosqichda esa python:3.12-slim ichiga faqat tayyor .venv va ilova kodini ko‘chirasiz. Natija: deploy 5x tezlashadi va server xotirasi tejaladi.',
      code: `FROM python:3.12-slim AS builder\nWORKDIR /app\nRUN python -m venv /opt/venv\nENV PATH="/opt/venv/bin:$PATH"\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\nFROM python:3.12-slim\nCOPY --from=builder /opt/venv /opt/venv\nENV PATH="/opt/venv/bin:$PATH"\nWORKDIR /app\nCOPY . .\nCMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
    },
    {
      id: 'b7',
      category: 'Backend',
      date: '2026-11-26',
      readTime: '6 min',
      title: 'PostgreSQL indekslari: sekin so‘rovni 2 sekunddan 12 millisekundga tushirish',
      excerpt: 'EXPLAIN ANALYZE qanday o‘qiladi, qachon B-Tree, qachon Composite Index va qachon Partial Index ishlatish kerak?',
      content: 'Jadvalda 500 000 qator bo‘lganda WHERE status = \'active\' AND user_id = 42 kabi so‘rov index’siz Seq Scan qiladi va butun jadvalni aylanib chiqadi.\n\nEng avval so‘rov oldiga EXPLAIN ANALYZE qo‘yib, qayerda Seq Scan ketayotganini ko‘ring. Agar doim bitta filtr (masalan is_deleted = false) ishlatilsa, Partial Index yarating — u oddiy indeksdan 3–5 barobar kam joy egallaydi va chaqmoqdek ishlaydi.',
      code: `-- Sekin so'rovni tekshirish\nEXPLAIN ANALYZE\nSELECT * FROM bookings WHERE user_id = 42 AND status = 'confirmed';\n\n-- Tezkor Partial Composite Index\nCREATE INDEX CONCURRENTLY idx_bookings_user_confirmed\nON bookings (user_id, created_at DESC)\nWHERE status = 'confirmed';`,
    },
    {
      id: 'b8',
      category: 'Backend',
      date: '2026-11-21',
      readTime: '5 min',
      title: 'FastAPI’da xavfsiz JWT Auth: Access + Refresh Token va HttpOnly Cookie',
      excerpt: 'Tokenni localStorage’da saqlash nega XSS hujumiga ochiq va HttpOnly + SameSite=Lax cookie bilan buni qanday yopish mumkin?',
      content: 'Ko‘p frontend loyihalarda JWT token localStorage’ga yoziladi. Lekin saytga birorta zararli JS skript (XSS) tushsa, u localStorage’dagi barcha tokenlarni osongina o‘g‘irlaydi.\n\nXavfsiz arxitektura: Access tokenni qisqa umrli (15 daqiqa) qiling, Refresh tokenni esa HttpOnly, Secure va SameSite=Lax cookie’da saqlang. Brauzer uni har so‘rovda avtomatik yuboradi, JavaScript esa unga umuman kira olmaydi.',
      code: `response.set_cookie(\n    key="refresh_token",\n    value=refresh_jwt,\n    httponly=True,\n    secure=True,\n    samesite="lax",\n    max_age=60 * 60 * 24 * 7\n)`,
    },
    {
      id: 'b9',
      category: 'AI/ML',
      date: '2026-11-15',
      readTime: '5 min',
      title: 'Structured Output (JSON Schema) bilan AI API’dan 100% barqaror javob olish',
      excerpt: 'LLM dan “iltimos faqat JSON qaytar” deb so‘rash o‘rniga Pydantic Schema bilan qat’iy tiplangan javob olish usuli.',
      content: 'AI bilan production servis qurganda eng ko‘p uchraydigan bug — model JSON atrofiga ```json ... ``` qo‘shib yuborishi yoki birorta kalitni tushirib qoldirishi natijasida backend crash bo‘lishidir.\n\nYechim — Structured Output: Pydantic modelini to‘g‘ridan-to‘g‘ri API schema sifatida uzatasiz. Shunda model faqat siz belgilagan maydonlar va tiplarda javob berishga majbur bo‘ladi.',
      code: `class LeadAnalysis(BaseModel):\n    intent: Literal["project", "consulting", "spam"]\n    budget_tier: Literal["low", "medium", "high"]\n    summary: str\n\n# Model har doim aynan LeadAnalysis sxemasida javob qaytaradi`,
    },
    {
      id: 'b10',
      category: 'Lifehack',
      date: '2026-11-10',
      readTime: '3 min',
      title: 'Linux terminalda 3x tezroq ishlash: fzf, ripgrep (rg) va tmux lifehacklari',
      excerpt: 'Har kuni minglab qator kod va loglar ichidan kerakli fayl yoki buyruqni 1 soniyada topish uchun 3 ta eng zo‘r vosita.',
      content: 'Standart grep va Ctrl+R o‘rniga zamonaviy CLI vositalarni o‘rnatsangiz, terminaldagi tezligingiz keskin oshadi:\n\n• ripgrep (rg): .gitignore ni avtomatik hurmat qiladi va katta loyihalarda grep’dan 10x tezroq qidiradi.\n• fzf: Ctrl+R bosganda barcha buyruqlar tarixidan fuzzy-search qiladi.\n• tmux: SSH uzilib qolsa ham serverdagi jarayonlar va oynalaringiz o‘chib ketmaydi.',
      code: `# Loyiha ichida "FastAPI" so'zini 0.05 soniyada topish\nrg "FastAPI" --type py\n\n# SSH sessiyani saqlab qolish\ntmux new -s backend\n# Qayta ulanish:\ntmux attach -t backend`,
    },
    {
      id: 'b11',
      category: 'AI/ML',
      date: '2026-11-02',
      readTime: '6 min',
      title: 'RAG (Retrieval-Augmented Generation): O‘z PDF va bazangiz bilan gaplashuvchi AI',
      excerpt: 'Modelni qaytadan o‘qitmasdan (fine-tune qilmasdan) unga kompaniya hujjatlari asosida aniq javob berishni qanday o‘rgatish mumkin?',
      content: 'Fine-tuning qimmat va yangi ma’lumot qo‘shilganda eskirib qoladi. RAG arxitekturasida esa hujjatlar kichik bo‘laklarga (chunk) bo‘linadi, embedding vektorga aylantirilib PostgreSQL (pgvector) ga saqlanadi.\n\nFoydalanuvchi savol berganda eng yaqin 4–5 ta bo‘lak topiladi va LLM’ga kontekst sifatida uzatiladi. Natija: minimal xato (hallucination) va soniyalar ichida yangilanadigan bilim bazasi.',
      code: `-- pgvector bilan eng yaqin 5 ta hujjat bo'lagini topish\nSELECT content, 1 - (embedding <=> $1::vector) AS similarity\nFROM doc_chunks\nORDER BY embedding <=> $1::vector\nLIMIT 5;`,
    },
    {
      id: 'b12',
      category: 'Backend',
      date: '2026-10-28',
      readTime: '4 min',
      title: 'Redis Caching bilan API yuklamasini 80% ga kamaytirish (FastAPI)',
      excerpt: 'Tez-tez o‘qiladigan, lekin kam o‘zgaradigan endpointlarni (katalog, statistika, profil) Redis’da keshlash pattern’i.',
      content: 'Har bir sahifa ochilganda PostgreSQL’ga bir xil og‘ir JOIN so‘rovini yuborish serverni tez charchatadi.\n\nCache-Aside pattern’i juda oddiy: avval Redis’dan kalit bo‘yicha tekshiring. Bor bo‘lsa — 1 ms da qaytaring; yo‘q bo‘lsa — bazadan olib, TTL (masalan 300 soniya) bilan Redis’ga yozib qo‘ying.',
      code: `async def get_catalog_cached(redis, db):\n    cached = await redis.get("catalog:v1")\n    if cached:\n        return json.loads(cached)\n    rows = await db.fetch_catalog()\n    await redis.setex("catalog:v1", 300, json.dumps(rows))\n    return rows`,
    },
    {
      id: 'b13',
      category: 'AI/ML',
      date: '2026-10-18',
      readTime: '4 min',
      title: 'ONNX Runtime: AI modellarni qimmat GPU’siz, oddiy CPU’da 4x tezlatish',
      excerpt: 'SadoAI (Kokoro ONNX) tajribasidan: PyTorch modelini ONNX formatiga o‘tkazish va INT8 quantization orqali arzon VPS’da ishlatish.',
      content: 'Ko‘p startaplarda GPU server oyiga $200–$500 turadi. Vaholanki, kichik va o‘rta TTS/NLP modellarini ONNX Runtime’ga o‘tkazib, INT8 quantization qilinsa, oddiy 4 vCPU serverda ham real-time (RTF < 0.3) tezlikda ishlaydi.',
      code: `import onnxruntime as ort\n\nsess_opts = ort.SessionOptions()\nsess_opts.intra_op_num_threads = 4\nsess_opts.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL\nsession = ort.InferenceSession("model_int8.onnx", sess_opts, providers=["CPUExecutionProvider"])`,
    },
    {
      id: 'b14',
      category: 'Lifehack',
      date: '2026-10-12',
      readTime: '3 min',
      title: 'Kod yozish tezligini oshiruvchi 6 ta VS Code / IDE lifehacki',
      excerpt: 'Sichqonchaga tegmasdan bir nechta qatorni baravar tahrirlash, fayllar aro sakrash va refaktoring qilish sirlari.',
      content: 'Har kuni kichik harakatlardan 30–40 daqiqa tejash mumkin:\n\n• Ctrl+D — bir xil so‘zlarni ketma-ket belgilab baravar o‘zgartirish.\n• Alt + ↑ / ↓ — qatorni yoki blokni yuqoriga/pastga ko‘chirish.\n• Ctrl+P — fayl nomini yozib darhol ochish.\n• F2 — funksiya yoki o‘zgaruvchini butun loyiha bo‘ylab xavfsiz qayta nomlash (Rename Symbol).\n• Ctrl+Shift+L — fayldagi barcha mos keluvchi so‘zlarni bir zarbda tanlash.',
      code: `Ctrl + D         -> Keyingi mos so'zni qo'shib belgilash\nCtrl + Shift + L -> Barcha mos so'zlarni birga tanlash\nAlt + Up / Down  -> Qatorni ko'chirish\nF2               -> Butun loyihada Rename Symbol`,
    },
    {
      id: 'b15',
      category: 'DevLog',
      date: '2026-10-05',
      readTime: '5 min',
      title: 'Netlify Blobs + Telegram Bot = $0 ga Serverless CMS (abbosovm.uz arxitekturasi)',
      excerpt: 'Alohida backend server va baza sotib olmasdan, Telegram bot orqali statik saytning ma’lumotlari va rasmini jonli yangilash.',
      content: 'Portfolio va kichik biznes saytlari uchun alohida VPS ijaraga olish shart emas. Netlify Functions + Netlify Blobs bepul tarifida JSON ma’lumotlarni soniyaning ulushlarida o‘qish va yozish mumkin.\n\nTelegram Webhook’ni /api/telegram-webhook funksiyasiga ulab, faqat o‘z Chat ID ingizga ruxsat bersangiz — telefoningizdagi Telegram’dan turib saytga maqola, loyiha, fikr va hatto yangi avatar yuklay olasiz!',
      code: `// Telegram botdan rasm kelganda Netlify Blobs ga saqlash\nconst store = getStore('abbosov-portfolio-v4');\nawait store.setJSON('site-data', { ...data, profile: { ...profile, avatar: dataUrl } });`,
    },
    {
      id: 'b16',
      category: 'DevLog',
      date: '2026-09-25',
      readTime: '4 min',
      title: 'Next.js App Router: Server va Client Componentlarni to‘g‘ri ajratish qoidalari',
      excerpt: 'Har fayl tepasiga "use client" yozish nega saytni sekinlashtiradi va bundle hajmini 2x kamaytirish usuli.',
      content: 'Next.js 14–16 da barcha komponentlar sukut bo‘yicha Server Component hisoblanadi. Agar sahifa boshiga "use client" qo‘yib yuborsangiz, butun daraxt brauzerga JS sifatida yuklanadi.\n\nOltin qoida: ma’lumot yuklash va SEO qismlarini Server Component’da qoldiring, "use client" ni esa faqat haqiqatan interaktiv bo‘lgan kichik tugma, modal yoki forma komponentlariga tushiring.',
      code: `// page.tsx (Server Component — 0 KB client JS)\nexport default async function Page() {\n  const projects = await db.project.findMany();\n  return <ProjectFilterClient initialProjects={projects} />;\n}`,
    },
  ],

  tools: [
    { id: 't1', name: 'Python & FastAPI', category: 'Backend', desc: 'Asinxron REST API, WebSocket, SQLAlchemy va AI servislar uchun asosiy stek.' },
    { id: 't2', name: 'PostgreSQL & MongoDB', category: 'Backend', desc: 'Relyatsion (asyncpg, Prisma) va hujjatli (Mongoose) ma’lumotlar bazalari.' },
    { id: 't3', name: 'aiogram 3', category: 'Backend', desc: 'Yuqori yuklamali, ko‘p tilli Telegram botlar va scheduler tizimlari.' },
    { id: 't4', name: 'PyTorch / ONNX / F5-TTS', category: 'AI/ML', desc: 'Ovoz sintezi (TTS), voice cloning va ML inference pipeline’lari.' },
    { id: 't5', name: 'Next.js 16 & React 19', category: 'Frontend', desc: 'Zamonaviy SSR/App Router web-ilovalar, TypeScript va Tailwind CSS.' },
    { id: 't6', name: 'TanStack & Supabase', category: 'Frontend', desc: 'Tezkor SaaS ilovalar (Miqdora) va real-time auth/DB integratsiyasi.' },
    { id: 't7', name: 'React Native & Expo', category: 'Mobile', desc: 'iOS va Android uchun kross-platforma mobil ilovalar va o‘yinlar.' },
    { id: 't8', name: 'Docker, Linux & Vercel', category: 'DevOps', desc: 'Konteynerizatsiya, Railway workerlar, Vercel serverless va Netlify CI/CD.' },
  ],

  thoughts: [
    { id: 'th1', date: '2026-12-01', tag: 'Engineering', text: 'Yaxshi arxitektura — bu 6 oydan keyin ham o‘zingizning kodingizni ochib, 2 daqiqada tushuna olishingizdir.' },
    { id: 'th2', date: '2026-11-24', tag: 'AI/ML', text: 'O‘zbek tilidagi AI mahsulotlar (SadoAI kabi) hozir eng katta imkoniyat eshigi — sifatli lokal dataset va tezkor UX hamma narsani hal qiladi.' },
    { id: 'th3', date: '2026-11-12', tag: 'Design', text: 'Animatsiya shunchaki bezak emas — suzib o‘tuvchi Liquid Glass linza foydalanuvchiga qayerdan qayerga o‘tganini ongsiz ravishda tushuntiradi.' },
    { id: 'th4', date: '2026-10-30', tag: 'Backend', text: 'FastAPI + PostgreSQL + Docker kombinatsiyasi bilan har qanday MVP’ni bir hafta ichida production’ga chiqarish mumkin.' },
  ],

  inbox: [
    {
      id: 'm1',
      date: '2026-12-01 14:20',
      name: 'Azizbek Karimov',
      email: 'azizbek@startup.uz',
      subject: 'AI Voice & Telegram Bot integratsiyasi',
      message: 'Salom Muhammadjon! SadoAI loyihangiz juda yoqdi. Bizning call-center uchun shunga o‘xshash o‘zbekcha ovozli bot qila olamizmi?',
    },
  ],
};

function mergeWithDefaults(parsed) {
  const src = parsed && typeof parsed === 'object' ? parsed : {};
  const deletedBlogIds = Array.isArray(src.deletedBlogIds) ? src.deletedBlogIds : [];

  let mergedBlogs;
  if (Array.isArray(src.blogs) && src.blogs.length) {
    const existingIds = new Set(src.blogs.map((b) => b.id));
    const missingSeedBlogs = DEFAULT_DATA.blogs.filter(
      (b) => !existingIds.has(b.id) && !deletedBlogIds.includes(b.id)
    );
    mergedBlogs = [...src.blogs, ...missingSeedBlogs];
  } else {
    mergedBlogs = DEFAULT_DATA.blogs.filter((b) => !deletedBlogIds.includes(b.id));
  }

  return {
    profile: {
      ...DEFAULT_DATA.profile,
      ...(src.profile && typeof src.profile === 'object' ? src.profile : {}),
    },
    projects: Array.isArray(src.projects) && src.projects.length ? src.projects : DEFAULT_DATA.projects,
    blogs: mergedBlogs,
    deletedBlogIds,
    tools: Array.isArray(src.tools) && src.tools.length ? src.tools : DEFAULT_DATA.tools,
    thoughts: Array.isArray(src.thoughts) && src.thoughts.length ? src.thoughts : DEFAULT_DATA.thoughts,
    inbox: Array.isArray(src.inbox) ? src.inbox : DEFAULT_DATA.inbox,
  };
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
    return mergeWithDefaults(JSON.parse(raw));
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function applyProfileToDOM() {
  const profile = (appData && appData.profile) || DEFAULT_DATA.profile;
  const avatarSrc = profile.avatar || DEFAULT_DATA.profile.avatar;

  const sideImg = document.getElementById('sidebar-avatar-img');
  const mobImg = document.getElementById('mobile-avatar-img');
  const nameEl = document.getElementById('profile-name');
  const roleEl = document.getElementById('profile-role');
  const locEl = document.getElementById('profile-location');

  if (sideImg) sideImg.src = avatarSrc;
  if (mobImg) mobImg.src = avatarSrc;
  if (nameEl) nameEl.textContent = profile.name || DEFAULT_DATA.profile.name;
  if (roleEl) roleEl.textContent = profile.role || DEFAULT_DATA.profile.role;
  if (locEl) locEl.textContent = profile.location || DEFAULT_DATA.profile.location;
}

async function fetchRemoteData() {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    if (!res.ok) return false;
    const payload = await res.json();
    if (payload && payload.initialized && payload.data) {
      appData = mergeWithDefaults({ ...appData, ...payload.data });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      } catch (e) {}
      applyProfileToDOM();
      renderCurrentPage(true);
      return true;
    }
  } catch (e) {
    // Running locally without Netlify Functions — keep localStorage/DEFAULT_DATA
  }
  return false;
}

async function syncAdminDataToServer() {
  const email = sessionStorage.getItem('abbosov_admin_email');
  const password = sessionStorage.getItem('abbosov_admin_pass');
  if (!email || !password) return false;

  try {
    const res = await fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'sync', email, password, data: appData }),
    });
    if (res.ok) return true;
  } catch (e) {
    // Offline/local mode fallback
  }
  return false;
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (e) {
    console.warn('localStorage save error:', e);
  }
  if (typeof isAdminAuth !== 'undefined' && isAdminAuth) {
    syncAdminDataToServer();
  }
}
