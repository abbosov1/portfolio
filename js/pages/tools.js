/* ============================================================================
   Tools & Stack Page Renderer & Category Filter
============================================================================ */

function renderToolCard(item) {
  return `
    <div class="stagger-item glass-card rounded-[24px] p-6 space-y-3">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-1 rounded-full bg-accent-soft font-mono text-[10px] text-accent">${escapeHTML(item.category)}</span>
        <span class="w-2 h-2 rounded-full bg-accent"></span>
      </div>
      <h3 class="font-display font-bold text-lg text-white">${escapeHTML(item.name)}</h3>
      <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">${escapeHTML(item.desc)}</p>
    </div>
  `;
}

function renderToolsPage() {
  const cats = ['All', 'Backend', 'AI/ML', 'Frontend', 'Mobile', 'DevOps'];
  const list =
    toolFilter === 'All'
      ? appData.tools
      : appData.tools.filter((item) => item.category === toolFilter);

  return `
    <div class="space-y-8">
      <div class="stagger-item flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-2">
          <div class="font-mono text-xs text-accent">Daily Engineering Stack</div>
          <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">${t('nav_tools')}</h1>
        </div>

        <div id="tool-filter-bar" class="relative inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full liquid-glass-lens">
          <div id="tool-filter-pill" class="liquid-pill-lens liquid-pill-round opacity-0"></div>
          ${cats
            .map(
              (c) => `
            <button type="button" data-filter="${c}" onclick="setToolFilter('${c}')"
              class="relative z-10 px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${toolFilter === c ? 'text-white font-bold' : 'text-zinc-400 hover:text-white'}">
              ${c}
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        ${list.map((item) => renderToolCard(item)).join('')}
      </div>
    </div>
  `;
}

function setToolFilter(cat) {
  toolFilter = cat;
  const bar = document.getElementById('tool-filter-bar');
  const pill = document.getElementById('tool-filter-pill');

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
      const list = cat === 'All' ? appData.tools : appData.tools.filter((item) => item.category === cat);
      grid.innerHTML = list.map((item) => renderToolCard(item)).join('');
      applyStaggeredReveal();
    }
  }, 160);
}
