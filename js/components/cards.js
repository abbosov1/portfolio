/* ============================================================================
   Reusable Card Components (Project Card & Blog Card)
============================================================================ */

function renderProjectCard(p) {
  const desc = typeof p.summary === 'object' ? p.summary[currentLang] || p.summary.uz : p.summary;

  return `
    <article class="stagger-item glass-card rounded-[24px] p-6 flex flex-col justify-between gap-5 group cursor-pointer" onclick="openProjectDetail('${p.id}')">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-1 rounded-full bg-accent-soft border border-accent font-mono text-[10px] text-accent">${escapeHTML(p.category)}</span>
          <span class="font-mono text-[11px] text-zinc-400">${escapeHTML(p.metric || p.status)}</span>
        </div>
        <h3 class="font-display font-bold text-lg text-white group-hover:text-accent transition-colors">${escapeHTML(p.name)}</h3>
        <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">${escapeHTML(desc)}</p>
      </div>

      <div class="space-y-3 pt-2 border-t border-white/10">
        <div class="flex flex-wrap gap-1.5">
          ${(p.stack || [])
            .map((s) => `<span class="px-2 py-0.5 rounded-lg bg-white/[0.06] border border-white/10 font-mono text-[10px] text-zinc-300">${escapeHTML(s)}</span>`)
            .join('')}
        </div>
        <div class="flex items-center justify-between text-xs font-mono">
          <span class="text-zinc-500">${escapeHTML(p.badge || p.status)}</span>
          <span class="text-accent group-hover:translate-x-1 transition-transform">Case Study →</span>
        </div>
      </div>
    </article>
  `;
}

function renderBlogCard(b) {
  return `
    <article class="stagger-item glass-card rounded-[24px] p-6 flex flex-col justify-between gap-4 group cursor-pointer" onclick="openBlogDetail('${b.id}')">
      <div class="space-y-3">
        <div class="flex items-center justify-between font-mono text-[11px]">
          <span class="px-2.5 py-0.5 rounded-full bg-accent-soft text-accent">${escapeHTML(b.category)}</span>
          <span class="text-zinc-500">${escapeHTML(b.date)} • ${escapeHTML(b.readTime)}</span>
        </div>
        <h3 class="font-display font-bold text-base text-white group-hover:text-accent transition-colors leading-snug">${escapeHTML(b.title)}</h3>
        <p class="text-xs text-zinc-400 leading-relaxed">${escapeHTML(b.excerpt)}</p>
      </div>
      <div class="font-mono text-xs text-accent pt-2 border-t border-white/10 flex items-center justify-between">
        <span>O‘qish</span>
        <span class="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </article>
  `;
}
