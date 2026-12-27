/* ============================================================================
   Theme Switcher & Application Bootstrap
============================================================================ */

function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme === 'lime' ? '' : theme);
  showToast(`Tema: ${theme.toUpperCase()}`);
}

function cycleTheme() {
  const order = ['lime', 'ember', 'aurora'];
  const next = order[(order.indexOf(currentTheme) + 1) % order.length];
  setTheme(next);
}

function publicSection() {
  const hash = window.location.hash.toLowerCase();
  if (hash.startsWith('#blog/')) return '/blog';
  return ['#projects', '#blog'].includes(hash) ? '/' + hash.slice(1) : null;
}

function checkAdminHash() {
  const hash = (window.location.hash || '').toLowerCase();
  return hash === '#admin' || hash === '#/admin';
}

document.addEventListener('DOMContentLoaded', () => {
  if (checkAdminHash()) {
    currentRoute = '/admin';
  } else if (publicSection()) {
    currentRoute = publicSection();
  }

  buildPersistentNavs();
  applyProfileToDOM();
  renderCurrentPage(true);
  fetchRemoteData().finally(openLinkedRelease);
  updateTashkentClock();
  setInterval(updateTashkentClock, 1000);

  // Support secret URL hash (#admin)
  window.addEventListener('hashchange', () => {
    if (checkAdminHash() && currentRoute !== '/admin') {
      navigateTo('/admin');
    } else if (publicSection() && currentRoute !== publicSection()) {
      if (location.hash.startsWith('#blog/')) {
        currentRoute = '/blog';
        renderCurrentPage();
      } else navigateTo(publicSection());
    }
    if (currentRoute === '/blog' && location.hash.startsWith('#blog/')) openLinkedRelease();
    else closeDetailModal();
  });

  // Language toggle (UZ / EN)
  const langBtn = document.getElementById('lang-toggle-btn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'uz' ? 'en' : 'uz';
      document.documentElement.lang = currentLang;
      document.getElementById('lbl-uz').className = currentLang === 'uz' ? 'text-accent' : 'text-zinc-400';
      document.getElementById('lbl-en').className = currentLang === 'en' ? 'text-accent' : 'text-zinc-400';
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = t(el.getAttribute('data-i18n'));
      });
      renderCurrentPage(true);
      const detail = document.getElementById('detail-modal');
      if (detail.classList.contains('flex')) {
        if (detail.dataset.type === 'project') openProjectDetail(detail.dataset.id);
        else openBlogDetail(detail.dataset.id);
      }
      if (document.getElementById('cmdk-modal').classList.contains('flex')) {
        const input = document.getElementById('cmdk-input');
        input.placeholder = t('search_content');
        renderCmdkItems(input.value);
      }
    });
  }

  // Collapsible sidebar toggle
  const toggleBtn = document.getElementById('sidebar-toggle-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      sidebarCollapsed = !sidebarCollapsed;
      const sidebar = document.getElementById('glass-sidebar');
      const shell = document.getElementById('main-shell');
      const chevron = document.getElementById('sidebar-chevron');

      sidebar.classList.toggle('sidebar-collapsed', sidebarCollapsed);
      sidebar.style.width = sidebarCollapsed ? '76px' : '256px';
      shell.style.paddingLeft = window.innerWidth >= 1024 ? (sidebarCollapsed ? '108px' : '288px') : '';
      if (chevron) chevron.style.transform = sidebarCollapsed ? 'rotate(180deg)' : 'rotate(0deg)';
      setTimeout(() => syncNavActiveStates(false), 360);
    });
  }

  // Command Palette input & global keyboard shortcuts
  const cmdkInput = document.getElementById('cmdk-input');
  if (cmdkInput) {
    cmdkInput.addEventListener('input', (e) => renderCmdkItems(e.target.value));
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCmdk();
    } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      navigateTo('/admin');
    } else if (e.key === 'Escape') {
      closeCmdk();
      closeDetailModal();
    }
  });

  // Close modals on backdrop click
  document.getElementById('cmdk-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'cmdk-modal') closeCmdk();
  });

  document.getElementById('detail-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'detail-modal') closeDetailModal();
  });

  // Keep Liquid Glass pills aligned on window resize
  window.addEventListener('resize', () => {
    const shell = document.getElementById('main-shell');
    if (shell) {
      shell.style.paddingLeft = window.innerWidth >= 1024 ? (sidebarCollapsed ? '108px' : '288px') : '';
    }
    syncNavActiveStates(true);
  });
});
