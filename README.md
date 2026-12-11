# epoxlab.com

The studio site for **Epoxlab, LLC**. We make software for companies (clients
like MIXSOON and Gangnam Medical Concierge) and built HardLaunch, Skedwave, ScreenShow,
BetterSearch, EscapeCouch, YummySEO, YummyOrange, RecordPOV and Goyo AI.

Products that are not out yet stay listed with `status: "Coming soon"` or
`"In development"` in `company.ts`, which puts a status chip on their card. Flip it
to `"Live"` the day each one ships. `descriptionLong` names the products by hand, so
update it too when one is added or launches.

Copy rule: plain words, short sentences, no jargon. If a ten year old would not
get it, rewrite it.

Client screenshots live in `public/work/` and are listed in `CLIENTS` in
`src/lib/company.ts`. Real client data must never be readable in them: blur and
scramble names, emails and photos before capturing, or use the app's own sample
data. A listed screenshot only renders once its file exists. Link each client's
own website, never the software we built for them.

Epoxlab is the **builder** of these products, not their owner. Some are operated by
other entities: Skedwave, for one, names `Transpify Co. Ltd` as its legal operator
in its own repo. Keep the copy on this site in the building voice and do not write
anything that claims ownership of a product.

Its other job, beyond looking like something, is to be the business website on the
Stripe account: a payment reviewer opens this domain and has to find what is built
and sold, who uses it, how it is billed, how to contact a human, and the legal
pages. All of that is here.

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
| `src/app/page.tsx` | Home: hero, what we do, work, disclaimer, principles, closing |
| `public/work/` | Client screenshots, private details blurred |
| `src/app/about`, `src/app/contact` | Company pages |
| `src/app/legal/*` | Terms, privacy, refunds |
| `src/components/logo.tsx` | The mark and lockup |
| `public/brand/` | Logo SVGs and the exported PNG set |
| `src/app/opengraph-image.tsx` | Generated 1200×630 share card |
| `src/components/structured-data.tsx` | JSON-LD: Organization, WebSite, product ItemList |
| `src/app/llms.txt/route.ts` | Plain-text brief for answer engines |
| `src/app/robots.ts` | Crawl rules, AI crawlers named explicitly |

## Before this goes live

1. **Set up `hello@epoxlab.com`.** It is the only address on the site, and it
   carries support, billing, privacy requests, legal notices and press. It is also
   the `email` in the JSON-LD and in `/llms.txt`.
2. **Write the two missing products.** `viralme` and `friday` in `company.ts` are
   marked `draft: true` and are hidden from the site. Give each a tagline,
   description, and category, then flip the flag.
3. **Have counsel read the legal pages.** They are a working baseline written
   against how the products actually bill, not legal advice. The governing-law
   section takes whatever state you put in the address.
4. **Confirm the refund policy matches every product.** The "no refund once the
   generation engine has been called" rule mirrors HardLaunch. Check it against
   ScreenShow and BetterSearch, which sell differently. EscapeCouch and YummySEO
   carry their own terms, and the refunds page defers to them.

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

## Search and answer engines

- **JSON-LD** on every page: `Organization` (legal name, email, address, logo),
  `WebSite`, and an `ItemList` of the products as `SoftwareApplication` entries
  with their billing model. All generated from `company.ts`, so it cannot drift.
- **`/llms.txt`** restates the company, the products, the policies and the billing
  model in plain text, so a model summarising Epoxlab quotes facts instead of
  guessing.
- **`robots.txt`** allows the answer-engine crawlers by name (GPTBot, ClaudeBot,
  PerplexityBot, Google-Extended and others). Being quotable is worth more here
  than the crawl budget costs.
- **Share cards** are Open Graph plus Twitter tags with explicit width, height,
  type and alt. The image resolves to an absolute `https://epoxlab.com/...` URL in
  production, which is the thing WhatsApp, KakaoTalk and LinkedIn all require.

After deploying, prime the caches once: LinkedIn Post Inspector, X Card Validator,
and Facebook Sharing Debugger. KakaoTalk and WhatsApp cache hard and have no
public purge tool, so get the card right before sharing the link widely.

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
