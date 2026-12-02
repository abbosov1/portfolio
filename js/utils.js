/* ============================================================================
   Shared Utility Helpers (HTML Escaping, Toast, Liquid Pill, Reveal, Clock)
============================================================================ */

function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const el = document.createElement('div');
  const dotColor = type === 'error' ? 'bg-rose-400' : 'bg-accent';
  el.className = 'liquid-glass px-4 py-2.5 rounded-2xl text-xs font-medium text-white flex items-center gap-2.5 pointer-events-auto reveal-up';
  el.innerHTML = `<span class="w-2 h-2 rounded-full ${dotColor} shrink-0"></span><span>${escapeHTML(msg)}</span>`;
  container.appendChild(el);

  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.3s ease';
    setTimeout(() => el.remove(), 320);
  }, 3000);
}

/**
 * Smoothly glide any Liquid Glass pill lens to the active element.
 */
function glidePillTo(pillEl, targetEl, instant = false) {
  if (!pillEl || !targetEl) return;
  const parent = pillEl.parentElement;
  if (!parent) return;

  const pRect = parent.getBoundingClientRect();
  const tRect = targetEl.getBoundingClientRect();
  if (tRect.width === 0 || tRect.height === 0) return;

  const x = tRect.left - pRect.left;
  const y = tRect.top - pRect.top;

  if (instant) {
    const prevTrans = pillEl.style.transition;
    pillEl.style.transition = 'none';
    pillEl.style.width = `${tRect.width}px`;
    pillEl.style.height = `${tRect.height}px`;
    pillEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    pillEl.style.opacity = '1';
    pillEl.offsetHeight; // force reflow
    pillEl.style.transition = prevTrans;
  } else {
    pillEl.classList.add('is-gliding');
    pillEl.style.width = `${tRect.width}px`;
    pillEl.style.height = `${tRect.height}px`;
    pillEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    pillEl.style.opacity = '1';
    clearTimeout(pillEl._glideTimer);
    pillEl._glideTimer = setTimeout(() => pillEl.classList.remove('is-gliding'), 560);
  }
}

function initSegmentPill(containerId, pillId, activeSelector, instant = false) {
  requestAnimationFrame(() => {
    const container = document.getElementById(containerId);
    const pill = document.getElementById(pillId);
    if (!container || !pill) return;
    const activeBtn = container.querySelector(activeSelector);
    if (activeBtn) glidePillTo(pill, activeBtn, instant);
  });
}

function applyStaggeredReveal() {
  const root = document.getElementById('page-root');
  if (!root) return;
  const blocks = root.querySelectorAll('.stagger-item');
  blocks.forEach((el, idx) => {
    el.classList.remove('reveal-up');
    el.style.animationDelay = `${Math.min(idx * 90, 720)}ms`;
    void el.offsetWidth;
    el.classList.add('reveal-up');
  });
}

function copyText(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Nusxalandi: ' + text);
  } catch (e) {
    // Ignore clipboard fallback errors
  }
  ta.remove();
}

function updateTashkentClock() {
  const el = document.getElementById('tas-clock');
  if (!el) return;
  try {
    const now = new Date();
    el.textContent = now.toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Tashkent',
      hour12: false,
    });
  } catch (e) {
    el.textContent = new Date().toTimeString().slice(0, 8);
  }
}
