import { faqs } from "@/content/faq";
import { guidePath, guides } from "@/content/guides";
import { problems } from "@/content/problems";
import { formatPrice, priceLabel, services } from "@/content/services";
import { site } from "@/content/site";

export const dynamic = "force-static";

const { owner, product } = site;

const text = `# ${site.name}

> ${site.description}

${site.name} is an independent engineering service run by ${owner.name}. Website: ${site.url}/ Contact: ${site.email}

## Services

${services
  .map(
    ({ name, price, startingAt, bestFor, outcome }) =>
      `- ${name} (${priceLabel(startingAt).toLowerCase()} ${formatPrice(price)}): ${bestFor} ${outcome}`,
  )
  .join("\n")}

## Common problems

${problems.map(({ symptom, diagnosis }) => `- ${symptom}: ${diagnosis}`).join("\n")}

## Questions and answers

${faqs.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")}

## Guides

${guides
  .map(
    ({ slug, label, searchDescription }) =>
      `- [${label}](${site.url}${guidePath(slug)}): ${searchDescription}`,
  )
  .join("\n")}

## Links

- [${owner.name}](${owner.website})
- [LinkedIn](${owner.linkedin})
- [GitHub](${owner.github})
- [YouTube](${owner.youtube})
- [${site.launchPost.label}](${site.launchPost.href}): the offer, the starting numbers, and three bugs to check for in your own app
- [${product.name}](${product.website}): ${owner.name}’s own product, live on iOS, Android, and the web
`;

export function GET() {
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
