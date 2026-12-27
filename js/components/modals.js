/* ============================================================================
   Detail Modals (Project Case Study, Blog Reader) & Command Palette (⌘K)
============================================================================ */

function openProjectDetail(id) {
  const p = appData.projects.find((item) => item.id === id);
  if (!p) return;

  const summary = projectText(p.summary);
  const details = projectText(p.details) || summary;

  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('detail-modal-body');

  body.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        <span class="px-3 py-1 rounded-full bg-accent-soft border border-accent font-mono text-xs text-accent">${escapeHTML(t(p.category))}</span>
        <span class="px-3 py-1 rounded-full bg-white/10 font-mono text-xs text-zinc-300">${escapeHTML(p.status)}</span>
      </div>
      <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-white">${escapeHTML(p.name)}</h2>
      <p class="text-sm text-zinc-300 leading-relaxed">${escapeHTML(summary)}</p>
      <div class="rounded-2xl bg-black/45 border border-white/10 p-4 space-y-2">
        <div class="font-mono text-xs text-accent">${t('architecture_details')}</div>
        <p class="text-xs sm:text-sm text-zinc-300 leading-relaxed">${escapeHTML(details)}</p>
      </div>
      <div class="flex flex-wrap gap-2">
        ${(p.stack || [])
          .map((s) => `<span class="px-2.5 py-1 rounded-xl bg-white/[0.07] border border-white/10 font-mono text-xs text-zinc-200">${escapeHTML(s)}</span>`)
          .join('')}
      </div>
      ${fieldMeta(p)}
      ${renderProjectLinks(p)}
    </div>
  `;

  body.parentElement.scrollTop = 0;
  modal.dataset.type = 'project';
  modal.dataset.id = id;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function openBlogDetail(id) {
  const b = appData.blogs.find((item) => item.id === id);
  if (!b) return;

  const modal = document.getElementById('detail-modal');
  const body = document.getElementById('detail-modal-body');
  const code = blogText(b, 'code');
  const project = relatedApp(b);

  body.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center gap-2 font-mono text-xs">
        <span class="px-2.5 py-1 rounded-full bg-accent-soft text-accent">${escapeHTML(t(b.category))}</span>
        <span class="text-zinc-400">${b.fieldEdition ? (currentLang === "en" ? "In feed · " : "Lentada · ") : ""}${escapeHTML(b.date)} • ${escapeHTML(formatReadTime(b.readTime))}</span>
      </div>
      <h2 class="font-display font-extrabold text-2xl text-white leading-snug">${escapeHTML(blogText(b, 'title'))}</h2>
      ${!b.fieldEdition && !releasePriority(b) && fieldArticle(project) ? `<aside class="field-summary"><strong>${currentLang === "en" ? "Earlier project notes. See the latest release" : "Arxivdagi maqola. Joriy holat bilan tanishing"}</strong><br>${fieldButton(project)}</aside>` : ''}
      ${fieldReader(b, project)}
      ${project ? renderProjectLinks(project) : ''}
      ${
        code
          ? `
        <pre class="rounded-2xl bg-black/70 border border-white/10 p-4 overflow-x-auto font-mono text-xs text-accent leading-relaxed"><code>${escapeHTML(code)}</code></pre>
      `
          : ''
      }
    </div>
  `;

  body.parentElement.scrollTop = 0;
  if (currentRoute === '/blog' && releasePriority(b)) history.replaceState(null,'','#blog/'+b.id);
  modal.dataset.type = 'blog';
  modal.dataset.id = id;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDetailModal() {
  if (location.hash.startsWith('#blog/')) history.replaceState(null, '', '#blog');
  const modal = document.getElementById('detail-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

/* Command Palette (⌘K / Ctrl+K) */
function openCmdk() {
  const modal = document.getElementById('cmdk-modal');
  const input = document.getElementById('cmdk-input');
  if (!modal || !input) return;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  input.value = '';
  input.placeholder = t('search_content');
  renderCmdkItems('');
  setTimeout(() => input.focus(), 40);
}

function closeCmdk() {
  const modal = document.getElementById('cmdk-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function renderCmdkItems(query) {
  const list = document.getElementById('cmdk-list');
  if (!list) return;

  const q = (query || '').trim().toLowerCase();

  const items = [
    ...ROUTES.map((r) => ({ type: t('Page'), label: t(r.key), action: () => navigateTo(r.path) })),
    ...appData.projects.map((p) => ({ type: t('Project'), label: p.name, action: () => openProjectDetail(p.id) })),
    ...feedPosts().map((b) => ({ type: 'Blog', label: blogText(b, 'title'), action: () => openBlogDetail(b.id) })),
  ].filter((it) => !q || it.label.toLowerCase().includes(q) || it.type.toLowerCase().includes(q));

  window._cmdkActions = items.slice(0, 12);
  list.innerHTML = window._cmdkActions.length
    ? window._cmdkActions
        .map(
          (it, idx) => `
      <button type="button" onclick="runCmdkAction(${idx})" class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer">
        <span class="text-xs sm:text-sm text-zinc-200 truncate">${escapeHTML(it.label)}</span>
        <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10 text-accent shrink-0">${escapeHTML(it.type)}</span>
      </button>
    `
        )
        .join('')
    : `<div class="p-4 text-center text-xs text-zinc-500">${t('no_results')}</div>`;
}

function runCmdkAction(idx) {
  closeCmdk();
  if (window._cmdkActions && window._cmdkActions[idx]) {
    window._cmdkActions[idx].action();
  }
}
