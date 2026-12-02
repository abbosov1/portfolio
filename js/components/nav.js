/* ============================================================================
   Persistent Desktop Sidebar & Mobile Dock Navigation
============================================================================ */

function buildPersistentNavs() {
  const sideContainer = document.getElementById('sidebar-nav-items');
  const dockContainer = document.getElementById('mobile-dock-items');

  if (sideContainer) {
    sideContainer.innerHTML = ROUTES.map(
      (r) => `
      <button type="button" data-route="${r.path}" onclick="navigateTo('${r.path}')"
        class="side-nav-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium transition-colors duration-300 cursor-pointer text-zinc-400 hover:text-white">
        <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${r.icon}</svg>
        <span class="sidebar-label" data-i18n="${r.key}">${t(r.key)}</span>
      </button>
    `
    ).join('');
  }

  if (dockContainer) {
    dockContainer.innerHTML = ROUTES.map(
      (r) => `
      <button type="button" data-route="${r.path}" onclick="navigateTo('${r.path}')"
        class="dock-nav-btn flex flex-col items-center justify-center px-3 py-2 rounded-full text-[10px] font-medium transition-colors duration-300 cursor-pointer text-zinc-400">
        <svg class="w-4 h-4 mb-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${r.icon}</svg>
        <span class="hidden sm:inline" data-i18n="${r.key}">${t(r.key)}</span>
      </button>
    `
    ).join('');
  }
}

function syncNavActiveStates(instant = false) {
  const routePath = ROUTES.some((r) => r.path === currentRoute) ? currentRoute : '';

  const sideBtns = document.querySelectorAll('.side-nav-btn');
  let activeSide = null;
  sideBtns.forEach((btn) => {
    const isActive = btn.dataset.route === routePath;
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('font-semibold', isActive);
    btn.classList.toggle('text-zinc-400', !isActive);
    if (isActive) activeSide = btn;
  });

  const sidePill = document.getElementById('sidebar-liquid-pill');
  if (activeSide && sidePill) {
    glidePillTo(sidePill, activeSide, instant);
  } else if (sidePill) {
    sidePill.style.opacity = '0';
  }

  const dockBtns = document.querySelectorAll('.dock-nav-btn');
  let activeDock = null;
  dockBtns.forEach((btn) => {
    const isActive = btn.dataset.route === routePath;
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('text-zinc-400', !isActive);
    if (isActive) activeDock = btn;
  });

  const dockPill = document.getElementById('dock-liquid-pill');
  if (activeDock && dockPill) {
    glidePillTo(dockPill, activeDock, instant);
  } else if (dockPill) {
    dockPill.style.opacity = '0';
  }
}
