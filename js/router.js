/* ============================================================================
   Client-Side SPA Router
============================================================================ */

const homePageTitle = document.title;

function renderCurrentPage(instantNav = false) {
  const root = document.getElementById('page-root');
  const crumb = document.getElementById('route-crumb');
  if (!root) return;

  const routeMeta = ROUTES.find((r) => r.path === currentRoute);
  if (crumb) {
    crumb.textContent = routeMeta ? routeMeta.crumb : currentRoute === '/admin' ? 'admin' : 'home';
  }

  const pageRenderers = {
    '/': renderHomePage,
    '/projects': renderProjectsPage,
    '/blog': renderBlogPage,
    '/tools': renderToolsPage,
    '/thoughts': renderThoughtsPage,
    '/contact': renderContactPage,
    '/admin': renderAdminPage,
  };

  const routeTitles = {
    '/': homePageTitle,
    '/projects': `${t('nav_projects')} — Abbosov Muhammadjon | Python, AI/ML, Web & Mobile | abbosovm.uz`,
    '/blog': 'Blog & Lifehacks — Abbosov Muhammadjon | abbosovm.uz',
    '/tools': 'Tools & Stack — Abbosov Muhammadjon | Python, FastAPI, Next.js | abbosovm.uz',
    '/thoughts': 'Fikrlar — Abbosov Muhammadjon | abbosovm.uz',
    '/contact': 'Aloqa — Abbosov Muhammadjon Salim o‘g‘li | abbosovm.uz',
    '/admin': 'Admin — abbosovm.uz',
  };
  document.title = routeTitles[currentRoute] || routeTitles['/'];

  const renderFn = pageRenderers[currentRoute] || renderHomePage;
  root.innerHTML = renderFn();
  portfolioChat.refresh();

  syncNavActiveStates(instantNav);
  applyStaggeredReveal();

  // Position filter/tab liquid pills immediately after render
  if (currentRoute === '/projects') {
    initSegmentPill('proj-filter-bar', 'proj-filter-pill', `[data-filter="${projectFilter}"]`, true);
  }
  if (currentRoute === '/blog') {
    initSegmentPill('blog-filter-bar', 'blog-filter-pill', `[data-filter="${blogFilter}"]`, true);
  }
  if (currentRoute === '/tools') {
    initSegmentPill('tool-filter-bar', 'tool-filter-pill', `[data-filter="${toolFilter}"]`, true);
  }
  if (currentRoute === '/admin' && isAdminAuth) {
    initSegmentPill('admin-tab-bar', 'admin-tab-pill', `[data-tab="${adminTab}"]`, true);
  }
}

function navigateTo(path) {
  currentRoute = path;
  if (path === '/admin') {
    if (window.location.hash !== '#admin') {
      history.replaceState(null, '', '#admin');
    }
  } else if (['/projects', '/blog'].includes(path)) {
    history.replaceState(null, '', '#' + path.slice(1));
  } else if (location.hash.startsWith('#blog/') || ['#admin', '#/admin', '#projects', '#blog'].includes(window.location.hash.toLowerCase())) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderCurrentPage(false);
}
