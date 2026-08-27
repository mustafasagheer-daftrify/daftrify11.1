<p align="center">
  <img src="assets/preview.jpg" alt="DAFTRIFY â€” augmented document operations studio" width="100%" />
</p>

<p align="center">
  <img src="public/logo.svg" alt="DAFTRIFY signal-mark logo" width="72" />
</p>

<h1 align="center">DAFTRIFY</h1>

<p align="center"><b>augmented document operations, engineered like a design system.</b><br/>
Messy information. Clear documents. A single-page experience built with React, Framer Motion and Lenis â€” treated as a product, not a template.</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2-61dafb?style=flat-square&logo=react&logoColor=white" alt="React 18.2"/>
  <img src="https://img.shields.io/badge/Vite-5.1-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 5"/>
  <img src="https://img.shields.io/badge/Framer%20Motion-10.18-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion"/>
  <img src="https://img.shields.io/badge/Lenis-smooth%20scroll-00c8ff?style=flat-square" alt="Lenis"/>
  <img src="https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind 3.4"/>
  <img src="https://img.shields.io/badge/AEO-ready-llms.txt%20%2B%20JSON--LD-829bff?style=flat-square" alt="AEO ready"/>
  <img src="https://img.shields.io/badge/A11y-reduced%20motion-22c55e?style=flat-square" alt="Accessibility"/>
</p>

---

## The concept

DAFTRIFY is a document operations studio â€” visa, academic and business workflows. The site doesn't sell a service with stock phrases; it **demonstrates the product**: a cinematic, editorial one-pager that treats document work as serious craft.

Every decision on this page is intentional:

- **"Messy information. Clear documents."** â€” the product promise, stated in six words
- **"Proof of thinking, not fake clients."** â€” the honesty rule: selected work is clearly labeled `CONCEPT`
- **"Less automation theatre. More useful work."** â€” the AI positioning: machine speed, human judgment
- **Zero slop vocabulary** â€” no "unlock", "discover", "seamless", "elevate". A site about clarity must be clear

## Features

| Layer | What's inside |
|---|---|
| **Intro sequence** | First-visit gate (sessionStorage), bloom + ring + emblem + split wordmark, 2.35s cinematic entrance, `aria-hidden`, skipped for reduced-motion users |
| **Scroll engine** | Lenis smooth scroll (`duration: 1.15, anchors: true`) wired to `requestAnimationFrame`, hero parallax via `useScroll` â†’ `useTransform` |
| **Type system** | Word-level mask + blur reveals (`WordReveal`), sequential accent words, custom `[0.22, 1, 0.36, 1]` cubic-bezier, `whileInView` with `once: true` |
| **Micro-interaction** | Magnetic CTAs, custom cursor aura (spring physics), hover-state detection via `closest('a, button, ...')` |
| **Cinematic hero** | Ghost wordmark, depth orbs, film marker (`01 â€“ 07 Â· DOCUMENT FLOW`), scan lines, fog, scroll-blur exit |
| **Brand marquee** | Post-hero strip, scroll-paused on hover, reduced-motion safe |
| **Work system** | Case-study rows with layered concept boards, mouse depth-parallax, ghost numbers, honest `CONCEPT` meta |
| **AEO / SEO** | `llms.txt` + `llms-full.txt`, FAQPage + ProfessionalService + WebSite JSON-LD graph, AI-crawler robots, OG 1200Ã—630 image, `summary_large_image` |

## Design system

| Token | Value | Usage |
|---|---|---|
| **Ink** | `#08090b` / `#0e1014` | Page + surfaces |
| **Paper** | `#f3f1eb` | Primary text + sheets |
| **Signal** | `#829bff` | The one accent â€” CTAs, marks, flow arcs |
| **Muted** | `rgba(243,241,235,.42/.55)` | Body copy, meta labels |
| **Satoshi** | 400/500/700 | Display + UI (`-0.04em` tracking, `clamp()` scale) |
| **Onest** | 300â€“600 | Body copy |
| **Fragment Mono** | 400 | Meta labels, indices, film markers |
| **Instrument Serif** | italic | Editorial accent words |
| **Radii** | 4 / 12 / 20px | Chips, boards, cards |

Numbers are treated as language: every section is indexed (`01 â€“ 07 Â· DOCUMENT FLOW`), the system is `SYSTEM 001`, the work is numbered with ghost numerals.

## Motion engine

The core reveal primitive â€” a line array where any line can carry an accent:

```jsx
// src/WordReveal.jsx
const norm = (line) => {
  if (typeof line === 'string') return [{ text: line, accent: false }];
  return [{ text: line[0], accent: Boolean(line[1]) }];
};

const wordProps = (index) => ({
  initial: { y: '112%', opacity: 0, filter: 'blur(9px)' },
  whileInView: { y: '0%', opacity: 1, filter: 'blur(0px)' },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.65, delay: delay + index * stagger, ease: EASE },
});
```

Usage â€” one call, full editorial reveal:

```jsx
<WordReveal
  lines={[
    'One studio.',
    ['Many document ', 'problems.'],
  ]}
  delay={0.15}
/>
```

The scroll choreography is declarative, not imperative:

