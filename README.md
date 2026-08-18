# epoxlab.com

The holding-company site for **Epoxlab, LLC** — the entity behind HardLaunch,
Skedwave, ScreenShow, and BetterSearch.

Its main job, beyond looking like something, is to be the business website on the
Stripe account: a payment reviewer opens this domain and has to find what is sold,
who buys it, how it is billed, how to contact a human, and the legal pages. All of
that is here.

## Stack

Next.js 16 (App Router, Turbopack) · Tailwind v4 · TypeScript. Fully static —
every route prerenders, there is no database and no API.

```bash
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Where things live

| Path | What |
| --- | --- |
| `src/lib/company.ts` | **Single source of truth.** Company details, addresses, emails, and the product list. Edit here, not in the pages. |
| `src/app/page.tsx` | Home: hero, thesis, portfolio, principles, closing |
| `src/app/about`, `src/app/contact` | Company pages |
| `src/app/legal/*` | Terms, privacy, refunds |
| `src/components/logo.tsx` | The mark and lockup |
| `public/brand/` | Logo SVGs and the exported PNG set |
| `src/app/opengraph-image.tsx` | Generated 1200×630 share card |

## Before this goes live

1. **Fill in the registered address** in `src/lib/company.ts`. It renders as
   `[Registered address]` in the footer, on `/contact`, and in all three legal
   pages until you do.
2. **Set up the four mailboxes** on the domain: `hello@`, `support@`, `privacy@`,
   `legal@`. Every one of them is printed on the site.
3. **Write the two missing products.** `viralme` and `friday` in `company.ts` are
   marked `draft: true` and are hidden from the site. Give each a tagline,
   description, and category, then flip the flag.
4. **Have counsel read the legal pages.** They are a working baseline written
   against how the products actually bill, not legal advice. The governing-law
   section takes whatever state you put in the address.
5. **Confirm the refund policy matches every product.** The "no refund once the
   generation engine has been called" rule mirrors HardLaunch. Check it against
   ScreenShow and BetterSearch, which sell differently.

## Brand assets

Everything lives in `public/brand/`. The mark is one path with an evenodd fill,
so it stays a single colour everywhere.

| File | Use |
| --- | --- |
| `epoxlab-icon-{1024,512,256}.png` | Mark, paper on transparent. For dark backgrounds. |
| `epoxlab-icon-{1024,512,256}-black.png` | Mark, ink on transparent. For light backgrounds. |
| `epoxlab-tile-dark-*.png` | App icon, rounded dark tile. 1024 down to 32. |
| `epoxlab-tile-light-*.png` | Same on paper. |
| `epoxlab-tile-volt-*.png` | Same on the accent. |
| `epoxlab-logo-light-{400,200}.png` | Full lockup, paper on transparent. |
| `epoxlab-logo-dark-{400,200}.png` | Full lockup, ink on transparent. |
| `epoxlab-mark*.svg` | Vector source. Scale these for anything printed. |

Use the SVG for print, embroidery, and anything above 1024px. The lockup PNGs are
rendered with the site's own Geist, so they match the header exactly.

## Design notes

Cool graphite base, cool paper text, one high voltage lime accent used as a
hairline or a glow and never as a fill. Display type is Bricolage Grotesque, UI is
DM Sans, labels are DM Mono in caps.

**Deliberately shares nothing with HardLaunch.** That brand runs Geist, Geist Mono
and Instrument Serif on a cream `#faf7f0` ground with a terracotta `#cc785c`
primary. Epoxlab is a different company in the same portfolio and has to read that
way, so the type system and the neutrals are cool where HardLaunch is warm. Do not
reintroduce Geist, Instrument Serif, or any warm neutral here.

The mark is two identical tiles overlapped with their shared area knocked out, so
the seam where they bonded is the only thing you see. Epoxy is two parts that are
useless alone and permanent together. It is one closed path in a single colour,
which is what lets it survive a 16px favicon, an embroidery needle and a deboss
die without being redrawn. `<Mark variant="stack">` merges the tiles into one
solid form instead, if a context ever needs the simpler silhouette.

Deploy: push to a Vercel project pointed at this repo, then attach `epoxlab.com`.
