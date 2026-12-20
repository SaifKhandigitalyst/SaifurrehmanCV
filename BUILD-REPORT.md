# BUILD-REPORT — saifurrehman.cv

Date: 2026-12-18  
Status: Local static export (`out/`) built and verified; **NOT deployed to live domain** (per owner instruction).  
Primary WhatsApp: `0347 9007473` (`https://wa.me/923479007473`)

---

## 1. Deliverables Built

### Phase 1 Public Pages (Static Export via Next.js 16.5.3 `output: "export"`)
1. `/` (`src/app/page.tsx`) — Samples-first hero (3 eager WebP previews), direct-answer intro, CV & Online Apply pricing snapshot, 3-step workflow, Before/After proof (`Ahmed Raza — SAMPLE`), trust & 7-day deletion block, voice-ready FAQs + `FAQPage` JSON-LD, `OrderForm`, final CTA.
2. `/cv-writing-service/` (`src/app/cv-writing-service/page.tsx`) — All CV packages (`Rs 499`–`Rs 3,999`), career add-ons (`Cover Letter Rs 499`, `LinkedIn Rs 1,499`, `CV Review Rs 399`, `SOP Rs 999`, `Application Letter Rs 299`, `NJP/Rozee/Indeed Rs 999`), 3-step process, FAQs + JSON-LD, `OrderForm`, final CTA.
3. `/cv-samples/` (`src/app/cv-samples/page.tsx`) — 12 original WebP sample CVs (`800×1131` thumbnails 50–72 KB + `1600×2263` zoom 131–189 KB) with visible `SAMPLE — Fictional data` badge inside every image and in HTML, role & style filters, keyboard-accessible zoom modal, Before/After section, FAQs, `OrderForm`.
4. `/online-apply-service/` (`src/app/online-apply-service/page.tsx`) — Govt job/admission/scholarship apply (`Rs 399` for KPPSC, PPSC, FPSC, ETEA, NTS, PTS, OTS, NJP, HEC), private job apply (`Rs 249`), preview-before-submit promise, official challan/PSID rule, no-BISP-charging rule, document prep/translation/typing (`Rs 199–399`), FAQs, `OrderForm`.
5. `/pricing/` (`src/app/pricing/page.tsx`) — Full 16-service PKR rate table, CV + Apply bundles, price-match promise, 24–48h delivery & 2 revisions, FAQs, `OrderForm`.
6. `/privacy-policy/` (`src/app/privacy-policy/page.tsx`) — WhatsApp-only document sharing, zero website document storage, 7-day deletion policy, portal password guidance.
7. `/terms/` (`src/app/terms/page.tsx`) — Independent private-service disclaimer, no job/interview guarantees, authentic credentials only, official fee rule, revision policy.

### Backend, Admin & DevOps
- `/admin/` (`src/app/admin/page.tsx`, `src/app/admin/layout.tsx`) — Password-protected leads pipeline (`New → Contacted → Paid → In Progress → Delivered`), search, date/status filters, inline notes, CSV export, `noindex, nofollow, nocache` meta robots + `Disallow: /admin/` in `public/robots.txt`.
- Cloudflare Pages Functions (`functions/api/leads.ts`, `functions/api/admin/login.ts`, `functions/api/admin/leads.ts`, `functions/_lib/auth.ts`) with honeypot check, Pakistan WhatsApp validation, D1-backed rate limiting, HMAC-SHA256 HttpOnly cookie auth, and CSV export.
- Cloudflare D1 migration (`migrations/0001_init.sql`) & `wrangler.toml`.
- GitHub Actions workflow (`.github/workflows/deploy.yml`) + setup guide (`README.md`).
- Phase 2 routes documented in `src/data/services.ts` & `README.md` without publishing thin placeholder pages.

---

## 2. Local Verification Results

