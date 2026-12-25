# Astraj website

The front end of the Astraj website: six pages and a 404 page in plain HTML, one stylesheet and one script. There is no build step, framework or package to install.

The redesign was done over one month, one task per day. The day-by-day plan, the progress log and the list of things still to confirm with Astraj are in [REDESIGN_PLAN.md](REDESIGN_PLAN.md).

## Viewing the site

Open `index.html` in a browser. Every page works this way except `404.html`, whose links start with `/` and only work from a web server.

To test it the way it will run live, serve the folder with any static web server and open a made-up address such as `/old-page`.

## Files

```
index.html              Home
about.html              About
programs.html           Programs: level filter, program details, comparison table, enrolment
products.html           Products: Business Management Suite, Learning Management Platform, tech stack
careers.html            Careers: internships, job placement, career path, success stories
contact.html            Contact: details and message form
404.html                Page not found
robots.txt              Allows all crawlers; add the sitemap line once the domain is known
assets/css/style.css    All styles
assets/js/main.js       All behaviour
assets/img/             Favicon (SVG and PNG), phone home-screen icon, sharing image (1200 x 630)
old-designs/            The three homepages from before the redesign, kept for reference only
REDESIGN_PLAN.md        Plan, progress log, items to confirm
```

Every page has the same header and footer. A change to either has to be made on all seven pages. In `404.html` the links start with `/` (for example `/about.html`), so keep that when copying.

## Styles (assets/css/style.css)

The file is long (about 8,300 lines) but organised top to bottom:

1. Colour tokens for light and dark themes, fonts, radius, container width (top of file)
2. Shared pieces: header, buttons, cards, footer, sections
3. One block per page and day, each starting with a heading comment such as `Day 11: Programs page, side-by-side comparison table`
4. Site-wide passes near the end: motion and hover (Day 19), the light theme refresh, accessibility (Day 20), cross-browser fallbacks (Day 22), touch tap areas (Day 22), the 404 page (Day 23)

Later blocks override earlier ones. To find the rule that wins for an element, search for its class name from the bottom of the file up.

**Themes.** Colours are set as custom properties on `[data-theme="light"]` and `[data-theme="dark"]`. The light theme's final values are in the block headed "Light theme refresh", not at the top. A small script in each page's `<head>` picks the saved theme, or the visitor's system setting, before the page draws, so there is no flash of the wrong theme.

**Colour rules.** The design is neutral grey with two accents, each with one job:

- Lime (`--accent`) for static emphasis: label dots, underlines, highlighted words
- Violet (`--violet`, `--violet-text`, `--violet-line`, `--violet-soft`) for anything interactive: buttons, active tabs, focus rings, hover borders

Avoid solid colour blocks. In the light theme the footer and the 70% card on Home are black on purpose: they reuse the dark tokens.

**Older browsers.** Where `color-mix()` is used, a plain colour line comes right before it as a fallback. Keep that pattern for new uses.

## Behaviour (assets/js/main.js)

Plain JavaScript, no libraries. Each feature starts with a comment naming it and looks for its own `data-` attribute, so a feature does nothing on pages that don't have it.

| Feature | Hook | Page |
|---|---|---|
| Theme toggle, mobile menu, header border, footer year | ids `themeToggle`, `menuToggle`, `navLinks` | All |
| Scroll reveals | `data-reveal`, `data-reveal-group` | All |
| Programs showcase tabs | `data-showcase` | Home |
| Success stories (Home) | `data-stories` | Home |
| Mission, vision, values on scroll | `data-mvv` | About |
| Reasons panel and counting numbers | `data-reasons`, `data-numbers`, `data-count` | About |
| Level filter | `data-filter`, `data-level` | Programs |
| Details index and scroll tracking | `data-details` | Programs |
| Comparison table | `data-compare` | Programs |
| Enrolment picker | `data-enrol`, `data-enrol-pick` | Programs |
| Suite module preview | `data-suite` | Products |
| Tech stack column highlight | `data-stack` | Products |
| Career path timeline | `data-path` | Careers |
| Success stories carousel | `data-carousel` | Careers |
| Contact form | `data-contact` | Contact |

Motion follows the visitor's "reduce motion" setting: animations, autoplay and counting are switched off or shortened.

**Links that preselect things.** `programs.html#beginner` opens the level filter on that level. `contact.html?program=web-development` (or `?product=` or `?career=`) preselects the topic in the contact form. The values must match the form's option values.

**Contact form.** The site has no back end. Sending the form opens the visitor's email app with the message filled in, addressed by topic to admissions@, careers@ or info@astraj.com. Sending from the page itself would need a form service or a small server.

## Before going live

These need the live domain or decisions from Astraj:

- **Domain:** add `og:url`, `og:image` (full address of `assets/img/social-card.png`) and a canonical link to each page; add the sitemap line to `robots.txt`. A comment in each page's `<head>` marks the spot.
- **404 page:** set the host to serve `404.html` for missing addresses. Many static hosts do this on their own when the file is at the root; Apache needs an `ErrorDocument 404 /404.html` line.
- **Social links:** the four footer icons point to `#` until the real profile addresses are known.
- **Content to confirm:** the stats, testimonial names, Careers claims, phone number and logo listed under "Items to confirm" in [REDESIGN_PLAN.md](REDESIGN_PLAN.md).
- **Browsers:** tested in Chrome and Edge. Check on a real iPhone (Safari) and in Firefox before launch.

## What was tested

- All pages at 320, 360, 390, 768, 1024, 1280, 1920 and 2560 px wide plus a landscape phone, in Chrome and Edge, with touch emulation at phone and tablet sizes: no sideways scrolling, no text spilling out of boxes, tap targets at least 24 px on touch screens
- Contrast, accessible names, form labels, heading order and ARIA references in both themes at desktop and phone width
- Keyboard use at desktop and phone width, including the mobile menu
- Every internal link and `#anchor` on every page points to something that exists
- No script errors on any page
