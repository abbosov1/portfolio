/* ============================================================================
   Projects Page Renderer & Category Filter
============================================================================ */

function renderProjectsPage() {
  const cats = ['All', 'AI/ML', 'Backend', 'Web', 'Mobile', 'Bots'];
  const list =
    projectFilter === 'All'
      ? appData.projects
      : appData.projects.filter((p) => p.category === projectFilter);

  return `
    <div class="space-y-8">
      <div class="stagger-item flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-2">
          <div class="font-mono text-xs text-accent">github.com/abbosov1 • ${appData.projects.length} ${t('project_count')}</div>
          <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">${t('nav_projects')}</h1>
        </div>

        <!-- Gliding Liquid Glass Category Filter Bar -->
        <div id="proj-filter-bar" class="relative inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full liquid-glass-lens">
          <div id="proj-filter-pill" class="liquid-pill-lens liquid-pill-round opacity-0"></div>
          ${cats
            .map(
              (c) => `
            <button type="button" data-filter="${c}" onclick="setProjectFilter('${c}')"
              class="relative z-10 px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${projectFilter === c ? 'text-white font-bold' : 'text-zinc-400 hover:text-white'}">
              ${t(c)}
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${list.map((p) => renderProjectCard(p)).join('')}
      </div>
    </div>
  `;
}

function setProjectFilter(cat) {
  projectFilter = cat;
  const bar = document.getElementById('proj-filter-bar');
  const pill = document.getElementById('proj-filter-pill');

  if (bar && pill) {
    bar.querySelectorAll('button').forEach((b) => {
      const active = b.dataset.filter === cat;
      b.classList.toggle('text-white', active);
      b.classList.toggle('font-bold', active);
      b.classList.toggle('text-zinc-400', !active);
      if (active) glidePillTo(pill, b, false);
    });
  }

  setTimeout(() => {
    const grid = document.querySelector('#page-root .grid');
    if (grid) {
      const list = cat === 'All' ? appData.projects : appData.projects.filter((p) => p.category === cat);
      grid.innerHTML = list.map((p) => renderProjectCard(p)).join('');
      applyStaggeredReveal();
    }
  }, 160);
}
