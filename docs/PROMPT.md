# Build the Spaceline Architects website

You are the senior designer and developer on a paid, real-world website that will run on the client's domain. Deadline: 1 January 2027. I am still learning, so keep the stack simple and explain decisions in plain language.

Do not stop at a homepage mockup. The job is every page, a working enquiry form, SEO and a tested production build.

## 0. Before writing code
1. Inspect the whole repository: `client-assets/` (logos, fonts, letterhead, business card) and `_reference/casa/` if present.
2. Study the design reference: the source in `_reference/casa/` and/or screenshots there. Live: https://casainteriors-in.vercel.app/ (open it in the browser and view desktop and mobile). If you cannot see it, tell me. Do not guess its design.
3. Reply with a short plan: what you observed in the reference, sitemap, folder structure, components, phases. Wait for my approval. After that, build phase by phase and report after each.

`_reference/` is read-only. Borrow its quality of layout, spacing and motion. Never copy its name, copy, colours, fonts or images. Spaceline must look like an architecture studio, not a recoloured Casa.

## 1. Facts (use exactly; invent nothing)
- Business: Spaceline Architects. Established 2020. Pune, Maharashtra, India.
- Founder: Ar. Pranay Ghule, Founder & Principal Architect.
- Bio, verbatim: "Pranay Ghule is the Founder and Principal Architect of Spaceline Architects, established in 2020. Driven by a passion for design and innovation, he envisions creating spaces that seamlessly blend aesthetics, functionality, and comfort. His approach focuses on delivering thoughtful architectural and interior design solutions that transform ideas into meaningful spaces."
- Primary phone and WhatsApp: +91 95528 95005 (`tel:+919552895005`, `https://wa.me/919552895005`)
- Second phone: +91 95525 15005 (`tel:+919552515005`)
- Email: spacelinearchitects05@gmail.com
- Address: Office No. 17 & 18, Ganraj Skydale, Sr. No. 4, Near Delhi Public School, Mohammadwadi, NIBM, Pune 411060
- Services: Architecture, Interiors, Enterprise (false ceiling products and other materials)

Never invent projects, clients, awards, testimonials, statistics, years of experience, product names, specifications, prices, social links or opening hours. Do not print www.spaceline.com anywhere; the domain is not confirmed.

Keep all of this in one file, `content/site.ts`.

## 2. Brand
The look is black and tan, matching the printed card. No navy or blue anywhere, even though the PDF files render navy.
- Black `#2B2B29` (from the logo: text, headings, logo, buttons, footer)
- Tan `#DCC29C` (from the printed card: accent and section backgrounds, hairlines)
- Light beige `#E9DED5` (soft section backgrounds)
- White `#FFFFFF` (main background)

Define these once as CSS variables. Tints and opacities are fine. No other hues, no bright yellow, no gradients. Never use tan text on white (too faint); tan text is fine on black.

- Logo: use only the files in `client-assets/logo/`. Never retype, redraw, stretch or crop it (the supplied favicon is the only square mark). Charcoal (black) logo on white, beige or tan; white or beige logo on black. Keep it large enough that "ARCHITECTS" stays readable (at least 56px tall in the header). If a vector version can be cleanly extracted from the PDFs, use it as SVG.
- Font: Lato only, from `client-assets/fonts/`, converted to WOFF2 and self-hosted with `next/font/local`. Use 300, 400, 700.
- Signature details from the stationery, used sparingly:
  - `spaceline-blueprint-linework.png` as a faint (5 to 10% opacity) architectural background in one or two sections.
  - A thin black rule frame with one deliberate gap where content breaks through, as on the business card.

## 3. Design direction
Premium, calm, architectural, editorial. Large photographs, generous whitespace, a strict grid, sharp corners, hairline rules, big light-weight headlines, small tracked uppercase labels. Motion is limited to subtle fades/reveals and image hover, and respects `prefers-reduced-motion`.

Avoid: rounded card grids, gradients, glassmorphism, emoji, icon rows, fake counters, carousels that auto-play, anything that looks like a template.

## 4. Stack
- Next.js (App Router) + TypeScript + Tailwind, statically exported (`output: 'export'`), so every page ships as real HTML.
- Hosting: Cloudflare Pages. Form handled by a Pages Function in `/functions`.
- Static export has no built-in image optimisation: add a small `sharp` build script producing responsive AVIF/WebP, and use one `<Picture>` component everywhere.
- No CMS, no database, no UI kit, no heavy animation library.

## 5. Pages
Shared: sticky header (logo, six links, enquiry button, accessible mobile menu), footer (logo, links, both phones, email, address), floating WhatsApp button that never covers content or form buttons.

**`/` Home**
Hero with a full-bleed image placeholder, H1 "Designing Spaces. Shaping Experiences.", supporting line "Thoughtful architecture and interior design solutions that bring together aesthetics, functionality and comfort.", buttons "Explore Our Work" and "Contact Us". Then: studio introduction, Architecture / Interiors / Enterprise previews, selected work, founder introduction, closing enquiry section.

