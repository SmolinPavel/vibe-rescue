import type { MetadataRoute } from "next";
import { guidePath, guides } from "@/content/guides";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}${site.privacyPath}` },
    ...guides.map(({ slug, updated }) => ({
      url: `${site.url}${guidePath(slug)}`,
      lastModified: updated,
    })),
  ];
}
