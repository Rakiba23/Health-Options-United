# Health-Options-United
Health Options United Website

Static redesign of healthoptionsunited.org. Plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Files

| File | What it is |
|---|---|
| `index.html` | Homepage (replaces `/home-704738`) |
| `privacy.html` | Privacy Policy, including the California notice. Text is word for word from the live page. |
| `terms.html` | Terms & Conditions. Text is word for word from the live page. |
| `contact.html` | Contact Us |
| `accessibility.html` | Accessibility Statement. Text is word for word from the live page. |
| `assets/css/site.css` | The design system and all styles |
| `assets/js/site.js` | Menu, scroll-spy, FAQ accordion, marquee pause, reading progress, live office-hours status |
| `assets/img/` | Logo crops from the original artwork, favicon, carrier logos, and a replaceable hero people illustration |

To preview, serve the folder: `python -m http.server 8765`, then open http://127.0.0.1:8765.

## GitHub Pages

The `.github/workflows/pages.yml` workflow deploys this static site whenever `main` is updated. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. A project site will be available at `https://OWNER.github.io/health-options-united/`.

## Integrations kept as they are (don't change these IDs)

- **Consultation survey:** `<iframe id="mLT99RzR4zJM2e0s0R0w" src="https://link.miglio.ai/widget/survey/mLT99RzR4zJM2e0s0R0w">` plus `https://link.miglio.ai/js/form_embed.js` (homepage and Contact page, `#quote`).
- **Chat widget:** LeadConnector `loader.js`, `data-widget-id="6ae8b332d8e76540fe59f7a5"` (all pages), with a locally styled “Hey There!” launcher.
- **Contact map:** lazy-loaded, interactive Google Maps embed for the North Port office address, with a separate directions link.
- **Walkthrough video:** the self-hosted `quote-walkthrough-with-music.mp4` from the GoHighLevel CDN. It's now in "How it works" and plays only when the visitor presses play; it was autoplaying above the hero.
- **Phone:** `tel:+17717720210`. **Email:** `mailto:support@healthoptionsunited.org`.
- The original section anchors are unchanged (`#section-consultation-hero`, `#section-carrier-network`, `#section-why-choose-us`, `#section-consultation-pathway`, `#section-insurance-qa`), so existing deep links and ads still land in the right place.

## Moving it into GoHighLevel

The live site is built in GoHighLevel. Either:
1. **Host it as is** (any static host), pointing the domain or the GHL pages at it; or
2. **Paste each page** into a GHL page as a full-width custom HTML/code element. Upload `assets/` to the GHL media library and update the paths. Links between pages use `privacy.html` and similar; change them to `/privacy`, `/terms`, `/contact`, `/accessibility` and `/` if the GHL page slugs are kept.

The Google Analytics, Google Ads and Meta Pixel tracking that the Privacy Policy mentions was **not** in the page source. It's probably added through GHL's site-level tracking settings. Make sure it's still loading on the new pages.

## Design system in brief

- **Colour (sampled from the logo artwork):** navy `#002c52`, teal `#008985`, leaf green `#8cc342`, with dark and light tints for backgrounds and accessible text. The homepage hero uses a navy-to-teal gradient and green accents.
- **Type:** Manrope (headings), DM Sans (body), Sora (strong accent emphasis), and IBM Plex Mono (labels, dates, and numbers).
- **Composition:** editorial typography, a high-contrast consultation opening, a carrier-name ribbon, numbered advisor-led sections, and varied paper/sea-glass color fields. The heartbeat motif remains a restrained brand detail.
- **Quote forms:** the LeadConnector survey stays mounted inside an accessible modal on the homepage and Contact page so closing and reopening it preserves the current page's form session. Its internal steps are cross-origin; replace the visible `N` in “Step 1 of N” with the verified survey step count when known.
- **Hero people artwork:** `assets/img/hero-people-placeholder.svg` is original local vector placeholder artwork designed to be swapped for an approved AI-generated family image.
- **Motion** turns off when the visitor's system is set to reduce motion. The carrier logo strip has a pause button.
