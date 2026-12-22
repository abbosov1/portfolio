/* ============================================================================
   Seed Data (Projects, Blogs, Tools, Thoughts, Inbox)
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
      "id": "ml-studio",
      "featured": true,
      "category": "AI/ML",
      "name": "ML Studio",
      "repo": "",
      "siteUrl": "https://abbosov-ml-portfolio.static.hf.space/lab.html",
      "status": "Live demo",
      "badge": "Interactive ML portfolio",
      "summary": {
        "uz": "11 ta ilovani bir joyda sinang. Har birida ishlaydigan demo, GitHub kodi va model qanday tekshirilgani bor.",
        "en": "Explore 11 independent apps with live demos, source code, evaluation results and limitations."
      },
      "details": {
        "uz": "Har bir bo‘limda alohida ilovani ochish yoki shu yerda sinash mumkin. Uy-joy va mijozlar hisoblagichlari internet bo‘lmaganda ham ishlaydi. Murakkab hisoblar uchun mahalliy FastAPI versiyasi mavjud.",
        "en": "Open the apps directly or try them inside the Studio. Housing and churn run offline in the interview package. The local FastAPI edition includes extra tools for heavier workloads."
      },
      "stack": [
        "Python",
        "FastAPI",
        "scikit-learn",
        "ONNX",
        "MLflow",
        "Prometheus"
      ],
      "metric": "11 projects"
    },
    {
      "id": "uzbeksearch",
      "featured": true,
      "category": "AI/ML",
      "name": "UzbekSearch",
      "repo": "https://github.com/abbosov1/UzbekSearch",
      "siteUrl": "https://abbosov-uzbeksearch.static.hf.space/",
      "status": "Live demo",
      "badge": "Product search",
      "summary": {
        "uz": "8 671 ta taklif orasida narx va model bo‘yicha qidirish, rasm orqali toifani aniqlash va narx tarixini solishtirish.",
        "en": "Search 8,671 offers by budget and memory, compare historical prices and identify a category from a photo."
      },
      "details": {
        "uz": "“mackbook 1000 dollargacha” deb yozing. 17 ta taklifdan birini saqlang. Narx tarixi bor taklifda kuzatuvlarni oching. Avval budjet va qurilma talablari ajratiladi. Qolgan takliflar matn, belgilar va ixtiyoriy E5 orqali saralanadi. CLIP rasmdan toifani taxmin qiladi. Katalogdagi narxlar kuzatuv sanasiga tegishli. 41 guruhda bir nechta do‘kon bor. Rang va SIM turi farq qilishi mumkin.",
        "en": "Compare six stores, including 41 cross-store groups. Dated offers can differ by colour and SIM variant. Search 8,671 offers by budget and memory, compare historical prices and identify a category from a photo."
      },
      "stack": [
        "Python",
        "FastAPI",
        "ONNX Runtime",
        "E5",
        "scikit-learn"
      ],
      "metric": "8,671 offers"
    },
    {
      "id": "fraud-detection",
      "featured": false,
      "category": "AI/ML",
      "repo": "https://github.com/abbosov1/FraudDetection",
      "name": "Fraud Detection",
      "siteUrl": "https://abbosov-fraud-detection.static.hf.space/",
      "metric": "AP 0.7825",
      "status": "Live demo",
      "badge": "Transaction risk",
      "summary": {
        "uz": "Anonim tranzaksiyalarni CSV orqali tekshiring. Xavf chegarasini o‘zgartiring va operator uchun navbatni yuklab oling.",
        "en": "Rank anonymous transactions from CSV, tune the review threshold and export a queue for manual review."
      },
      "details": {
        "uz": "Ikki sun’iy operatsiyani tekshiring. CSV namunasini qayta yuklang, chegarani o‘zgartiring va navbatni saqlang. V1–V28 anonim belgilar va summa asosida 85 ta daraxt ball beradi. Belgilarni birma-bir o‘rtacha qiymatga almashtirib ta’siri ko‘rsatiladi. Brauzerda 132 ta signal, 59 ta haqiqiy holat. Average precision 0,7825. Inson ko‘rib chiqishi shart. Ball bloklash qarorini bermaydi.",
        "en": "On a chronological test, 59 of 74 fraud cases were in 132 browser alerts. Average precision 0.7825. Decisions require human review. Rank anonymous transactions from CSV, tune the review threshold and export a queue for manual review."
      },
      "stack": [
        "Python",
        "Gradient boosting",
        "Isolation Forest",
        "JavaScript"
      ]
    },
    {
      "id": "ai-job-matcher",
      "featured": false,
      "category": "AI/ML",
      "repo": "https://github.com/abbosov1/AIJobMatcher",
      "name": "AI Job Matcher",
      "siteUrl": "https://abbosov-ai-job-matcher.static.hf.space/",
      "metric": "853 roles",
      "status": "Live demo",
      "badge": "Semantic search",
      "summary": {
        "uz": "PDF yoki Word rezyumeni 853 ta vakansiya tavsifi bilan taqqoslang. Mos ko‘nikmalarni va CV’da uchramagan talablarni ko‘ring.",
        "en": "Match a PDF or Word CV against 853 job descriptions and inspect both overlapping and missing skills."
      },
      "details": {
        "uz": "CV matnini kiriting yoki PDF yuklang. Talablarni alohida qo‘shib, rezyumeda ko‘rinmagan ko‘nikmalarni ko‘ring. Ko‘nikma mosligi va E5 vektorlari asosida eng yaqin tavsiflar tartiblanadi. Natijada kompaniya, lavozim va ko‘nikmalar chiqadi. Tarixiy tavsiflar. Beshta sinov so‘rovi bilan tekshirilgan. Moslik ishga kirish ehtimolini bildirmaydi.",
        "en": "Historical descriptions ranked with E5 and explicit skills. Five title probes do not measure hiring outcomes. Match a PDF or Word CV against 853 job descriptions and inspect both overlapping and missing skills."
      },
      "stack": [
        "Python",
        "Multilingual E5",
        "semantic search",
        "WebAssembly"
      ]
    },
    {
      "id": "smart-traffic",
      "featured": false,
      "category": "AI/ML",
      "repo": "https://github.com/abbosov1/SmartTraffic",
      "name": "Smart Traffic",
      "siteUrl": "https://abbosov-smart-traffic.static.hf.space/",
      "metric": "YOLOv10n",
      "status": "Live demo",
      "badge": "Computer vision",
      "summary": {
        "uz": "Video yuklang, hisob chizig‘ini tanlang va har ikki yo‘nalishdagi transportni sanang. Natijani CSV formatida saqlang.",
        "en": "Upload a road video, set the counting line, track vehicles in both directions and export crossing events."
      },
      "details": {
        "uz": "Namunada kadrni o‘zgartiring yoki qisqa video tanlang. Hisob chizig‘ini qo‘yib, ikki yo‘nalish natijasini yuklang. YOLOv10 transportni topadi. Brauzer harakat bo‘yicha obyektlarni kuzatib, markaz chiziqdan o‘tganda hodisa yozadi. Brauzer 240 ta tanlangan kadrgacha tahlil qiladi. Yopilib qolish va kamera silkinishi hisobga ta’sir qiladi. Namuna qo‘lda tasdiqlanmagan.",
        "en": "Runs YOLOv10n on up to 240 sampled frames and exports crossings. Occlusion and camera motion can affect counts. Upload a road video, set the counting line, track vehicles in both directions and export crossing events."
      },
      "stack": [
        "Python",
        "YOLOv10n",
        "tracking",
        "WebAssembly"
      ]
    },
    {
      "id": "energy-forecast",
      "featured": false,
      "category": "AI/ML",
      "repo": "https://github.com/abbosov1/EnergyForecast",
      "name": "Energy Forecast",
      "siteUrl": "https://abbosov-energy-forecast.static.hf.space/",
      "metric": "24 h forecast",
      "status": "Live demo",
      "badge": "Time series",
      "summary": {
        "uz": "Uch hududdagi soatlik talabni taqqoslang yoki o‘z CSV faylingizdan keyingi 24 soatni hisoblang.",
        "en": "Compare hourly demand across three zones or forecast the next 24 hours from a CSV history."
      },
      "details": {
        "uz": "Hudud va sinov sanasini tanlang. CSV namunasini yuklab olib qayta kiriting. Keyingi 24 soatni solishtiring. Soat, hafta kuni, oy va oldingi talab qiymatlari ishlatiladi. 28 kunlik testda har kungi hisob avvalgi tarixga tayanadi. Tetuan, Marokash. Uch hududdan ikkitasida avvalgi hafta qiymatini takrorlash MAE bo‘yicha yaxshiroq chiqdi.",
        "en": "Evaluated on 28 days of demand in Tetouan, Morocco. Weekly persistence beat the model on MAE in two of three zones. Compare hourly demand across three zones or forecast the next 24 hours from a CSV history."
      },
      "stack": [
        "Python",
        "Time series",
        "gradient boosting",
        "JavaScript"
      ]
    },
    {
      "id": "uzbek-handwriting",
      "featured": false,
      "category": "AI/ML",
      "repo": "https://github.com/abbosov1/UzbekHandwriting",
      "name": "Uzbek Handwriting",
      "siteUrl": "https://abbosov1.github.io/UzbekHandwriting/",
      "metric": "TrOCR · INT8",
      "status": "Live demo",
      "badge": "OCR",
      "summary": {
        "uz": "Bitta satr yozing yoki rasm yuklang. O‘zbekcha qo‘lyozma va bosma matnlarni brauzerda tanib, TXT formatida saqlang.",
        "en": "Write a line, capture a photo or upload a scan. Recognize Uzbek handwriting and printed text in your browser."
      },
      "details": {
        "uz": "Maydonga bitta satr yozing yoki surat tanlang. Qo‘lyozma va bosma matn rejimlarini solishtiring. Natijani TXT sifatida yuklang. Tasvir qirqiladi va o‘lchami moslanadi. TrOCR ketma-ket tokenlarni o‘qiydi. Tesseract bosma matnni to‘rt tilda taniydi. TrOCR birinchi safar taxminan 393 MB yuklaydi. Kursiv namuna haqiqiy qo‘lyozmalarning sifat bahosi emas.",
        "en": "TrOCR reads a single line. Tesseract covers four printed languages. Real-world handwriting accuracy has not yet been evaluated. Write a line, capture a photo or upload a scan. Recognize Uzbek handwriting and printed text in your browser."
      },
      "stack": [
        "Python",
        "Vision Transformer",
        "Tesseract",
        "WebAssembly"
      ]
    },
    {
      "id": "customer-churn",
      "featured": false,
      "category": "AI/ML",
      "repo": "https://github.com/abbosov1/CustomerChurn",
      "name": "Customer Churn",
      "siteUrl": "https://abbosov-customer-churn.static.hf.space/",
      "metric": "AUC 0.8334",
      "status": "Live demo",
      "badge": "Customer analytics",
      "summary": {
        "uz": "Bir mijoz profilini yoki CSV ro‘yxatini baholang. Shartnoma ssenariylarini solishtirib, yuqori xavfli guruhni ajrating.",
        "en": "Score a profile or CSV, compare contract scenarios and segment customers by predicted churn risk."
      },
      "details": {
        "uz": "Shartnomani oylikdan ikki yillikka o‘zgartiring. CSV ro‘yxatida xavf chegarasini surib, tanlangan guruhni saqlang. 7 043 ta IBM Telco yozuvi. Logistik regressiya oltita belgi bilan ishlaydi. Sinovga ajratilgan 1 409 mijoz uchun Brier xatosi 0,1406. Shartnoma o‘zgarganda ehtimolning farqlanishi sababiy ta’sirni isbotlamaydi.",
        "en": "ROC AUC 0.8334 on 1,409 held-out customers. Changing contract terms is a model scenario and does not establish causality. Score a profile or CSV, compare contract scenarios and segment customers by predicted churn risk."
      },
      "stack": [
        "Python",
        "Logistic regression",
        "scikit-learn",
        "JavaScript"
      ]
    },
    {
      "id": "bigsummarizer",
      "featured": true,
      "category": "AI/ML",
      "name": "BigSummarizer",
      "repo": "https://github.com/abbosov1/BigSummarizer",
      "siteUrl": "https://abbosov-bigsummarizer.static.hf.space/",
      "status": "Live demo",
      "badge": "Document search",
      "summary": {
        "uz": "Oltitagacha PDF, Word, Excel, matn yoki rasmni birgalikda o‘qing. Xulosa va aniq iqtibosni manbasi bilan ko‘ring.",
        "en": "Summarize up to six PDFs, Office files, images or text documents and retrieve passages with sources."
      },
      "details": {
        "uz": "Namuna savolini sinang. Keyin PDF va DOCX yuklab iqtibosning fayl nomi hamda sahifasini tekshiring. Skanlar OCR orqali o‘qiladi. Asl jumlalardan xulosa tuziladi. So‘zlar va ixtiyoriy semantik model savolga mos parchalarni saralaydi. Birga yuklangan fayllarda jami 180 ming belgi. Iqtibos mavzuga mos bo‘lsa ham savolga to‘liq javob bermasligi mumkin.",
        "en": "Extractive summaries and evidence across PDFs, Office documents and scans. Review the quoted context before relying on an answer. Summarize up to six PDFs, Office files, images or text documents and retrieve passages with sources."
      },
      "stack": [
        "Next.js",
        "FastAPI",
        "PyTorch",
        "Transformers",
        "pgvector",
        "Docker"
      ],
      "metric": "6 files"
    },
    {
      "id": "uzbek-sentiment-intelligence",
      "featured": true,
      "category": "AI/ML",
      "name": "Uzbek Sentiment Intelligence",
      "repo": "https://github.com/abbosov1/uzbek-sentiment-intelligence",
      "siteUrl": "https://abbosov-uzbek-sentiment-intelligence.static.hf.space/",
      "status": "Live demo",
      "badge": "Sentiment & topics",
      "summary": {
        "uz": "Sharhlarni jumlalar bo‘yicha baholang. Mavzularni solishtiring va haftalik hisobotni yuklab oling.",
        "en": "Classify feedback, compare topics and download weekly sentiment reports."
      },
      "details": {
        "uz": "Haftalik hisobot namunasini oching. “Xizmat zo‘r, lekin narxi qimmat” jumlasidagi ikki mavzuni solishtiring. Sharh bo‘laklarga ajratiladi. Model ohangni baholaydi, kalit so‘zlar mavzularni aniqlaydi. Haftalik salbiy ulush va CSV hisobot olinadi. Mavzular kesishishi mumkin. Kinoya, aralash tillar va noaniq baholar inson tekshiruvini talab qiladi.",
        "en": "Two text classifiers plus a topic and week breakdown. Keyword topics can overlap. Review uncertain predictions. Classify feedback, compare topics and download weekly sentiment reports."
      },
      "stack": [
        "Python",
        "FastAPI",
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Redis"
      ],
      "metric": "v002 + v003"
    },
    {
      "id": "tashkent-real-estate",
      "featured": true,
      "category": "AI/ML",
      "name": "Uzbekistan Real Estate",
      "repo": "https://github.com/abbosov1/tashkent-real-estate-price-predict",
      "siteUrl": "https://abbosov-tashkent-real-estate.static.hf.space/cities.html",
      "status": "Live demo",
      "badge": "Real estate",
      "summary": {
        "uz": "18 shaharda sotuv va ijara ma’lumotlarini solishtiring. 17 shaharda sotuv va 11 shaharda ijara bahosi bor.",
        "en": "Compare 18 cities, with asking price estimates for 17 sale markets and 11 rental markets."
      },
      "details": {
        "uz": "65 m² kvartirani tanlang. Avval sotuvni, keyin uzoq muddatli ijarani hisoblang. E’lon narxini yozib farqni tekshiring. 3 324 ta sotuv va 1 346 ta ijara e’loni. Maydon, xonalar, qavat, bozor va shahar bo‘yicha ikkita model hisoblaydi. Keyingi sanalarda tekshirilgan median xato sotuvda 13,49%, ijarada 20,37%. Bitim narxi noma’lum. 35 tadan kam e’lonli shaharga baho chiqarilmaydi.",
        "en": "The time holdout median error is 13.49% for asking sale prices and 20.37% for rent. Estimates need 35 listings. Compare 18 cities, with asking price estimates for 17 sale markets and 11 rental markets."
      },
      "stack": [
        "Python",
        "CatBoost",
        "TreeSHAP",
        "FastAPI",
        "Streamlit",
        "Docker"
      ],
      "metric": "18 cities"
    },
    {
      id: 'ibodat-hamrohi',
      featured: true,
      category: 'Mobile',
      name: 'Ibodat Hamrohi — Offline Islamic Companion',
      privateRepo: true,
      status: 'v0.3.0 • Offline',
      badge: 'React Native • Expo 54',
      summary: {
        uz: 'O‘zbek tilidagi 100% oflayn mobil ilova (Android/iOS + brauzer): 604 sahifalik rangli Mushaf, namoz vaqtlari, Qibla kompasi, 99 ism, tajvid audiosi, hadislar va tizim vidjetlari.',
        en: '100% offline Uzbek Islamic companion app for Android, iOS, and browser built with React Native, Expo SDK 54, TypeScript, and embedded SQLite — featuring a 604-page Mushaf, prayer timetables, Qibla, and native widgets.',
      },
      details: {
        uz: 'Birinchi ochilishda ichki SQLite bazasini qurilmaga ko‘chiradi va internetsiz ishlaydi. 83 668 ta glif hududi bilan 604 sahifalik Mushafda oyat ustiga bosib tarjima, izoh, qayd va xatcho‘p qo‘yish, kirill/lotin qidiruv, Islom.uz 2026 bo‘yicha 13 shahar namoz jadvali va Hanafiy kalibratsiya (maksimal farq 1 daqiqa), 99 ism yodlash kartochkalari, qazo/tasbeh kundaligi, Android & iOS WidgetKit vidjetlari hamda iOS 26 Liquid Glass boshqaruv elementlari mavjud.',
        en: 'Ships an embedded SQLite database for full offline operation across 604 Mushaf pages with 83,668 glyph hit-regions for tap-to-translate, bookmarks, and notes. Includes Cyrillic/Latin search, 2026 Islom.uz prayer timetables for 13 Uzbekistan cities with Hanafi calibration, Qibla compass, 99 Names spaced cards, Tajweed audio, Hadith, Android/iOS WidgetKit widgets, and iOS 26 Liquid Glass controls.',
      },
      stack: ['React Native', 'Expo SDK 54', 'TypeScript', 'SQLite', 'WidgetKit', 'Swift'],
      metric: '604-Page Mushaf',
    },
    {
      id: 'semantic-faq-search',
      featured: false,
      category: 'AI/ML',
      name: 'Semantic FAQ Search — Browser NLP',
      repo: 'https://huggingface.co/spaces/abbosov/NLP',
      siteUrl: 'https://abbosov-nlp.static.hf.space/',
      status: 'Live HF Space',
      badge: 'MiniLM • In-Browser AI',
      summary: {
        uz: 'all-MiniLM-L6-v2 modeli asosida 100% brauzerda ishlaydigan semantik FAQ qidiruv tizimi — serversiz, Hugging Face Spaces’da jonli demo.',
        en: '100% in-browser semantic FAQ search powered by all-MiniLM-L6-v2 embeddings, deployed as a live static demo on Hugging Face Spaces.',
      },
      details: {
        uz: 'Oldindan hisoblangan FAQ embeddinglari (faq_embeddings.json) va brauzer ichidagi Transformers inference orqali foydalanuvchi savoliga ma’no jihatidan eng yaqin javoblarni topib beradi. Hech qanday backend server talab qilmaydi va Hugging Face Spaces’da doimiy ishlaydi.',
        en: 'Matches user queries by semantic meaning against precomputed FAQ embeddings right inside the browser without requiring a backend server, hosted live on Hugging Face Spaces.',
      },
      stack: ['JavaScript', 'all-MiniLM-L6-v2', 'Embeddings', 'Transformers.js', 'HF Spaces'],
      metric: 'Live HF Demo',
    },
    {
      id: 'abduqodir-ai-portfolio',
      featured: true,
      category: 'Web',
      name: 'abduqodir_ai',
      repo: 'https://github.com/abbosov1/client-portfolio',
      siteUrl: 'https://abduqodirai.netlify.app',
      status: 'Client Production',
      badge: 'Hidden Admin • Telegram CMS',
      summary: {
        uz: 'AI video yaratuvchi abduqodir_ai uchun buyurtma asosida yaratilgan zamonaviy portfolio: yashirin /#admin paneli, Telegram Bot CMS, jonli YouTube obunachi sinxronizatsiyasi va tezkor buyurtma formasi.',
        en: 'Custom client portfolio for AI video creator abduqodir_ai featuring a hidden /#admin CMS, Telegram Bot management, live YouTube subscriber auto-sync, and instant inquiry alerts.',
      },
      details: {
        uz: 'Saytning minimalistik dizayni, ranglar uyg‘unligi va sahifa/bo‘limlar soni aynan mijozning o‘z xohishi va talabi asosida — ortiqcha shovqinsiz, tez va konversiyaga yo‘naltirilgan formatda ishlab chiqildi. Tashqi tomondan ixcham ko‘ringani bilan, orqa fonda kuchli serverless arxitektura ishlaydi: public interfeysda umuman tugmasi bo‘lmagan yashirin /#admin boshqaruv paneli (Hero, statistika, xizmatlar, natija rasmlari, platformalar va Inbox CRUD), telefon orqali saytni boshqarish va mijoz xabarlarini darhol qabul qilish uchun Telegram Bot CMS (/sync, /inbox, /addstat, /photo1), hamda Netlify Functions + Blobs kesh yordamida YouTube obunachilarini avtomatik yangilab turuvchi jonli modul. Live: abduqodirai.netlify.app | GitHub: github.com/abbosov1/client-portfolio',
        en: 'The clean minimalist design and exact single-page section layout were crafted strictly according to the client’s personal preferences for maximum speed and conversion. Under the hood runs a full serverless CMS on Netlify Functions & Blobs: a stealth /#admin dashboard (zero public buttons), a Telegram Bot CMS with instant client inquiry alerts and remote content updates, plus automated live YouTube subscriber syncing.',
      },
      stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Netlify Functions', 'Netlify Blobs', 'Telegram Bot API'],
      metric: 'Live + Bot CMS',
    },
    {
      "id": "sadoai",
      "featured": true,
      "category": "AI/ML",
      "name": "SadoAI",
      "repo": "https://github.com/abbosov1/SadoAI",
      "siteUrl": "https://abbosov-sadoai.static.hf.space/",
      "status": "Live demo",
      "badge": "Speech & subtitles",
      "summary": {
        "uz": "Uch tilda matnni ovozga aylantirish, audio va videodan transkripsiya, SRT subtitr va matn tarjimasi.",
        "en": "Create speech in three languages, transcribe audio or video, export SRT and translate text."
      },
      "details": {
        "uz": "Matnni ovozga aylantiring. WAV faylini qayta yuklab transkripsiya va SRT subtitrni solishtiring. Ovoz sintezi va nutqni tanish alohida ishlaydi. Avtomatik matnni tarjimadan oldin tahrirlash mumkin. O‘zbekcha joy nomlari va sonlarni qo‘lda tekshiring. Uchta audio namunasi barcha shevalarni baholamaydi. NLLB va ruscha MMS notijoriy foydalanish uchun.",
        "en": "Browser audio, editable transcripts, SRT and optional NLLB translation. Check place names and numbers. Research use only for NLLB and Russian MMS. Create speech in three languages, transcribe audio or video, export SRT and translate text."
      },
      "stack": [
        "Python",
        "FastAPI",
        "SQLite",
        "JavaScript",
        "F5-TTS",
        "Kokoro ONNX"
      ],
      "metric": "UZ · RU · EN"
    },
    {
      id: 'miqdora',
      featured: true,
      category: 'Web',
      name: 'Miqdora (uzb-solutions-hub)',
      privateRepo: true,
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
      privateRepo: true,
      siteUrl: 'https://unixon.vercel.app',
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
      privateRepo: true,
      siteUrl: 'https://miami-sooty.vercel.app',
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
      siteUrl: 'https://royal-tashkent-hotel.vercel.app',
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
      privateRepo: true,
      siteUrl: 'https://www.student-portal.uz',
      siteVariant: 'Python',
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
      privateRepo: true,
      siteUrl: 'https://www.student-portal.uz',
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
      privateRepo: true,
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
      privateRepo: true,
      siteUrl: 'https://miami-lable.vercel.app',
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
      metric: '20+ Repos',
    },
  ],

  blogs: [
    {
      "id": "b_ml_browser",
      "projectId": "ml-studio",
      "category": "AI/ML",
      "date": "2026-12-22",
      "readTime": "2 min",
      "title": "Modelni qanday sinab ko‘rish mumkin?",
      "excerpt": "Olti tajribani alohida ilovaga ajratdim. Sinovga tayyor CSV, video va matn orqali modelning qayerda xato qilishini ham ko‘rish mumkin.",
      "content": "Tranzaksiyalarni tekshirishda birinchi savolim shunday edi. Bir kunda 132 ta signalni ko‘rsam, shundan qanchasi haqiqiy firibgarlik bo‘ladi? Fraud Detection sinovida javob 59 ta bo‘ldi. Qolgan 73 ta operatsiyani operator bekorga tekshirishi mumkin. Shu sababli ilovada chegara va navbatni birga ko‘rsatdim. Brauzer versiyasida faqat anonim V1–V28 belgilar va summa ishlatiladi.\n\nElektr talabi bilan boshqa savol tug‘ildi. Bugungi shu soatda o‘tgan haftadagi qiymatni takrorlasam nima bo‘ladi? Tetuan ma’lumotlarida uch hududdan ikkitasida haftalik usulning o‘rtacha mutlaq xatosi kichikroq chiqdi. Energy Forecast’da istalgan sinov kunini tanlab, ikkala chiziqni haqiqiy talab bilan solishtirish mumkin.\n\nCustomer Churn’da mijozlar ro‘yxatini segmentlash, AI Job Matcher’da CV va vakansiya orasidagi farqni ko‘rish, Smart Traffic’da hisob chizig‘ini surish mumkin. Uzbek Handwriting’da bitta satrni o‘qib, asl yozuv bilan tekshirish mumkin. Kursiv yozilgan namuna turli insonlar qo‘lyozmasidagi aniqlikni bildirmaydi.\n\nHar bir ilovaga Loyihalar bo‘limidan kirish mumkin. Men avval namunani sinab, keyin aynan bitta parametrni o‘zgartirishni tavsiya qilaman.",
      "en": {
        "title": "How I test a model in the browser",
        "excerpt": "Six separate demos use CSV files, video and text to make model errors visible.",
        "content": "How many of the 132 alerts in a fraud review queue would be real? On the held-out transactions, 59 were positive. A reviewer could spend time on 73 false alerts. Fraud Detection shows the threshold alongside the queue so the trade-off is visible. The browser model uses anonymous V1–V28 features and the amount.\n\nFor electricity demand, I compared the forecast with the value at the same hour last week. That simple baseline achieved lower mean absolute error in two of three Tetouan zones. Energy Forecast lets you pick a test day and compare both curves with actual demand.\n\nCustomer Churn segments a CSV by risk, AI Job Matcher compares a CV with role requirements, and Smart Traffic lets you move the counting line. Uzbek Handwriting reads one line at a time. A rendered example tells us little about accuracy on different writers.\n\nEach of these six experiments has its own app under Projects. Try a sample, change one parameter and inspect the effect."
      }
    },
    {
      "id": "b_ml_studio",
      "projectId": "ml-studio",
      "category": "AI/ML",
      "date": "2026-12-22",
      "readTime": "2 min",
      "title": "Bir kvartira uchun ikkita model",
      "excerpt": "18 shahardagi sotuv va ijara e’lonlari bo‘yicha narxni hisobladim. Qaysi holatda oddiy medianani yengish qiyinroq?",
      "content": "Toshkentda ikki xonali, maydoni 65 m² kvartira qancha turadi? Xuddi shu kvartirani bir oyga ijaraga olish qancha turadi? Ikkala savolda uy bir xil, ammo narxga ta’sir qiladigan omillar farq qilishi mumkin.\n\nShu sababli sotuv va uzoq muddatli ijara uchun ikkita modelni alohida o‘qitdim. 18 shahardan yig‘ilgan e’lonlarni takrorlardan tozalagach, 3 324 ta sotuv va 1 346 ta ijara namunasi qoldi. Model maydon, xonalar soni, qavat, bino balandligi va shaharni hisobga oladi. Sotuvda birlamchi va ikkilamchi bozorni ham ajratadi.\n\nNatijani tekshirish uchun keyinroq joylangan e’lonlarni sinovga ajratdim. Oddiy usulda shahardagi bir kvadrat metrning median narxini maydonga ko‘paytirdim. Sinovda sotuv uchun median mutlaq foiz xatosi shu usulda 15,75%, modelda 13,49% chiqdi. Ijarada bu ko‘rsatkichlar 24,44% va 20,37% bo‘ldi.\n\nBular e’lon narxlari. Yakuniy bitim summasini bilmayman. Shahar bo‘yicha 35 tadan kam namuna bo‘lsa, kalkulyator baho bermaydi. Hisobni tekshirib ko‘rish uchun ML Studio’da shaharni, qavatni yoki bozor turini almashtiring. Jadvalda har bir shaharning sinov hajmi ham ko‘rinadi.",
      "code": "",
      "en": {
        "title": "Two models for one apartment",
        "excerpt": "I compared sale and rental estimates with simple baselines across 18 cities in Uzbekistan.",
        "content": "What would a two-room, 65 m² apartment in Tashkent cost to buy? What would the same home cost to rent for a month? The property is the same, but each market can value its features differently.\n\nI trained separate models for sales and long-term rentals. After deduplication, the sample across 18 cities contained 3,324 sale listings and 1,346 rental listings. The models use area, room count, floor, building height and city. The sale model also distinguishes new builds from resale apartments.\n\nI held out listings with later creation dates and compared the models with a simple estimate based on each city’s median price per square metre. Median absolute percentage error for sales was 15.75% for the baseline and 13.49% for the model. For rent, the figures were 24.44% and 20.37%.\n\nThese are asking prices. Final transaction amounts were unavailable. The calculator withholds an estimate when a city has fewer than 35 observations. In ML Studio, switch city, floor or market and check the number of test listings behind each reported error.",
        "code": ""
      }
    },
    {
      "id": "b_uzbeksearch",
      "projectId": "uzbeksearch",
      "category": "AI/ML",
      "date": "2026-12-20",
      "readTime": "3 min",
      "title": "UzbekSearch qanday qilib “300 minggacha”ni tushunadi?",
      "excerpt": "Bir xaridni uch xil yozuvda qidirdim. Narxni qachon filtrlash kerak va nega yuqori NDCG ham xaridorning fikrini aytib bermaydi?",
      "content": "Xaridor “300 minggacha simsiz quloqchin” deb yozadi. Birinchi natija 450 ming so‘mlik ajoyib quloqchin bo‘lsa, qidiruv baribir uning talabini buzdi. Shu sababli UzbekSearch narx chegarasini alohida ajratadi. 300 mingdan qimmat mahsulotlar saralashga kirmaydi. “JBL 760NC”dagi 760 esa model nomida qoladi.\n\nBitta niyat, uch xil yozuv\n\n“Симсиз қулоқчин”, “беспроводные наушники” va “simsiz quloqchin” bitta xaridga olib borishi kerak. Avval so‘zlar bo‘yicha TF-IDF qidiruvini sinadim. Keyin transliteratsiya, lug‘at, yozuv xatolariga chidamli belgilar ketma-ketligi va multilingual E5 vektorlarini birlashtirdim. Oxirgi bosqichda dastlabki 70 nomzodning sarlavhasida so‘rovdagi nechta muhim so‘z borligini hisobladim.\n\nNatijani qanday o‘lchadim?\n\n2026-yil oktabrdagi 2 260 ta mahsulot uchun 40 ta xarid niyatini oltitadan shaklda yozdim. Python versiyasida yuqoridagi natijalarga ko‘proq vazn beradigan NDCG@10 ko‘rsatkichi oddiy qidiruvda 0,391, E5 bilan 0,476, gibrid qidiruvda 0,847, qayta saralashdan keyin esa 0,873 bo‘ldi.\n\nBu tajribaning zaif nuqtasi bor. Moslikni mahsulot sarlavhasi va narx bo‘yicha avtomatik belgiladim. Bu qoidalar qidiruv lug‘ati bilan kesishadi. Masalan, quloqchin g‘ilofining nomida “quloqchin” yozilgan. Keyingi sinovda baholovchilar mahsulotning o‘zini va aksessuarini ajratadi. Ularga qaysi algoritm qaysi natijani tanlagani ko‘rsatilmaydi.\n\nDemoda birinchi so‘rovni yozib, E5 rejimini yoqing va natijalar tartibini solishtiring. Brauzer yengilroq saralash algoritmini ishlatadi. Yuqoridagi o‘lchovlar Python API uchun olingan.\n\n22-dekabr yangilanishi\n\n“mackbook 1000 dollargacha” deb qidirganimda avval qahva chiqdi. Katalogda MacBook yo‘q edi. Qidiruv esa 1000 ni mahsulot sarlavhasidagi og‘irlik bilan moslashtirgandi. Asaxiy va Olcha’dan 3 801 ta taklif qo‘shdim. Endi qidiruv “mackbook”ni “macbook” deb tushunadi va budjetni so‘mga o‘giradi. 6 061 ta taklifdan 15 ta MacBook Neo budjetga mos tushdi. MacBook Air so‘ralsa, mos taklif yo‘qligini va katalogdagi eng past narxni ko‘rsatadi.\n\nKattaroq katalogda o‘sha 240 ta so‘rovni qayta sinadim. NDCG@10 oddiy qidiruvda 0,403, qayta saralashda 0,850 chiqdi. Narxlar 20-dekabrda yig‘ilgan, do‘konda o‘zgarishi mumkin.",
      "code": "from search import Search\n\nengine = Search()\nresult = engine.rank(\"до 300000 беспроводные наушники\")\nassert result[\"cap\"] == 300_000\nassert result[\"results\"]\nassert all(p[\"price\"] <= result[\"cap\"] for p in result[\"results\"])",
      "en": {
        "title": "How UzbekSearch handles a budget across languages",
        "excerpt": "A search for wireless headphones exposes two ranking problems. A price ceiling has to hold, and a matching title can still describe the wrong product.",
        "content": "A shopper types “300 minggacha simsiz quloqchin”, Uzbek for wireless headphones up to 300,000 UZS. If the top result costs 450,000 UZS, the search has already failed. UzbekSearch extracts the ceiling first. A number inside “JBL 760NC” stays in the model name.\n\nThree ways to ask\n\n“Симсиз қулоқчин”, “беспроводные наушники” and “simsiz quloqchin” express the same intent. I started with a word TF-IDF baseline, then combined character similarity and multilingual E5 embeddings with transliteration, a small dictionary and spelling correction. A final pass rewards the top 70 candidates for covering the important query terms.\n\nMeasuring retrieval\n\nI wrote six variants of 40 shopping intents for a catalog of 2,260 products from October 2026. NDCG@10 rewards relevant items near the top. The Python benchmark scored 0.391 for the baseline, 0.476 for E5 alone, 0.847 for hybrid retrieval and 0.873 after reranking.\n\nThere is a catch. Automatic labels depend on titles and prices, and the vocabulary overlaps with the ranker. A headphone case can mention headphones in its title. My next evaluation will ask people to distinguish products from accessories without showing them which system retrieved each item.\n\nTry the same query in both modes. The browser uses a lighter lexical ranker. The results above measure the Python implementation.\n\nDecember 22 update\n\nA search for “mackbook 1000 dollargacha” originally returned coffee. The catalog lacked MacBooks, and 1000 matched product weights. I added 3,801 offers from Asaxiy and Olcha, corrected the spelling and converted the dollar ceiling into UZS. Of 6,061 offers, 15 MacBook Neo listings met the budget. For a MacBook Air, the demo explains the gap and shows the lowest matching price.\n\nRerunning the same 240 queries on the larger catalog produced NDCG@10 of 0.403 for the baseline and 0.850 after reranking. Store prices may have changed since the December 20 snapshot.",
        "code": "from search import Search\n\nengine = Search()\nresult = engine.rank(\"до 300000 беспроводные наушники\")\nassert result[\"cap\"] == 300_000\nassert result[\"results\"]\nassert all(p[\"price\"] <= result[\"cap\"] for p in result[\"results\"])"
      }
    },
    {
      id: 'b_bigsummarizer',
      en: {
        title: "BigSummarizer: Building a 100% open-source local Document Intelligence platform",
        excerpt: "How we architected an offline-capable summarization, multi-document comparison, and RAG platform with FastAPI, Next.js, PyTorch, pgvector, and benchmark-gated LoRA.",
        content: "Most document AI tools rely on external cloud services, which creates privacy and control risks for sensitive files. BigSummarizer was designed from day one to run completely self-hosted on your own infrastructure.\n\nOnce open-weight models and datasets are cached locally, the entire pipeline — document parsing, chunking, summarization, embeddings, and RAG Q&A — runs offline on your own hardware.\n\nKey architectural choices in the monorepo:\n• Modular FastAPI + Next.js stack: Next.js + TypeScript + shadcn/ui on the frontend, async FastAPI + SQLAlchemy + Alembic on the backend, and PostgreSQL 16 + pgvector + Valkey for vector search and caching.\n• Benchmark-driven AI: pretrained open-weight models are benchmarked first; LoRA/PEFT fine-tuning is only promoted when verified metrics improve.\n• Security & observability by default: Argon2id password hashing, user-level data isolation, magic-byte file verification, SSRF & RAG prompt-injection defenses, plus Caddy, Prometheus, Grafana, and OpenTelemetry in Docker Compose.",
        code: `# Benchmark-gated PEFT/LoRA promotion check\nif eval_metrics["rougeL"] > baseline["rougeL"] and eval_metrics["faithfulness"] >= baseline["faithfulness"]:\n    registry.promote_adapter(adapter_path, stage="production")\nelse:\n    logger.info("Keeping pretrained baseline — fine-tuned adapter did not beat benchmark")`,
      },
      category: 'AI/ML',
      date: '2026-12-14',
      readTime: '6 min',
      title: 'BigSummarizer: 100% ochiq kodli lokal Document Intelligence platformasi',
      excerpt: 'Yuzlab sahifali hujjatlarni xulosalash, solishtirish va RAG savol-javobini FastAPI, Next.js, PyTorch va pgvector bilan internetsiz ishlash darajasida qurish.',
      content: 'Ko‘pchilik hujjat tahlili AI vositalari tashqi bulut servislariga bog‘langan — bu esa maxfiy hujjatlar uchun xavfsizlik va nazorat muammosini keltirib chiqaradi. BigSummarizer birinchi kundan to‘liq self-hosted va mustaqil ishlash tamoyili asosida qurildi.\n\nOchiq og‘irlikli modellar va datasetlar bir marta lokal keshlangach, butun AI pipeline — hujjatni parslash, bo‘laklash (chunking), xulosalash, embedding va RAG savol-javob — internetsiz ham ishlaydi.\n\nMonorepo arxitekturasidagi asosiy qarorlar:\n• Next.js + FastAPI + pgvector: frontendda Next.js, TypeScript va shadcn/ui; backendda asinxron FastAPI, SQLAlchemy va Alembic; ma’lumotlar qatlamida PostgreSQL 16 + pgvector va Valkey.\n• Benchmark-driven AI: avval tayyor ochiq modellar benchmark qilinadi, LoRA/PEFT fine-tuning esa faqat tasdiqlangan metrika yaxshilangandagina qabul qilinadi.\n• Xavfsizlik va kuzatuv: Argon2id parol xeshlash, foydalanuvchi darajasidagi izolyatsiya, fayllarni magic-byte bo‘yicha tekshirish, SSRF hamda RAG prompt-injection himoyasi, Docker Compose ichida Caddy, Prometheus, Grafana va OpenTelemetry.',
      code: `# Benchmark orqali LoRA/PEFT adapterni tasdiqlash\nif eval_metrics["rougeL"] > baseline["rougeL"] and eval_metrics["faithfulness"] >= baseline["faithfulness"]:\n    registry.promote_adapter(adapter_path, stage="production")\nelse:\n    logger.info("Baseline saqlab qolindi — yangi adapter benchmarkdan o'ta olmadi")`,
    },
    {
      id: 'b_uzbek_sentiment',
      en: {
        title: "Uzbek Sentiment Intelligence: Training an 86.7% accuracy Uzbek review model and shipping a browser demo",
        excerpt: "Auditing 656,515 records, improving Macro F1 on Uzbek customer reviews, handling sarcasm with human-in-the-loop review, and deploying on Hugging Face Spaces + Docker.",
        content: "Analyzing Uzbek customer reviews is challenging because real-world feedback mixes Latin and Cyrillic scripts, informal phrasing, sarcasm, and negation. For Uzbek Sentiment Intelligence, we audited 656,515 records across two sources and trained the production CPU model (usi-cpu-v002) on 379,321 corpus records plus 378 targeted training examples.\n\nOn the 3,000-sample internal test set, the model reached 86.73% accuracy and 0.832 Macro F1 (up from 0.821). Equally important, we tested on an out-of-domain 1,800-review restaurant and healthcare benchmark (0.588 Macro F1), documenting where the model over-predicts positive labels and where human review is essential.\n\nTo make the project immediately usable, we shipped two modes:\n• Zero-cost public browser demo on Hugging Face Spaces (abbosov-uzbek-sentiment-intelligence.static.hf.space): runs inference right in the browser with CSV/Excel import and export even when our server is offline.\n• Full Dockerized platform (Next.js + FastAPI + PostgreSQL + Redis): multi-workspace RBAC (owner/analyst/viewer), dataset versioning, resumable/cancellable batch workers, human-in-the-loop corrections, and PDF/CSV/XLSX reporting.",
        code: `# Batch inference worker with cancellation checkpoint\nfor idx, row in enumerate(dataset_rows):\n    if await redis.get(f"job:{job_id}:cancelled"):\n        await save_partial_results(job_id, results)\n        return {"status": "cancelled", "processed": idx}\n    pred = model.predict_proba(row["text"])\n    results.append({"row": idx, "label": pred.label, "confidence": pred.score})`,
      },
      category: 'AI/ML',
      date: '2026-12-13',
      readTime: '6 min',
      title: 'Uzbek Sentiment Intelligence: 86.7% aniqlikdagi o‘zbekcha sharh tahlili modeli va jonli demo',
      excerpt: '656 mingdan ortiq yozuvni audit qilish, Macro F1 ni oshirish, kinoya va inkorli sharhlarda human-in-the-loop tekshiruvi hamda Hugging Face Spaces + Docker deploy tajribasi.',
      content: 'O‘zbek tilidagi mijoz sharhlarini tahlil qilishda lotin-kirill aralashuvi, norasmiy uslub, kinoya va inkorli gaplar katta qiyinchilik tug‘diradi. Uzbek Sentiment Intelligence loyihasida ikki manbadan 656 515 ta yozuv tekshirildi va production CPU modeli (usi-cpu-v002) 379 321 ta korpus yozuvi hamda 378 ta maqsadli misol asosida o‘qitildi.\n\nNatijada 3 000 ta ichki test misolida 86.73% accuracy va 0.832 Macro F1 (avvalgi 0.821 dan o‘sish) olindi. Bundan tashqari, restoran va tibbiy xizmatga oid 1 800 ta tashqi misolda ham tekshirilib (0.588 Macro F1), kinoya va inkorli matnlarda inson tuzatishi (human-in-the-loop) uchun alohida ish oqimi yaratildi.\n\nLoyiha ikki rejimda ishlaydi:\n• Hugging Face Spaces’dagi bepul brauzer demosi (abbosov-uzbek-sentiment-intelligence.static.hf.space): server o‘chiq bo‘lganda ham brauzerning o‘zida yakka matn va CSV/Excel fayllarni tahlil qilib beradi.\n• To‘liq Docker platforma (Next.js + FastAPI + PostgreSQL + Redis): owner/analyst/viewer rollari, dataset versiyalari, tahlilni bekor qilib tayyor qismini saqlash, inson tuzatishi va CSV/XLSX/PDF eksport.',
      code: `# Tahlilni o'rtada bekor qilish va tayyor qatorlarni saqlash\nfor idx, row in enumerate(dataset_rows):\n    if await redis.get(f"job:{job_id}:cancelled"):\n        await save_partial_results(job_id, results)\n        return {"status": "cancelled", "processed": idx}\n    pred = model.predict_proba(row["text"])\n    results.append({"row": idx, "label": pred.label, "confidence": pred.score})`,
    },
    {
      id: 'b_ibodat_hamrohi',
      en: {
        title: "Ibodat Hamrohi v0.3.0: Engineering a 100% offline 604-page Mushaf app in React Native & Expo 54",
        excerpt: "Bundling SQLite databases, mapping 83,668 glyph hit-regions for tap-to-translate, calibrating prayer times for 13 Uzbekistan cities, and adding iOS 26 Liquid Glass & WidgetKit.",
        content: "Building a religious companion app for daily use means one thing above all: it must work reliably without an internet connection. Ibodat Hamrohi v0.3.0 is built with React Native, Expo SDK 54, TypeScript, and two local SQLite databases — read-only static_content.db for Quran, translations, Hadith, and timetables, and user_data.db for bookmarks, notes, and worship logs.\n\nSome of the most interesting engineering details:\n• 604-page interactive Mushaf: day and night color pages share exact geometry, with 83,668 glyph records merged into ayah tap-regions so users can tap any verse for Uzbek translation, notes, or bookmarks.\n• Prayer timetable calibration: combines the 2026 Islom.uz schedules for Tashkent and 12 other Uzbekistan cities with seasonal Hanafi angle calibration in the adhan engine (max 1-minute deviation across 4,745 city-days).\n• Native polish & browser bundle: Android and iOS home/lock-screen widgets (WidgetKit), iOS 26 Liquid Glass controls with reduced-transparency fallbacks, plus a standalone offline HTML browser build.",
        code: `// Merge glyph boxes into ayah tap-regions for a 604-page Mushaf\nfunction hitTestAyah(pageRegions: AyahRegion[], x: number, y: number) {\n  return pageRegions.find(\n    (r) => x >= r.minX && x <= r.maxX && y >= r.minY && y <= r.maxY\n  ) ?? null;\n}`,
      },
      category: 'DevLog',
      date: '2026-12-08',
      readTime: '5 min',
      title: 'Ibodat Hamrohi v0.3.0: React Native va Expo 54’da 100% oflayn 604 sahifalik Mushaf ilovasi',
      excerpt: 'Ichki SQLite bazalari, 83 668 ta glif hududi orqali oyat tanlash, 13 shahar namoz vaqti kalibratsiyasi, WidgetKit va iOS 26 Liquid Glass tajribasi.',
      content: 'Kundalik ishlatiladigan ilovada eng muhim talab — internet o‘chirilganda ham bir soniyada ochilishi va to‘liq ishlashidir. Ibodat Hamrohi v0.3.0 React Native, Expo SDK 54 va TypeScript asosida ikkita lokal SQLite bazasi bilan qurildi: o‘qish rejimida ochiladigan static_content.db va foydalanuvchi qaydlari uchun user_data.db.\n\nLoyihadagi eng qiziqarli muhandislik yechimlari:\n• 604 sahifalik interaktiv Mushaf: kunduzgi va tungi sahifalar bir xil geometriyada, 83 668 ta glif yozuvi satr va oyat bo‘yicha birlashtirilgan — istalgan oyat ustiga bosib o‘zbekcha tarjima, izoh, xatcho‘p yoki qayd qo‘shish mumkin.\n• 13 shahar namoz vaqtlari kalibratsiyasi: Islom.uz 2026 jadvali hamda Hanafiy hisobida mavsumiy burchaklar moslashtirildi (4 745 shahar-kun bo‘yicha eng katta tafovut 1 daqiqa).\n• Native vidjetlar va Liquid Glass: Android/iOS bosh va qulf ekrani vidjetlari (WidgetKit), iOS 26 Liquid Glass tugmalari hamda kompyuterda internetsiz ochiladigan brauzer talqini.',
      code: `// 604 sahifalik Mushafda bosilgan koordinata bo'yicha oyatni topish\nfunction hitTestAyah(pageRegions: AyahRegion[], x: number, y: number) {\n  return pageRegions.find(\n    (r) => x >= r.minX && x <= r.maxX && y >= r.minY && y <= r.maxY\n  ) ?? null;\n}`,
    },
    {
      id: 'b_tashkent_realestate',
      en: {
        title: "Tashkent Real Estate Price Prediction: CatBoost, Conformal Intervals, and TreeSHAP across 12 districts",
        excerpt: "How we audited 9 Uzbek portals, deduplicated multi-agency listings, built 27 leakage-free features, and calibrated 80%/90% price intervals in FastAPI + Streamlit.",
        content: "Predicting real estate prices in Tashkent is far more than fitting a regressor to scraped CSVs. Listings mix USD and UZS currencies, agencies repost the same apartment multiple times, and buyers need an honest price range rather than a single overconfident number.\n\nWe started with a strict legal audit of 9 portals and collected 3,742 raw listings from permitted sources (Realt24.uz and Tashkent Etagi) alongside daily Central Bank of Uzbekistan (CBU) USD/UZS rates. Connected-component spatial deduplication removed identical copies and grouped relistings into 2,632 unique property clusters so StratifiedGroupKFold had zero group leakage between train, validation, and locked test splits.\n\nResults on our tuned CatBoost Regressor (v1.1.0, 27 leakage-free features):\n• Validation MAPE: 9.96% ($14,256 MAE) | Locked Test: MedAE $6,097, 76.7% within ±15%.\n• Locally-Adaptive Split Conformal Prediction: 88.98% empirical coverage at the 90% target on untouched test data.\n• Exact TreeSHAP explainability exposed via FastAPI (/predict, /predict/batch), a 5-page Streamlit + MapLibre dashboard, and an interactive browser demo on Hugging Face Spaces (abbosov-tashkent-real-estate.static.hf.space).",
        code: `# Locally-adaptive split conformal prediction interval\nlog_pred = model.predict(X_input)[0]\nsigma = local_scale_estimator.predict(X_input)[0]\nlow_usd = np.expm1(log_pred - q_alpha * sigma)\nhigh_usd = np.expm1(log_pred + q_alpha * sigma)`,
      },
      category: 'AI/ML',
      date: '2026-12-07',
      readTime: '6 min',
      title: 'Toshkent ko‘chmas mulk narxini bashorat qilish: CatBoost, Conformal Intervals va TreeSHAP',
      excerpt: '9 ta portalni huquqiy audit qilish, takroriy e’lonlarni fazoviy klasterlash, 27 ta leakage-free xususiyat va FastAPI + Streamlit’da 80%/90% narx oralig‘ini chiqarish.',
      content: 'Toshkentdagi uy-joy narxlarini bashorat qilish shunchaki CSV yuklab model o‘qitish emas: portallarda narxlar USD va UZS da aralash keladi, agentliklar bitta uyni qayta-qayta joylaydi, xaridor esa bitta quruq raqam emas — ishonchli narx oralig‘ini ko‘rishni xohlaydi.\n\nAvval 9 ta portalning robots.txt va foydalanish shartlari audit qilindi, ruxsat etilgan manbalardan (Realt24.uz, Tashkent Etagi va Markaziy Bankning kunlik USD/UZS kursi) 3 742 ta e’lon yig‘ildi. Fazoviy deduplikatsiya yordamida nusxalar tozalanib, takroriy e’lonlar 2 632 ta property_group_id klasteriga birlashtirildi — shu sababli StratifiedGroupKFold da train/val/test o‘rtasida nol ma’lumot sizishi (zero leakage) ta’minlandi.\n\n27 ta xususiyat va Optuna bilan sozlangan CatBoost Regressor (v1.1.0) natijalari:\n• Validation MAPE: 9.96% | Locked Test: MedAE $6,097 va 76.7% uy-joy ±15% aniqlik ichida.\n• Locally-Adaptive Split Conformal Prediction: 90% maqsadli intervalda test to‘plamida 88.98% real qamrov.\n• TreeSHAP tushuntirishlari FastAPI (/predict, /predict/batch), 5 sahifali Streamlit + MapLibre ilovasida hamda Hugging Face Spaces’dagi jonli brauzer demoda (abbosov-tashkent-real-estate.static.hf.space) ishlaydi.',
      code: `# Locally-adaptive split conformal narx oralig'i\nlog_pred = model.predict(X_input)[0]\nsigma = local_scale_estimator.predict(X_input)[0]\nlow_usd = np.expm1(log_pred - q_alpha * sigma)\nhigh_usd = np.expm1(log_pred + q_alpha * sigma)`,
    },
    {
      id: 'b_abduqodir_client',
      en: {
        title: "A portfolio and Telegram CMS for AI video creator abduqodir_ai",
        excerpt: "abduqodir_ai wanted visitors to see his work and send a brief within seconds. A serverless CMS lets him manage the portfolio and answer inquiries from his phone.",
        content: "We built and launched a portfolio for AI video creator abduqodir_ai at abduqodirai.netlify.app.\n\nAbduqodir chose the visual style, the number of pages and the sections. He wanted a fast, compact site where visitors could see his work and send an inquiry in a few seconds. That shaped both the navigation and the order of the content.\n\nBehind the portfolio, four features support his day-to-day work.\n\n• Admin dashboard. At /#admin, the owner can edit the introductory text, statistics, services, results images and platform listings, and manage messages in the inbox. Visitors see no admin controls.\n• Telegram CMS. Each inquiry reaches the owner through his Telegram bot within seconds. Commands such as /sync, /addstat, /addservice and /photo1 let him update content and images from his phone.\n• YouTube subscriber count. A Netlify Function fetches the channel’s subscriber count and caches it in Netlify Blobs for an hour. The site updates the figure automatically.\n• Modular frontend. Plain HTML, CSS and JavaScript keep the mobile site light and support both light and dark themes.\n\nThe result matches the design abduqodir_ai asked for, and he can keep the site up to date himself.",
      },
      category: 'DevLog',
      date: '2026-12-03',
      readTime: '5 min',
      title: 'Mijoz loyihasi: AI Video Creator uchun yashirin Admin Panel va Telegram Bot CMS’li portfolio',
      excerpt: 'abduqodir_ai uchun yaratilgan real buyurtma: mijoz xohishiga mos minimalistik dizayn ortida qanday kuchli serverless CMS va Telegram bot arxitekturasi ishlaydi?',
      content: 'Yaqinda AI video yaratuvchi abduqodir_ai uchun shaxsiy portfolio platformasini ishlab chiqib, production’ga chiqardik (abduqodirai.netlify.app).\n\nLoyihaning eng muhim jihati shundaki, saytning vizual dizayni, minimalistik uslubi hamda sahifalar va bo‘limlar soni aynan mijozning o‘z xohishi va talabiga qarab belgilandi. Kontent yaratuvchiga ortiqcha murakkab menyular emas, balki tashrif buyuruvchini bir necha soniyada natijalar bilan ishontiradigan va darhol buyurtma berishga olib keladigan ixcham, tez va toza sayt kerak edi.\n\nTashqi tomondan yengil va zamonaviy ko‘ringani bilan, orqa fonda to‘liq professional boshqaruv tizimini qurdik:\n• Yashirin Admin Panel (/#admin): oddiy tashrif buyuruvchilar uchun saytda birorta ham admin tugmasi yo‘q. Faqat egasi maxfiy manzil orqali kirib Hero matnlari, statistika, xizmatlar, isbot rasmlari, platformalar va mijozlardan kelgan Inbox xabarlarni o‘zgartira oladi.\n• Telegram Bot CMS va tezkor xabarnoma: saytdagi tezkor aloqa formasidan yuborilgan har bir buyurtma soniyalar ichida egasining Telegram botiga tushadi. Bundan tashqari, egasi kompyuterga o‘tirmasdan ham Telegram bot orqali (/sync, /addstat, /addservice, /photo1) saytdagi ma’lumot va rasmlarni yangilashi mumkin.\n• Avtomatik YouTube obunachi sinxronizatsiyasi: Netlify Functions va 1 soatlik Netlify Blobs kesh orqali YouTube kanaldagi obunachilar soni saytda qo‘lda kiritmasdan avtomatik yangilanib turadi.\n• Toza modulli arxitektura: hech qanday og‘ir freymvorksiz, sof HTML/CSS/JS modullarga ajratilgan, Light/Dark rejimli va mobil qurilmalarda chaqmoqdek tez ochiladigan kod.\n\nNatija — mijoz xohlaganidek didli va ixcham dizayn, hamda dasturchisiz ham yillar davomida oson boshqariladigan kuchli serverless tizim!',
      code: `// Netlify Function: Live YouTube Sync + Blobs Cache\nexport async function getLiveSocialStats({ forceRefresh = false } = {}) {\n  const cached = await store.get('social-stats-cache', { type: 'json' });\n  if (!forceRefresh && cached && Date.now() - cached.updatedAt < 3600_000) {\n    return { ...cached, fromCache: true };\n  }\n  const youtube = await fetchYouTubeSubscribers('AbduqodirAI');\n  const result = { youtube, updatedAt: Date.now() };\n  await store.setJSON('social-stats-cache', result);\n  return result;\n}`,
    },
    {
      id: 'b1',
      en: {
        title: "Bringing multiple Uzbek text-to-speech engines into FastAPI with SadoAI",
        excerpt: "How we run OmniVoice, Kokoro ONNX, Chatterbox Uzbek and F5-TTS in one asynchronous speech pipeline.",
        content: "Each text-to-speech model has its own audio format, GPU memory requirements and response time. Those differences were the hardest part of building a multilingual voice studio.\n\nIn SadoAI we gave the engines a common interface. FastAPI accepts a request, loads the selected model on demand and streams the resulting WAV audio back to the listener.",
      },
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
      en: {
        title: "Keeping Telegram bots online in Docker with aiogram 3 and asyncpg",
        excerpt: "Connection pools, graceful shutdown and UTC scheduling in the Miami Music demo bot and the Schedule bot.",
        content: "A bot that runs around the clock has to handle dropped PostgreSQL connections. A reminder can also go out five hours late if the scheduler treats a UTC+5 time as UTC.\n\nWe store timestamps in UTC using TIMESTAMPTZ, set minimum and maximum sizes on the asyncpg pool, and close the pool in the bot’s shutdown hook.",
      },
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
      en: {
        title: "Building real-time multiplayer for Campus Chaos with FastAPI and WebSockets",
        excerpt: "How our React Native Expo app keeps timers in sync, delivers secret roles and gives eliminated players their own chat.",
        content: "In a party game, everyone needs to see the timer change at the same moment. Our FastAPI RoomManager keeps a list of WebSocket connections and a server-side timer for each room.\n\nRoles such as Mafia, Doctor and Detective stay private. The server uses personal_message to send each role to the socket associated with the intended player_id.",
      },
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
      en: {
        title: "Creating the iOS Liquid Glass effect with SVG displacement filters",
        excerpt: "How SVG and CSS create refraction and sliding glass lenses in the Glisse style while keeping the page lightweight.",
        content: "WebGL shaders can drain a phone battery quickly. We combined the SVG feTurbulence and feDisplacementMap filters with CSS backdrop-filter to create a lightweight Liquid Glass effect that runs at 60 frames per second.",
      },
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
      en: {
        title: "Recovering lost Git commits with reflog, stash and cherry-pick",
        excerpt: "An accidental git reset --hard can hide a commit from your branch. The reflog can help you find it again.",
        content: "After a hard reset or a mistaken rebase, hours of committed work can seem to have disappeared. Git’s reflog normally retains recent HEAD movements for 30 to 90 days.\n\n1. Run git reflog and identify the entry for the commit you want. In the example below it is HEAD@{2}. A hard reset also discards uncommitted changes, so save any work you need first.\n2. Use git stash push -m \"login-fix\" to set unfinished changes aside.\n3. Use git cherry-pick <hash> to bring a single commit across from another branch.",
        code: "# Find the lost commit and restore it\ngit reflog\ngit reset --hard HEAD@{2}\n\n# Apply a single commit from another branch\ngit cherry-pick 8516c46",
      },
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
      en: {
        title: "Shrinking a Docker image from 1.2 GB to 120 MB with a multi-stage build",
        excerpt: "A Dockerfile technique for faster FastAPI and Next.js deployments to Railway or a VPS.",
        content: "A standard python:3.12 image can take up more than a gigabyte. Adding gcc and build libraries makes the image heavier still.\n\nWith a multi-stage build, the builder installs packages into wheels or a virtual environment. The final python:3.12-slim stage receives only the prepared environment and the application code. In this example that made deployment five times faster and reduced the storage needed on the server.",
      },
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
      en: {
        title: "PostgreSQL indexes that cut a query from two seconds to 12 milliseconds",
        excerpt: "Reading EXPLAIN ANALYZE and choosing a B-tree, composite or partial index for a slow query.",
        content: "On a table with 500,000 rows, a query such as WHERE status = 'active' AND user_id = 42 may scan the whole table when it lacks a suitable index.\n\nStart with EXPLAIN ANALYZE and look for a sequential scan. If your queries always use the same filter, such as is_deleted = false, consider a partial index. By indexing only matching rows, it can use three to five times less space than a full index. The example indexes confirmed bookings by user and creation date.",
        code: "-- Inspect the slow query\nEXPLAIN ANALYZE\nSELECT * FROM bookings WHERE user_id = 42 AND status = 'confirmed';\n\n-- Index confirmed bookings by user and date\nCREATE INDEX CONCURRENTLY idx_bookings_user_confirmed\nON bookings (user_id, created_at DESC)\nWHERE status = 'confirmed';",
      },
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
      en: {
        title: "JWT authentication in FastAPI with access tokens, refresh tokens and HttpOnly cookies",
        excerpt: "What an injected script can read from localStorage and how cookie settings help protect a refresh token.",
        content: "Many frontends store a JWT in localStorage. If an injected script runs on the site, it can read the token from that storage.\n\nUse a short-lived access token, for example 15 minutes, and keep the refresh token in a cookie with HttpOnly, Secure and SameSite=Lax. The browser includes the cookie with eligible requests, while HttpOnly keeps its value out of JavaScript.",
      },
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
      en: {
        title: "Getting consistent JSON from an AI API with structured output",
        excerpt: "Using a Pydantic schema to request typed fields from a language model.",
        content: "A model may wrap its JSON in a Markdown code block or omit a required key. Either response can break a backend that expects a specific structure.\n\nWith structured output, you pass a Pydantic model as the response schema. It defines the fields and types the service expects, including the allowed intent and budget values in this example.",
        code: "class LeadAnalysis(BaseModel):\n    intent: Literal[\"project\", \"consulting\", \"spam\"]\n    budget_tier: Literal[\"low\", \"medium\", \"high\"]\n    summary: str\n\n# The response follows the LeadAnalysis schema",
      },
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
      en: {
        title: "A faster Linux terminal workflow with fzf, ripgrep and tmux",
        excerpt: "Three tools for finding files, searching command history and keeping remote sessions alive.",
        content: "These tools save time when searching thousands of lines of code or logs and moving between terminal sessions.\n\n• ripgrep (rg) respects .gitignore and can search a large project much faster than grep.\n• fzf adds fuzzy search to your command history through Ctrl+R.\n• tmux keeps processes and terminal windows running on the server when an SSH connection drops.",
        code: "# Search Python files in the project for \"FastAPI\"\nrg \"FastAPI\" --type py\n\n# Start a persistent session\ntmux new -s backend\n# Reattach after reconnecting\ntmux attach -t backend",
      },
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
      en: {
        title: "Using RAG to answer questions about your PDFs and databases",
        excerpt: "How retrieval-augmented generation gives a model access to company documents without fine-tuning.",
        content: "Fine-tuning costs money, and its knowledge can become dated when documents change. A RAG system splits documents into chunks, converts them to embedding vectors and stores them in PostgreSQL with pgvector.\n\nFor each question, the system retrieves the four or five closest chunks and passes them to the language model as context. This helps ground the answer in the documents and lets you refresh the knowledge base in seconds.",
        code: "-- Retrieve the five document chunks closest to the query\nSELECT content, 1 - (embedding <=> $1::vector) AS similarity\nFROM doc_chunks\nORDER BY embedding <=> $1::vector\nLIMIT 5;",
      },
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
      en: {
        title: "Reducing API load by 80% with Redis caching in FastAPI",
        excerpt: "A cache-aside pattern for frequently read data that changes slowly, such as catalogs, statistics and profiles.",
        content: "Running the same expensive PostgreSQL join on every page visit soon puts the database under pressure.\n\nCheck Redis for the key first. A cache hit can return in about a millisecond. On a miss, load the data from the database and write it to Redis with an expiration time, such as the 300 seconds in this example.",
      },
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
      en: {
        title: "Running AI models four times faster on a CPU with ONNX Runtime",
        excerpt: "Lessons from SadoAI and Kokoro ONNX on converting PyTorch models and using INT8 quantization on a small VPS.",
        content: "For a startup, a GPU server can cost $200–$500 per month. Small and medium-sized speech and language models can also run on a CPU. In our SadoAI work, converting to ONNX and applying INT8 quantization made real-time speech synthesis possible on a four-vCPU server, with a real-time factor below 0.3.",
      },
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
      en: {
        title: "VS Code keyboard shortcuts for faster editing and refactoring",
        excerpt: "Edit several matches at once, jump between files and rename a symbol across a project without reaching for the mouse.",
        content: "Small editing shortcuts can save 30 to 40 minutes over the course of a day.\n\n• Ctrl+D adds the next occurrence of the selected text so you can edit the matches together.\n• Alt+Up or Alt+Down moves the current line or selection.\n• Ctrl+P opens a file by name.\n• F2 renames a function or variable across the project using Rename Symbol.\n• Ctrl+Shift+L selects all occurrences of the current selection in the file.",
        code: "Ctrl + D         -> Select the next match\nCtrl + Shift + L -> Select all matches\nAlt + Up / Down  -> Move the selected lines\nF2               -> Rename the symbol across the project",
      },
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
      en: {
        title: "A zero-cost serverless CMS for abbosovm.uz with Netlify Blobs and Telegram",
        excerpt: "Updating a static site’s content and images from Telegram without paying for a separate database or backend server.",
        content: "For a portfolio or small business site, Netlify Functions and Netlify Blobs can read and write JSON in a fraction of a second on the free tier. This portfolio uses them in place of a separate VPS.\n\nOur bot connects to /api/telegram-webhook and accepts commands only from approved chat IDs. From Telegram on my phone, I can publish articles, add projects, post a thought or upload a new profile photo.",
        code: "// Save a photo received from the Telegram bot to Netlify Blobs\nconst store = getStore('abbosov-portfolio-v4');\nawait store.setJSON('site-data', { ...data, profile: { ...profile, avatar: dataUrl } });",
      },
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
      en: {
        title: "Choosing Server and Client Components in the Next.js App Router",
        excerpt: "How the placement of \"use client\" affects page speed and the size of the JavaScript bundle.",
        content: "In the Next.js 14–16 App Router, components are Server Components by default. Putting \"use client\" at the top of a page brings that module and its imported component tree into the client bundle.\n\nKeep data loading and content that matters for search on the server. Move the client boundary down to the parts that need interaction, such as a button, a modal or a form.",
      },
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

// Update the client credit in snapshots saved before the handle was adopted.
function clientCredit(text) {
  return typeof text === 'string'
    ? text.replace(/\bAbduqodir\b(?: Abdujalilov)?(?: \(@?abduqodir_ai\))?/g, 'abduqodir_ai')
    : text;
}

function updateClientText(fields, keys) {
  const updated = { ...fields };
  for (const key of keys) {
    if (typeof updated[key] === 'string') updated[key] = clientCredit(updated[key]);
  }
  return updated;
}

function mergeProjectLinks(project) {
  const seed = DEFAULT_DATA.projects.find((item) => item.id === project.id);
  if (!seed) return project;

  const merged = { ...seed, ...project };
  // Replace a cached value only if it is still the previous built-in default.
  const prior = {
    "uzbeksearch": {
      "metric": 759196167,
      "badge": 371221054,
      "summary": 2739878605,
      "details": 2790097881
    },
    "tashkent-real-estate": {
      "name": 3527232007,
      "siteUrl": 1502279164,
      "metric": 888449254,
      "status": 1366121631,
      "badge": 2631274982,
      "summary": 2982255574,
      "details": 2568007886
    },
    "sadoai": {
      "name": 4258419733,
      "metric": 3081328785,
      "status": 3900461835,
      "badge": 1531660428,
      "summary": 177394012,
      "details": 4240430161
    },
    "bigsummarizer": {
      "name": 1733185012,
      "metric": 4028166520,
      "status": 2326720419,
      "badge": 2134918769,
      "summary": 4121687674,
      "details": 2439868342
    },
    "uzbek-sentiment-intelligence": {
      "metric": 577579364,
      "status": 3479400436,
      "badge": 4151644634,
      "summary": 626163487,
      "details": 3191019191
    },
    "ml-studio": {
      "badge": 2773284015,
      "summary": 3148917259,
      "details": 2755434489
    }
  }[project.id];
  if (prior) {
    for (const [key, fingerprint] of Object.entries(prior)) {
      const value = JSON.stringify(project[key]);
      if (!value) continue;
      let digest = 2166136261;
      for (let i = 0; i < value.length; i++) digest = Math.imul(digest ^ value.charCodeAt(i), 16777619) >>> 0;
      if (digest === fingerprint) merged[key] = seed[key];
    }
  }
  if (typeof refreshProjectSeed === 'function') refreshProjectSeed(project, merged, seed);
  if (!merged.siteUrl && seed.siteUrl && ['bigsummarizer', 'sadoai', 'uzbeksearch'].includes(project.id)) merged.siteUrl = seed.siteUrl;
  if (project.id === 'abduqodir-ai-portfolio') {
    if (merged.name === 'abduqodir_ai — AI Video Creator Portfolio & CMS') merged.name = seed.name;
    for (const key of ['summary', 'details']) {
      merged[key] = typeof merged[key] === 'string'
        ? clientCredit(merged[key])
        : updateClientText(merged[key], ['uz', 'en']);
    }
  }
  // Older snapshots stored the client's live site in the repository field.
  if (seed.siteUrl && project.repo === seed.siteUrl) merged.repo = seed.repo;
  if (merged.privateRepo) {
    merged.privateRepo = true;
    delete merged.repo;
  }
  return merged;
}

function mergeBlogTranslation(blog) {
  const seed = DEFAULT_DATA.blogs.find((item) => item.id === blog.id);
  if (!seed) return blog;

  if (blog.id === 'b_abduqodir_client') {
    const fields = ['title', 'excerpt', 'content'];
    blog = { ...updateClientText(blog, fields), en: updateClientText(blog.en, fields) };
  }
  const en = {};
  for (const [field, translation] of Object.entries(seed.en)) {
    if (blog[field] === seed[field]) en[field] = translation;
  }
  return { ...blog, en: { ...en, ...blog.en } };
}

function mergeWithDefaults(parsed) {
  const src = parsed && typeof parsed === 'object' ? parsed : {};
  const deletedBlogIds = Array.isArray(src.deletedBlogIds) ? src.deletedBlogIds : [];
  const deletedProjectIds = Array.isArray(src.deletedProjectIds) ? src.deletedProjectIds : [];

  let mergedProjects;
  if (Array.isArray(src.projects) && src.projects.length) {
    const existingProjectIds = new Set(src.projects.map((p) => p.id));
    const missingSeedProjects = DEFAULT_DATA.projects.filter(
      (p) => !existingProjectIds.has(p.id) && !deletedProjectIds.includes(p.id)
    );
    mergedProjects = [...missingSeedProjects, ...src.projects.map(mergeProjectLinks)];
  } else {
    mergedProjects = DEFAULT_DATA.projects.filter((p) => !deletedProjectIds.includes(p.id));
  }

  let mergedBlogs;
  if (Array.isArray(src.blogs) && src.blogs.length) {
    const existingIds = new Set(src.blogs.map((b) => b.id));
    const missingSeedBlogs = DEFAULT_DATA.blogs.filter(
      (b) => !existingIds.has(b.id) && !deletedBlogIds.includes(b.id)
    );
    mergedBlogs = [...missingSeedBlogs, ...src.blogs.map(mergeBlogTranslation)];
  } else {
    mergedBlogs = DEFAULT_DATA.blogs.filter((b) => !deletedBlogIds.includes(b.id));
  }

  return {
    profile: {
      ...DEFAULT_DATA.profile,
      ...(src.profile && typeof src.profile === 'object' ? src.profile : {}),
    },
    projects: mergedProjects,
    deletedProjectIds,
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

let pendingAdminSave = Promise.resolve();

function syncAdminDataToServer() {
  const email = sessionStorage.getItem('abbosov_admin_email');
  const password = sessionStorage.getItem('abbosov_admin_pass');
  if (!email || !password) return false;

  const body = JSON.stringify({ action: 'sync', email, password, data: appData });
  pendingAdminSave = pendingAdminSave.then(async () => {
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      });
      return res.ok;
    } catch {
      return false;
    }
  });
  return pendingAdminSave;
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (e) {
    console.warn('localStorage save error:', e);
  }
  if (typeof isAdminAuth !== 'undefined' && isAdminAuth) {
    return syncAdminDataToServer();
  }
}
