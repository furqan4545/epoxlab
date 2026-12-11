import { COMPANY, LIVE_CLIENTS, LIVE_PRODUCTS, PRINCIPLES, STREET_ADDRESS } from "@/lib/company";

/**
 * /llms.txt — a plain-text brief for language models and answer engines.
 *
 * Same facts as the site, with none of the markup to wade through, so a model
 * summarising Epoxlab quotes what is true rather than what it inferred.
 */
export const dynamic = "force-static";

export function GET() {
  const products = LIVE_PRODUCTS.map(
    (p) =>
      `### ${p.name} (${p.domain})\n` +
      `${p.tagline}\n\n` +
      `${p.description}\n\n` +
      `- Category: ${p.category}\n` +
      `- Delivered as: ${p.delivery}\n` +
      `- Sold as: ${p.billing}\n` +
      `- Status: ${p.status}\n` +
      (p.support ? `- Support: ${p.support}\n` : "") +
      `- URL: ${p.url}`,
  ).join("\n\n");

  const clients = LIVE_CLIENTS.map(
    (c) =>
      `### ${c.name}${c.domain ? ` (${c.domain})` : ""}\n` +
      `${c.kind}.\n\n` +
      `What we built: ${c.built}` +
      (c.url ? `\n\n- Website: ${c.url}` : ""),
  ).join("\n\n");

  const body = `# ${COMPANY.name}

> ${COMPANY.mission}

${COMPANY.descriptionLong}

## Company

- Legal name: ${COMPANY.legalName}
- Website: ${COMPANY.url}
- Contact: ${COMPANY.email}
- Founded: ${COMPANY.founded}
- Registered office: ${STREET_ADDRESS}, ${COMPANY.address.city}, ${COMPANY.address.region} ${COMPANY.address.postal}, ${COMPANY.address.country}

## Clients

Companies we build custom software for.

${clients}

## Products we build

Epoxlab is the software studio that builds the products below. It is their builder,
not necessarily their owner; some are operated by separate legal entities. Each
paid product is sold on its own website, to its own users. Payments are processed by
Stripe. Every subscription is self serve and cancellable from inside the product,
without contacting anyone. Products sold as "Free" or "Free and open source" cost
nothing and have no plan to buy or cancel. Products sold as "Free app and yearly
pass" or "Free and credit packs" are free to use and sell optional extras, under
terms on their own website. Products whose status is "Coming soon" or "In
development" are not out yet.

${products}

## How we work

${PRINCIPLES.map((p) => `- **${p.title}.** ${p.body}`).join("\n")}

## Policies

- Terms of service: ${COMPANY.url}/legal/terms
- Privacy policy: ${COMPANY.url}/legal/privacy
- Refunds and cancellation: ${COMPANY.url}/legal/refunds

We do not sell personal data, and we do not use customer content to train models.

## Pages

- ${COMPANY.url}/ — home, client work and products
- ${COMPANY.url}/about — the company and how it operates
- ${COMPANY.url}/contact — one address for support, billing, privacy and legal
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
