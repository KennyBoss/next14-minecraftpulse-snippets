// app/servera/[slug]/page.tsx
import type { Metadata } from "next";
import { db } from "@/lib/db";
export const revalidate = 60; // ISR: 1 min

export async function generateStaticParams() {
  const top = await db.server.findMany({ select: { slug: true }, take: 200 });
  return top.map(s => ({ slug: s.slug }));
}

export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const s = await db.server.findUnique({ where: { slug: params.slug } });
  const url = `https://minecraftpulse.ru/servera/${params.slug}`;
  return {
    title: s ? `${s.name} — Minecraft сервер` : "Сервер",
    description: s?.description?.slice(0, 160) ?? "Мониторинг серверов Minecraft",
    alternates: { canonical: url },
    openGraph: { url, title: s?.name ?? "Сервер", description: s?.description ?? "" },
  };
}

export default async function Page({ params }: { params: { slug: string } }) {
  const s = await db.server.findUnique({ where: { slug: params.slug } });
  if (!s) return <div className="prose">Сервер не найден.</div>;
  return (
    <main className="container mx-auto p-6">
      <h1 className="text-2xl font-semibold">{s.name}</h1>
      <p className="text-sm text-muted-foreground">{s.ip}:{s.port} • {s.version}</p>
      {/* график онлайна, кнопка «Голосовать», похожие */}
    </main>
  );
}
