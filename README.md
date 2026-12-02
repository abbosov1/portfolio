# abbosov.dev — Developer Portfolio Platform

Personal developer portfolio, engineering blog, and admin dashboard for **Muhammadjon Abbosov** (`@abbosov1`), styled with iOS-inspired Liquid Glass surfaces, gliding lens navigation, 3 switchable color themes, and UZ/EN localization.

## Project Structure

```text
Portfolio/
├── index.html                 # Main application shell & SVG Liquid Glass filter
├── css/
│   ├── theme.css              # Color themes (Lime, Ember, Aurora), base layout & grid
│   ├── glass.css              # Liquid Glass surfaces, buttons, cards, sidebar & gliding pill
│   └── animations.css         # Ambient orbs, staggered page reveals & chart animations
└── js/
    ├── tailwind-config.js     # Tailwind CSS font & dark-mode config
    ├── config.js              # Environment config, storage key & route definitions
    ├── i18n.js                # UZ / EN translations
    ├── data.js                # Portfolio seed data (16 repos, blog, tools, thoughts, inbox) & localStorage
    ├── state.js               # Global UI & route state
    ├── utils.js               # Helpers (escapeHTML, toast, gliding pill engine, clock, clipboard)
    ├── charts.js              # SVG charts (spline, segmented gauge, bar, donut, heatmap)
    ├── router.js              # Client-side SPA router
    ├── main.js                # Theme switcher & DOMContentLoaded bootstrap
    ├── components/
    │   ├── nav.js             # Desktop sidebar & mobile bottom dock
    │   ├── cards.js           # Project & blog card components
    │   └── modals.js          # Case study / blog reader modal & ⌘K Command Palette
    └── pages/
        ├── home.js            # Home bento dashboard
        ├── projects.js        # Filterable GitHub repository showcase
        ├── blog.js            # Articles & lifehacks
        ├── tools.js           # Daily engineering stack
        ├── thoughts.js        # Engineering micro-notes
        ├── contact.js         # Contact channels & inbox form
        └── admin.js           # Admin auth, analytics & full CRUD dashboard
```

## Running Locally

Open `index.html` directly in your browser or serve with any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
