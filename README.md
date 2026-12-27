# Spaceline Architects Website

Static, fast, accessible website for **Spaceline Architects** (Pune, Maharashtra, India), built with Next.js (App Router, `output: 'export'`), TypeScript, and Tailwind CSS.

The website is **100% static with no backend server required**. Submitting the `/contact` enquiry form validates inputs in the browser and opens **WhatsApp** (`+91 95528 95005`) with the visitor's message prefilled.

---

## 1. Run Locally

Requires **Node.js 20+** and **npm**.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To check types and generate the production static export in `out/`:

```bash
npm run typecheck
npm run build
```

*(Development uses `.next-dev/` while production builds use `.next/` and `out/`, so both can run side by side without conflicting.)*

---

## 2. Replace a Project or Product (Add Real Photos)

1. **Drop your original photo** (JPG, PNG, or WebP) into `source-images/`:
   - Projects: `source-images/projects/my-project.jpg`
   - Products: `source-images/products/my-product.jpg`
2. **Run the optimiser script:**
   ```bash
   npm run images
   ```
   This uses `sharp` to generate responsive **AVIF** and **WebP** sets inside `public/images/` (it also runs automatically before every `npm run build`).
3. **Update the data file:**
   - Architecture/Interiors projects: `content/projects.ts`
   - Enterprises products: `content/products.ts`
   - Client reviews: `content/reviews.ts`
   - Studio facts (name, phones, email, address, founder bio, hero, process stages): `content/site.ts`

---

## 3. Environment Variables (Optional Until Live Domain)

See `.env.example`:

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Confirmed live domain, e.g. `https://spacelinearchitects.in` (no trailing slash). Used for `sitemap.xml`, `robots.txt`, and JSON-LD. |
| `NEXT_PUBLIC_SITE_URL` | Same domain value exposed at build time for `metadataBase`, canonicals, and Open Graph tags. |
| `NEXT_PUBLIC_IS_PREVIEW` | Optional `"true"` to mark preview deployments `noindex`. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional. Leave blank to disable all tracking and hide the consent banner. |

---

## 4. Deploy to Netlify (Ready Out of the Box)

### Option A — Connect GitHub
1. Push this repo to GitHub.
2. In Netlify → **Add new site → Import an existing project**.
3. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
4. Add `SITE_URL` and `NEXT_PUBLIC_SITE_URL` under **Site configuration → Environment variables** once your final domain is confirmed, then trigger a redeploy.

### Option B — Drag & Drop Preview
1. Run `npm run build`.
2. Drag the generated `out/` folder into [app.netlify.com/drop](https://app.netlify.com/drop).

*(The same `out/` folder also deploys identically on Cloudflare Pages, Vercel static, or any static host.)*

---

## 5. Submit Sitemap to Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console) and add your live domain.
2. Verify ownership with the DNS `TXT` record your host provides.
3. Open **Sitemaps**, enter `sitemap.xml`, and click **Submit**.
