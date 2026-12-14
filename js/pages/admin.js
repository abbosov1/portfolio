/* ============================================================================
   Admin Panel (Glassy Auth, Analytics Charts, Full CRUD & Inbox)
============================================================================ */

function renderAdminPage() {
  if (!isAdminAuth) {
    return `
      <div class="min-h-[68vh] flex items-center justify-center">
        <div id="auth-card" class="stagger-item liquid-glass-lens rounded-[32px] p-7 sm:p-9 max-w-md w-full space-y-6">
          <div class="text-center space-y-2">
            <div class="w-14 h-14 mx-auto rounded-2xl bg-accent-soft border border-accent flex items-center justify-center text-accent font-mono font-bold text-xl shadow-accent">
              🔐
            </div>
            <h1 class="font-display font-extrabold text-2xl text-white">Glassy Admin Auth</h1>
            <p class="text-xs text-zinc-400">ENV credentials orqali kirish</p>
          </div>

          <form onsubmit="handleAdminLogin(event)" class="space-y-4">
            <div>
              <label class="block font-mono text-xs text-zinc-400 mb-1.5">Email</label>
              <input id="admin-email" type="email" required value="muhammadjon5183@gmail.com" class="liquid-input w-full px-4 py-3 rounded-2xl text-sm text-white" />
            </div>
            <div>
              <label class="block font-mono text-xs text-zinc-400 mb-1.5">Parol</label>
              <input id="admin-pass" type="password" required placeholder="••••••••••" class="liquid-input w-full px-4 py-3 rounded-2xl text-sm text-white" />
            </div>
            <button id="admin-login-btn" type="submit" class="liquid-btn-accent w-full py-3 rounded-2xl font-bold text-sm cursor-pointer">
              Tasdiqlash va Kirish →
            </button>
          </form>
        </div>
      </div>
    `;
  }

  const tabs = [
    { id: 'overview', label: 'Analytics' },
    { id: 'profile', label: 'Profile & Avatar' },
    { id: 'blog', label: `Blog (${appData.blogs.length})` },
    { id: 'projects', label: `Projects (${appData.projects.length})` },
    { id: 'thoughts', label: `Thoughts (${appData.thoughts.length})` },
    { id: 'inbox', label: `Inbox (${appData.inbox.length})` },
  ];

  return `
    <div class="space-y-7">
      <div class="stagger-item flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="font-mono text-xs text-accent">Authenticated • ${escapeHTML(ENV_CONFIG.ADMIN_EMAIL)}</div>
          <h1 class="font-display font-extrabold text-3xl text-white">Admin Dashboard</h1>
        </div>
        <button type="button" onclick="handleAdminLogout()" class="liquid-btn px-4 py-2 rounded-full font-mono text-xs text-rose-300 self-start cursor-pointer">
          Chiqish (Logout)
        </button>
      </div>

      <!-- Gliding Liquid Glass Admin Tabs -->
      <div id="admin-tab-bar" class="stagger-item relative inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full liquid-glass-lens">
        <div id="admin-tab-pill" class="liquid-pill-lens liquid-pill-round opacity-0"></div>
        ${tabs
          .map(
            (tb) => `
          <button type="button" data-tab="${tb.id}" onclick="setAdminTab('${tb.id}')"
            class="relative z-10 px-4 py-2 rounded-full font-mono text-xs transition-colors cursor-pointer ${adminTab === tb.id ? 'text-white font-bold' : 'text-zinc-400 hover:text-white'}">
            ${tb.label}
          </button>
        `
          )
          .join('')}
      </div>

      <div id="admin-tab-content">
        ${renderAdminTabContent()}
      </div>
    </div>
  `;
}