```jsx
// src/MotionLayer.jsx
const heroOpacity = useTransform(scrollYProgress, [0, .055, .12], [1, 1, 0]);
const heroScale   = useTransform(scrollYProgress, [0, .12], [1, 1.14]);
const heroBlur    = useTransform(scrollYProgress, [0, .08, .12], ['0px', '0px', '7px']);

const lenis = new Lenis({ duration: 1.15, anchors: true });
const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
```

And every animation respects the user's motion preference:

```jsx
const reduced = useReducedMotion();                       // WordReveal: plain text fallback
<MotionConfig reducedMotion="user"> {/* main.jsx: global gate */}
```

## Architecture

```
daftrify-main/
â”œâ”€â”€ index.html              # Fonts (Satoshi/Onest/Fragment/Serif), preloads, JSON-LD graph
â”œâ”€â”€ public/
â”‚   â”œâ”€â”€ logo.svg            # Signal-mark identity (sheet stack + structure + flow arc)
â”‚   â”œâ”€â”€ favicon.svg         # Same mark, favicon lockup
â”‚   â”œâ”€â”€ og.jpg              # 1200Ã—630 social card
â”‚   â”œâ”€â”€ llms.txt            # Answer-engine summary (AEO)
â”‚   â”œâ”€â”€ llms-full.txt       # Full machine-readable reference
â”‚   â”œâ”€â”€ robots.txt          # 8 AI crawlers explicitly allowed
â”‚   â””â”€â”€ sitemap.xml
â”œâ”€â”€ assets/                 # README previews (kept out of the deploy bundle)
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ main.jsx            # MotionConfig reducedMotion="user" + theme gate
â”‚   â”œâ”€â”€ App.jsx             # Single component tree â€” 07 sections, 01 footer
â”‚   â”œâ”€â”€ site.js             # Single source of truth: contact, form, easing curve
â”‚   â”œâ”€â”€ WordReveal.jsx      # Word-level mask/blur reveal primitive
â”‚   â”œâ”€â”€ MotionLayer.jsx     # Intro gate, Lenis, cursor aura, scroll progress
â”‚   â”œâ”€â”€ PremiumExperience.jsx  # Cinematic hero + film marker + scroll exit
â”‚   â”œâ”€â”€ Founder.jsx         # Grayscaleâ†’color portrait, touch-device fallback
â”‚   â”œâ”€â”€ LeadForm.jsx        # No-upload intake, aria-live status
â”‚   â”œâ”€â”€ Privacy.jsx         # Honest data note (no invented claims)
â”‚   â””â”€â”€ *.css               # Seven focused sheets: base, motion, work, founder, form, privacy, a11y
```

The entire page is **one component tree, one content source** â€” no router, no state libraries, no bloat. Everything above the fold is static HTML by the time React hydrates; everything moving is GPU-composited (`transform`/`opacity`/`filter` only).

<details>
<summary><b>Full-page render (1440px)</b></summary>

<img src="assets/full-preview.jpg" alt="DAFTRIFY full-page render" width="100%" />

</details>

## Stack

| Tool | Role |
|---|---|
| React 18 + Vite 5 | Shell, instant dev, 13s production builds |
| Framer Motion 10 | Choreography, springs, scroll transforms, `reducedMotion` |
| Lenis 1.3 | Butter-smooth anchor-aware scrolling |
| Tailwind 3.4 | Utility layer â€” **custom CSS does the real design work** |
| lucide-react | Crisp 1.5px-stroke icons |

Production bundle: **CSS 54.4 kB (gzip 12.1) Â· JS 327.7 kB (gzip 103.1)** â€” under 0.2s on a 4G connection.

## Getting started

```bash
npm install        # dependencies
npm run dev        # local dev server
npm run build      # production build â†’ dist/
npm run preview    # serve the production build
```

No environment variables, no API keys. `LeadForm` posts to FormSubmit (see `src/site.js`).

## AEO â€” built for answer engines

The site is not just readable by humans:

- `/llms.txt` + `/llms-full.txt` â€” the machine-readable summary LLMs and AI search tools consume
- **FAQPage** structured data with the five real questions
- **ProfessionalService** entity (founder, location, services, price range)
- **robots.txt** grants explicit access to GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, Bytespider, CCBot
- Honest content â€” no invented results, which is exactly what answer engines penalize and readers respect

## Build story

Shipped in five audited phases, each one a clean commit:

```
ac43659  Brand identity: unique signal-mark logo, intro emblem, nav + favicon lockup
be39ebc  Phase 5: AEO + final polish â€” llms, JSON-LD graph, OG image, AI robots, preloads
faa97d1  Phase 1â€“4 audit fixes â€” restored base styles, hover scoping, touch rules
0d5c3db  Phase 4: work rebuilt as editorial case-study rows, founder portrait
b220691  Audit pass â€” reduced-motion gate, a11y, dead CSS removal
2f3b0e2  Phase 3: motion layer â€” Lenis, word reveals, magnetic buttons, intro gate
c2a4e19  Phase 2 audit â€” contrast, numbering, weight sync, a11y
9edc847  Phase 2: typography system
c5a5d06  Phase 1: foundation
```

Every phase ended with a verification pass: headless-browser DOM assertions (15/15 sections), console-error capture, and asset HTTP checks â€” before any commit landed.

## Deploy

One-click Vercel â€” static output, zero server config:

```bash
npm run build   # dist/ is deploy-ready
```

## License

Private project â€” all content, code and design Â© DAFTRIFY. Built with a conviction that document work deserves better software, and better software deserves better taste.