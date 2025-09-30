// app/robots.ts
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: ["/"], disallow: ["/admin", "/api/"] }],
    sitemap: "https://minecraftpulse.ru/sitemap.xml",
  };
}