function renderAdminTabContent() {
  if (adminTab === 'overview') {
    return `
      <div class="space-y-6">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="stagger-item glass-card rounded-2xl p-5">
            <div class="font-mono text-[11px] text-zinc-400">Repositories</div>
            <div class="font-display font-extrabold text-3xl text-white mt-1">${appData.projects.length}</div>
            <div class="font-mono text-[11px] text-accent mt-1">github.com/abbosov1</div>
          </div>
          <div class="stagger-item glass-card rounded-2xl p-5">
            <div class="font-mono text-[11px] text-zinc-400">Blog &amp; Lifehacks</div>
            <div class="font-display font-extrabold text-3xl text-white mt-1">${appData.blogs.length}</div>
            <div class="font-mono text-[11px] text-sky-400 mt-1">Published Notes</div>
          </div>
          <div class="stagger-item glass-card rounded-2xl p-5">
            <div class="font-mono text-[11px] text-zinc-400">Inbox Messages</div>
            <div class="font-display font-extrabold text-3xl text-white mt-1">${appData.inbox.length}</div>
            <div class="font-mono text-[11px] text-amber-400 mt-1">Contact Form</div>
          </div>
          <div class="stagger-item glass-card rounded-2xl p-5">
            <div class="font-mono text-[11px] text-zinc-400">System Health</div>
            <div class="font-display font-extrabold text-3xl text-accent mt-1">99.8%</div>
            <div class="font-mono text-[11px] text-zinc-400 mt-1">All Services OK</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="stagger-item lg:col-span-5 glass-card rounded-[24px] p-6 space-y-3">
            <div class="font-mono text-xs text-zinc-400">Monthly Traffic &amp; Activity</div>
            ${renderBarChart()}
          </div>
          <div class="stagger-item lg:col-span-4 glass-card rounded-[24px] p-6 space-y-3">
            <div class="font-mono text-xs text-zinc-400">Stack Distribution</div>
            ${renderDonutSVG()}
          </div>
          <div class="stagger-item lg:col-span-3 glass-card rounded-[24px] p-6 flex flex-col items-center justify-center">
            <div class="font-mono text-xs text-zinc-400 mb-2">Delivery Score</div>
            ${renderSegmentedGauge(94, 'EFFICIENCY')}
          </div>
        </div>

        <div class="stagger-item glass-card rounded-[24px] p-6 space-y-3">
          <div class="flex items-center justify-between">
            <span class="font-mono text-xs text-zinc-400">Contribution Activity Heatmap</span>
            <span class="font-mono text-[11px] text-accent">Last 12 Weeks</span>
          </div>
          ${renderHeatmap()}
        </div>
      </div>
    `;
  }

  if (adminTab === 'profile') {
    const profile = (appData && appData.profile) || DEFAULT_DATA.profile;
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="stagger-item lg:col-span-5 glass-card rounded-[24px] p-6 flex flex-col items-center text-center gap-4">
          <div class="w-28 h-28 rounded-full p-[3px] bg-gradient-to-br from-[var(--accent)] to-white/25 shadow-accent">
            <img id="admin-avatar-preview" src="${escapeHTML(profile.avatar || 'assets/avatar.jpg')}" alt="Avatar Preview" class="w-full h-full rounded-full object-cover object-top bg-zinc-900" />
          </div>
          <div class="space-y-1">
            <div class="font-display font-bold text-lg text-white">${escapeHTML(profile.name)}</div>
            <div class="text-xs font-medium text-accent">${escapeHTML(profile.role)}</div>
            <div class="font-mono text-[11px] text-zinc-400">${escapeHTML(profile.location)}</div>
          </div>

          <div class="w-full pt-3 border-t border-white/10 space-y-2.5">
            <label class="liquid-btn w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-2 cursor-pointer">
              <span>📷 Yangi rasm yuklash</span>
              <input id="prof-avatar-file" type="file" accept="image/*" onchange="handleAvatarFileSelect(event)" class="hidden" />
            </label>
            <button type="button" onclick="resetAvatarToDefault()" class="liquid-btn w-full py-2 px-4 rounded-xl font-mono text-[11px] text-zinc-300 cursor-pointer">
              Standart rasmga qaytarish
            </button>
          </div>
        </div>

        <div class="stagger-item lg:col-span-7 glass-card rounded-[24px] p-6">
          <h3 class="font-display font-bold text-lg text-white mb-4">Profil ma’lumotlarini tahrirlash</h3>
          <form onsubmit="handleSaveProfile(event)" class="space-y-4">
            <div>
              <label class="block font-mono text-xs text-zinc-400 mb-1.5">Ism va Familiya</label>
              <input id="prof-name" type="text" required value="${escapeHTML(profile.name)}" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            </div>
            <div>
              <label class="block font-mono text-xs text-zinc-400 mb-1.5">Lavozim / Yo‘nalish</label>
              <input id="prof-role" type="text" required value="${escapeHTML(profile.role)}" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            </div>
            <div>
              <label class="block font-mono text-xs text-zinc-400 mb-1.5">Manzil</label>
              <input id="prof-location" type="text" required value="${escapeHTML(profile.location)}" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            </div>
            <div>
              <label class="block font-mono text-xs text-zinc-400 mb-1.5">Rasm URL (yoki chapdan fayl yuklang)</label>
              <input id="prof-avatar-url" type="text" value="${escapeHTML(profile.avatar || 'assets/avatar.jpg')}" placeholder="assets/avatar.jpg yoki https://..." class="liquid-input w-full px-3.5 py-2.5 rounded-xl font-mono text-xs text-zinc-200" />
            </div>
            <button type="submit" class="liquid-btn-accent w-full py-2.5 rounded-xl font-bold text-xs cursor-pointer">
              Profilni saqlash →
            </button>
          </form>
        </div>
      </div>
    `;
  }

  if (adminTab === 'blog') {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="stagger-item lg:col-span-5 glass-card rounded-[24px] p-6">
          <h3 class="font-display font-bold text-lg text-white mb-4">Yangi Maqola / Lifehack qo‘shish</h3>
          <form id="entry-form" data-edit-title="Maqolani tahrirlash" onsubmit="handleSaveBlog(event)" class="space-y-3">
            <input id="nb-title" name="title" type="text" required placeholder="Sarlavha..." class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            <div class="grid grid-cols-2 gap-3">
              <select id="nb-cat" name="category" class="liquid-input px-3.5 py-2.5 rounded-xl text-xs text-white">
                <option value="Lifehack">Lifehack</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Backend">Backend</option>
                <option value="DevLog">DevLog</option>
              </select>
              <input id="nb-time" name="readTime" type="text" value="4 min" class="liquid-input px-3.5 py-2.5 rounded-xl text-xs text-white" />
            </div>
            <input id="nb-excerpt" name="excerpt" type="text" required placeholder="Qisqacha izoh..." class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            <textarea id="nb-content" name="content" rows="4" required placeholder="To‘liq matn..." class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white"></textarea>
            <textarea id="nb-code" name="code" rows="3" placeholder="Kod namunasi (ixtiyoriy)..." class="liquid-input w-full px-3.5 py-2.5 rounded-xl font-mono text-xs text-accent"></textarea>
            <fieldset class="space-y-3">
              <legend class="text-xs text-zinc-300">Inglizcha tarjima</legend>
              <input id="nb-title-en" name="en.title" type="text" lang="en" aria-label="English title" placeholder="Title" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
              <input id="nb-excerpt-en" name="en.excerpt" type="text" lang="en" aria-label="English excerpt" placeholder="Excerpt" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
              <textarea id="nb-content-en" name="en.content" rows="4" lang="en" aria-label="English article" placeholder="Full article" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white"></textarea>
              <textarea id="nb-code-en" name="en.code" rows="3" lang="en" aria-label="Code sample with English comments" placeholder="Code with English comments (if different)" class="liquid-input w-full px-3.5 py-2.5 rounded-xl font-mono text-xs text-accent"></textarea>
            </fieldset>
            <button type="submit" class="liquid-btn-accent w-full py-2.5 rounded-xl font-bold text-xs cursor-pointer">Chop etish →</button>
            <button type="button" hidden onclick="setAdminTab(adminTab)" class="liquid-btn w-full py-2.5 rounded-xl text-xs">Bekor qilish</button>
          </form>
        </div>

        <div class="stagger-item lg:col-span-7 space-y-3">
          ${appData.blogs
            .map(
              (b) => `
            <div class="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
              <div class="min-w-0">
                <div class="font-mono text-[10px] text-accent">${escapeHTML(b.category)} • ${escapeHTML(b.date)}</div>
                <div class="font-semibold text-sm text-white truncate">${escapeHTML(b.title)}</div>
              </div>
              ${renderEntryActions('blogs', b.id)}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  if (adminTab === 'projects') {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="stagger-item lg:col-span-5 glass-card rounded-[24px] p-6">
          <h3 class="font-display font-bold text-lg text-white mb-4">Yangi Loyiha qo‘shish</h3>
          <form id="entry-form" data-edit-title="Loyihani tahrirlash" onsubmit="handleSaveProject(event)" class="space-y-3">
            <input id="np-name" name="name" type="text" required placeholder="Loyiha nomi..." class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            <div class="grid grid-cols-2 gap-3">
              <select id="np-cat" name="category" class="liquid-input px-3.5 py-2.5 rounded-xl text-xs text-white">
                <option value="AI/ML">AI/ML</option>
                <option value="Backend">Backend</option>
                <option value="Web">Web</option>
                <option value="Mobile">Mobile</option>
                <option value="Bots">Bots</option>
              </select>
              <input id="np-metric" name="metric" type="text" placeholder="Metric (masalan: Live)" class="liquid-input px-3.5 py-2.5 rounded-xl text-xs text-white" />
            </div>
            <input id="np-repo" name="repo" type="url" placeholder="https://github.com/abbosov1/..." class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            <label class="flex items-center gap-2 text-xs text-zinc-300"><input id="np-private" name="privateRepo" type="checkbox" /> Yopiq GitHub reposi</label>
            <input id="np-site" name="siteUrl" type="url" aria-label="Sayt manzili" placeholder="Sayt manzili (https://...)" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            <input id="np-stack" name="stack" type="text" required placeholder="Stack (vergul bilan: Python, FastAPI)" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            <textarea id="np-desc" name="summary.uz" rows="3" required placeholder="Qisqacha tavsif..." class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white"></textarea>
            <textarea id="np-desc-en" name="summary.en" rows="3" lang="en" aria-label="English project description" placeholder="English description" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white"></textarea>
            <textarea id="np-details" name="details.uz" rows="3" aria-label="Loyiha tafsilotlari" placeholder="Loyiha tafsilotlari" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white"></textarea>
            <textarea id="np-details-en" name="details.en" rows="3" lang="en" aria-label="English project details" placeholder="English project details" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white"></textarea>
            <button type="submit" class="liquid-btn-accent w-full py-2.5 rounded-xl font-bold text-xs cursor-pointer">Loyihani qo‘shish →</button>
            <button type="button" hidden onclick="setAdminTab(adminTab)" class="liquid-btn w-full py-2.5 rounded-xl text-xs">Bekor qilish</button>
          </form>
        </div>

        <div class="stagger-item lg:col-span-7 space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
          ${appData.projects
            .map(
              (p) => `
            <div class="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
              <div class="min-w-0">
                <div class="font-mono text-[10px] text-accent">${escapeHTML(p.category)} • ${escapeHTML(p.metric || '')}</div>
                <div class="font-semibold text-sm text-white truncate">${escapeHTML(p.name)}</div>
              </div>
              ${renderEntryActions('projects', p.id)}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  if (adminTab === 'thoughts') {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="stagger-item lg:col-span-5 glass-card rounded-[24px] p-6">
          <h3 class="font-display font-bold text-lg text-white mb-4">Yangi Fikr qo‘shish</h3>
          <form id="entry-form" data-edit-title="Fikrni tahrirlash" onsubmit="handleSaveThought(event)" class="space-y-3">
            <input id="nth-tag" name="tag" type="text" required placeholder="Teg (masalan: AI, Backend)" class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white" />
            <textarea id="nth-text" name="text" rows="4" required placeholder="Fikringiz..." class="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs text-white"></textarea>
            <button type="submit" class="liquid-btn-accent w-full py-2.5 rounded-xl font-bold text-xs cursor-pointer">Qo‘shish →</button>
            <button type="button" hidden onclick="setAdminTab(adminTab)" class="liquid-btn w-full py-2.5 rounded-xl text-xs">Bekor qilish</button>
          </form>
        </div>

        <div class="stagger-item lg:col-span-7 space-y-3">
          ${appData.thoughts
            .map(
              (th) => `
            <div class="glass-card rounded-2xl p-4 flex items-start justify-between gap-4">
              <div>
                <div class="font-mono text-[10px] text-accent">#${escapeHTML(th.tag)} • ${escapeHTML(th.date)}</div>
                <p class="text-xs text-zinc-200 mt-1">${escapeHTML(th.text)}</p>
              </div>
              ${renderEntryActions('thoughts', th.id)}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  // Inbox tab
  return `
    <div class="space-y-3">
      ${
        appData.inbox.length === 0
          ? `<div class="stagger-item glass-card rounded-2xl p-8 text-center text-sm text-zinc-400">Hozircha yangi xabarlar yo‘q.</div>`
          : appData.inbox
              .map(
                (m) => `
            <div class="stagger-item glass-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="flex items-center gap-2 font-mono text-[11px]">
                  <span class="text-accent font-bold">${escapeHTML(m.name)}</span>
                  <span class="text-zinc-500">• ${escapeHTML(m.email)}</span>
                  <span class="text-zinc-500">• ${escapeHTML(m.date)}</span>
                </div>
                <div class="font-semibold text-sm text-white">${escapeHTML(m.subject)}</div>
                <p class="text-xs text-zinc-300 leading-relaxed">${escapeHTML(m.message)}</p>
              </div>
              <button type="button" onclick="deleteInbox('${m.id}')" class="liquid-btn px-3 py-1.5 rounded-xl font-mono text-[11px] text-rose-300 self-start shrink-0 cursor-pointer">O‘chirish</button>
            </div>
          `
              )
              .join('')
      }
    </div>
  `;
}

function setAdminTab(tabId) {
  adminTab = tabId;
  const bar = document.getElementById('admin-tab-bar');
  const pill = document.getElementById('admin-tab-pill');

  if (bar && pill) {
    bar.querySelectorAll('button').forEach((b) => {
      const active = b.dataset.tab === tabId;
      b.classList.toggle('text-white', active);
      b.classList.toggle('font-bold', active);
      b.classList.toggle('text-zinc-400', !active);
      if (active) glidePillTo(pill, b, false);
    });
  }

  const container = document.getElementById('admin-tab-content');
  if (container) {
    container.innerHTML = renderAdminTabContent();
    applyStaggeredReveal();
  }
}

/* Auth Handlers */
async function handleAdminLogin(e) {
  e.preventDefault();
  const email = document.getElementById('admin-email').value.trim();
  const pass = document.getElementById('admin-pass').value;
  const btn = document.getElementById('admin-login-btn');

  btn.textContent = 'Verifying...';
  btn.disabled = true;

  let verified = false;
  let serverData = null;
  let serverReachable = false;

  try {
    const res = await fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', email, password: pass }),
    });
    if (res.status === 200) {
      serverReachable = true;
      verified = true;
      const json = await res.json();
      serverData = json.data || null;
    } else if (res.status === 401) {
      serverReachable = true;
      verified = false;
    }
  } catch (err) {
    // Offline/local fallback
  }

  if (!serverReachable) {
    verified = email === ENV_CONFIG.ADMIN_EMAIL && pass === ENV_CONFIG.ADMIN_PASSWORD;
  }

  if (verified) {
    if (serverData) {
      appData = mergeWithDefaults(serverData);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      } catch (err) {}
      applyProfileToDOM();
    }

    const card = document.getElementById('auth-card');
    if (card) {
      card.innerHTML = `
        <div class="text-center py-6 space-y-3 auth-pop">
          <div class="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 text-3xl">✓</div>
          <div class="font-display font-bold text-xl text-white">Verified!</div>
          <div class="font-mono text-xs text-zinc-400">Admin Panel ochilmoqda...</div>
        </div>
      `;
    }

    setTimeout(() => {
      isAdminAuth = true;
      sessionStorage.setItem('abbosov_admin_auth', '1');
      sessionStorage.setItem('abbosov_admin_email', email);
      sessionStorage.setItem('abbosov_admin_pass', pass);
      showToast('Admin Panelga xush kelibsiz!');
      renderCurrentPage(true);
    }, 650);
  } else {
    btn.textContent = 'Tasdiqlash va Kirish →';
    btn.disabled = false;
    showToast('Email yoki parol noto‘g‘ri!', 'error');
  }
}

function handleAdminLogout() {
  isAdminAuth = false;
  sessionStorage.removeItem('abbosov_admin_auth');
  sessionStorage.removeItem('abbosov_admin_email');
  sessionStorage.removeItem('abbosov_admin_pass');
  showToast('Admin sessiyasi yopildi');
  renderCurrentPage(true);
}

/* Profile & Avatar Handlers */
function handleAvatarFileSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      // Resize & compress to crisp 400x400 JPEG so Blobs & localStorage stay fast
      const size = 400;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = Math.max(0, (img.height - minSide) * 0.15);
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

      const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
      appData.profile = {
        ...(appData.profile || DEFAULT_DATA.profile),
        avatar: dataUrl,
      };
      saveData();
      applyProfileToDOM();

      const preview = document.getElementById('admin-avatar-preview');
      const urlInput = document.getElementById('prof-avatar-url');
      if (preview) preview.src = dataUrl;
      if (urlInput) urlInput.value = dataUrl;
      showToast('Profil rasmi yangilandi!');
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function resetAvatarToDefault() {
  appData.profile = {
    ...(appData.profile || DEFAULT_DATA.profile),
    avatar: DEFAULT_DATA.profile.avatar,
  };
  saveData();
  applyProfileToDOM();
  showToast('Standart rasmga qaytarildi');
  renderCurrentPage(true);
}

function handleSaveProfile(e) {
  e.preventDefault();
  appData.profile = {
    name: document.getElementById('prof-name').value.trim() || DEFAULT_DATA.profile.name,
    role: document.getElementById('prof-role').value.trim() || DEFAULT_DATA.profile.role,
    location: document.getElementById('prof-location').value.trim() || DEFAULT_DATA.profile.location,
    avatar: document.getElementById('prof-avatar-url').value.trim() || DEFAULT_DATA.profile.avatar,
  };
  saveData();
  applyProfileToDOM();
  showToast('Profil saqlandi va saytda yangilandi!');
  renderCurrentPage(true);
}

/* CRUD Handlers */
function renderEntryActions(collection, id) {
  const remove = { blogs: 'deleteBlog', projects: 'deleteProject', thoughts: 'deleteThought' }[collection];
  return `<div class="flex flex-wrap justify-end gap-2" data-id="${escapeHTML(id)}">
    <button type="button" onclick="editAdminEntry('${collection}', this.parentElement.dataset.id)" class="liquid-btn px-3 py-1.5 rounded-xl font-mono text-xs text-accent">Tahrirlash</button>
    <button type="button" onclick="${remove}(this.parentElement.dataset.id)" class="liquid-btn px-3 py-1.5 rounded-xl font-mono text-xs text-rose-300">O‘chirish</button>
  </div>`;
}

function editAdminEntry(collection, id) {
  const item = appData[collection].find((entry) => entry.id === id);
  const form = document.getElementById('entry-form');
  if (!item || !form) return;

  for (const control of form.elements) {
    if (!control.name) continue;
    const [field, lang] = control.name.split('.');
    let value = item[field];
    if (lang) {
      value = typeof value === 'string' && lang === 'uz' ? value : value?.[lang];
    }
    if (control.type === 'checkbox') {
      control.checked = Boolean(value);
    } else {
      if (control.tagName === 'SELECT' && value && !Array.from(control.options).some(o => o.value === value)) {
        control.add(new Option(value, value));
      }
      control.value = Array.isArray(value) ? value.join(', ') : value ?? '';
    }
  }
  form.dataset.editId = id;
  form.previousElementSibling.textContent = form.dataset.editTitle;
  form.querySelector('[type="submit"]').textContent = 'Saqlash';
  form.querySelector('[type="button"]').hidden = false;
  form.elements[0].focus();
}

async function saveAdminEntry(form, entries, fields, defaults, createdMessage) {
  const id = form.dataset.editId;
  if (id) {
    const entry = entries.find((item) => item.id === id);
    if (!entry) return showToast('Yozuv topilmadi', 'error');
    Object.assign(entry, fields);
  } else {
    entries.unshift({ ...defaults, ...fields });
  }
  const saved = saveData();
  renderCurrentPage(true);
  if (await saved) showToast(id ? 'O‘zgarishlar saqlandi' : createdMessage);
  else showToast('Serverga saqlab bo‘lmadi. Ulanishni tekshiring.', 'error');
}

function handleSaveBlog(e) {
  e.preventDefault();
  saveAdminEntry(e.currentTarget, appData.blogs, {
    title: document.getElementById('nb-title').value.trim(),
    category: document.getElementById('nb-cat').value,
    readTime: document.getElementById('nb-time').value.trim() || '4 min',
    excerpt: document.getElementById('nb-excerpt').value.trim(),
    content: document.getElementById('nb-content').value.trim(),
    code: document.getElementById('nb-code').value.trim(),
    en: {
      title: document.getElementById('nb-title-en').value.trim(),
      excerpt: document.getElementById('nb-excerpt-en').value.trim(),
      content: document.getElementById('nb-content-en').value.trim(),
      code: document.getElementById('nb-code-en').value.trim(),
    },
  }, { id: 'b_' + Date.now(), date: new Date().toISOString().slice(0, 10) }, 'Yangi maqola chop etildi!');
}

function deleteBlog(id) {
  appData.blogs = appData.blogs.filter((b) => b.id !== id);
  appData.deletedBlogIds = Array.from(new Set([...(appData.deletedBlogIds || []), id]));
  saveData();
  showToast('Maqola o‘chirildi');
  renderCurrentPage(true);
}

function handleSaveProject(e) {
  e.preventDefault();
  const desc = {
    uz: document.getElementById('np-desc').value.trim(),
    en: document.getElementById('np-desc-en').value.trim(),
  };
  const privateRepo = document.getElementById('np-private').checked;

  saveAdminEntry(e.currentTarget, appData.projects, {
    name: document.getElementById('np-name').value.trim(),
    category: document.getElementById('np-cat').value,
    metric: document.getElementById('np-metric').value.trim() || 'Active',
    privateRepo,
    repo: privateRepo ? '' : document.getElementById('np-repo').value.trim(),
    siteUrl: document.getElementById('np-site').value.trim(),
    stack: document
      .getElementById('np-stack')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    summary: desc,
    details: {
      uz: document.getElementById('np-details').value.trim() || desc.uz,
      en: document.getElementById('np-details-en').value.trim() || desc.en,
    },
  }, { id: 'p_' + Date.now(), featured: true, status: 'Active', badge: document.getElementById('np-cat').value }, 'Yangi loyiha qo‘shildi!');
}

function deleteProject(id) {
  appData.projects = appData.projects.filter((p) => p.id !== id);
  appData.deletedProjectIds = Array.from(new Set([...(appData.deletedProjectIds || []), id]));
  saveData();
  showToast('Loyiha o‘chirildi');
  renderCurrentPage(true);
}

function handleSaveThought(e) {
  e.preventDefault();
  saveAdminEntry(e.currentTarget, appData.thoughts, {
    tag: document.getElementById('nth-tag').value.trim(),
    text: document.getElementById('nth-text').value.trim(),
  }, { id: 'th_' + Date.now(), date: new Date().toISOString().slice(0, 10) }, 'Fikr qo‘shildi!');
}

function deleteThought(id) {
  appData.thoughts = appData.thoughts.filter((th) => th.id !== id);
  saveData();
  showToast('Fikr o‘chirildi');
  renderCurrentPage(true);
}

function deleteInbox(id) {
  appData.inbox = appData.inbox.filter((m) => m.id !== id);
  saveData();
  showToast('Xabar o‘chirildi');
  renderCurrentPage(true);
}
