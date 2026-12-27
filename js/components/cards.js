/* ============================================================================
   Reusable Card Components (Project Card & Blog Card)
============================================================================ */

function projectLink(url, label, style) {
  if (!url) return '';
  try {
    const { protocol, href } = new URL(url);
    if (protocol !== 'https:' && protocol !== 'http:') return '';
    return `<a href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer" class="${style} z-10 inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold">${escapeHTML(label)}</a>`;
  } catch {
    return '';
  }
}

function renderProjectLinks(p) {
  const siteLabel = p.siteVariant ? `${t('visit_site')} (${p.siteVariant})` : t('visit_site');
  const site = projectLink(p.siteUrl, siteLabel, 'liquid-btn-accent');
  const repo = p.privateRepo
    ? `<span class="font-mono text-xs text-zinc-400">${t('private_repo')}</span>`
    : projectLink(p.repo, t('view_github'), 'liquid-btn text-white');
  return site || repo ? `<div class="flex flex-wrap items-center gap-3">${site}${repo}</div>` : '';
}

function renderProjectCard(p) {
  return `
    <article class="stagger-item glass-card rounded-[24px] p-6 flex flex-col justify-between gap-5 group">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-1 rounded-full bg-accent-soft border border-accent font-mono text-[10px] text-accent">${escapeHTML(t(p.category))}</span>
          <span class="font-mono text-[11px] text-zinc-400">${escapeHTML(p.metric || p.status)}</span>
        </div>
        <h3 class="font-display font-bold text-lg text-white group-hover:text-accent transition-colors">${escapeHTML(p.name)}</h3>
        <p class="text-xs sm:text-sm text-zinc-400 leading-relaxed">${escapeHTML(projectText(p.summary))}</p>
        ${fieldButton(p)}
      </div>

      <div class="space-y-3 pt-2 border-t border-white/10">
        <div class="flex flex-wrap gap-1.5">
          ${(p.stack || [])
            .map((s) => `<span class="px-2 py-0.5 rounded-lg bg-white/[0.06] border border-white/10 font-mono text-[10px] text-zinc-300">${escapeHTML(s)}</span>`)
            .join('')}
        </div>
        <div class="flex items-center justify-between text-xs font-mono">
          <span class="text-zinc-500">${escapeHTML(p.badge || p.status)}</span>
          <button type="button" data-project-id="${escapeHTML(p.id)}" onclick="openProjectDetail(this.dataset.projectId)" class="text-accent after:absolute after:inset-0 after:rounded-[24px] cursor-pointer">${t('project_details')}</button>
        </div>
        ${renderProjectLinks(p)}
      </div>
    </article>
  `;
}

function renderBlogCard(b) {
  return `
    <article role="button" tabindex="0" onkeydown="if(event.key===&quot;Enter&quot;||event.key===&quot; &quot;){event.preventDefault();this.click()}" class="stagger-item glass-card rounded-[24px] p-6 flex flex-col justify-between gap-4 group cursor-pointer" onclick="openBlogDetail('${b.id}')">
      <div class="space-y-3">
        <div class="flex items-center justify-between font-mono text-[11px]">
          <span class="px-2.5 py-0.5 rounded-full bg-accent-soft text-accent">${escapeHTML(t(b.category))}</span>
          <span class="text-zinc-500">${escapeHTML(b.date)} • ${escapeHTML(formatReadTime(b.readTime))}</span>
        </div>
        ${releaseArt(b)}
        <h3 class="font-display font-bold text-base text-white group-hover:text-accent transition-colors leading-snug">${escapeHTML(blogText(b, 'title'))}</h3>
        <p class="text-xs text-zinc-400 leading-relaxed">${escapeHTML(blogText(b, 'excerpt'))}</p>
      </div>
      <div class="font-mono text-xs text-accent pt-2 border-t border-white/10 flex items-center justify-between">
        <span>${t('read_article')}</span>
        <span class="group-hover:translate-x-1 transition-transform">→</span>
      </div>
    </article>
  `;
}
