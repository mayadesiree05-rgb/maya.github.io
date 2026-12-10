# SPEC: Maya's personal website

Status: specification only. The site is not built yet.

## 1. Purpose and audience

A personal portfolio site for Maya, aimed at friends, family and the general public. The tone is friendly and personal, not corporate. The main goal is to show projects; a short About page introduces Maya. The site is in English.

## 2. Content

All pages share a header (site name "Maya", navigation: Home, About, Projects, theme toggle) and a footer (copyright line only).

### index.html (start page)
- Name "Maya" and a one-line tagline (placeholder).
- A short intro paragraph (2-3 sentences, placeholder).
- Links to About and Projects.
- A "Featured projects" strip showing 2-3 of the project cards.

### about.html
- A short bio (placeholder text, 2-3 paragraphs).
- A short list of interests (placeholder).
- No photo and no contact details.

### projects.html
- 3-6 placeholder project cards. Each card has: title, one-line description, tags (e.g. "web", "design", "writing"), and an optional link.
- A row of tag filter buttons above the cards, plus "All".

## 3. What must NOT be on the site

Hard rules:
- No personal contact details: no email address, phone number, home address or exact location.
- No contact form and no `mailto:` or `tel:` links.
- No photos of Maya or of any other person.

Defaults chosen for this spec (not requested explicitly, easy to change):
- No analytics or trackers.
- No third-party scripts, fonts or CDNs; system fonts only.
- Exception: the guestbook on `index.html` (`js/guestbook.js`) sends requests to Supabase (the database). No Supabase script is loaded; it uses plain `fetch`, and only the public publishable key is in the code.

## 4. Design

Warm and editorial.

- **Typography:** serif headings using a system stack (Georgia, "Times New Roman", serif); body text in a readable system serif or sans stack. Comfortable line height (about 1.6) and a narrow reading column (about 65 characters).
- **Palette (light):** cream background, deep brown or charcoal text, one terracotta-style accent for links, buttons and active filters.
- **Palette (dark):** warm dark brown background, soft cream text, the same accent slightly lightened. Both themes stay warm, never cold grey or blue.
- **Layout:** generous white space; project cards in a responsive grid (1 column on phones, 2-3 on wider screens); works down to 320px wide with no horizontal scrolling.
- **Accessibility:** semantic HTML (`header`, `nav`, `main`, `footer`), text contrast of at least 4.5:1 in both themes, visible keyboard focus states, buttons for interactive controls, `lang="en"`, descriptive page titles.

## 5. Technical approach

Plain HTML, CSS and JavaScript in this folder. No build step, no frameworks, no package manager. Hosted on GitHub Pages, with `index.html` as the start page.

### Files
```
index.html
about.html
projects.html
css/style.css
js/theme.js
js/projects.js
```

### Rules
- Use relative paths for all links, stylesheets, scripts and images (for example `css/style.css`, `about.html`), never absolute paths or full URLs to this site.
- One shared stylesheet. Theme colours are CSS custom properties, switched by a `data-theme` attribute on `<html>`.

### js/theme.js (light/dark toggle)
- Default follows `prefers-color-scheme`.
- The toggle button switches theme and saves the choice in `localStorage`.
- All `localStorage` access is wrapped in try/catch, and the site works if storage is unavailable.
- Loaded in `<head>` (or with an inline snippet) so the saved theme applies before first paint and the page does not flash.
- The button has an accessible label and `aria-pressed` state.

### js/projects.js (project filter)
- Cards carry a `data-tags` attribute, for example `data-tags="web design"`.
- Filter buttons carry `data-filter`. Clicking one hides cards that do not match; "All" shows everything.
- Progressive enhancement: without JavaScript every card is visible and the filter buttons are hidden or inert.
- Only loaded on `projects.html`.

## 6. Placeholder content and editing

- Replace the placeholder tagline, intro and bio directly in the HTML files.
- Add, remove or edit project cards in `projects.html`; keep each card's `data-tags` in sync with the filter buttons.
- Featured projects on `index.html` are a copy of 2-3 cards; update them when the projects change.

## 7. Acceptance checklist (for the later build)

- [ ] All three pages load from the repo root, and `index.html` is the start page.
- [ ] Every link, stylesheet, script and image path is relative.
- [ ] Navigation works between all pages and marks the current page.
- [ ] Theme toggle works, follows the system setting at first, and remembers the choice after reload.
- [ ] Project filter shows and hides cards correctly; with JavaScript disabled all cards show.
- [ ] Layout is usable at 320px, tablet and desktop widths with no horizontal scroll.
- [ ] Contrast and keyboard focus checks pass in both themes.
- [ ] No email, phone, address, location, photos, contact form, analytics or third-party requests anywhere.

## 8. Out of scope

Building the site in this step, contact details, photos, a blog, a CMS, analytics, a custom domain, and any framework or build tooling.