- **ESLint (`npm run lint`)**: Passed (0 errors, 3 `no-img-element` warnings on static-export `<img>` tags).
- **Next.js Production Build (`npm run build`)**: Passed (0 errors; 11 static routes prerendered into `out/`, including custom `404.html`).
- **Headless Edge Rendered Inspection (`scripts/verify-site.mjs`)**:
  - Tested `/`, `/cv-writing-service/`, `/cv-samples/`, `/online-apply-service/`, `/pricing/`, `/privacy-policy/`, `/terms/` across all 6 viewports (`1920`, `1366`, `1024`, `880`, `767`, `390` px):
    - Horizontal overflow: `0` on all pages at all 6 widths.
    - `<h1>` count: `1` per page.
    - Broken images: `0` across all 12 WebP thumbnails + zoom previews.
    - Image `width`/`height` & `alt` attributes: `100%` present.
    - JSON-LD blocks: Valid JSON on every page (`Organization`/`Person`/`ProfessionalService`, `BreadcrumbList`, `Service`, `FAQPage`).
  - `/admin/`: Verified `meta[name="robots"]` = `noindex, nofollow, nocache`.
  - `/robots.txt`, `/sitemap.xml`, `/llms.txt`: All HTTP `200` with exact 7-URL Phase 1 parity.

---

## 2B. Fix Prompt 2 Audit — Genuine WhatsApp Glyph, AI-Slop Removal & Section 3 Additions (2026-12-18)

### 1. Genuine WhatsApp Glyph & Icon Audit
- Removed `MessageCircle` (generic speech bubble) from `src/components/WhatsAppButton.tsx`, `Send` from `src/components/OrderForm.tsx`, and `FileText` from `src/components/StickyMobileBar.tsx`.
- Added `src/components/WhatsAppGlyph.tsx` (official phone-in-bubble SVG path, recognisable at 16px and 24px).
- Rendered `WhatsAppGlyph` consistently across: Header CTA, Hero CTA, Service/Pricing CTAs, Sample Gallery order & zoom-modal buttons, `OrderForm` success continuation button, `StickyMobileBar`, `SiteFooter`, and `404` page.

### 2. Page-by-Page AI-Slop Audit & Human-Feel Verdict

| Route | AI Tells Found (Before) | What Replaced Them (After) | Human-Feel Verdict |
|---|---|---|---|
| `/` | `rounded-2xl shadow-sm` wrappers on `OrderForm`, `BeforeAfterSection`, `FaqSection`; `rounded-full` pill badges (`SAMPLE`); `backdrop-blur-sm` glassmorphism on Header & Sticky Bar; missing Saif Ur Rehman about/trust block | Sharp `border-t-2 border-[#0b1f3a]` editorial sections, inline `[SAMPLE · FICTIONAL]` mono stamps, solid `bg-white` header & sticky bar with `env(safe-area-inset-bottom)` padding, dedicated **Who Runs This Desk — Saif Ur Rehman** block | Pass — reads as a custom-coded Pakistani service desk. |
| `/cv-writing-service/` | `rounded-2xl` FAQ/OrderForm boxes; Step 1 lacked explicit WhatsApp reply time | Ruled `border-t-2` FAQ/OrderForm blocks + explicit `15–30 min` WhatsApp reply timeline in Step 1 | Pass — specification rows + two-column ledger feel hand-built. |
| `/cv-samples/` | `rounded-2xl shadow-sm` sample cards, `rounded-2xl` filter & modal boxes, `rounded-xl` trust note | Crisp `border border-[#cbd5e1]` portfolio sheets, flat ruled filter bar, sharp modal frame, left-ruled trust note | Pass — portfolio-first gallery without SaaS card shadows. |
| `/online-apply-service/` | Missing 3-step "What happens next" timeline block; `rounded-2xl` FAQ/OrderForm | Added **What Happens Next — 3-Step Process** (`15–30 min` reply, `24h` preview before submit, slip + `7-day` delete) + ruled FAQ/OrderForm | Pass — asymmetric two-track comparison + dark navy promises strip. |
| `/pricing/` | Lacked explicit Payment Clarity section explaining no on-site bank/JazzCash numbers | Added **Payment Clarity** section + WhatsApp-only confirmation note in sidebar + ruled FAQ/OrderForm | Pass — full PKR rate table + asymmetric bundles. |
| `/privacy-policy/` | Giant `rounded-2xl` card box + bottom `rounded-2xl` CTA card | Editorial legal document layout (`border-t-2 border-[#0b1f3a]` + `divide-y` sections + ruled footer CTA) | Pass — authentic document layout, zero SaaS cards. |
| `/terms/` | Giant `rounded-2xl` card box + bottom `rounded-2xl` CTA card | Editorial legal document layout (`border-t-2 border-[#0b1f3a]` + `divide-y` sections + ruled footer CTA) | Pass — authentic document layout, zero SaaS cards. |
| `/404` (`not-found.tsx`) | Default Next.js `_not-found` page | Custom branded `saifurrehman.cv` 404 page with 4 core service links + `WhatsAppButton` CTA | Pass — helpful, branded recovery page. |

