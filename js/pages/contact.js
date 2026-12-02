/* ============================================================================
   Contact Page Renderer & Form Handler
============================================================================ */

function renderContactPage() {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="stagger-item lg:col-span-5 space-y-5">
        <div class="space-y-2">
          <div class="font-mono text-xs text-accent">Direct Channels</div>
          <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-white">${t('nav_contact')}</h1>
          <p class="text-sm text-zinc-400">Loyiha, hamkorlik yoki texnik maslahat bo‘yicha istalgan kanal orqali bog‘lanishingiz mumkin.</p>
        </div>

        <div class="space-y-3">
          <!-- Email -->
          <div class="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 group">
            <a href="mailto:muhammadjon5183@gmail.com" class="flex items-center gap-3.5 min-w-0">
              <div class="w-11 h-11 rounded-xl bg-accent-soft border border-accent flex items-center justify-center text-accent shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div class="min-w-0">
                <div class="text-sm font-bold text-white group-hover:text-accent transition-colors">Email</div>
                <div class="text-xs text-zinc-400 truncate">muhammadjon5183@gmail.com</div>
              </div>
            </a>
            <button type="button" onclick="copyText('muhammadjon5183@gmail.com')" class="liquid-btn px-3 py-1.5 rounded-full font-mono text-[11px] text-accent shrink-0 cursor-pointer">Copy</button>
          </div>

          <!-- Telegram -->
          <a href="https://t.me/abbosovmm" target="_blank" rel="noopener" class="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 group">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="w-11 h-11 rounded-xl bg-accent-soft border border-accent flex items-center justify-center text-accent shrink-0">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
              </div>
              <div class="min-w-0">
                <div class="text-sm font-bold text-white group-hover:text-accent transition-colors">Telegram</div>
                <div class="text-xs text-zinc-400 truncate">@abbosovmm</div>
              </div>
            </div>
            <span class="text-accent font-mono shrink-0">↗</span>
          </a>

          <!-- Phone 1 -->
          <div class="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 group">
            <a href="tel:+998908535183" class="flex items-center gap-3.5 min-w-0">
              <div class="w-11 h-11 rounded-xl bg-accent-soft border border-accent flex items-center justify-center text-accent shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <div class="min-w-0">
                <div class="text-sm font-bold text-white group-hover:text-accent transition-colors">Phone 1</div>
                <div class="text-xs text-zinc-400 font-mono truncate">+998 90 853 51 83</div>
              </div>
            </a>
            <button type="button" onclick="copyText('+998 90 853 51 83')" class="liquid-btn px-3 py-1.5 rounded-full font-mono text-[11px] text-accent shrink-0 cursor-pointer">Copy</button>
          </div>

          <!-- Phone 2 -->
          <div class="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 group">
            <a href="tel:+998900930927" class="flex items-center gap-3.5 min-w-0">
              <div class="w-11 h-11 rounded-xl bg-accent-soft border border-accent flex items-center justify-center text-accent shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <div class="min-w-0">
                <div class="text-sm font-bold text-white group-hover:text-accent transition-colors">Phone 2</div>
                <div class="text-xs text-zinc-400 font-mono truncate">+998 90 093 09 27</div>
              </div>
            </a>
            <button type="button" onclick="copyText('+998 90 093 09 27')" class="liquid-btn px-3 py-1.5 rounded-full font-mono text-[11px] text-accent shrink-0 cursor-pointer">Copy</button>
          </div>

          <!-- GitHub -->
          <a href="https://github.com/abbosov1" target="_blank" rel="noopener" class="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 group">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="w-11 h-11 rounded-xl bg-accent-soft border border-accent flex items-center justify-center text-accent shrink-0">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              </div>
              <div class="min-w-0">
                <div class="text-sm font-bold text-white group-hover:text-accent transition-colors">GitHub</div>
                <div class="text-xs text-zinc-400 truncate">https://github.com/abbosov1</div>
              </div>
            </div>
            <span class="text-accent font-mono shrink-0">↗</span>
          </a>

          <!-- LinkedIn -->
          <a href="https://linkedin.com/in/abbosovm" target="_blank" rel="noopener" class="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 group">
            <div class="flex items-center gap-3.5 min-w-0">
              <div class="w-11 h-11 rounded-xl bg-accent-soft border border-accent flex items-center justify-center text-accent shrink-0">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              </div>
              <div class="min-w-0">
                <div class="text-sm font-bold text-white group-hover:text-accent transition-colors">LinkedIn</div>
                <div class="text-xs text-zinc-400 truncate">linkedin.com/in/abbosovm</div>
              </div>
            </div>
            <span class="text-accent font-mono shrink-0">↗</span>
          </a>
        </div>
      </div>

      <div class="stagger-item lg:col-span-7 glass-card rounded-[28px] p-6 sm:p-8">
        <h2 class="font-display font-bold text-xl text-white mb-5">Xabar yuborish</h2>
        <form onsubmit="handleContactSubmit(event)" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block font-mono text-xs text-zinc-400 mb-1.5">Ismingiz</label>
              <input id="c-name" type="text" required placeholder="Masalan: Sardor" class="liquid-input w-full px-4 py-3 rounded-2xl text-sm text-white" />
            </div>
            <div>
              <label class="block font-mono text-xs text-zinc-400 mb-1.5">Email yoki Telegram</label>
              <input id="c-email" type="text" required placeholder="@username yoki email" class="liquid-input w-full px-4 py-3 rounded-2xl text-sm text-white" />
            </div>
          </div>
          <div>
            <label class="block font-mono text-xs text-zinc-400 mb-1.5">Mavzu</label>
            <input id="c-subject" type="text" required placeholder="Python Backend / AI Bot / Web App" class="liquid-input w-full px-4 py-3 rounded-2xl text-sm text-white" />
          </div>
          <div>
            <label class="block font-mono text-xs text-zinc-400 mb-1.5">Xabar matni</label>
            <textarea id="c-msg" rows="4" required placeholder="Loyihangiz haqida qisqacha yozing..." class="liquid-input w-full px-4 py-3 rounded-2xl text-sm text-white"></textarea>
          </div>
          <button id="contact-submit-btn" type="submit" class="liquid-btn-accent w-full py-3 rounded-2xl font-bold text-sm cursor-pointer">
            Xabarni yuborish →
          </button>
        </form>
      </div>
    </div>
  `;
}

async function handleContactSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('contact-submit-btn');
  const payload = {
    name: document.getElementById('c-name').value.trim(),
    email: document.getElementById('c-email').value.trim(),
    subject: document.getElementById('c-subject').value.trim(),
    message: document.getElementById('c-msg').value.trim(),
  };

  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Yuborilmoqda...';
  }

  let sentToServer = false;
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const json = await res.json();
      if (json.message) {
        appData.inbox.unshift(json.message);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
        } catch (err) {}
      }
      sentToServer = true;
    }
  } catch (err) {
    // Offline/local fallback
  }

  if (!sentToServer) {
    appData.inbox.unshift({
      id: 'm_' + Date.now(),
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      ...payload,
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch (err) {}
  }

  e.target.reset();
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Xabarni yuborish →';
  }
  showToast('Xabaringiz yuborildi! Tez orada javob beraman.');
}
