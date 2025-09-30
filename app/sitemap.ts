// app/sitemap.ts
import { db } from "@/lib/db";
export default async function sitemap() {
  const slugs = await db.server.findMany({ select: { slug: true }, take: 5000 });
  const base = "https://minecraftpulse.ru";
  return [
    { url: `${base}/`, changefreq: "hourly", priority: 1.0 },
    ...slugs.map(s => ({ url: `${base}/servera/${s.slug}`, changefreq: "daily", priority: 0.8 })),
  ];
}
