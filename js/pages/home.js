/* ============================================================================
   Home Page Renderer
============================================================================ */

function renderHomePage() {
  const featuredProjects = appData.projects.filter((p) => p.featured).slice(0, 4);
  const latestBlogs = appData.blogs.slice(0, 3);
  const topTools = appData.tools.slice(0, 6);
  const latestThoughts = appData.thoughts.slice(0, 3);

  return `
    <div class="space-y-12">
      <!-- HERO BENTO -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="stagger-item lg:col-span-8 glass-card rounded-[28px] p-7 sm:p-9 flex flex-col justify-between gap-7">
          <div class="space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft border border-accent font-mono text-[11px] text-accent">
              <span>●</span>
              <span>Tashkent, UZ • Full-Stack &amp; AI Engineer</span>
            </div>
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
              ${t('hero_hi')}
            </h1>
            <p class="text-zinc-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              ${t('hero_sub')}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <button type="button" onclick="navigateTo('/projects')" class="liquid-btn-accent px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold cursor-pointer">
              ${t('btn_projects')}
            </button>
            <button type="button" onclick="navigateTo('/blog')" class="liquid-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-white cursor-pointer">
              ${t('btn_blog')}
            </button>
            <button type="button" onclick="navigateTo('/contact')" class="liquid-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium text-zinc-200 cursor-pointer">
              ${t('btn_contact')}
            </button>
          </div>
        </div>

        <!-- Live Metrics Telemetry Card -->
        <div class="stagger-item lg:col-span-4 glass-card rounded-[28px] p-6 flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between">
            <span class="font-mono text-xs text-zinc-400">GitHub Telemetry</span>
            <a href="https://github.com/abbosov1" target="_blank" rel="noopener" class="font-mono text-[11px] text-accent hover:underline">@abbosov1 ↗</a>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-2xl bg-black/40 border border-white/10 p-3.5">
              <div class="font-display font-extrabold text-2xl text-white">${appData.projects.length}</div>
              <div class="font-mono text-[10px] text-zinc-400">${t('nav_projects')}</div>
            </div>
            <div class="rounded-2xl bg-black/40 border border-white/10 p-3.5">
              <div class="font-display font-extrabold text-2xl text-accent">99.4%</div>
              <div class="font-mono text-[10px] text-zinc-400">API Uptime</div>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-1">
              <span>Commit Velocity</span>
              <span class="text-accent">+34% QoQ</span>
            </div>
            ${renderDualSplineSVG()}
          </div>
        </div>
      </section>

      <!-- FEATURED PROJECTS (4 Curated) -->
      <section class="space-y-5">
        <div class="stagger-item flex items-center justify-between">
          <div>
            <div class="font-mono text-[11px] text-accent uppercase tracking-wider">01 / Portfolio</div>
            <h2 class="font-display font-bold text-2xl text-white">${t('latest_projects')}</h2>
          </div>
          <button type="button" onclick="navigateTo('/projects')" class="liquid-btn px-4 py-2 rounded-full font-mono text-xs text-zinc-200 cursor-pointer">
            ${t('all_projects')} (${appData.projects.length})
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${featuredProjects.map((p) => renderProjectCard(p)).join('')}
        </div>
      </section>

      <!-- LATEST BLOG & LIFEHACKS (3 Latest) -->
      <section class="space-y-5">
        <div class="stagger-item flex items-center justify-between">
          <div>
            <div class="font-mono text-[11px] text-accent uppercase tracking-wider">02 / Engineering Notes</div>
            <h2 class="font-display font-bold text-2xl text-white">${t('latest_blog')}</h2>
          </div>
          <button type="button" onclick="navigateTo('/blog')" class="liquid-btn px-4 py-2 rounded-full font-mono text-xs text-zinc-200 cursor-pointer">
            ${t('all_blog')}
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          ${latestBlogs.map((b) => renderBlogCard(b)).join('')}
        </div>
      </section>

      <!-- TOOLS & THOUGHTS SPLIT -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Top 6 Tools -->
        <div class="stagger-item lg:col-span-7 glass-card rounded-[28px] p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-display font-bold text-lg text-white">${t('top_tools')}</h3>
            <button type="button" onclick="navigateTo('/tools')" class="font-mono text-xs text-accent hover:underline cursor-pointer">${t('all_tools')}</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${topTools
              .map(
                (tool) => `
              <div class="rounded-2xl bg-black/35 border border-white/10 p-3.5 hover:border-accent/40 transition-colors">
                <div class="flex items-center justify-between mb-1">
                  <span class="font-semibold text-xs text-white">${escapeHTML(tool.name)}</span>
                  <span class="font-mono text-[10px] text-accent">${escapeHTML(tool.category)}</span>
                </div>
                <p class="text-[11px] text-zinc-400 leading-relaxed">${escapeHTML(tool.desc)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Latest 3 Thoughts -->
        <div class="stagger-item lg:col-span-5 glass-card rounded-[28px] p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-display font-bold text-lg text-white">${t('latest_thoughts')}</h3>
            <button type="button" onclick="navigateTo('/thoughts')" class="font-mono text-xs text-accent hover:underline cursor-pointer">${t('all_thoughts')}</button>
          </div>
          <div class="space-y-3">
            ${latestThoughts
              .map(
                (th) => `
              <div class="rounded-2xl bg-black/35 border border-white/10 p-3.5 space-y-1.5">
                <div class="flex items-center justify-between font-mono text-[10px]">
                  <span class="text-accent">#${escapeHTML(th.tag)}</span>
                  <span class="text-zinc-500">${escapeHTML(th.date)}</span>
                </div>
                <p class="text-xs text-zinc-300 leading-relaxed">${escapeHTML(th.text)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- CTA BANNER -->
      <section class="stagger-item liquid-glass-lens rounded-[28px] p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div class="space-y-2 max-w-xl">
          <h2 class="font-display font-extrabold text-2xl text-white">${t('cta_title')}</h2>
          <p class="text-sm text-zinc-300">${t('cta_desc')}</p>
        </div>
        <button type="button" onclick="navigateTo('/contact')" class="liquid-btn-accent px-6 py-3 rounded-full text-sm font-bold shrink-0 cursor-pointer">
          ${t('cta_btn')}
        </button>
      </section>
    </div>
  `;
}
