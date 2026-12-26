# Astraj Website Redesign Plan (1 month, front end only)

## Goal

Redesign the Astraj website with a modern look while keeping the existing content.
The new design must differ from the three earlier homepages (now in `old-designs/`).

## Design direction

| Item | Decision |
|------|----------|
| Feel | Minimal and product-grade: neutral monochrome, one accent colour, lots of white space |
| Colours | Light `#FAFAFA` / ink `#0A0A0A`, dark `#0A0A0A` / `#F5F5F5`, lime accent `#C8F135` used sparingly |
| Fonts | Geist (text and headings), Geist Mono (small labels) |
| Layout | Very large two-tone headlines, faint grid background, bento cards with 1px borders, outlined wordmark in the footer |
| Navigation | One **Home** link plus About, Programs, Products, Careers, and a Contact button |
| Tech | Plain HTML, one shared CSS file and one JS file, no build step, no Tailwind CDN |

## Site structure

```
index.html       Home
about.html       About Astraj
programs.html    Programs (courses)
products.html    Products
careers.html     Careers (internships, placement, success stories)
contact.html     Contact
assets/css/style.css
assets/js/main.js
old-designs/     Home 1, 2, 3 kept for reference only
```

## Daily plan

Each day ends with one commit and a push to GitHub.

### Week 1: foundation and Home page
| Day | Task |
|-----|------|
| 1 | Archive old designs, folder structure, design system (colours, fonts, buttons), header with single Home link, mobile menu, dark mode, footer, Home hero with stats, starter pages |
| 2 | Home: "Who we are" intro and mission, vision and values preview |
| 3 | Home: programs preview (4 cards) |
| 4 | Home: products preview and "Why choose Astraj" bento grid |
| 5 | Home: success stories and closing call-to-action band |
| 6 | Home: mobile and tablet pass, spacing and type fixes |

### Week 2: About and Programs
| Day | Task |
|-----|------|
| 7 | About: page hero, story, mission, vision, values |
| 8 | About: "Why choose us" (6 features), numbers, call to action |
| 9 | Programs: page hero and level filter (all, beginner, intermediate, advanced) |
| 10 | Programs: detailed program cards (duration, level, tools, outcomes) |
| 11 | Programs: side-by-side comparison table |
| 12 | Programs: enrolment call to action, mobile pass |

### Week 3: Products, Careers, Contact
| Day | Task |
|-----|------|
| 13 | Products: page hero and Business Management Suite showcase |
| 14 | Products: Learning Management Platform showcase and tech stack |
| 15 | Careers: page hero, internship programs, job placement services |
| 16 | Careers: "Train, intern, get placed" step timeline |
| 17 | Careers: success stories carousel |
| 18 | Contact: info cards, form with validation and "interested in" dropdown |

### Week 4: polish and handover
| Day | Task |
|-----|------|
| 19 | Scroll reveal animations and hover states (respecting reduced motion) |
| 20 | Accessibility pass: contrast, keyboard, focus, labels |
| 21 | SEO and performance: meta and social tags, favicon, image and font loading |
| 22 | Cross-browser and device testing, fixes |
| 23 | 404 page, proofreading, consistency check |
| 24 | Buffer for supervisor feedback |
| 25 | Final review, README, handover |

## Items to confirm with Astraj

- Real phone numbers (left off the Contact page until confirmed; old site had `+92 XXX XXXXXXX`)
- Contact form destination: it currently opens the visitor's email app addressed to admissions@, careers@ or info@ by topic. A form service would be needed to send from the page itself
- Social media links (currently `#`)
- Stats (500+ students, 95% placement, 50+ partners, 4.9/5) and testimonial names before going live
- Careers claims before going live: 70% of interns receive full-time offers, paid internships with competitive stipends, interview calls within weeks of graduation
- Logo file, if one exists

## Progress log

