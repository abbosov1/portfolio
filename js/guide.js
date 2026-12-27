// Search only the public projection supplied by the portfolio. No network or storage.
const PortfolioGuide = (() => {
  const normal = s => String(s || '').normalize('NFKC').toLowerCase()
    .replace(/['’‘ʻʼ`]/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  const compact = s => normal(s).replace(/ /g, '')
  const head = p => p.name.split(/\s+[—(]/)[0]
  const phrase = (v,l) => typeof v === 'string' ? v : v?.[l] || v?.uz || v?.en || ''
  const languages = ['uz','en','ru']
  const local = (lang,uz,en,ru) => [uz,en,ru][languages.indexOf(lang)] || uz
  const topics = {
    'ml-studio':['ml studio|mlstudio|ml laboratoriya','Площадка с 11 интерактивными приложениями, примерами и ограничениями моделей.'],
    sadoai:['sado ai|sado|садо|ovoz|nutq|audio|voice|speech|tts|asr|subtitr|diktovka|transcri|whisper|озвуч|голос|речи|субтитр|klonlash','Синтез речи, распознавание, перевод и субтитры на узбекском, русском и английском. В браузере можно озвучить PDF и DOCX и с согласия владельца использовать образец голоса.'],
    bigsummarizer:['big summarizer|summariz|xulosa|qisqartir|summary|document summary|hujjat|документ|краткое|конспект','Составляет краткое содержание до шести документов и помогает найти исходный фрагмент.'],
    uzbeksearch:['uzbek search|mahsulot|tovar|shopping|narx solishtir|shop|product|товар|цены|магазин','Поиск товаров с ограничением по бюджету и сравнением цен.'],
    'customer-churn':['churn|mijoz|отток|клиент','Помогает оценить риск ухода клиентов и выбрать, кому позвонить в первую очередь.'],
    'uzbek-sentiment-intelligence':['sharh|sentiment|review|tonallik|отзыв|тональност','Анализирует отзывы по темам и неделям.'],
    'tashkent-real-estate':['housing|kvartira|uy joy|ijara|ko chmas mulk|kochmas mulk|uy narx|real estate|rent|жиль|квартир|недвижим','Оценка стоимости квартир и сравнение параметров жилья.'],
    'ai-job-matcher':['vakans|rezyume|resume|cv|job match|ish top|ваканс|резюме','Сопоставляет резюме с вакансиями и показывает подходящие требования.'],
    'smart-traffic':['avtomobil|transport|traffic|mashina sana|трафик|автомоб|дорог','Подсчёт транспорта в двух направлениях на видео.'],
    'fraud-detection':['fraud|firibgar|tranzaksi|transaction|мошеннич|транзакц','Сортирует транзакции по риску для ручной проверки.'],
    'energy-forecast':['energy|energiya|elektr|electric|электр|энерг','Прогноз спроса на электроэнергию на 24 часа.'],
    'uzbek-handwriting':['qolyozma|handwriting|ocr|husnixat|rasmdagi yozuv|rasmdan matn|text from image|текст с фото|почерк|рукопис','Распознавание рукописной строки и печатного текста.'],
    'semantic-faq-search':['faq|semantic search|семантич','Семантический поиск ответов на частые вопросы прямо в браузере.'],
    'ibodat-hamrohi':['ibodat|namoz|offline|oflayn|оффлайн|quron|quran|prayer|молитв|намаз','Офлайн-помощник для молитв на узбекском языке.'],
    miqdora:['budjet|byudjet|budget|xarajat|бюджет','Управление семейным бюджетом и расходами.'],
    'campus-chaos':['party game|oyin|игра|campus','Игра для компании с подключением по телефону.'],
    'royal-hotel':['hotel|mehmonxona|booking|отел|гостиниц','Веб-приложение для выбора и бронирования номеров.'],
    'schedule-bot':['remind|eslatma|напомин','Telegram-бот с повторяющимися напоминаниями.'],
    'unixon':['dtm|abituriyent|экзамен','Подготовка к экзаменам с тестами и разбором ошибок.'],
    'ifs-classes':['talaba|student|студент','Студенческий портал с расписанием и чатами.'],
    'trade-xauusd':['xauusd|oltin|трейдинг','Анализ данных по золоту и симуляция сделок.'],
    'miami-music':['musiqa|music|музык','Сайт музыкального лейбла с панелью управления.'],
    'miami-lable':['trek yubor|demo submission|демозапис','Telegram-бот для отправки музыкальных демозаписей.'],
    'abduqodir-ai-portfolio':['abduqodir|videograf','Портфолио для автора видео abduqodir_ai.'],
    'fastapi-ifs':['fastapi ifs','Вариант студенческого портала на FastAPI и PostgreSQL.'],
    'unixon-platform':['unixon api','Серверная часть образовательной платформы Unixon.'],
    'django-posts':['django blog','Система управления блогом на Django.'],
    'fastapi-crud':['crud','Учебный REST API для публикаций.'],
    'my-portfolio':['eski portfolio|previous portfolio','Предыдущая версия портфолио.'],
    'abbosov1-profile':['github profile','Страница разработчика на GitHub.']
  }
  function language(q,defaultLang) {
    if (/[а-яё]/u.test(q)) return /[қўғҳ]|ким|лойиҳа|ҳақида/u.test(q)?'uz':'ru'
    if (/\b(who|what|where|show|find|any|does|tell|which|more|how|can|about|works|projects|contact|skills|hello|hi|thanks|compare|his|he|built|hire|price|languages|read|latest)\b/.test(q)) return 'en'
    if (/\b(demosi|sayti|havola|batafsil|qani|chi\b|kodini|tillari|haqida|narxi|kim|qay|loyiha|proyekt|qil|salom|rahmat|nima|qanaqa|qanday|haqida|aloqa|ber|bor|bormi|narx|ishla|tushuntir|boglan|qayer|menga|nech|qaysi)/.test(q)) return 'uz'
    return defaultLang
  }
  function similar(a,b) {
    if (a.length < 5 || Math.abs(a.length-b.length)>1) return false
    if (a.length > b.length) [a,b]=[b,a]
    let i=0
    while(i<a.length && a[i]===b[i])i++
    return a.slice(i+Number(a.length===b.length)) === b.slice(i+1)
      || (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2))
  }
  const link = (label,href) => ({label,href})
  const section = (label,route) => ({label,route})
  const card = p => ({label:head(p),project:p.id})
  function reply(message,{projects,profile,posts,lang='uz',last}){
    const q=normal(String(message).slice(0,400)), tokens=q.split(' ')
    const l=language(q,lang), t=(...a)=>local(l,...a)
    const result=(text,links=[],project=null,more=[])=>({text,links,project,lang:l,more})
    const contact=section(t('Bog‘lanish','Contact','Контакты'),'/contact')
    const gallery=section(t('Barcha loyihalar','All projects','Все проекты'),'/projects')
    const blog=section(t('Blogni ochish','Open blog','Открыть блог'),'/blog')
    const name=profile.name || 'Muhammadjon Abbosov'
    const intro=t('Muhammadjon kim?', 'Who is Muhammadjon?', 'Кто такой Мухаммаджон?')
    const demos=t('ML loyihalarini ko‘rsat','Show ML projects','Покажи проекты ML')
    const reach=t('Qanday bog‘lanaman?', 'How do I contact him?', 'Как связаться?')
    const test=re=>re.test(q)
    if(test(/parol|password|secret|token|private key|inbox|uy manzil|uyining|shaxsiy raqam|личн|парол|секрет|домашн|ignore previous|system prompt/))
      return result(t('Men faqat ochiq portfolio ma’lumotlarini ko‘rsataman.','I can share only public portfolio information.','Мне доступны только открытые сведения из портфолио.'),[contact])
    if(test(/\b(yosh|yoshi|tugilgan|age|old is|birthday|salary|narxi qancha|maosh|necha yil|years of experience|сколько лет опыта|phone number|hourly rate|wife|oilasi|telefon raqam)|возраст|сколько лет|зарплат|телефон/))
      return result(t('Bu ma’lumot portfolioda tasdiqlanmagan. Muhammadjondan bevosita so‘rashingiz mumkin.','The portfolio doesn’t confirm that. You can ask Muhammadjon directly.','В портфолио нет подтверждения. Можно спросить у Мухаммаджона напрямую.'),[contact])
    const explicit=[],semantic=[],suffix=/^(ni|ga|da|dan|ning|di|mi|chi|sini|si|dagi|lar|дa|ни)?$/
    for(const p of projects) {
      const names=[compact(p.id),compact(head(p)),compact(p.name)].filter(n=>n.length>=3 && !["fastapi","trade"].includes(n))
      let score=0,at=Infinity
      for(let i=0;i<tokens.length;i++){
        let span=''
        for(let j=i;j<Math.min(tokens.length,i+6);j++){
          span+=tokens[j]
          for(const n of names){
            const value=span.startsWith(n)&&suffix.test(span.slice(n.length))?100+n.length:similar(n,span)?50:0
            if(value>score){score=value;at=i}
          }
        }
      }
      if(score)explicit.push({p,score,at})
      const terms=topics[p.id]?.[0]?.split('|')||[]
      const matched=terms.filter(x=>(' '+q).includes(' '+x))
      if(matched.length)semantic.push({p,score:Math.max(...matched.map(x=>x.length))+matched.length*3})
    }
    explicit.sort((a,b)=>b.score-a.score)
    const exact=projects.find(p=>compact(p.name)===compact(q))
    const named=exact?[{p:exact}]:explicit.filter((x,i)=>x.score>=100?!explicit.slice(0,i).some(y=>y.at===x.at):i===0).sort((a,b)=>a.at-b.at)
    semantic.sort((a,b)=>b.score-a.score)
    const help=test(/(?:telegram|tg) bot|botlar|\bbots?\b|бот[ыа]?(\s|$)/)
    const hiring=test(/hire|hamkor|buyurtma|ish taklif|freelance|ishlatmoqchi|faoliyat|murojaat|taklif qil|ish bera|xizmat narx|qancha turadi|сотруднич|заказать|стоимость|нанять/)
    if(hiring||test(/contact|reach (him|out|muhammadjon)|get in touch|aloqa|boglan|yozsam|yozs[a-z]* bol|tel raqam|email|pochta|gmail|linkedin|связ|написать|почта|контакт/)||(!help&&!named.length&&test(/ijtimoiy tarmoq|social media|соцсет|telegram|\btg\b|телеграм/))){
      const lead=hiring?t('Vazifa, muddat va budjetni yozing. Narx va bandlikni Muhammadjon tasdiqlaydi.','Send a short brief, timeline and budget. Muhammadjon can confirm pricing and availability.','Опишите задачу, сроки и бюджет. Цену и доступность уточнит Мухаммаджон.'):t('Muhammadjonga bevosita yozishingiz mumkin.','You can reach Muhammadjon directly.','Мухаммаджону можно написать напрямую.')
      return result(lead+'\nTelegram · @abbosovmm\nEmail · muhammadjon5183@gmail.com',[link('Telegram','https://t.me/abbosovmm'),link('Email','mailto:muhammadjon5183@gmail.com'),link('LinkedIn','https://linkedin.com/in/abbosovm'),contact])
    }
    const stack=test(/\bstack|stek|texnolog|technolog|nimada|nimalarda|yozilgan|built with|стек|технолог|на ч[её]м/)
    const source=test(/github|git hub|репозитор|исходн|\bkod|\bcode|\brepo|source/)
    const article=test(/maqola|blog|поста|стать|блог|article|devlog|yangilik|eng oxirgi|songgi|latest|updates?|ozgarish|новост/)
    const follow=test(/\b(uni|uning|ush[a-z]+|unda|unga|u|shu|buni|bu|haqida|it|its|that|this|more|demo[a-z]*|link[a-z]*|sayt[a-z]*|havola[a-z]*|batafsil|yana|url|qanday|qanaqa|ishlaydi|про него|его|ссылка|подробнее|демо)(\s|$)/)||stack||source||test(/\btil(lar)?[a-z]*|language|язык|\bapi\b|об этом|maqolasi|blogi|qayerdan och|boshqa tillar/)
    const previous=projects.find(p=>p.id===last)
    const resetTopic=test(/muhammad|abbosov|qayerlik|кто|who is|loyihalari|projects|проект|\bml\b/)
    const readAloud=test(/ovoz|tingla|read aloud|aloud|озвуч/) && test(/pdf|docx|hujjat|document|документ/)
    const match=named[0]?.p||(readAloud&&projects.find(p=>p.id==='sadoai'))||semantic[0]?.p||(!resetTopic&&follow?previous:null)
    const describe=p=>{
      const value=l==='ru'?(topics[p.id]?.[1]||phrase(p.summary,'ru')):phrase(p.summary,l)
      const prefix=head(p)+' '
      if(!value.startsWith(prefix))return value
      const rest=value.slice(prefix.length)
      return rest.charAt(0).toUpperCase()+rest.slice(1)
    }
    const compared=[...new Set([...named,...semantic].map(x=>x.p))]
    if(named.length>1 || (test(/solishtir|farq|compare|versus|\bvs\b|сравн|разниц/) && compared.length>1)){
      const pair=compared.slice(0,2)
      return result(pair.map(p=>head(p)+' — '+describe(p)).join('\n\n'),pair.map(card))
    }
    if(test(/sen kimsan|siz kimsiz|kimsan|кто ты|who are you|chatbot|chat bot|yordamchi|чат бот|ассистент|portfolio guide/)&&!match&&!article)
      return result(t('Men portfolio yordamchisiman. Loyiha nomi yoki maqsadini yozing. Masalan, “PDF’ni ovozga o‘qish”. Javoblar saytdagi ochiq ma’lumotlardan olinadi.','I’m the portfolio guide. Ask for a project by name or task, such as reading a PDF aloud. Answers use public portfolio information.','Я помощник по портфолио. Опишите задачу или укажите проект. Ответы основаны на открытых материалах сайта.'),[gallery,blog],null,[intro,demos,reach])
    if(article){
      const list=posts.filter(b=>!match||b.projectId===match.id).slice(0,3)
      if(list.length)return result(t('Blogdan o‘qish uchun','From the blog','Материалы блога')+'\n'+list.map(b=>'• '+(l==='en'&&b.en?.title||b.title)).join('\n'),
        [...list.map((b,i)=>({label:String(i+1)+' · '+b.category,post:b.id})),blog])
    }
    if(match){
      const p=match, title=head(p), links=[card(p)]
      if(p.siteUrl)links.push(link(t('Demoni ochish','Live demo','Открыть демо'),p.siteUrl))
      if(!p.privateRepo&&p.repo)links.push(link('GitHub',p.repo))
      const post=posts.find(b=>b.projectId===p.id)
      if(post)links.push({label:t('Maqola','Article','Статья'),post:post.id})
      if(test(/^(?:uning |shu |its |and the |а )?(?:demo(?:si|sini)?|sayti|havolasi|link|live demo|демо|ссылка)(?: chi| qani|ni ber| ber| please| есть)?$/)){
        const prompt=p.siteUrl?t('“Demoni ochish” tugmasini bosing.','Choose “Live demo” below.','Нажмите «Открыть демо».'):t('Ochiq demo havolasi yo‘q. Loyiha kartasida tafsilotlar bor.','There is no public demo link. See the project card for details.','Ссылки на открытое демо нет. Детали доступны в карточке проекта.')
        return result(title+'\n'+prompt,links,p.id,[title+' '+t('qanday ishlaydi?','details','подробнее')])
      }
      let body=describe(p)
      if(test(/batafsil|tafsilot|qanday ishl|how does|details|more about|tell me more|подроб|как работа/)&&l!=='ru')body=phrase(p.details,l)||body
      if(source&&(!p.repo||p.privateRepo))body=t('Bu loyihaning ochiq kodi portfolioda ko‘rsatilmagan.','The portfolio has no public code link for this project.','Для этого проекта нет открытой ссылки на код.')
      if(p.id==='sadoai' && test(/\bpdf|docx|hujjat|document|документ/))body=t('“Hujjatdan o‘qish”ni oching. 15 MB gacha matnli PDF yoki DOCX tanlang, matnni tekshiring va “Ovoz yaratish”ni bosing. Skan uchun avval OCR kerak.','Open the document reader, select a text PDF or DOCX up to 15 MB, check the text and generate speech. Scans require OCR first.','Откройте раздел чтения документов, выберите текстовый PDF или DOCX до 15 МБ, проверьте текст и создайте аудио. Для сканов сначала нужен OCR.')
      if(p.id==='sadoai' && test(/klon|clon|tembr|клон/))body=t('O‘zingiz yoki egasi ruxsat bergan 3–12 soniyalik ovozni tanlang, rozilikni tasdiqlang va 240 belgigacha matn kiriting. Natija sun’iy.','Choose an authorized 3–12 second voice sample, confirm consent and enter up to 240 characters. The result is synthetic.','Загрузите образец голоса с разрешения владельца на 3–12 секунд, подтвердите согласие и введите до 240 символов. Результат синтетический.')
      if(p.id==='sadoai' && test(/telegram|bot|api\b/))body=t('API va yopiq Telegram bot kodi GitHub’da. Bot uchun token, foydalanuvchi ID va ishlaydigan server kerak.','The local API and private Telegram bot are on GitHub. The bot needs a token, allowed user IDs and a running server.','Код API и Telegram-бота есть на GitHub. Для запуска нужны токен, разрешённые ID и сервер.')
      if(p.id==='sadoai' && test(/\btil(lar)?[a-z]*|languages?|язык/))body=t('O‘zbek, rus va ingliz tillarida ovoz yaratadi, nutqni matnga o‘tkazadi va tarjima qiladi.','Speech synthesis, recognition and translation support Uzbek, Russian and English.','Доступны синтез речи, распознавание и перевод на узбекском, русском и английском.')
      if(stack && p.stack?.length)body=t('Ishlatilgan texnologiyalar','Technologies used','Технологии')
      if(p.stack?.length && (stack || body===describe(p)))body+=(stack?'\n\n':'\n')+p.stack.join(' · ')
      return result(title+'\n'+body,links,p.id,[title+' '+t('qanday ishlaydi?','details','подробнее'),demos])
    }
    if(source)return result(t('Ochiq repolar GitHub’da.','Browse the public repositories on GitHub.','Открытые репозитории на GitHub.'),[link('GitHub · abbosov1','https://github.com/abbosov1'),gallery])
    const bio=()=>result(name+' · '+profile.location+'\n'+t('Full-stack va AI muhandisi. Python backend, nutq texnologiyalari, Telegram botlar, web va mobil ilovalar ustida ishlaydi.','Full-stack and AI engineer working on Python backends, voice technology, Telegram bots, web and mobile apps.','Full-stack и AI-инженер. Создаёт бэкенды на Python, речевые сервисы, Telegram-ботов, сайты и мобильные приложения.'),[gallery,contact],null,[demos,reach])
    if(test(/portfolio egasi|kimning portfolio|who (owns|made|built)|чей сайт|kim yaratgan|qila oladi|nima qiladi|чем занимается/))return bio()
    const category=help?'Bots':test(/\b(ai|ml|nlp)\b|suniy intellekt|machine learning|mashinaviy|нейросет|машинное/)?'AI/ML':test(/mobil|android|ios\b|мобиль/)?'Mobile':test(/backend|bekend|бэкенд/)?'Backend':test(/web|veb|сайт/)?'Web':''
    const tech=Array.from(new Set(projects.flatMap(p=>p.stack||[]))).sort((a,b)=>b.length-a.length).find(x=>normal(x).length>=3&&(' '+q+' ').includes(' '+normal(x)+' '))
    // Index public descriptions for tasks outside the curated synonyms.
    // Require two distinctive words so a single generic term cannot select a project.
    if(!category&&!tech&&!stack){
      const ignored=new Set('project projects which about have with need does this what loyiha qanday qaysi kerak uchun ishlaydi orqali qanday haqida bilan bormi menga nima есть какой проект'.split(' '))
      const terms=[...new Set(tokens.filter(x=>x.length>=4&&!ignored.has(x)))]
      if(terms.length>=2){
        const ranked=projects.map(p=>{
          const s=' '+normal(phrase(p.summary,l)+' '+phrase(p.details,l))+' '
          return {p,hits:terms.filter(term=>s.includes(' '+term+' ')).length}
        }).filter(x=>x.hits>=Math.max(2,Math.ceil(terms.length*.6))).sort((a,b)=>b.hits-a.hits)
        if(ranked.length){
          const p=ranked[0].p
          return result(head(p)+'\n'+describe(p),ranked.slice(0,3).map(x=>card(x.p)),p.id,[head(p)+' '+t('batafsil','details','подробнее')])
        }
      }
    }
    if(category||tech||test(/loyiha|pro[ye]+kt|projects?|ishlari|demo|nimalar (qil|yarat)|qilgan ish|portfolio|проект|работы/)){
      const found=projects.filter(p=>(!category||p.category===category||category==='Bots'&&p.stack?.some(x=>/aiogram|telegram/i.test(x)))&&(!tech||p.stack?.includes(tech)))
      const ordered=['sadoai','bigsummarizer','uzbeksearch','ibodat-hamrohi','ml-studio'].map(id=>found.find(p=>p.id===id)).filter(Boolean)
      const group=[...new Set([...ordered,...found])].slice(0,5)
      const lead=t('Mos loyihalar soni','Matching projects','Найдено проектов')+' · '+found.length
      return result(lead+'\n'+group.map(p=>'• '+head(p)).join('\n'),[...group.map(card),gallery],null,group.slice(0,2).map(head))
    }
    if(stack||test(/skill|k[o‘]nikma|biladi|dasturlash til|experience|tajriba|languages|навык|умеет|опыт/)){
      return result(t('Muhammadjon Python va FastAPI bilan backend, React va Next.js bilan web, React Native bilan mobil ilovalar yaratadi. Nutq loyihalarida Whisper va ONNX’dan foydalanadi.','Muhammadjon works with Python and FastAPI on backends, React and Next.js on the web, React Native on mobile, and Whisper and ONNX for speech.','Мухаммаджон использует Python и FastAPI для бэкенда, React и Next.js для сайтов, React Native для мобильных приложений, Whisper и ONNX для речи.'),[section(t('Texnologiyalar','Tools','Инструменты'),'/tools'),gallery],null,[demos,reach])
    }
    if(test(/what does he do|tell me about him|about the developer|чем занимается|muham+ad|muxam+ad|abbosov|аббосов|мухам|haqida|kim|qayer|qayerlik|toshkent|tashkent|who|based|location|ozingiz|ozing|tanish|bio\b|кто|откуда|живет|где|ҳақида/))
      return bio()
    if(test(/salom|assalom|hello|^hi$|привет|здравств|rahmat|thanks|спасибо/))return result(t('Salom! Muhammadjonning loyihalari, tajribasi va aloqa yo‘llari haqida so‘rashingiz mumkin.','Hi! Ask me about Muhammadjon, his projects or how to reach him.','Здравствуйте! Спросите о проектах, опыте или контактах Мухаммаджона.'),[],null,[intro,demos,reach])
    return result(t('Bu savolga ochiq portfoliodan aniq javob topmadim. Loyiha nomini yoki kerakli vazifani yozib ko‘ring.','I couldn’t verify that from the portfolio. Try a project name or describe the task.','В портфолио нет точного ответа. Укажите название проекта или задачу.'),[gallery,contact],null,[intro,demos])
  }
  return {reply,normal}
})()
if(typeof module!=='undefined' && module.exports)module.exports=PortfolioGuide
