// Add public articles before loadData merges CMS snapshots. Keep editorial overrides.
const portfolioReleases = [
  {
    id:'sadoai-studio',projectId:'sadoai',category:'AI/ML',date:'2026-12-27',readTime:'3 min',
    title:'PDF’dan ovozgacha. SadoAI’da bir jumlaning yo‘li',
    excerpt:'Bir matnni uch xil ovozda eshitdim. Keyin poyezd haqidagi yozuvni matnga qaytarganimda, birgina xato manzilni o‘zgartirib yubordi.',
    content:`“Toshkentdan Samarqandga soat sakkizda jo‘naymiz.” Qisqa gapda ikkita joy nomi va aniq vaqt bor. Ovozli xabarni matnga aylantirganda aynan shu uchta ma’lumotni saqlab qolish men uchun muhim.

Avval uzun hujjatni qisqa parchalarga qo‘lda ajratish kerak edi. Endi matnli PDF, DOCX, TXT, Markdown yoki SRT faylini ochaman. SadoAI hujjatni bo‘limlarga ajratadi. Tanlangan bo‘limdagi jumlalarni navbat bilan o‘qib, bitta WAV fayliga birlashtiradi. Chrome sinovida uzun matndan 27,6 soniyalik yozuv chiqdi. Skanerlangan sahifaga avval OCR kerak.

O‘zbekcha va ruscha ovozga ayol yoki erkak tembrini tanlash mumkin. OpenVoice V2 bilan shaxsiy tembrni sinash uchun ovoz egasining roziligi va 3–12 soniyalik tiniq yozuv kerak. Bu rejim 240 belgigacha ishlaydi. Sinovda sun’iy namunadan foydalandim. Natijani sun’iy ovoz deb belgilang.

Jonli diktovka mahalliy rejimda nutqni besh soniyadan bo‘lib taniydi. Audio yoki video yuklasangiz, vaqt belgilari bilan SRT olasiz. O‘zbekcha namunada Whisper “Samarqandga” o‘rniga “samankankya” deb yozdi. Ismni oldindan kiritish ham xatoni yo‘qotmadi. Shuning uchun lug‘atdagi yaqin shaklni avval ko‘rsataman. Tuzatishni tinglovchi tasdiqlaydi, asl natija saqlanadi.

Besh so‘zdan biri xato chiqdi. Bu bitta tanish jumla natijasi. Toshkent, Farg‘ona va Xorazm uchun qo‘shilgan yozuv qoidalari tahrirga yordam beradi. Har bir shevada natijani baholash uchun boshqa so‘zlovchilarning ruxsatli yozuvlari bilan sinash kerak.`,
    demo:'“Nutqdagi ism va atamalar” maydoniga Samarqandga deb yozing. Asl matnga “Toshkentdan samankankya soat sakkizda jo‘naymiz” jumlasini kiriting. “Sheva va shaxsiy lug‘at”ni ochib, taklifni asl matn bilan solishtiring.',
    en:{
      title:'From PDF to speech. One sentence through SadoAI',
      excerpt:'I tried three voices, then checked a train announcement against its transcript. A single error changed the destination.',
      content:`“Toshkentdan Samarqandga soat sakkizda jo‘naymiz.” The train leaves Tashkent for Samarkand at eight. Two places and a departure time are the details a listener needs to keep.

I used to split a document into short prompts. Now I can open a text PDF, DOCX, TXT, Markdown or SRT file and pick a chapter. The browser reads the sentences in order and joins them into one WAV. A longer passage produced 27.6 seconds of audio in the Chrome test. Scanned pages still need OCR.

Uzbek and Russian readings have male and female timbre options. For a personal timbre, OpenVoice V2 needs consent and a clean 3–12 second sample. This mode accepts 240 characters. I used synthetic audio in the reference test. Label converted recordings as synthetic.

Local dictation recognizes five-second windows. Uploading audio or video also gives me timed SRT captions. Whisper returned “samankankya” for “Samarqandga”. Adding a prompt still left the name wrong. The glossary now offers a close spelling for review and keeps the raw result intact.

One of five words was wrong on this familiar clip. The writing suggestions for Tashkent, Fergana and Khorezm help with editing. Measuring dialect recognition will require recordings from other consenting speakers.`,
      demo:'Enter Samarqandga in the optional names field. Paste “Toshkentdan samankankya soat sakkizda jo‘naymiz” into the transcript, open the glossary and compare the suggestion with the original.'
    }
  },
  {
    id:'portfolio-chat',category:'DevLog',date:'2026-12-27',readTime:'2 min',
    title:'“PDF’ni o‘qib beradigan qaysi loyiha?”',
    excerpt:'Loyiha nomini bilmagan mehmon uchun portfolio yordamchisini qo‘shdim. Bir fayl haqida ikki xil savol qanday qilib ikkita boshqa demoga olib boradi?',
    content:`“Menda PDF bor. Uni yo‘lda tinglamoqchiman.” Bu savolga katalogdagi barcha Python loyihalarini sanab chiqish yordam bermaydi. Mehmon uchun eng foydali javob — ishni bajaradigan demo va unda birinchi qayerni bosish kerakligi.

Yordamchi loyiha nomlari, texnologiyalar va odamlar ishlatadigan iboralarni solishtiradi. “PDF’ni ovozga o‘gir” savolida SadoAI’ni topadi. “Hujjatning qisqa xulosasi kerak” desangiz, BigSummarizer’ni taklif qiladi. Javobdagi tugma orqali loyihani ochish mumkin.

Bitta nozik joy bor edi. “FastAPI” so‘zi ham texnologiya, ham o‘quv loyihasining sarlavhasida ishlatilgan. Endi “FastAPI qaysi loyihalarda bor?” degan savol texnologiyalar ro‘yxatini tekshiradi. Loyiha nomini aytsangiz, undan keyingi “Demosi-chi?” savoli o‘sha loyihaga tegishli bo‘ladi.

Javoblar brauzerda ochiq profil, loyiha kartalari va blog sarlavhalaridan tuziladi. Suhbat serverga jo‘natilmaydi. Yordamchi shaxsiy xabarlarni o‘qimaydi, narx belgilamaydi va mening nomimdan kelishuv tuzmaydi. Hamkorlik uchun Telegram yoki email orqali yozishingiz mumkin.`,
    demo:'“SadoAI va BigSummarizer farqi nima?” deb so‘rang. Keyin bittasining nomini yozing va “Demosi-chi?” deb davom eting.',
    en:{
      title:'“Which project can read my PDF aloud?”',
      excerpt:'I added a guide for visitors who know what they need but have never heard of my projects. Two questions about the same PDF lead to different demos.',
      content:`“I have a PDF. I want to listen to it on the way home.” A visitor with this question needs a working demo and a first step. A catalogue of Python repositories leaves them to work it out alone.

The guide matches project names, technologies and phrases people use to describe a task. “Read my PDF aloud” points to SadoAI. “Give me a document summary” points to BigSummarizer. A button in the answer opens the project.

FastAPI appears in the title of a learning project as well as in many technology lists. The first version returned only the learning project. “Which projects use FastAPI?” now searches the technology lists. After a project is selected, “And the demo?” keeps that context.

Answers are assembled in the browser from the public profile, project cards and blog titles. Questions stay on the page. The guide has no access to private messages and cannot quote a price or make commitments for me. Contact me on Telegram or by email to discuss a project.`,
      demo:'Ask “Compare SadoAI and BigSummarizer”. Then enter either name followed by “And the demo?”'
    }
  }
]
DEFAULT_DATA.blogs.unshift(...portfolioReleases)
const studioPrevious = {}
const studioProject = DEFAULT_DATA.projects.find(p=>p.id==='sadoai')
if(studioProject){
  const updates={
    summary:{
      uz:'SadoAI matnli PDF va DOCX’ni ovozga o‘qiydi. O‘zbek, rus va ingliz tillarida nutqni matnga aylantiradi, tarjima va SRT subtitrlar tayyorlaydi.',
      en:'Read text PDFs and DOCX files aloud. Transcribe, translate and export SRT subtitles in Uzbek, Russian and English.'
    },
    details:{
      uz:'Jonli diktovka 5 soniyalik bo‘laklarda ishlaydi. Audio va videoda 30 daqiqa yoki 250 MB gacha, oddiy ovozda har bo‘limga 12 000 belgi. OpenVoice V2 uchun ruxsatli 3–12 soniyalik namuna va 240 belgigacha matn kerak. Ism va sheva takliflarini tasdiqlashdan oldin tinglang. Mahalliy API va Telegram bot alohida serverda ishlaydi.',
      en:'Local dictation uses five-second windows. Upload up to 30 minutes or 250 MB and read up to 12,000 characters per chapter. OpenVoice V2 needs a permitted 3–12 second sample and up to 240 characters. Check names and dialect suggestions. The local API and Telegram bot require a separate server.'
    },
    stack:['Whisper','ONNX','OpenVoice V2','Kokoro','NLLB','FastAPI']
  }
  for(const key in updates){
    studioPrevious[key]=JSON.stringify(studioProject[key])
    studioProject[key]=updates[key]
  }
}
function releaseArticle(post){
  if(!portfolioReleases.some(x=>x.id===post.id))return ''
  const audio=post.id==='sadoai-studio',en=currentLang==='en'
  const labels=audio?(en?['The announcement','Reading a file','Voice and consent','Reviewing a name','What the test tells us']:['E’lon matni','Hujjatdan WAV fayliga','Ovoz va rozilik','Manzilni tekshirish','Sinov chegarasi']):
    (en?['A visitor’s question','Finding a match','Remembering the project','What stays private']:['Mehmonning savoli','Mos loyihani topish','Suhbatni davom ettirish','Maxfiylik'])
  const blocks=blogText(post,'content').split('\n\n').map((p,i)=>`<section><strong>${labels[i]||''}</strong><p>${escapeHTML(p)}</p></section>`).join('')
  const lead=audio?`<figure class="release-example"><span>${en?'Raw transcript':'Asl natija'}</span><s>samankankya</s><span>${en?'For review':'Tuzatish taklifi'}</span><b>Samarqandga</b></figure>`:
    `<figure class="release-example"><span>${en?'Listen to a PDF':'PDF’ni tinglash'}</span><b>SadoAI ↗</b><span>${en?'Short summary':'Qisqa xulosa'}</span><b>BigSummarizer ↗</b></figure>`
  const cta=audio?`<a href="https://github.com/abbosov1/SadoAI/actions/runs/52046451002" class="field-go" target="_blank" rel="noopener noreferrer">${en?'Chrome test log':'Chrome sinovi'} ↗</a>`:
    `<button type="button" class="field-go" onclick="closeDetailModal();portfolioChat.open(currentLang==='en'?'Compare SadoAI and BigSummarizer':'SadoAI va BigSummarizer farqi nima?')">${en?'Try the guide':'Chatda sinash'} ↗</button>`
  return `<div class="field-reader">${lead}${blocks}<section class="field-summary"><strong>${en?'Try it':'O‘zingiz sinang'}</strong><p>${escapeHTML(blogText(post,'demo'))}</p>${cta}</section></div>`
}
function releasePriority(b){
  const i=portfolioReleases.findIndex(x=>b.id===x.id)
  return i===-1?0:portfolioReleases.length-i
}
function openLinkedRelease(){
  if(currentRoute!=='/blog'||!location.hash.startsWith('#blog/'))return
  const post=feedPosts().find(b=>releasePriority(b)&&'#blog/'+b.id===location.hash)
  if(post)openBlogDetail(post.id)
}
function releaseArt(b){
  if(!releasePriority(b))return ''
  const audio=b.id==='sadoai-studio'
  const bars=Array.from({length:64},(_,i)=>{
    const h=4+Math.abs(Math.sin(i*.26)*Math.cos(i*.71))*60
    return '<rect x="'+i*4+'" y="'+(36-h/2)+'" width="2.4" height="'+h+'" rx="1.2"/>'
  }).join('')
  const bubbles='<rect x="70" y="5" width="153" height="25" rx="12" opacity=".3"/><path d="M88 17h90" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="20" y="36" width="151" height="31" rx="15"/><path d="M42 51h61m12 0h18" stroke="#121618" stroke-width="3" stroke-linecap="round"/>'
  return '<div class="release-art '+(audio?'audio':'chat')+'" aria-hidden="true"><b>'+(audio?'SadoAI':'UZ / EN / RU')+'</b><svg viewBox="0 0 256 72" fill="currentColor">'+(audio?bars:bubbles)+'</svg></div>'
}