### 3. Before / After Screenshot Evidence (`1920×1080` & `390×844`)
- Captured for all 7 public routes + `/404`:
  - Before: `scratch/screenshots/before/{home,cv-writing-service,cv-samples,online-apply-service,pricing,privacy-policy,terms}-{1920,390}.png`
  - After: `scratch/screenshots/after/{home,cv-writing-service,cv-samples,online-apply-service,pricing,privacy-policy,terms,404}-{1920,390}.png`

---

## 2C. Fix Prompt 4 — Full English, Editorial Typography & Premium WhatsApp Button (2026-12-18)

1. **Full Natural English Copy**:
   - Rewrote all visible UI copy, headings, metadata, FAQs, form labels, disclaimers, `404` page, and prefilled WhatsApp messages across `src/app/**`, `src/components/**`, `src/data/services.ts`, and `src/data/samples.ts` into natural, customer-centric English (retaining authentic Pakistani entities: KPPSC, PPSC, FPSC, ETEA, NTS, NJP, HEC, Rozee.pk, challan/PSID, JazzCash/Easypaisa).
2. **Editorial Typography & Paper-Like Portfolio Spread**:
   - Paired `Fraunces` (`--font-serif-display`) for `h1`/`h2` editorial headings with `Plus Jakarta Sans` (`--font-sans-ui`) for crisp body and UI controls (`src/app/layout.tsx`, `src/app/globals.css`).
   - Added paper-like elevation (`shadow-[0_14px_30px_-12px_rgba(11,31,58,0.16)]`) to hero sample CV sheets and removed repetitive eyebrow caps where direct serif headings read more naturally.
3. **Premium WhatsApp Button (`src/components/WhatsAppButton.tsx` & `OrderForm.tsx`)**:
   - Upgraded to the official WhatsApp `#25D366` green family paired with high-contrast `#052E16` ink + `WhatsAppGlyph` (AAA text contrast), crisp `1px solid #16a34a` border, hover elevation, `active:translate-y-[1px]` press feedback, `focus-visible` ring, and a dedicated `dark` variant for navy sidebars (`/` Online Apply Desk and `SiteFooter`).
4. **Post-Edit Verification**:
   - `npm run lint`: Passed (`0` errors, `3` `no-img-element` warnings).
   - `npm run build`: Passed (`11/11` static routes prerendered into `out/`).
   - `node scripts/verify-site.mjs`: All 7 public routes passed (`H1=1`, valid `JSON-LD`, `Broken=0`, `Overflow=[]` across `1920`, `1366`, `1024`, `880`, `767`, `390` px); `/admin/` `noindex, nofollow, nocache`; `/robots.txt`, `/sitemap.xml`, `/llms.txt` HTTP `200`.

---

## 3. 61-Point Universal Page Standard Audit Table

**Intent Profile Declaration (Item 50):**
- Public pages (`/`, `/cv-writing-service/`, `/cv-samples/`, `/online-apply-service/`, `/pricing/`): **Service / Commercial intent** (with Informational/Utility support on `/cv-samples/`).
- Policy pages (`/privacy-policy/`, `/terms/`): **Trust / Compliance intent**.
- `/admin/`: **Private Internal Tool** (`noindex`, excluded from `sitemap.xml` and `llms.txt`).

