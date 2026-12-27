const fieldNotes = [
  {
    "id": "case_shopping",
    "category": "AI/ML",
    "date": "2026-12-22",
    "readTime": "1 min",
    "projectId": "uzbeksearch",
    "start": "2026-12-20",
    "days": 4,
    "fieldEdition": true,
    "title": "“Mackbook 1000 dollargacha” nega qahva topdi?",
    "excerpt": "Qidiruvdagi 1000 soni ba’zan narx, ba’zan mahsulot og‘irligi. Dastlabki demo ming grammli qahvani ham natijaga chiqargan edi.",
    "content": "Qidiruvdagi 1000 soni ba’zan narx, ba’zan mahsulot og‘irligi. Dastlabki demo ming grammli qahvani ham natijaga chiqargan edi.\n\nSo‘rovni ikki bosqichga ajratdim. Avval imlo variantini, pul birligini va yuqori chegarani aniqlayman. So‘ng budjetga sig‘adigan takliflarni nomi va modeliga qarab saralayman. Uchta kartani tanlab, yangi so‘rovga o‘tganda ham narx farqini ko‘rish mumkin.\n\n22-dekabr sinovida 6 do‘kondagi 8 671 taklif orasidan 17 ta mos taklif chiqdi. Oldingi nDCG@10 natijasi 6 061 taklifli katalogda olingan. Joriy katalog sifati uchun yangi baholash kerak.\n\nKeyingi sinovda xaridor tanlagan natijalarni imlo xatosi, valyuta va qurilma xotirasi bo‘yicha alohida tekshirishni rejalashtirdim.",
    "demo": "Solishtirish tugmasi bilan uchta taklif tanlang. Narxlar so‘m va dollarda, eng arzon taklifdan farqi bilan chiqadi. Boshqa qidiruvga o‘tganda ham tanlov ochiq sahifada qoladi.",
    "en": {
      "title": "Why did a $1,000 MacBook search return coffee?",
      "excerpt": "The number 1000 can be a budget or a weight. The early demo returned one-kilogram bags of coffee for a misspelled laptop query.",
      "content": "The number 1000 can be a budget or a weight. The early demo returned one-kilogram bags of coffee for a misspelled laptop query.\n\nI split query parsing from ranking. After resolving spelling, currency and the price cap, the ranker scores eligible products by name and model. A comparison tray keeps up to three selections across searches.\n\nOn December 22 the browser found 17 matches among 8,671 offers from six stores. The previous nDCG@10 result used 6,061 offers. The expanded catalog needs a fresh evaluation.\n\nI would split the next set of human judgments by misspelling, currency and memory constraints.",
      "demo": "Compare up to three offers across searches. See both currencies, the observation date and the difference from the lowest selected price."
    },
    "project": {
      "summary": {
        "uz": "8 671 taklifdan budjetga mos mahsulotni toping. Uchta variant narxini so‘m va dollarda solishtiring.",
        "en": "Filter 8,671 offers by budget and compare three dated prices in UZS and USD."
      },
      "details": {
        "uz": "So‘rovni ikki bosqichga ajratdim. Avval imlo variantini, pul birligini va yuqori chegarani aniqlayman. So‘ng budjetga sig‘adigan takliflarni nomi va modeliga qarab saralayman. Uchta kartani tanlab, yangi so‘rovga o‘tganda ham narx farqini ko‘rish mumkin. 22-dekabr sinovida 6 do‘kondagi 8 671 taklif orasidan 17 ta mos taklif chiqdi. Oldingi nDCG@10 natijasi 6 061 taklifli katalogda olingan. Joriy katalog sifati uchun yangi baholash kerak.",
        "en": "I split query parsing from ranking. After resolving spelling, currency and the price cap, the ranker scores eligible products by name and model. A comparison tray keeps up to three selections across searches. On December 22 the browser found 17 matches among 8,671 offers from six stores. The previous nDCG@10 result used 6,061 offers. The expanded catalog needs a fresh evaluation."
      }
    }
  },
  {
    "id": "case_handwriting",
    "category": "AI/ML",
    "date": "2026-12-23",
    "readTime": "1 min",
    "projectId": "uzbek-handwriting",
    "start": "2026-12-22",
    "days": 6,
    "fieldEdition": true,
    "title": "Bitta harf xatosi qanchaga tushadi?",
    "excerpt": "Qo‘lyozma o‘qilganda modelning javobini ko‘z bilan tekshirish mumkin. Bir nechta namunani bir xil mezonda qanday solishtiramiz?",
    "content": "Qo‘lyozma o‘qilganda modelning javobini ko‘z bilan tekshirish mumkin. Bir nechta namunani bir xil mezonda qanday solishtiramiz?\n\nBrauzerga belgi xatosi hisobini qo‘shdim. Masalan, to‘g‘ri matn “abxd”, natija “abcd” bo‘lsa, to‘rtta belgidan bittasini almashtiramiz. CER 25% bo‘ladi. Tinish belgilarini hisobga olishni o‘zgartirib, bahoga ta’sirini darhol ko‘rish mumkin.\n\nTrOCR va Tesseract sun’iy kursiv satrni xatosiz o‘qidi. Bu faqat bitta texnik tekshiruv. Dastlabki vaznlar qariyb 390 MB bo‘lgani uchun yuklash foizi, bekor qilish va brauzer keshi ham qo‘shildi.\n\nKeyingi baholashda turli odamlar yozgan, rozilik bilan olingan satrlarni yozuvchi bo‘yicha ajratish kerak.",
    "demo": "Bitta satrni o‘qiting. Tahrirlashdan oldin to‘g‘ri matnni kiriting va belgi xatosini (CER) tekshiring. Dastlabki yuklash uchun oddiy Chrome oynasini oldindan oching.",
    "en": {
      "title": "How much does one wrong character cost?",
      "excerpt": "Reading the output by eye works for one line. Comparing many handwriting samples takes a consistent metric.",
      "content": "Reading the output by eye works for one line. Comparing many handwriting samples takes a consistent metric.\n\nI added character error rate in the browser. Changing “abxd” into “abcd” takes one substitution over four reference characters, or 25% CER. A normalization switch shows what punctuation contributes.\n\nBoth OCR engines read a synthetic italic line correctly. That measures a single example. The first download is about 390 MB, so I also added progress, cancellation and a browser cache.\n\nThe next evaluation needs consented samples split by writer.",
      "demo": "Compare a recognized line with the correct text using character error rate (CER). Try with and without punctuation normalization."
    },
    "project": {
      "summary": {
        "uz": "Bitta qo‘lyozma satri yoki bosma matnni o‘qiting. Asl matnga nisbatan belgi xatosini o‘lchang.",
        "en": "Recognize a handwritten line or printed text, then measure character error against a reference."
      },
      "details": {
        "uz": "Brauzerga belgi xatosi hisobini qo‘shdim. Masalan, to‘g‘ri matn “abxd”, natija “abcd” bo‘lsa, to‘rtta belgidan bittasini almashtiramiz. CER 25% bo‘ladi. Tinish belgilarini hisobga olishni o‘zgartirib, bahoga ta’sirini darhol ko‘rish mumkin. TrOCR va Tesseract sun’iy kursiv satrni xatosiz o‘qidi. Bu faqat bitta texnik tekshiruv. Dastlabki vaznlar qariyb 390 MB bo‘lgani uchun yuklash foizi, bekor qilish va brauzer keshi ham qo‘shildi.",
        "en": "I added character error rate in the browser. Changing “abxd” into “abcd” takes one substitution over four reference characters, or 25% CER. A normalization switch shows what punctuation contributes. Both OCR engines read a synthetic italic line correctly. That measures a single example. The first download is about 390 MB, so I also added progress, cancellation and a browser cache."
      }
    }
  },
  {
    "id": "case_fraud",
    "category": "AI/ML",
    "date": "2026-12-24",
    "readTime": "1 min",
    "projectId": "fraud-detection",
    "start": "2026-12-22",
    "days": 4,
    "fieldEdition": true,
    "title": "132 ta signal, bitta smena",
    "excerpt": "Operatorning vaqti cheklangan. Model bir kunda ko‘rib chiqish mumkin bo‘lganidan ko‘proq signal bersa, qaysilarini birinchi tekshiramiz?",
    "content": "Operatorning vaqti cheklangan. Model bir kunda ko‘rib chiqish mumkin bo‘lganidan ko‘proq signal bersa, qaysilarini birinchi tekshiramiz?\n\nModel balli bo‘yicha saralangan navbatga smena limitini qo‘shdim. Chegaradan yuqoridagi tranzaksiyalardan faqat sig‘adigan qismi alohida CSV faylga chiqadi. Qolib ketganlar soni ko‘rinadi.\n\nVaqt bo‘yicha ajratilgan testda 74 ta haqiqiy holatning 59 tasi topilgan. 132 ta signalning 73 tasi xato. Smena limitini o‘zgartirganda bu tarixiy raqamlar o‘zgarmaydi.\n\nKeyingi mezon har 10, 20 yoki 50 ta tekshiruvga nechta tasdiqlangan holat to‘g‘ri kelishi. Har bir yakuniy qarorni operator tekshiradi.",
    "demo": "Namuna CSV faylini yuklang. Smena limitini 1 ga qo‘ying. Ajratilgan va navbatga sig‘magan yozuvlar sonini ko‘ring. Tekshiruv ro‘yxatini CSV faylga saqlang.",
    "en": {
      "title": "132 alerts in a single shift",
      "excerpt": "Reviewers have limited time. Which alerts deserve the first slot when the model raises more than a team can handle?",
      "content": "Reviewers have limited time. Which alerts deserve the first slot when the model raises more than a team can handle?\n\nI added a shift limit to a score-ranked queue. Only rows above the threshold and within capacity enter the review CSV. The overflow stays visible.\n\nOn the chronological test the classifier found 59 of 74 positive cases. Of 132 flags, 73 were false positives. Adjusting the queue leaves those historical results unchanged.\n\nI want to measure verified cases per 10, 20 and 50 reviews. A human still handles the final decision.",
      "demo": "Set the review capacity for one shift. Export the highest scores above the threshold and see how many alerts exceed capacity."
    },
    "project": {
      "summary": {
        "uz": "Tranzaksiyalarni model balliga ko‘ra saralang. Operator imkoniyatiga mos tekshiruv navbatini tuzing.",
        "en": "Turn scored transactions into a prioritized queue that fits a shift’s review capacity."
      },
      "details": {
        "uz": "Model balli bo‘yicha saralangan navbatga smena limitini qo‘shdim. Chegaradan yuqoridagi tranzaksiyalardan faqat sig‘adigan qismi alohida CSV faylga chiqadi. Qolib ketganlar soni ko‘rinadi. Vaqt bo‘yicha ajratilgan testda 74 ta haqiqiy holatning 59 tasi topilgan. 132 ta signalning 73 tasi xato. Smena limitini o‘zgartirganda bu tarixiy raqamlar o‘zgarmaydi.",
        "en": "I added a shift limit to a score-ranked queue. Only rows above the threshold and within capacity enter the review CSV. The overflow stays visible. On the chronological test the classifier found 59 of 74 positive cases. Of 132 flags, 73 were false positives. Adjusting the queue leaves those historical results unchanged."
      }
    }
  },
  {
    "id": "case_housing",
    "category": "AI/ML",
    "date": "2026-12-25",
    "readTime": "1 min",
    "projectId": "tashkent-real-estate",
    "start": "2026-12-06",
    "days": 7,
    "fieldEdition": true,
    "title": "Bir xil kvartira boshqa shaharda qancha turadi?",
    "excerpt": "Ikki shaharning o‘rtacha narxini taqqoslaganda kvartiralar maydoni ham farq qiladi. Shahar ta’sirini yaxshiroq ko‘rish uchun bir xil parametrlarni ishlatdim.",
    "content": "Ikki shaharning o‘rtacha narxini taqqoslaganda kvartiralar maydoni ham farq qiladi. Shahar ta’sirini yaxshiroq ko‘rish uchun bir xil parametrlarni ishlatdim.\n\nKalkulyator maydon, xonalar, qavat va bozor turini saqlaydi. Yetarli e’lon bor shaharlarda alohida hisoblab, tanlangan shahar bilan farqni chiqaradi. Parametrlar va jadvalni birga saqlash mumkin.\n\n18 shahardan 3 324 ta sotuv va 1 346 ta ijara e’loni bor. Sotuvda 17, ijarada 11 shahar uchun hisob ochiq. Vaqt bo‘yicha testdagi median foiz xatosi mos ravishda 13,49% va 20,37%.\n\nE’lon narxi bitim summasidan farq qilishi mumkin. Navbatdagi tekshiruv yangi oy e’lonlari bilan shaharma-shahar o‘tkazilishi kerak.",
    "demo": "Bitta kvartira parametrlarini kiriting. “Boshqa shaharlarda qancha turadi?” bo‘limida narx farqini solishtiring va jadvalni TXT formatida saqlang.",
    "en": {
      "title": "What would the same apartment cost in another city?",
      "excerpt": "City averages mix properties of different sizes. I held the apartment features fixed to make the estimates easier to compare.",
      "content": "City averages mix properties of different sizes. I held the apartment features fixed to make the estimates easier to compare.\n\nThe calculator keeps area, rooms, floor and market type constant. It evaluates each eligible city and exports the difference from the selected city alongside the inputs.\n\nThe snapshot covers 3,324 sale and 1,346 rental listings across 18 cities. Estimates are available for 17 sale and 11 rental markets. Time-split median absolute percentage errors were 13.49% and 20.37%.\n\nListings show asking prices. I want to repeat the test city by city on a later month.",
      "demo": "Keep the apartment features fixed, compare projected prices across eligible cities and export the table with the inputs."
    },
    "project": {
      "summary": {
        "uz": "Kvartira parametrlarini saqlab, sotuv narxini 17 shaharda, ijara haqini 11 shaharda solishtiring.",
        "en": "Compare the same apartment across 17 sale and 11 rental markets. Export a city-by-city estimate."
      },
      "details": {
        "uz": "Kalkulyator maydon, xonalar, qavat va bozor turini saqlaydi. Yetarli e’lon bor shaharlarda alohida hisoblab, tanlangan shahar bilan farqni chiqaradi. Parametrlar va jadvalni birga saqlash mumkin. 18 shahardan 3 324 ta sotuv va 1 346 ta ijara e’loni bor. Sotuvda 17, ijarada 11 shahar uchun hisob ochiq. Vaqt bo‘yicha testdagi median foiz xatosi mos ravishda 13,49% va 20,37%.",
        "en": "The calculator keeps area, rooms, floor and market type constant. It evaluates each eligible city and exports the difference from the selected city alongside the inputs. The snapshot covers 3,324 sale and 1,346 rental listings across 18 cities. Estimates are available for 17 sale and 11 rental markets. Time-split median absolute percentage errors were 13.49% and 20.37%."
      },
      "stack": [
        "Python",
        "Huber",
        "Ridge",
        "CatBoost",
        "Leaflet"
      ],
      "metric": "17 / 11 cities"
    }
  },
  {
    "id": "case_energy",
    "category": "AI/ML",
    "date": "2026-12-26",
    "readTime": "1 min",
    "projectId": "energy-forecast",
    "start": "2026-12-22",
    "days": 3,
    "fieldEdition": true,
    "title": "Qaysi soatda talab chegaradan oshadi?",
    "excerpt": "Kunlik o‘rtacha xato operatorga qaysi soatni tekshirish kerakligini aytmaydi. Bitta keskin ko‘tarilish ham rejani o‘zgartirishi mumkin.",
    "content": "Kunlik o‘rtacha xato operatorga qaysi soatni tekshirish kerakligini aytmaydi. Bitta keskin ko‘tarilish ham rejani o‘zgartirishi mumkin.\n\n24 soatlik hisobga quvvat chegarasini qo‘shdim. Foydalanuvchi o‘lchov bilan bir xil birlikda limit kiritadi. Dastur oshgan soatlar, maksimal farq va tekshirish uchun CSV jadvalini beradi.\n\nTetuan bo‘yicha 52 416 ta o‘lchov ishlatilgan. 28 kunlik sinovda uchinchi hududda modelning o‘rtacha mutlaq xatosi 397,60, o‘tgan hafta usulida 555,61. Qolgan ikki hududda oddiy usul yaxshiroq.\n\nEndi eng katta yuk soatlari uchun alohida xato va o‘tkazib yuborilgan ogohlantirishlar sonini o‘lchash kerak.",
    "demo": "Talab chegarasini kiriting. Keyingi 24 soatda prognoz qaysi soatlarda undan oshishi va eng katta farqni ko‘ring. Tanlangan soatlarni CSV faylga saqlang.",
    "en": {
      "title": "Which hours cross the demand limit?",
      "excerpt": "Daily mean error leaves an operator guessing which hour needs attention. A single surge can change the plan.",
      "content": "Daily mean error leaves an operator guessing which hour needs attention. A single surge can change the plan.\n\nI added a capacity threshold to the 24-hour forecast. The user supplies it in the same units as the load series. The app lists affected hours, the largest excess and an exportable table.\n\nThe Tetouan data contains 52,416 observations. Over 28 days, zone three reached MAE 397.60 against 555.61 for the previous-week baseline. The simpler forecast won in the other two zones.\n\nMy next evaluation would isolate peak hours and count missed alerts.",
      "demo": "Set a capacity limit, identify the hours projected to exceed it and export their forecast excess."
    },
    "project": {
      "summary": {
        "uz": "24 soatlik prognozda talab chegaradan oshadigan vaqtlarni ajrating. Modelni o‘tgan hafta bilan solishtiring.",
        "en": "Flag hours above a capacity limit in a 24-hour load forecast. Compare with a weekly baseline."
      },
      "details": {
        "uz": "24 soatlik hisobga quvvat chegarasini qo‘shdim. Foydalanuvchi o‘lchov bilan bir xil birlikda limit kiritadi. Dastur oshgan soatlar, maksimal farq va tekshirish uchun CSV jadvalini beradi. Tetuan bo‘yicha 52 416 ta o‘lchov ishlatilgan. 28 kunlik sinovda uchinchi hududda modelning o‘rtacha mutlaq xatosi 397,60, o‘tgan hafta usulida 555,61. Qolgan ikki hududda oddiy usul yaxshiroq.",
        "en": "I added a capacity threshold to the 24-hour forecast. The user supplies it in the same units as the load series. The app lists affected hours, the largest excess and an exportable table. The Tetouan data contains 52,416 observations. Over 28 days, zone three reached MAE 397.60 against 555.61 for the previous-week baseline. The simpler forecast won in the other two zones."
      }
    }
  },
  {
    "id": "case_documents",
    "category": "AI/ML",
    "date": "2026-12-27",
    "readTime": "1 min",
    "projectId": "bigsummarizer",
    "start": "2026-12-14",
    "days": 6,
    "fieldEdition": true,
    "title": "“20 kun” degan javob hujjatning qayerida?",
    "excerpt": "Xulosa muddatni to‘g‘ri aytsa ham, foydalanuvchi asl bandni tez topa olishi kerak. Bir nechta hujjatda o‘xshash gaplar uchraydi.",
    "content": "Xulosa muddatni to‘g‘ri aytsa ham, foydalanuvchi asl bandni tez topa olishi kerak. Bir nechta hujjatda o‘xshash gaplar uchraydi.\n\nSavolga mos parchalarni saralash bilan birga aniq ibora bo‘yicha alohida qidiruv qo‘shdim. Fayl tanlab, “14 kun” deb yozsangiz, matni ajratilgan mos parchalar sahifasi bilan ko‘rinadi. Natijalar o‘ntadan ochiladi.\n\nBirinchi TXT sinovida qaytarish muddati 20 kun edi. Ikkinchi matndagi “14 kun” orqali aniq qidiruvni tekshirdim. Mavjud bo‘lmagan ibora uchun bo‘sh natija chiqdi. Demo 6 tagacha fayl va PDF uchun 40 sahifa qabul qiladi.\n\nSkan sifati yomon bo‘lsa, matnni tanish xatosi iborani yashirib qo‘yishi mumkin. Muhim muddatni asl faylda ham tekshirish zarur.",
    "demo": "Hujjat yuklang. “Hujjat ichidan aniq iborani topish” bo‘limida fayl va iborani tanlang. Har bir mos parcha uchun hujjat nomi va sahifasi ko‘rinadi.",
    "en": {
      "title": "Where does the document say “20 days”?",
      "excerpt": "A useful summary should make it easy to verify a deadline, especially when multiple documents use similar wording.",
      "content": "A useful summary should make it easy to verify a deadline, especially when multiple documents use similar wording.\n\nI added a literal phrase search alongside ranked question answering. Pick a file and search for “14 days”. The app shows extracted passages in groups of ten with page references.\n\nThe first TXT question found a 20-day return period. A second document tested an exact 14-day phrase. A missing phrase produced zero hits. The demo supports six files and up to 40 PDF pages.\n\nPoor OCR can hide a phrase. Important deadlines still need checking in the original file.",
      "demo": "Filter by document and check an exact phrase against the extracted passages, with file names and page references."
    },
    "project": {
      "summary": {
        "uz": "Oltitagacha hujjatdan xulosa oling. Javobdagi iborani asl fayl va sahifa bo‘yicha tekshiring.",
        "en": "Summarize up to six documents. Verify an answer against the exact wording on its source page."
      },
      "details": {
        "uz": "Savolga mos parchalarni saralash bilan birga aniq ibora bo‘yicha alohida qidiruv qo‘shdim. Fayl tanlab, “14 kun” deb yozsangiz, matni ajratilgan mos parchalar sahifasi bilan ko‘rinadi. Natijalar o‘ntadan ochiladi. Birinchi TXT sinovida qaytarish muddati 20 kun edi. Ikkinchi matndagi “14 kun” orqali aniq qidiruvni tekshirdim. Mavjud bo‘lmagan ibora uchun bo‘sh natija chiqdi. Demo 6 tagacha fayl va PDF uchun 40 sahifa qabul qiladi.",
        "en": "I added a literal phrase search alongside ranked question answering. Pick a file and search for “14 days”. The app shows extracted passages in groups of ten with page references. The first TXT question found a 20-day return period. A second document tested an exact 14-day phrase. A missing phrase produced zero hits. The demo supports six files and up to 40 PDF pages."
      }
    }
  },
  {
    "id": "case_reviews",
    "category": "AI/ML",
    "date": "2026-12-28",
    "readTime": "1 min",
    "projectId": "uzbek-sentiment-intelligence",
    "start": "2026-12-11",
    "days": 5,
    "fieldEdition": true,
    "title": "“Arzon, lekin sifati yomon” degan sharhni qanday tekshirdim?",
    "excerpt": "Bitta sharhda narxga ijobiy, sifatga salbiy munosabat bo‘lishi mumkin. Umumiy bahoda shu farq yo‘qoladi.",
    "content": "Bitta sharhda narxga ijobiy, sifatga salbiy munosabat bo‘lishi mumkin. Umumiy bahoda shu farq yo‘qoladi.\n\nHaftalik hisobotda gaplarni tekshiruv navbatiga qo‘ydim. Model tekshirishni tavsiya qilgan gaplar birinchi chiqadi. Operator bahoni tanlaydi va asl bashorat bilan birga CSV faylga saqlaydi. Bitta gapga qayta baho berilsa, so‘nggi tanlov qoladi.\n\nTashqi testda Macro F1 v002 uchun 0,588, v003 uchun 0,739 chiqdi. Ichki sinovda esa v002 ustun. Operator tuzatishlari alohida turadi, test natijasi o‘z-o‘zidan yangilanmaydi.\n\nKeyin ikkita mustaqil baholovchi kinoyali va aralash fikrli misollarni qanchalik bir xil belgilashini tekshirmoqchiman.",
    "demo": "Haftalik hisobotda kam ishonchli gaplarni tekshiring. To‘g‘ri bahoni tanlang va yangi belgilarni CSV faylga saqlang. Model avtomatik o‘zgarmaydi.",
    "en": {
      "title": "Reviewing a comment that praises price and criticizes quality",
      "excerpt": "One review can praise the price and criticize the product. A single overall label loses that distinction.",
      "content": "One review can praise the price and criticize the product. A single overall label loses that distinction.\n\nI placed sentences in a review queue with flagged cases first. A reviewer chooses a label and exports it next to the model prediction. Revisiting a sentence updates its correction in place.\n\nExternal Macro F1 measured 0.588 for v002 and 0.739 for v003. The earlier model did better internally. Reviewer corrections stay separate from the benchmark.\n\nI want to measure agreement between two annotators on sarcasm and mixed opinions.",
      "demo": "Review uncertain sentences in the weekly report and export corrections with the original predictions. The classifier stays unchanged."
    },
    "project": {
      "summary": {
        "uz": "Sharhlarni mavzu va hafta bo‘yicha tahlil qiling. Noaniq baholarni tuzatib, belgilangan gaplarni CSV faylga saqlang.",
        "en": "Analyze feedback by topic and week. Check uncertain labels and export human corrections to CSV."
      },
      "details": {
        "uz": "Haftalik hisobotda gaplarni tekshiruv navbatiga qo‘ydim. Model tekshirishni tavsiya qilgan gaplar birinchi chiqadi. Operator bahoni tanlaydi va asl bashorat bilan birga CSV faylga saqlaydi. Bitta gapga qayta baho berilsa, so‘nggi tanlov qoladi. Tashqi testda Macro F1 v002 uchun 0,588, v003 uchun 0,739 chiqdi. Ichki sinovda esa v002 ustun. Operator tuzatishlari alohida turadi, test natijasi o‘z-o‘zidan yangilanmaydi.",
        "en": "I placed sentences in a review queue with flagged cases first. A reviewer chooses a label and exports it next to the model prediction. Revisiting a sentence updates its correction in place. External Macro F1 measured 0.588 for v002 and 0.739 for v003. The earlier model did better internally. Reviewer corrections stay separate from the benchmark."
      }
    }
  },
  {
    "id": "case_traffic",
    "category": "AI/ML",
    "date": "2026-12-29",
    "readTime": "1 min",
    "projectId": "smart-traffic",
    "start": "2026-12-22",
    "days": 6,
    "fieldEdition": true,
    "title": "Model yettita o‘tish topdi. To‘g‘risini qanday bilamiz?",
    "excerpt": "Bitta avtomobil ketma-ket o‘nlab kadrlarda ko‘rinadi. Har bir aniqlangan obyektni sanash transport oqimini oshirib ko‘rsatadi.",
    "content": "Bitta avtomobil ketma-ket o‘nlab kadrlarda ko‘rinadi. Har bir aniqlangan obyektni sanash transport oqimini oshirib ko‘rsatadi.\n\nObyekt izini kuzataman va markaz hisob chizig‘idan o‘tganda hodisani qayd etaman. Tekshiruvchi yuqoriga va pastga o‘tganlarni alohida sanab kiritishi mumkin. CSV faylda chiziq joyi, kadrlar soni va yo‘nalishlar bo‘yicha farq saqlanadi.\n\n210 kadrli namunada algoritm 7 ta o‘tishni qayd qilgan. Bu raqam mustaqil odam tomonidan tasdiqlanmagan. Sinovda ikki yo‘nalish uchun farq formulasi va hisobni tozalashni tekshirdim.\n\nKeyingi tajribada bir xil kadrlarni ikki odam sanashi va tirbandlikdagi xatolar alohida ajratilishi kerak.",
    "demo": "Chiziqni tanlang. Har ikki yo‘nalishni qo‘lda sanab kiriting. Model bilan mutlaq farqni ko‘ring va taqqoslashni CSV faylga saqlang.",
    "en": {
      "title": "The tracker counted seven crossings. Was it right?",
      "excerpt": "One vehicle can occupy dozens of consecutive frames. Counting detections would inflate the traffic estimate.",
      "content": "One vehicle can occupy dozens of consecutive frames. Counting detections would inflate the traffic estimate.\n\nI track objects and emit a crossing when the center passes a line. Reviewers can enter independent counts for each direction. The CSV records the line position, frames and per-direction errors.\n\nThe 210-frame example reported seven crossings. That count has no independent human verification. I tested the two error calculations and reset behavior.\n\nNext I would ask two people to count the same frames and isolate errors during congestion.",
      "demo": "Check both directions against manual counts and export the absolute errors with the frame count and line position."
    },
    "project": {
      "summary": {
        "uz": "Videodagi transportni ikki yo‘nalishda sanang. Model natijasini qo‘lda sanalgan son bilan solishtiring.",
        "en": "Count vehicles in both directions and audit the result against independent manual counts."
      },
      "details": {
        "uz": "Obyekt izini kuzataman va markaz hisob chizig‘idan o‘tganda hodisani qayd etaman. Tekshiruvchi yuqoriga va pastga o‘tganlarni alohida sanab kiritishi mumkin. CSV faylda chiziq joyi, kadrlar soni va yo‘nalishlar bo‘yicha farq saqlanadi. 210 kadrli namunada algoritm 7 ta o‘tishni qayd qilgan. Bu raqam mustaqil odam tomonidan tasdiqlanmagan. Sinovda ikki yo‘nalish uchun farq formulasi va hisobni tozalashni tekshirdim.",
        "en": "I track objects and emit a crossing when the center passes a line. Reviewers can enter independent counts for each direction. The CSV records the line position, frames and per-direction errors. The 210-frame example reported seven crossings. That count has no independent human verification. I tested the two error calculations and reset behavior."
      }
    }
  },
  {
    "id": "case_jobs",
    "category": "AI/ML",
    "date": "2026-12-30",
    "readTime": "1 min",
    "projectId": "ai-job-matcher",
    "start": "2026-12-22",
    "days": 3,
    "fieldEdition": true,
    "title": "Vakansiyalardan suhbatga tayyorgarlik ro‘yxatigacha",
    "excerpt": "CV bilan mos lavozimlarni topgandan keyin qaysi ko‘nikma uchun misol tayyorlash kerak? Buni o‘nlab e’lonni qo‘lda o‘qib bilish qiyin.",
    "content": "CV bilan mos lavozimlarni topgandan keyin qaysi ko‘nikma uchun misol tayyorlash kerak? Buni o‘nlab e’lonni qo‘lda o‘qib bilish qiyin.\n\nMos kelgan tavsiflarda talablarni guruhladim. Bitta vakansiyada ko‘nikma qayta yozilgan bo‘lsa ham bir marta sanaladi. CV’da uchramagan talablar chastota bo‘yicha tartiblanadi. Eng ko‘p so‘ralgan oltitasi uchun amaliy misol yoziladigan TXT ro‘yxati tayyorlanadi.\n\nIndeksda 853 ta tarixiy tavsif va 55 ta ko‘nikma bor. Matn o‘zgarsa, eski reja yuklab olinmaydi. Sinovda qidiruvdan so‘ng reja yaratish va uni yangilash tekshirildi.\n\nCV’da yozilmagan tajriba odamda bo‘lishi mumkin. Ro‘yxat suhbatga tayyorgarlik uchun mo‘ljallangan.",
    "demo": "CV matnini kiriting. Mos vakansiyalarda ko‘p uchraydigan, CV’da yozilmagan oltitagacha ko‘nikmani toping va tayyorgarlik rejasini yuklang.",
    "en": {
      "title": "Turn job matches into an interview checklist",
      "excerpt": "After finding relevant roles, which skill should I prepare an example for? Reading every listing manually takes time.",
      "content": "After finding relevant roles, which skill should I prepare an example for? Reading every listing manually takes time.\n\nI count each requirement once per matching job. Skills absent from the CV text are ranked by frequency. A downloadable checklist leaves space for a practical example next to the six most common gaps.\n\nThe index contains 853 historical descriptions and a vocabulary of 55 skills. Editing the input disables an outdated checklist until the next search.\n\nA missing keyword says little about actual ability. This checklist is meant for interview preparation.",
      "demo": "Rank up to six skills mentioned in matching roles but missing from the CV text. Download a practice checklist."
    },
    "project": {
      "summary": {
        "uz": "CV’ni 853 ta vakansiya bilan solishtiring va talablar asosida suhbatga tayyorgarlik rejasini tuzing.",
        "en": "Compare a CV with 853 job descriptions and export an interview checklist based on recurring requirements."
      },
      "details": {
        "uz": "Mos kelgan tavsiflarda talablarni guruhladim. Bitta vakansiyada ko‘nikma qayta yozilgan bo‘lsa ham bir marta sanaladi. CV’da uchramagan talablar chastota bo‘yicha tartiblanadi. Eng ko‘p so‘ralgan oltitasi uchun amaliy misol yoziladigan TXT ro‘yxati tayyorlanadi. Indeksda 853 ta tarixiy tavsif va 55 ta ko‘nikma bor. Matn o‘zgarsa, eski reja yuklab olinmaydi. Sinovda qidiruvdan so‘ng reja yaratish va uni yangilash tekshirildi.",
        "en": "I count each requirement once per matching job. Skills absent from the CV text are ranked by frequency. A downloadable checklist leaves space for a practical example next to the six most common gaps. The index contains 853 historical descriptions and a vocabulary of 55 skills. Editing the input disables an outdated checklist until the next search."
      }
    }
  },
  {
    "id": "case_speech",
    "category": "AI/ML",
    "date": "2026-12-31",
    "readTime": "1 min",
    "projectId": "sadoai",
    "start": "2026-12-02",
    "days": 7,
    "fieldEdition": true,
    "title": "Samarqand so‘zini model qanday eshitdi?",
    "excerpt": "Sinov audioyozuvida joy nomi noto‘g‘ri chiqdi. Tarjima yoki ovoz yaratishdan oldin transkripsiyaning o‘zini tekshirishga ehtiyoj tug‘ildi.",
    "content": "Sinov audioyozuvida joy nomi noto‘g‘ri chiqdi. Tarjima yoki ovoz yaratishdan oldin transkripsiyaning o‘zini tekshirishga ehtiyoj tug‘ildi.\n\nTranskripsiya yonida to‘g‘ri matn bilan solishtirishni qo‘shdim. WER almashtirilgan, tushib qolgan va ortiqcha so‘zlar sonini asl matn uzunligiga bo‘ladi. “Bir uch” o‘rniga “bir ikki” chiqsa, ikki so‘zdan biri o‘zgargan. Xato 50%.\n\nUchta qisqa namunada o‘zbekcha matnda 60%, ruscha matnda 28,57%, inglizcha matnda 12,5% so‘z xatosi chiqqan. Bu kichik sinov tillar bo‘yicha umumiy xulosa chiqarishga yetmaydi.\n\nKeyingi baholash uchun ism, manzil va sonlar ko‘p qatnashgan ovozlar kerak. Natijani aynan qaysi so‘zlar buzayotganini tekshirish zarur.",
    "demo": "Transkripsiya ostida to‘g‘ri matnni kiriting. So‘z bo‘yicha xatoni (WER) tahrirdan oldin hisoblang. Tinish belgilarini tenglashtirishni o‘chirib, natijani solishtiring.",
    "en": {
      "title": "What did the speech model hear in “Samarkand”?",
      "excerpt": "A place name came back incorrectly in a sample recording. I needed a way to check transcription before translation or speech synthesis.",
      "content": "A place name came back incorrectly in a sample recording. I needed a way to check transcription before translation or speech synthesis.\n\nI added a reference comparison beside the transcript. Word error rate divides substitutions, insertions and deletions by reference length. Replacing one word in a two-word sample produces 50% WER.\n\nThree short recordings measured 60% WER for the Uzbek clip, 28.57% for Russian and 12.5% for English. Three recordings cannot establish language-wide performance.\n\nThe next test set should cover proper names, addresses and numerals across more speakers.",
      "demo": "Score the raw transcript against a reference with word error rate (WER). Toggle case and punctuation normalization to inspect the difference."
    },
    "project": {
      "summary": {
        "uz": "O‘zbek, rus va ingliz tillarida ovoz yarating, audioni matnga o‘tkazing, tarjima qiling va so‘z xatosini tekshiring.",
        "en": "Generate speech, transcribe audio, translate and check word error rate across Uzbek, Russian and English."
      },
      "details": {
        "uz": "Transkripsiya yonida to‘g‘ri matn bilan solishtirishni qo‘shdim. WER almashtirilgan, tushib qolgan va ortiqcha so‘zlar sonini asl matn uzunligiga bo‘ladi. “Bir uch” o‘rniga “bir ikki” chiqsa, ikki so‘zdan biri o‘zgargan. Xato 50%. Uchta qisqa namunada o‘zbekcha matnda 60%, ruscha matnda 28,57%, inglizcha matnda 12,5% so‘z xatosi chiqqan. Bu kichik sinov tillar bo‘yicha umumiy xulosa chiqarishga yetmaydi.",
        "en": "I added a reference comparison beside the transcript. Word error rate divides substitutions, insertions and deletions by reference length. Replacing one word in a two-word sample produces 50% WER. Three short recordings measured 60% WER for the Uzbek clip, 28.57% for Russian and 12.5% for English. Three recordings cannot establish language-wide performance."
      },
      "stack": [
        "ONNX",
        "Whisper",
        "NLLB",
        "FastAPI"
      ],
      "metric": "UZ · RU · EN"
    }
  },
  {
    "id": "case_churn",
    "category": "AI/ML",
    "date": "2027-01-01",
    "readTime": "1 min",
    "projectId": "customer-churn",
    "start": "2026-12-22",
    "days": 2,
    "fieldEdition": true,
    "title": "Bugun faqat yigirmata mijozga qo‘ng‘iroq qila olsak",
    "excerpt": "Ketish ehtimoli yuqori barcha mijozga bir kunda bog‘lanish qiyin. Jamoa rejasini model natijasiga qanday ulash mumkin?",
    "content": "Ketish ehtimoli yuqori barcha mijozga bir kunda bog‘lanish qiyin. Jamoa rejasini model natijasiga qanday ulash mumkin?\n\nAvval xavf chegarasidan o‘tganlarni ajrataman. So‘ng operator imkoniyatiga mos ravishda eng yuqori ballilarni tanlayman. Ekranda guruhning qamrovi va o‘rtacha xavfi chiqadi. CSV faylda asl qator raqami saqlanadi.\n\n7 043 mijozdan 1 409 tasi testga ajratilgan. ROC AUC 0,8334. Lokal sinovda bitta qo‘ng‘iroq limiti bilan faylga bitta qator chiqqani tekshirildi.\n\nYuqori xavfdagi odamga telefon qilish uni saqlab qoladimi? Buni bilish uchun nazorat guruhi va oldindan belgilangan kuzatuv muddati kerak.",
    "demo": "CSV yuklang. Xavf chegarasi va qo‘ng‘iroq limitini belgilang. Ro‘yxatga nechta mijoz sig‘ganini ko‘ring va ustuvorlik bo‘yicha CSV yuklab oling.",
    "en": {
      "title": "If the team can only make twenty calls today",
      "excerpt": "The team cannot contact every high-risk account in one day. How should a model feed the daily plan?",
      "content": "The team cannot contact every high-risk account in one day. How should a model feed the daily plan?\n\nI filter by score threshold, then take the highest-ranked accounts within the call budget. The app shows coverage and mean risk. Exported rows retain their original row number.\n\nThe split held out 1,409 of 7,043 customers. ROC AUC was 0.8334. The browser test verified that a one-call budget exported exactly one row.\n\nDoes calling reduce churn? That question needs a control group and an observation period decided in advance.",
      "demo": "Set a risk threshold and a call limit. Inspect coverage, mean score and an ordered CSV of customer rows to contact."
    },
    "project": {
      "summary": {
        "uz": "Mijozlarning ketish ehtimolini hisoblang va qo‘ng‘iroq limitiga mos ustuvor ro‘yxat oling.",
        "en": "Estimate churn and build a ranked contact list with a call limit and coverage metrics."
      },
      "details": {
        "uz": "Avval xavf chegarasidan o‘tganlarni ajrataman. So‘ng operator imkoniyatiga mos ravishda eng yuqori ballilarni tanlayman. Ekranda guruhning qamrovi va o‘rtacha xavfi chiqadi. CSV faylda asl qator raqami saqlanadi. 7 043 mijozdan 1 409 tasi testga ajratilgan. ROC AUC 0,8334. Lokal sinovda bitta qo‘ng‘iroq limiti bilan faylga bitta qator chiqqani tekshirildi.",
        "en": "I filter by score threshold, then take the highest-ranked accounts within the call budget. The app shows coverage and mean risk. Exported rows retain their original row number. The split held out 1,409 of 7,043 customers. ROC AUC was 0.8334. The browser test verified that a one-call budget exported exactly one row."
      }
    }
  },
  {
    "id": "case_studio",
    "category": "AI/ML",
    "date": "2027-01-02",
    "readTime": "1 min",
    "projectId": "ml-studio",
    "start": "2026-12-22",
    "days": 4,
    "fieldEdition": true,
    "title": "Intervyuda 11 ta loyihadan qaysi birini ochish kerak?",
    "excerpt": "Har bir loyihani ketma-ket ochish suhbat vaqtini oladi. Men savoldan boshlab, shu savolni tekshirishga mos demoni tanlashni qulayroq deb topdim.",
    "content": "Har bir loyihani ketma-ket ochish suhbat vaqtini oladi. Men savoldan boshlab, shu savolni tekshirishga mos demoni tanlashni qulayroq deb topdim.\n\nAgar gap model bahosi haqida ketsa, qo‘lyozmadan bir harfni o‘zgartirib CER hisoblayman. Operatsion cheklovlar haqida so‘rashsa, tranzaksiyalar navbatiga limit qo‘yaman. Ikki modelni solishtirish uchun energiya prognozini o‘tgan hafta bilan tekshiraman.\n\nML Studio ichida 11 ta mustaqil ilovani ochish mumkin. Har birida takrorlash mumkin bo‘lgan amaliy misol bor. Oflayn nusxada uy-joy va mijozlar ehtimoli kalkulyatorlari saqlangan.\n\nShu misollardan keyin eng muhim savolni beraman. Natijani amalda ishlatish uchun yana qaysi dalil yetishmaydi?",
    "demo": "11 ta loyiha uchun “Qanday sinash” bo‘limidagi yangi misollarni bajaring. Har birida foydalanuvchi qarori yoki natijani tekshirish usuli bor.",
    "en": {
      "title": "Which of eleven demos should I open in an interview?",
      "excerpt": "Walking through every project takes time. I start with a question and choose the demo that makes the answer testable.",
      "content": "Walking through every project takes time. I start with a question and choose the demo that makes the answer testable.\n\nFor evaluation I change one character and calculate CER. For operational constraints I put a cap on a review queue. For model comparison I check the load forecast against the previous week.\n\nML Studio opens eleven independent apps with repeatable exercises. The offline edition includes the housing and churn calculators.\n\nI end with a question. What evidence would we still need before using the output in practice?",
      "demo": "Run 11 guided scenarios. Each app now includes a way to check an output or turn it into an action."
    },
    "project": {
      "summary": {
        "uz": "11 ta mustaqil ilovani jonli sinang. Model natijasi, cheklov va takrorlash uchun misolni bitta joyda ko‘ring.",
        "en": "Run eleven standalone apps with repeatable examples, evaluation results and model limitations."
      },
      "details": {
        "uz": "Agar gap model bahosi haqida ketsa, qo‘lyozmadan bir harfni o‘zgartirib CER hisoblayman. Operatsion cheklovlar haqida so‘rashsa, tranzaksiyalar navbatiga limit qo‘yaman. Ikki modelni solishtirish uchun energiya prognozini o‘tgan hafta bilan tekshiraman. ML Studio ichida 11 ta mustaqil ilovani ochish mumkin. Har birida takrorlash mumkin bo‘lgan amaliy misol bor. Oflayn nusxada uy-joy va mijozlar ehtimoli kalkulyatorlari saqlangan.",
        "en": "For evaluation I change one character and calculate CER. For operational constraints I put a cap on a review queue. For model comparison I check the load forecast against the previous week. ML Studio opens eleven independent apps with repeatable exercises. The offline edition includes the housing and churn calculators."
      }
    }
  }
];
// Public reading collection. Feed editions use the calendar in Tashkent.
const fieldBaseline = new Map();
for (const note of fieldNotes) {
  const entry = DEFAULT_DATA.projects.find(p => p.id === note.projectId);
  if (!entry) continue;
  const baseline = {};
  for (const key of Object.keys(note.project)) {
    baseline[key] = JSON.stringify(entry[key]);
    entry[key] = note.project[key];
  }
  fieldBaseline.set(entry.id, baseline);
}
DEFAULT_DATA.blogs.unshift(...fieldNotes.map(({project, ...article}) => article));
function relatedApp(post) {
  const archives = {
    b1: 'sadoai', b_bigsummarizer: 'bigsummarizer', b_tashkent_realestate: 'tashkent-real-estate',
    b_uzbek_sentiment: 'uzbek-sentiment-intelligence', b_ml_studio: 'tashkent-real-estate'
  };
  return appData.projects.find(p => p.id === (archives[post.id] || post.projectId));
}
function refreshProjectSeed(original, merged, seed) {
  if (original.id === 'sadoai') {
    for (const [key, value] of Object.entries(studioPrevious)) {
      if (JSON.stringify(original[key]) === value) merged[key] = seed[key];
    }
  }
  for (const [key, previous] of Object.entries(fieldBaseline.get(original.id) || {})) {
    if (JSON.stringify(original[key]) === previous) merged[key] = seed[key];
  }
}
function feedDay(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Tashkent',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
}
function feedPosts(day = feedDay()) {
  return appData.blogs.filter(b => !b.fieldEdition || b.date <= day)
    .sort((a,b) => String(b.date).localeCompare(String(a.date)) || releasePriority(b)-releasePriority(a) || Number(!!b.fieldEdition)-Number(!!a.fieldEdition));
}
function fieldArticle(p) {
  return p && appData.blogs.find(b => b.fieldEdition && b.projectId === p.id);
}
function fieldButton(p) {
  const b = fieldArticle(p);
  if (!b) return '';
  return `<button type="button" class="field-go" data-note="${escapeHTML(b.id)}" onclick="openBlogDetail(this.dataset.note)">${currentLang==='en'?'Read case study':'Maqolani o‘qish'} ↗</button>`;
}
function fieldMeta(p) {
  const b = fieldArticle(p);
  if (!b) return '';
  const en = currentLang==='en';
  return `<section class="field-summary"><strong>${en?'Try it yourself':'O‘zingiz sinang'}</strong>
    <p>${escapeHTML(blogText(b,'demo'))}</p>
    <div class="field-foot">${en?'MVP rebuild estimate':'MVPni qayta qurish taxmini'} · ${b.days} ${en?'days':'kun'}</div>
    <div class="field-foot">${en?'First repo commit':'Repodagi ilk commit'} · ${escapeHTML(b.start)}</div>
    ${fieldButton(p)}</section>`;
}
function fieldShelf() {
  const list = appData.blogs.filter(b => b.fieldEdition).sort((a,b)=>a.date.localeCompare(b.date));
  if (!list.length) return '';
  const en=currentLang==='en';
  return `<details class="field-shelf"><summary>${en?'ML engineering series':'ML loyihalari kundaligi'} <span>${list.length} ${en?'articles':'maqola'}</span></summary>
  <p>${en?'Read the entire collection here. Dates indicate when each post joins the feed, in Tashkent time.':'Bu yerdan barcha maqolalarni hozir o‘qish mumkin. Sanalar har bir maqola Toshkent vaqti bilan qachon blog lentasiga chiqishini bildiradi.'}</p>
  <div class="field-list">${list.map(b=>`<button type="button" data-note="${escapeHTML(b.id)}" onclick="openBlogDetail(this.dataset.note)">
  <time>${escapeHTML(b.date)}</time><b>${escapeHTML(blogText(b,'title'))}</b><span>↗</span></button>`).join('')}</div></details>`;
}
function fieldReader(b, project) {
  const current = releaseArticle(b);
  if (current) return current;
  if (!b.fieldEdition) return `<div class="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">${escapeHTML(blogText(b,'content'))}</div>`;
  const en = currentLang === 'en';
  const titles=en?['The question','What I built','What I measured','Next test']:['Muammo','Qanday yechdim','Sinov natijasi','Keyingi tekshiruv'];
  return `<div class="field-reader">${blogText(b,'content').split('\n\n').map((p,i)=>`<section><strong>${titles[i]||''}</strong><p>${escapeHTML(p)}</p></section>`).join('')}
    <section class="field-summary"><strong>${en?'Try it yourself':'O‘zingiz sinang'}</strong>
    <p>${escapeHTML(blogText(b,'demo'))}</p>
    <div class="field-foot">${en?'Estimated effort to reproduce the MVP with existing data and models':'Tayyor ma’lumot va modellar bilan MVPni qayta qurish taxmini'} · ${b.days} ${en?'days':'kun'}</div>
    ${project?`<button class="field-go" data-project="${escapeHTML(project.id)}" onclick="openProjectDetail(this.dataset.project)">${escapeHTML(project.name)} ↗</button>`:''}</section></div>`;
}