**`/architecture`** Intro hero, overview, editorial project grid, enquiry CTA.

**`/interiors`** Intro hero, overview, large asymmetric image compositions, project details, enquiry CTA.

**`/enterprise`** This is Spaceline Enterprises, which has its own logo lockup. Use `client-assets/logo/spaceline-enterprises-logo.*` if present; otherwise write "Spaceline Enterprises" as a plain Lato heading and do not imitate the logo. Catalogue page, no cart or checkout. Intro, categories ("False Ceiling" and "Other Materials" only), product entries with image, name, description and specifications, and an "Enquire" button that opens the contact form with the service preselected.

**`/about`** Studio introduction (only the facts above), founder profile and verbatim bio, design philosophy, four values: aesthetics, functionality, comfort, innovation.

**`/contact`** Form, both phones, WhatsApp with a prefilled message, email link, address, Google Maps area (a "Get directions" link searching the address until the client confirms the pin; no API key).

Also `/privacy` and a custom 404.

## 6. Images and content that have not arrived yet
- **No stock photos, AI images or any other pictures.** Every image slot is an empty placeholder. Do not download or hotlink anything.
- Build one `<ImageSlot>` component: a flat beige or tan block at the final aspect ratio, a thin frame, and a small label such as "Project image" or "Founder portrait". It accepts an image path later and then renders the optimised photo, with no layout change.
- Design every layout, including the hero, so it still looks deliberate with empty slots. Keep hero text on a solid colour until a photo exists, and check text contrast both ways.
- Projects and products live in `content/projects.ts` and `content/products.ts`. Replacing one must need only an image file and a data edit.
- Never show "Lorem ipsum" or "TBD", and never invent names. Use neutral captions ("Residential project", "Details on request").
- The home section is headed "Selected Projects".

## 7. Enquiry form
Fields: name, email, phone, service (Architecture / Interiors / Enterprise / Other), message, consent line linking to `/privacy`.

- Validate on the client and again in the Pages Function (types, lengths, Indian and international phone formats).
- Spam protection: Cloudflare Turnstile verified server-side, plus a honeypot field.
- Send the email with Resend to spacelinearchitects05@gmail.com, reply-to set to the visitor, from an address on the verified domain.
- Escape all user input. Accept POST only.
- Show success only after the server confirms delivery to the email provider. On failure, keep what the visitor typed and offer WhatsApp and phone.
- Secrets only in environment variables. Provide `.env.example`.

## 8. Meta Pixel and Conversions API
- IDs and tokens come from environment variables; with none set, the site works and loads no tracking.
- Load the Pixel only after the visitor accepts a small consent banner.
- Events: PageView (including client-side navigation), Contact (WhatsApp and phone clicks), Lead (successful form only).
- Send Lead from the Pages Function through the Conversions API with the same `event_id` as the browser event, so they deduplicate. Only for consenting visitors, with email and phone SHA-256 hashed.
- A tracking failure must never block an enquiry.

## 9. SEO
- Clean URLs: `/architecture`, `/interiors`, `/enterprise`, `/about`, `/contact`.
- Unique title and meta description per page, written naturally around Pune (for example "Architects in Pune | Spaceline Architects", "Interior Design in Pune | Spaceline Architects").
- One H1 per page, logical H2/H3, semantic HTML, descriptive alt text and filenames, internal links between related pages.
- Canonicals, Open Graph and Twitter tags, a 1200x630 share image.
- `sitemap.xml`, `robots.txt`, JSON-LD (`ProfessionalService` with address and phone, `Person` for the founder, `BreadcrumbList`). No ratings or reviews.
- The domain comes from one variable, `SITE_URL`. Preview deployments are `noindex`; production is not.
- The 404 page returns a real 404 status.

## 10. Quality and security
- Responsive at 360, 390, 768, 1024, 1366 and 1920px, with no horizontal scroll.
- Targets on mobile Lighthouse: Performance 90+, Accessibility 95+, SEO 100, LCP under 2.5s, CLS under 0.1.
- Keyboard accessible, visible focus, sufficient contrast, labelled inputs.
- Security headers in `_headers` (CSP that allows only Turnstile and Meta, `nosniff`, referrer policy).

## 11. Phases
1. Plan (section 0), then design system: tokens, type, header, footer, buttons.
2. Home page complete on desktop and mobile. Stop for my review.
3. The other pages.
4. Form function, tracking.
5. SEO, images, performance.
6. Test and deploy.

## 12. Definition of done
Run the production build and test the form locally with `wrangler pages dev`. Check and report pass/fail for: build and type errors, console errors, every link and button, broken images, form success and failure, `tel:`, `mailto:` and WhatsApp links, 404 status, sitemap, robots, structured data, mobile layouts. Report honestly; mark anything you could not test as untested.

Finally, write `README.md` in simple steps: run locally, replace a project or product, set environment variables, deploy to Cloudflare Pages, connect the .in domain, verify Resend, submit the sitemap to Google Search Console.
