# MaC Foundation Website

Official website for **Make A Change (MaC) Foundation** — "Empowering Change Through Every Step."

Plain HTML/CSS/JS, no build step, no dependencies. Works directly on GitHub Pages.
(Fonts — Instrument Serif and Hanken Grotesk — load from Google Fonts, with system fallbacks.)

## Pages
- `index.html` — Home (hero, philosophy, five pillars, our work, skills, call to action)
- `about.html` — About / how we work
- `programs.html` — The five pillars (each has an anchor, e.g. `programs.html#education`)
- `get-involved.html` — Photograph-led hero, four ways to take part, benefits + volunteer registration
- `contact.html` — Email + social links
- `donate.html` — Donation info, QR placeholder, and bank details

## Launching on GitHub Pages
1. Create a new repository on GitHub (e.g. `mac-foundation-website`).
2. Upload all files in this folder, keeping the `assets/` folder structure intact.
3. Go to the repo's **Settings → Pages**.
4. Under "Build and deployment", set **Source: Deploy from a branch**, branch: `main`, folder: `/ (root)`.
5. Save. GitHub will give you a live URL within a minute or two.

## Editing content
- Text lives directly in each `.html` file. The header and footer are repeated in every page; if you change a nav label or contact detail, change it in all six files.
- Colours, fonts, spacing and section rhythm live in `assets/style.css` (see the `:root` tokens at the top).
- Behaviour (menu, pillar and skill accordions, scroll reveals) lives in `assets/script.js`.
- The logo is `assets/logo.jpg` (large, used on the About page and the hero). `assets/logo-sm.jpg` is a 128px copy used for the small header/footer mark and the favicon. To change the logo, replace both files and keep their names.
- The registration form link appears on `index.html`, `get-involved.html` and `contact.html`. Social links are in the `contact.html` cards and the footer of every page. Social icons are inline SVG (no icon font or external library).

## Adding project photographs (Home → Our work)
The five frames in the "Our work" section are tasteful placeholders — no photographs were supplied with the project.
To use a real photo, open `index.html`, find a `<div class="ph ph-a" …>` block and replace everything inside it with:

```html
<img src="assets/your-photo.jpg" alt="Describe the photo" loading="lazy">
```

Add `width`/`height` attributes if you can. The frame crops it automatically and keeps the reveal animation.
Remove the `role="img" aria-label="…"` attributes from the `.ph` div once it contains a real `<img>`.

## Donate page
Open `donate.html`, replace the placeholder `.qr-box` with an `<img>` of your QR code (a comment shows the exact tag),
and fill in the bank detail rows (account name, number, IFSC, UPI ID), which currently show "—".

## Scroll animation
Add `class="rv"` to anything that should fade up as it scrolls into view, or `data-split` to a heading to reveal it word by word.
Put `data-stagger` on a list or grid and its `.rv` children appear one after another.
The hidden starting state only applies when JavaScript is running and the visitor has not asked for reduced motion, and it is switched off automatically if `script.js` fails to load, so content is never stuck invisible.

## Accessibility and motion
Visible keyboard focus, a skip link, accessible accordions (arrow keys, Home/End) and a focus-trapped mobile menu are built in.
All scroll animation is switched off for visitors who set "reduce motion" in their operating system.

## Cinematic intro (loading screen)
- Markup is the `<div class="ldr">` right after `<body>` on every page; styles are the "Cinematic intro" block at the end of `assets/style.css`; logic is the "cinematic intro" block in `assets/script.js`.
- It shows once per browser session (`sessionStorage` key `mac-intro`), so moving between pages never repeats it. Close the tab to see it again, or clear that key while testing.
- It waits for the page's `load` event, web fonts and every non-lazy image — nothing is timed to look like progress. A 0.9 s minimum lets the intro play once instead of flashing; an 8 s cap guarantees it can never get stuck. The 3.5 s safety net in each page's `<head>` removes it if `script.js` fails to load.
- It never appears with JavaScript off or when the visitor prefers reduced motion. While it is up, the page behind is `inert` and scrolling is locked.

## Get Involved page
- The hero photograph is `assets/hands-*.webp` (1100 / 1672 px) with a JPEG fallback. They are grayscale re-encodes of the original image with the grain intact. Swap the photo by replacing those files and keeping the names.
- The pinned 3D hero is plain CSS driven by four custom properties (`--gp --ge --gt --gi`) that `script.js` sets from scroll position — no animation library. Motion is only enabled when `html.js` is present and reduced motion is not requested; phones get a shorter runway and no tilt.
- The four "ways to take part" are the `.gi-way` rows in `get-involved.html`. Each row's whole area is one link (a stretched link) — do not put a `transform` on the `h3`, or the clickable area shrinks to the title.
