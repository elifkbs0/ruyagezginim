import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { db } from "@/lib/db";

const SIGNS = ["koc","boga","ikizler","yengec","aslan","basak","terazi","akrep","yay","oglak","kova","balik"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [dreams, categories] = await Promise.all([
    db.dream.findMany({ select: { slug: true, updatedAt: true } }),
    db.dreamCategory.findMany({ select: { slug: true } }),
  ]);

  const dreamUrls: MetadataRoute.Sitemap = dreams.map((d) => ({
    url: `${SITE_URL}/ruya/${d.slug}`,
    lastModified: d.updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const catUrls: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${SITE_URL}/ruya/kategori/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const signUrls: MetadataRoute.Sitemap = SIGNS.map((s) => ({
    url: `${SITE_URL}/burc/${s}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/ruya`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/burc`, changeFrequency: "weekly", priority: 0.8 },
    ...catUrls,
    ...signUrls,
    ...dreamUrls,
  ];
}
