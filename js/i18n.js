/* ============================================================================
   Internationalization (UZ / EN)
============================================================================ */

const I18N = {
  uz: {
    search_placeholder: 'Qidirish...',
    status_available: 'Loyihalar uchun ochiq',
    nav_home: 'Bosh sahifa',
    nav_projects: 'Loyihalar',
    nav_blog: 'Blog & Lifehacks',
    nav_tools: 'Tools & Stack',
    nav_thoughts: 'Fikrlar',
    nav_contact: 'Aloqa',
    nav_admin: 'Admin Panel',
    visit_site: 'Saytni ochish',
    view_github: 'GitHub’da ko‘rish',
    private_repo: 'Yopiq repo',
    project_details: 'Loyiha haqida',
    architecture_details: 'Arxitektura va tafsilotlar',
    project_count: 'ta loyiha',
    blog_topics: 'Maqolalar • Amaliy maslahatlar • Dasturchi qaydlari',
    read_article: 'O‘qish',
    minutes: 'daq',
    All: 'Barchasi',
    Web: 'Veb',
    Mobile: 'Mobil',
    Bots: 'Botlar',
    Lifehack: 'Maslahatlar',
    DevLog: 'Dasturchi kundaligi',
    Page: 'Sahifa',
    Project: 'Loyiha',
    search_content: 'Sahifa, loyiha yoki maqola qidiring...',
    no_results: 'Hech narsa topilmadi',
    hero_hi: 'Salom, men Muhammadjon Abbosov.',
    hero_sub: 'Python Backend, AI/ML tizimlar, Telegram botlar, zamonaviy Web va Mobile ilovalar yaratuvchi Full-Stack & AI muhandis.',
    btn_projects: 'Loyihalarni ko‘rish →',
    btn_blog: 'Blog & Lifehacks',
    btn_contact: 'Bog‘lanish',
    latest_projects: 'Saralangan Loyihalar',
    all_projects: 'Barcha loyihalar →',
    latest_blog: 'So‘nggi Maqolalar & Lifehacklar',
    all_blog: 'Barcha maqolalar →',
    top_tools: 'Asosiy Texnologiyalar',
    all_tools: 'Barcha vositalar →',
    latest_thoughts: 'So‘nggi Fikrlar',
    all_thoughts: 'Barcha fikrlar →',
    cta_title: 'Keyingi loyihangizni birga quramizmi?',
    cta_desc: 'Python Backend, AI/ML, Telegram Bot, Web yoki Mobile ilova bo‘yicha g‘oyangiz bormi? Yozing — tez javob beraman.',
    cta_btn: 'Xabar yuborish →',
  },
  en: {
    search_placeholder: 'Search...',
    status_available: 'Open for projects',
    nav_home: 'Home',
    nav_projects: 'Projects',
    nav_blog: 'Blog & Lifehacks',
    nav_tools: 'Tools & Stack',
    nav_thoughts: 'Thoughts',
    nav_contact: 'Contact',
    nav_admin: 'Admin Panel',
    visit_site: 'Visit site',
    view_github: 'View on GitHub',
    private_repo: 'Private repository',
    project_details: 'Project details',
    architecture_details: 'Architecture and details',
    project_count: 'projects',
    blog_topics: 'Articles • Practical tips • Engineering notes',
    read_article: 'Read article',
    minutes: 'min',
    All: 'All',
    Web: 'Web',
    Mobile: 'Mobile',
    Bots: 'Bots',
    Lifehack: 'Tips',
    DevLog: 'Dev log',
    Page: 'Page',
    Project: 'Project',
    search_content: 'Search pages, projects or articles...',
    no_results: 'No results found',
    hero_hi: "Hi, I'm Muhammadjon Abbosov.",
    hero_sub: 'Full-Stack & AI Engineer building Python Backends, ML/Voice AI systems, Telegram Bots, modern Web & Mobile apps.',
    btn_projects: 'Explore Projects →',
    btn_blog: 'Blog & Lifehacks',
    btn_contact: 'Get in Touch',
    latest_projects: 'Featured Projects',
    all_projects: 'All Projects →',
    latest_blog: 'Latest Articles & Lifehacks',
    all_blog: 'All Articles →',
    top_tools: 'Core Stack & Tools',
    all_tools: 'All Tools →',
    latest_thoughts: 'Latest Thoughts',
    all_thoughts: 'All Thoughts →',
    cta_title: "Let's build your next product together",
    cta_desc: 'Need a Python Backend, AI/ML system, Telegram Bot, Web or Mobile app? Send a message — I respond quickly.',
    cta_btn: 'Send Message →',
  },
};

function t(key) {
  return Object.hasOwn(I18N[currentLang], key) ? I18N[currentLang][key] : key;
}

function projectText(value) {
  return typeof value === 'string' ? value : value?.[currentLang] || value?.uz || value?.en || '';
}

function blogText(blog, field) {
  return (currentLang === 'en' && blog.en?.[field]) || blog[field] || '';
}

function formatReadTime(value) {
  return (value || '').replace(/^(\d+)\s*min$/i, `$1 ${t('minutes')}`);
}
