/* ============================================================================
   Blog & Lifehacks Page Renderer & Category Filter
============================================================================ */

function renderBlogPage() {
  const cats = ['All', 'Lifehack', 'AI/ML', 'Backend', 'DevLog'];
  const list =
    blogFilter === 'All'
      ? appData.blogs
      : appData.blogs.filter((b) => b.category === blogFilter);

  return `
    <div class="space-y-8">
      <div class="stagger-item flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-2">
          <div class="font-mono text-xs text-accent">Articles • Lifehacks • Engineering Notes</div>
          <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">${t('nav_blog')}</h1>
        </div>

        <div id="blog-filter-bar" class="relative inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full liquid-glass-lens">
          <div id="blog-filter-pill" class="liquid-pill-lens liquid-pill-round opacity-0"></div>
          ${cats
            .map(
              (c) => `
            <button type="button" data-filter="${c}" onclick="setBlogFilter('${c}')"
              class="relative z-10 px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${blogFilter === c ? 'text-white font-bold' : 'text-zinc-400 hover:text-white'}">
              ${c}
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        ${list.map((b) => renderBlogCard(b)).join('')}
      </div>
    </div>
  `;
}

function setBlogFilter(cat) {
  blogFilter = cat;
  const bar = document.getElementById('blog-filter-bar');
  const pill = document.getElementById('blog-filter-pill');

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
      const list = cat === 'All' ? appData.blogs : appData.blogs.filter((b) => b.category === cat);
      grid.innerHTML = list.map((b) => renderBlogCard(b)).join('');
      applyStaggeredReveal();
    }
  }, 160);
}
