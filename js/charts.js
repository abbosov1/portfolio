/* ============================================================================
   SVG Chart Generators (Spline, Segmented Gauge, Bar, Donut, Heatmap)
============================================================================ */

function renderDualSplineSVG() {
  return `
    <svg viewBox="0 0 320 96" class="w-full h-24 overflow-visible">
      <defs>
        <linearGradient id="splineAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.34" />
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="M 0 74 C 40 62, 62 78, 102 52 C 142 26, 174 44, 214 28 C 254 12, 286 24, 320 10 L 320 96 L 0 96 Z" fill="url(#splineAreaGrad)" />
      <path d="M 0 74 C 40 62, 62 78, 102 52 C 142 26, 174 44, 214 28 C 254 12, 286 24, 320 10" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" />
      <path d="M 0 82 C 44 76, 80 68, 122 64 C 168 60, 206 50, 250 42 C 282 36, 304 34, 320 28" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" stroke-dasharray="4 4" stroke-linecap="round" />
      <circle cx="214" cy="28" r="4" fill="var(--accent)" />
      <circle cx="320" cy="10" r="4.5" fill="var(--accent)" />
    </svg>
  `;
}

function renderSegmentedGauge(percent, label) {
  const totalSegments = 20;
  const activeSegments = Math.round((percent / 100) * totalSegments);
  let segs = '';

  for (let i = 0; i < totalSegments; i++) {
    const angle = -180 + i * (180 / (totalSegments - 1));
    const rad = (angle * Math.PI) / 180;
    const x1 = 60 + 40 * Math.cos(rad);
    const y1 = 58 + 40 * Math.sin(rad);
    const x2 = 60 + 49 * Math.cos(rad);
    const y2 = 58 + 49 * Math.sin(rad);
    const color = i < activeSegments ? 'var(--accent)' : 'rgba(255,255,255,0.12)';
    segs += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="3.5" stroke-linecap="round" />`;
  }

  return `
    <div class="flex flex-col items-center justify-center">
      <svg viewBox="0 0 120 68" class="w-36 h-20">
        ${segs}
        <text x="60" y="50" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${percent}%</text>
        <text x="60" y="62" text-anchor="middle" fill="#a1a1aa" font-size="6.5" font-family="JetBrains Mono, monospace">${label}</text>
      </svg>
    </div>
  `;
}

function renderBarChart() {
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const vals = [48, 64, 56, 82, 74, 95];

  return `
    <div class="flex items-end justify-between gap-2.5 h-32 pt-4">
      ${months
        .map(
          (m, idx) => `
        <div class="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
          <div class="w-full max-w-[28px] rounded-t-lg bar-animate" style="height:${vals[idx]}%; animation-delay:${idx * 70}ms; background: ${idx === 5 ? 'linear-gradient(180deg, var(--accent), var(--accent-2))' : 'rgba(255,255,255,0.14)'};"></div>
          <span class="font-mono text-[10px] text-zinc-500">${m}</span>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function renderDonutSVG() {
  return `
    <div class="flex items-center gap-5">
      <svg viewBox="0 0 100 100" class="w-24 h-24 shrink-0 -rotate-90">
        <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--accent)" stroke-width="10" stroke-dasharray="105 240" stroke-linecap="round" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="#38bdf8" stroke-width="10" stroke-dasharray="62 240" stroke-dashoffset="-112" stroke-linecap="round" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="#a855f7" stroke-width="10" stroke-dasharray="45 240" stroke-dashoffset="-180" stroke-linecap="round" />
      </svg>
      <div class="space-y-2 text-xs font-mono">
        <div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-accent"></span><span class="text-zinc-300">Python / FastAPI (44%)</span></div>
        <div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-sky-400"></span><span class="text-zinc-300">Next.js / TS (28%)</span></div>
        <div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-purple-400"></span><span class="text-zinc-300">AI/ML &amp; Bots (28%)</span></div>
      </div>
    </div>
  `;
}

function renderHeatmap() {
  const opacities = ['0.06', '0.22', '0.45', '0.72', '1'];
  let cells = '';

  for (let i = 0; i < 84; i++) {
    const lvl = (i * 17 + 7) % 5;
    cells += `<div class="w-3 h-3 rounded-[3px]" style="background: rgba(var(--accent-rgb), ${opacities[lvl]});"></div>`;
  }

  return `<div class="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-1">${cells}</div>`;
}
