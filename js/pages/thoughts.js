/* ============================================================================
   Thoughts Page Renderer
============================================================================ */

function renderThoughtsPage() {
  return `
    <div class="space-y-8 max-w-3xl">
      <div class="stagger-item space-y-2">
        <div class="font-mono text-xs text-accent">Micro-notes &amp; Reflections</div>
        <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">${t('nav_thoughts')}</h1>
      </div>

      <div class="space-y-4">
        ${appData.thoughts
          .map(
            (th) => `
          <div class="stagger-item glass-card rounded-[24px] p-6 space-y-2.5">
            <div class="flex items-center justify-between font-mono text-xs">
              <span class="px-2.5 py-0.5 rounded-full bg-accent-soft text-accent">#${escapeHTML(th.tag)}</span>
              <span class="text-zinc-500">${escapeHTML(th.date)}</span>
            </div>
            <p class="text-sm sm:text-base text-zinc-200 leading-relaxed">${escapeHTML(th.text)}</p>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}
