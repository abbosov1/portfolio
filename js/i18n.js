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
  return (I18N[currentLang] && I18N[currentLang][key]) || key;
}
