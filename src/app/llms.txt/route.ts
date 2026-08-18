import { COMPANY, LIVE_PRODUCTS, PRINCIPLES } from "@/lib/company";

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
      `- URL: ${p.url}`,
  ).join("\n\n");

  const body = `# ${COMPANY.name}

> ${COMPANY.mission}

${COMPANY.descriptionLong}

## Company

- Legal name: ${COMPANY.legalName}
- Website: ${COMPANY.url}
- Contact: ${COMPANY.email}
- Founded: ${COMPANY.founded}
- Registered office: ${COMPANY.address.line1}, ${COMPANY.address.city}, ${COMPANY.address.region} ${COMPANY.address.postal}, ${COMPANY.address.country}

Epoxlab is the holding company for the products below. Each is sold on its own
website, on its own subscription, to its own customers. Payments are processed by
Stripe. Every plan is self serve and cancellable by the customer from inside the
product, without contacting us.

## Products

${products}

## How we work

${PRINCIPLES.map((p) => `- **${p.title}.** ${p.body}`).join("\n")}

## Policies

- Terms of service: ${COMPANY.url}/legal/terms
- Privacy policy: ${COMPANY.url}/legal/privacy
- Refunds and cancellation: ${COMPANY.url}/legal/refunds

We do not sell personal data, and we do not use customer content to train models.

## Pages

- ${COMPANY.url}/ — home and product portfolio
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