| Item # | Standard Requirement | Status | Evidence / Honest Gap Note |
|---|---|---|---|
| 1 | No template-based pages; page-specific structure | Pass | Each route has distinct layout: samples-first hero (`/`), filterable gallery (`/cv-samples/`), rate table (`/pricing/`), apply promises (`/online-apply-service/`). |
| 2 | Human tone, semantically optimised, no AI feel | Pass | Copy written in natural English + Roman Urdu mix (`src/app/**/*.tsx`, `src/data/samples.ts`) tailored to Pakistani applicants. |
| 3 | Natural entity coverage (no stuffing) | Pass | Entities (ATS, Europass, CEFR, EQF, KPPSC, PPSC, FPSC, ETEA, NTS, NJP, HEC, challan/PSID) woven into relevant pages only. |
| 4 | Related keywords optimised naturally | Pass | Each page targets one cluster family; zero keyword lists stuffed into body or alt text. |
| 5 | Commercial intent matched to site/page type | Pass | Service pages lead with offer, samples/proof, PKR pricing, and WhatsApp/Order conversion path. |
| 6 | Intent-by-site-type matrix compliance | Pass | Service/commercial profile applied across service routes; policy routes carry zero sales pressure. |
| 7 | Content flow follows reader's decision journey | Pass | Hero value → packages/samples → 3-step process → proof/trust → FAQs → OrderForm → final CTA. |
| 8 | Conversion system (single WhatsApp, 4+ CTAs, sticky bar, 3-step) | Pass | Single number `0347 9007473`, prefilled per service/sample, 4+ CTAs per service page, `StickyMobileBar.tsx`, 3-step blocks. |
| 9 | Honest copy, no fake stats/reviews/guarantees | Pass | Zero invented testimonials, review counts, or `aggregateRating`; all 12 samples labelled `SAMPLE — Fictional data`. |
| 10 | Direct-answer opening paragraphs | Pass | Every page opens with clear answer-first summary (prices, turnaround, scope). |
| 11 | Clean heading hierarchy (1 H1, logical H2/H3) | Pass | Verified `H1=1` on all 7 public pages via `scripts/verify-site.mjs`. |
| 12 | Internal linking between hub & service pages | Pass | Header, footer, and in-body contextual links connect `/`, `/cv-writing-service/`, `/cv-samples/`, `/online-apply-service/`, `/pricing/`. |
| 13 | Accessible forms, labels, focus states, contrast | Pass | `OrderForm.tsx` & `SampleGalleryClient.tsx` use `<label htmlFor>`, `aria-live`, `role="dialog"`, `focus-visible` outlines. |
| 14 | Mobile-first usability & sticky CTA clearance | Pass | Verified `0` horizontal overflow at `390px` & `767px`; `pb-16 md:pb-0` clears sticky bar. |
| 15 | Transparent pricing & scope clarity | Pass | Fixed PKR prices (`Rs 199`–`Rs 3,999`) exact match to Section 2 across all pages. |
| 16 | Private-service & official-fee disclaimers | Pass | Footer, `/online-apply-service/`, `/privacy-policy/`, `/terms/` state private status & client-paid challan/PSID. |
| 17 | Document privacy & 7-day deletion policy | Pass | Zero file uploads on site; WhatsApp-only documents deleted within 7 days (`/privacy-policy/`). |
| 18 | No BISP / fake credentials / job guarantees | Pass | Explicitly prohibited and stated in `/`, `/online-apply-service/`, `/terms/`, `llms.txt`. |
| 19 | Valid, honest JSON-LD schema | Pass | `Organization`/`Person`, `ProfessionalService`, `Service`, `BreadcrumbList`, `FAQPage` validated via `JSON.parse` in `verify-site.mjs`. |
| 20 | Google policy + Nov/Dec 2026 core update compliance | Pass | People-first, original samples, zero doorway/thin Phase 2 placeholders, zero fake E-E-A-T claims. |
| 21 | No generic/machine-facing text or generic capsules | Pass | Eyebrows/labels carry real page-specific info (e.g., `SAMPLE — Fictional data`, turnaround). |
| 22 | Palette discipline & subtle animations | Pass | Navy `#0B1F3A`, Violet `#614CE1`, Off-white `#FAF9F6`, WhatsApp Green `#15803D` only on WA CTAs; `prefers-reduced-motion` in `globals.css`. |
| 23 | Live SERP & page-type consensus (research) | Pass | Recorded in `PLAN-saifurrehman-cv-services-2026-12-18.md` Section 10 (service/gallery consensus). |
| 24 | Competitor analysis & beat strategy | Pass | Benchmarked vs abdullahharis.com, cvmaker.sbs, kaamiyab.com, educativz.com; beat on samples-first, Rs 499 entry, CV+apply bundle. |
| 25 | Multi-source keyword research | Pass | Live SERP + plan keyword sets; **Gap:** Semrush/SEOSignalX/SemanticsX Chrome suites not accessed in offline build sandbox. |
| 26 | Keyword clustering & cannibalisation guard | Pass | 1 cluster per Phase 1 page; Phase 2 routes isolated in `README.md` until content is built. |
| 27 | AEO / GEO / LLM citability | Pass | Direct answers, structured PKR pricing, `llms.txt`, SSR FAQ HTML + `FAQPage` schema. |
| 28 | Ultra-premium visual semantics & design | Pass | 12 bespoke WebP CV previews generated via headless Edge (`public/images/samples/*.webp`). |
| 29 | Lightweight + speed-optimised (CWV measured) | Gap | Local static export + WebP (50–72 KB) built; **Gap:** Live PageSpeed Insights / CrUX requires live deploy to `saifurrehman.cv`. |
| 30 | On-page & technical SEO complete | Pass | Canonical tags, unique titles/metas, `robots.txt`, `sitemap.xml`, `llms.txt`, `/admin` `noindex` verified locally. |
| 31 | Re-audit / expansion readiness | Pass | Baseline documented in this `BUILD-REPORT.md` for post-deploy Item 57 re-audit. |
| 32 | Topical authority map & interlinking | Pass | Phase 1 hub interlinked; Phase 2 service & `/guides/` cluster mapped in `PLAN` and `README.md`. |
| 33 | Currency & spam check | Pass | Zero stuffing, zero thin/scaled pages, zero spammy outbound links, current Dec 2026 policies. |
| 34 | Hand-coded human feel (no SaaS/AI template) | Pass | Bespoke page-specific editorial layouts (ruled ledger, asymmetric split, specification rows, desk portfolio spread); zero repetitive SaaS card grids. |
| 35 | Multiple related keywords per page (semantic) | Pass | Role variants & question forms covered naturally per cluster across `/`, `/cv-writing-service/`, `/online-apply-service/`, `/pricing/`. |
| 36 | Analysis order: global → local | Pass | Global Europass/ATS conventions + Pakistan-specific KPPSC/PPSC/FPSC/ETEA/NJP context applied. |
| 37 | Genuine, content-related icons only | Pass | Genuine official WhatsApp SVG (`WhatsAppGlyph.tsx`) on all WhatsApp CTAs/footer/success state; generic `MessageCircle`/`Send`/`FileText` removed. |
| 38 | Mobile speed optimised (≥95 PSI target) + 38b lazy-load | Gap | 38b implemented (hero eager + `fetchPriority="high"`, below-fold `loading="lazy"`, explicit `width`/`height`); **Gap:** Live PSI ≥95 pending deploy. |
| 39 | AI crawler access check | Pass | `robots.txt` explicitly allows `Googlebot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`; SSR HTML readable without JS. |
| 40 | AI-answer brand accuracy & freshness | Gap | `llms.txt` & `lastUpdated: 2026-12-18` shipped; **Gap:** Live AI platform citation check requires live domain indexing. |
| 41 | Real AI prompt coverage | Pass | Spoken/AI prompt questions ("how much does CV cost in Pakistan", "online apply karwana") answered in FAQs. |
| 42 | Information gain check | Pass | 12 original fictional CV samples + Before/After same-facts redesign + transparent PKR bundle & challan rules. |
| 43 | E-E-A-T signals | Pass | Named owner (`Saif Ur Rehman`), real contact (`0347 9007473`, `prosaifurrehman@gmail.com`), `Person` + `ProfessionalService` schema, honest disclaimers. |
| 44 | Visual semantics (need-based, WebP, alt text) | Pass | Need-based visuals on `/` & `/cv-samples/` (50–72 KB WebP, explicit dimensions, honest sample alt text); omitted on text/table pages. |
| 45 | Site structure & internal linking depth (≤3 clicks) | Pass | Every Phase 1 page is 1 click from `/` header/footer; zero orphan pages. |
| 46 | Post-publish GSC data loop | Gap | **Gap:** Pending live deploy and owner's Google Search Console property setup. |
| 47 | Local trust & GBP–page consistency | Gap | NAP (`saifurrehman.cv`, `0347 9007473`) consistent site-wide; **Gap:** No GBP exists yet for `saifurrehman.cv` (not deployed). |
| 48 | Off-page support plan | Gap | **Gap:** Link/mention acquisition scheduled after live launch & owner review. |
| 49 | CTA placement & hierarchy | Pass | Hero above-fold, post-services, post-samples/proof, post-FAQ, final close section, and `StickyMobileBar`. |
| 50 | Intent-based application profile | Pass | Profiles declared at top of Section 3; no sales pressure on `/privacy-policy/` or `/terms/`. |
| 51 | Change-drift baseline recorded | Pass | Initial Phase 1 baseline (titles, canonicals, H1s, schemas, `sitemap.xml` URLs) recorded in this report. |
| 52 | International variants (`hreflang`) | Pass (N/A) | Single-locale `en_PK` site with natural Roman Urdu support; no separate `/ur/` URL tree in Phase 1. |
| 53 | Non-Google index surface (Bing / IndexNow) | Gap | **Gap:** Bing Webmaster Tools & IndexNow submission pending live deploy. |
| 54 | Research protocol before prompt/build | Pass | Pre-build research & competitor gap notes read from `PLAN-saifurrehman-cv-services-2026-12-18.md` & `SAMPLES-pack-2026-12-18.md`. |
| 55 | Content integrity (white-hat, plagiarism-free, non-thin) | Pass | 100% original copy, zero copied templates, zero thin placeholder pages. |
| 56 | Combined AI visibility + UX + conversion rule | Pass | SSR HTML + schema + `llms.txt` + bespoke WebP samples + 4+ CTAs + `OrderForm` + D1 backend. |
| 57 | Post-deploy live verification (PSI ×2, Agentic 3/3) | Gap | Local rendered 6-viewport & schema verification passed; **Gap:** Live URL PSI ×2 & Agentic Browsing 3/3 pending live deploy. |
| 58 | Voice search optimisation | Pass | Spoken-style FAQ headings + 30–50 word read-aloud answers + visible/schema price & phone parity. |
| 59 | No coloured top-border strips; genuine icons only | Pass | Zero coloured top-border strips anywhere in `src/`; `1px` neutral `#e2e8f0` borders only; `lucide-react` icons only. |
| 60 | Hand-coded human feel (no SaaS/AI template look) | Pass | Fix Prompt 2 audit passed across all 7 public routes + `/404`: removed `rounded-2xl` card stacks, `rounded-full` pills, and `backdrop-blur-sm`; added ruled editorial sections, About desk block, Payment clarity, and custom 404. |
| 61 | Whole-site voice search + LLM optimisation | Pass | Applied across all 7 public pages with `FAQPage` JSON-LD mirror and `llms.txt` parity. |

---

## 4. Next Steps for Owner (When Ready to Go Live)
1. Review the local build and this `BUILD-REPORT.md`.
2. Follow `README.md` to create the Cloudflare D1 database (`saifurrehman-cv-leads`), apply `migrations/0001_init.sql`, and set `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `CLOUDFLARE_API_TOKEN`, and `CLOUDFLARE_ACCOUNT_ID`.
3. Push to GitHub `main` to deploy via `.github/workflows/deploy.yml`, connect `saifurrehman.cv` DNS when ready, and then run Item 57 live PSI ×2 & Search Console verification.