- Day 1: done (see commit)
- Day 2: done. Home "Who we are" section with mission, vision and values; animated hero background
- Day 3: done. Home programs showcase (tabs, detail panel, auto-advance); violet Contact button
- Day 4: done. Home products preview (ERP and LMS cards with mini mockups) and "Why choose Astraj" six-item grid
- Day 5: done. Home success stories (quote with switchable people, gentle autoplay) and closing "Start your journey" call to action
- Day 6: done. Home mobile and tablet pass (checked at 390, 768 and 1024px; tablet grids, compact phone rows, spacing above footer)
- Day 7: done. About page hero with facts strip, "Our story" (education, products, careers) and mission, vision and values
- Day 8: done. About "Why choose us" (list with live display panel), counting numbers and split call to action
- Day 9: done. Programs page hero (facts, level meter) and level filter (all, beginner, intermediate, advanced) with four program cards
- Day 10: done. Programs detailed information (sticky program index with scrollspy, spec-sheet detail per program with duration, level, what you learn, tools and outcomes, "Included in every program", View details link on each card). Reworked for a cleaner, more professional layout
- Day 11: done. Programs side-by-side comparison table (duration, level, tools, outcomes, included features), "Show differences only" switch, column highlight on hover, sticky row labels with sideways scroll on phone
- Day 12: done. Programs enrolment call to action (program picker that updates the Enrol button and admissions email; "Ask about this program" links jump here with that program selected) and mobile pass (fixed detail cards and enrol picker overflowing on phone, checked at 390, 768 and 1440px)
- Day 13: done. Products page hero (platforms card, facts strip) and Business Management Suite showcase (module preview with Inventory, Accounting, CRM, Sales and Analytics tabs that play on their own until clicked, features, tech stack, call to action)
- Day 14: done. Products Learning Management Platform showcase (flipped layout, feature preview with Video lessons, Live classes, Assessments and Certificates tabs) and tech stack table (front end, back end and database for both products, column highlight, link to the Web Development program). Products page complete
- Day 15: done. Careers page hero (jump links card, facts strip), internship programs (at a glance board with length, full-time offers and pay, what interns do, apply button) and job placement services (four illustrated cards: direct hiring, resume and portfolio, interview preparation, remote work). Checked at 390, 768 and 1440px in light and dark
- Day 16: done. Careers "Train, intern, get placed" timeline (sticky heading with enrol button, three steps with duration, details and links, line that fills while scrolling, complete state for reduced motion). Checked at 390, 768 and 1440px in light and dark
- Day 17: done. Careers success stories carousel (three stories with outcome and related program, next story peeking in, swipe, previous and next buttons, arrow keys, counter and progress line, no autoplay). Checked at 390, 768, 1024 and 1440px in light and dark. Careers page complete
- Day 18: done. Contact page info cards (address, three inboxes with what each handles, office hours) and message form (name, email, optional phone, "interested in" dropdown with programs, products and careers, message with counter), inline validation, topic preselected from "Ask about" and "Apply" links, and a ready-made email to the right inbox. Checked at 390, 768 and 1440px in light and dark
- Day 19: done. Scroll reveals added across the Home page (section heads, cards in sequence, "Why choose" grid as one block, showcase, stories, call to action) with a hero entrance like the inner pages; press feedback on every button; missing hover states (logo, comparison switch, Contact send button) and keyboard focus for the switch; no sticky hover on touch screens; one reduced-motion safety net for the whole site; content still prints if it has not been revealed yet
- Light theme refresh (requested 2026-12-19): white cards with soft shadows on a cool grey page, darker text, ink-to-grey gradient on the grey half of headlines, stronger lime, black footer on every page and black Home "70%" card. Dark theme unchanged
- Day 20: done. Accessibility pass on all six pages in both themes at 390 and 1440px. Fixed: small grey labels below 4.5:1 contrast (soft grey darkened in light and dark), pale end of the light headline gradient (now at least 3:1), footer column titles skipping heading levels (now h2), missing focus outline on the Home story quote. Checked: every link and button has a name, every form field has a label, no broken ARIA references or duplicate IDs, one h1 per page, skip link first in the tab order, keyboard focus visible everywhere. Open: social links are still placeholders (#)
- Day 21: done. SEO and sharing: favicon (SVG plus PNG for older browsers and phone home screens), sharing tags and a sharing image ready (assets/img/social-card.png), clearer page titles and descriptions under 160 characters, browser bar colour for light and dark, structured organisation details on Home (name, address, email from the site), robots.txt. Performance: no images yet; fonts already load with preconnect and swap, scripts load last. Needs the domain: og:url, og:image (full address of the sharing image), canonical links and a sitemap
- Day 22: done. Cross-browser: plain colour fallbacks before the colour-mix() lines where older browsers would otherwise show nothing (header, filter bar, outlined numbers, tab borders), -webkit- prefix for user-select, and a focus ring on the enrolment radios for browsers without :has(). Devices: all six pages checked at 320, 360, 390, 768, 1024, 1280, 1920 and 2560 wide plus landscape phone, in Chrome and Edge, with touch emulation on phone and tablet sizes. No sideways scrolling, spilling text or header overlap found. Small links (footer, contact emails, "View all", "Details", program card links) now get a taller tap area on touch screens without moving the layout. Not tested: Firefox and Safari (not installed); worth a check on a real iPhone and a Firefox install before launch
- Day 23: done. 404 page (404.html): same header and footer as the rest of the site, a short message, buttons back to Home and Contact, and cards for the four main pages; links start with / so the page works at any missing address, and it is marked noindex. Checked on a local server in both themes at 1440 and 390. The host must be set to serve it for missing pages (many static hosts pick up a root 404.html on their own; Apache needs an ErrorDocument line). Proofreading: read the visible text of every page; no typos, doubled words or mixed spellings found, and durations, levels, stats, emails and hours match across pages. Consistency: header and footer markup is identical on all pages; footer program links now open each program's section on Programs instead of the top of the page; Home mission line now reads "Strengthen and develop", matching About
- Day 24: done (buffer; no supervisor feedback received yet). Phone menu keyboard fixes: Tab after opening the menu now moves through the menu links (they sit before the button in the page), Tab on the last link closes the menu and moves on to the page, Shift+Tab returns to the button, and Escape closes the menu and puts focus back on the button instead of losing it. Programs page was 568px wide on phones because hidden screen-reader labels in the comparison table escaped its scroll box; contained them, and every page is now exactly the screen width at 390. Keyboard test run at phone width on all pages. Full device test rerun: clean
- Day 25: done. Final review: every internal link and #anchor on all seven pages resolves, every contact-form preselect link matches a form option, accessibility audit rerun in both themes at desktop and phone width with no issues beyond the known `#` social links, and no script errors on any page. Handover: README.md explains how to view the site, what each file holds, how the stylesheet is organised, the theme and colour rules, every script feature and the hook it uses, what must be done before going live, and what was tested
- Day 26: done (polish pass, added after the plan). Highlighted words now have one solid lime underline; the browser was breaking it under letters that drop below the line (g, y), so "Gilgit", "side by side" and "our graduates" showed gaps. Headings now use balanced line breaks, so none ends with a single word alone on the last line (older browsers ignore this and wrap as before); "cutting-edge" on Home is kept on one line so it never splits at the hyphen. Removed the old Careers-only underline rule that the new site-wide rule replaces. Reviewed and kept on purpose: the divider under the Contact hero, the dimmed rows in About "Why learn with us". Device test rerun at all nine sizes: clean
