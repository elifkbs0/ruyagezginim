import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { AdSenseBanner } from "@/components/adsense";
import { JsonLd } from "@/components/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Eye, CheckCircle, AlertCircle, ChevronRight } from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dream = await db.dream.findUnique({ where: { slug } });
  if (!dream) return { title: "Rüya Bulunamadı", robots: { index: false } };

  const title = `${dream.title} – Rüya Tabiri`;
  const description = dream.summary;
  const url = `/ruya/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "tr_TR", siteName: SITE_NAME, url, title, description },
  };
}

export async function generateStaticParams() {
  const dreams = await db.dream.findMany({ select: { slug: true } });
  return dreams.map((d) => ({ slug: d.slug }));
}

export default async function DreamPage({ params }: PageProps) {
  const { slug } = await params;

  const dream = await db.dream.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!dream) notFound();

  // Görüntüleme sayısını artır (fire-and-forget)
  db.dream.update({ where: { slug }, data: { viewCount: { increment: 1 } } }).catch(() => {});

  const relatedDreams = await db.dream.findMany({
    where: { categoryId: dream.categoryId, slug: { not: slug } },
    orderBy: { viewCount: "desc" },
    take: 8,
    select: { slug: true, title: true, keyword: true, positiveSign: true },
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: dream.title,
    description: dream.summary,
    url: `${SITE_URL}/ruya/${slug}`,
    inLanguage: "tr-TR",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    datePublished: dream.createdAt.toISOString(),
    dateModified: dream.updatedAt.toISOString(),
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <JsonLd data={jsonLd} />

      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 flex items-center gap-1 mb-6">
        <Link href="/" className="hover:text-violet-600">Ana Sayfa</Link>
        <ChevronRight size={12} />
        <Link href="/ruya" className="hover:text-violet-600">Rüya Tabirleri</Link>
        <ChevronRight size={12} />
        <Link href={`/ruya/kategori/${dream.category.slug}`} className="hover:text-violet-600">{dream.category.name}</Link>
        <ChevronRight size={12} />
        <span className="text-gray-600 font-medium truncate max-w-[200px]">{dream.keyword}</span>
      </nav>

      <div className="grid lg:grid-cols-[1fr_300px] gap-8">
        {/* Ana içerik */}
        <article>
          {/* Başlık */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full">
                {dream.category.icon} {dream.category.name}
              </span>
              {dream.positiveSign ? (
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <CheckCircle size={10} /> Hayırlı
                </span>
              ) : (
                <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <AlertCircle size={10} /> Dikkat
                </span>
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-gray-900" style={{ letterSpacing: "-0.03em" }}>
              {dream.title}
            </h1>
            <p className="text-gray-600 mt-2 leading-relaxed">{dream.summary}</p>
            <div className="flex items-center gap-1 mt-3 text-xs text-gray-400">
              <Eye size={12} />
              <span>{dream.viewCount.toLocaleString("tr-TR")} kez okundu</span>
            </div>
          </div>

          <AdSenseBanner slot="1234567890" />

          {/* Genel Anlam */}
          <section className="mt-8 bg-white rounded-2xl border border-violet-100 p-6">
            <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
              🌙 Genel Anlam
            </h2>
            <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
              {dream.generalMeaning}
            </div>
          </section>

          {/* İslami Yorum */}
          {dream.islamicMeaning && (
            <section className="mt-4 bg-emerald-50 rounded-2xl border border-emerald-100 p-6">
              <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                ☪️ İslami Yorum
              </h2>
              <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                {dream.islamicMeaning}
              </div>
            </section>
          )}

          {/* Psikolojik Yorum */}
          {dream.psychMeaning && (
            <section className="mt-4 bg-blue-50 rounded-2xl border border-blue-100 p-6">
              <h2 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                🧠 Psikolojik Yorum
              </h2>
              <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                {dream.psychMeaning}
              </div>
            </section>
          )}

          <AdSenseBanner slot="2345678902" className="mt-6" />
        </article>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="bg-white border border-violet-100 rounded-2xl p-5">
            <h3 className="font-black text-gray-900 mb-4 text-sm">
              {dream.category.icon} {dream.category.name} Kategorisinden
            </h3>
            <ul className="space-y-2">
              {relatedDreams.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/ruya/${r.slug}`}
                    className="text-sm text-gray-600 hover:text-violet-700 flex items-center gap-2 py-1"
                  >
                    <span>{r.positiveSign ? "✨" : "⚠️"}</span>
                    <span className="hover:underline">{r.keyword} görmek</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`/ruya/kategori/${dream.category.slug}`}
              className="mt-4 text-xs font-medium text-violet-600 hover:text-violet-800 flex items-center gap-1"
            >
              Tümünü gör <ChevronRight size={12} />
            </Link>
          </div>

          <AdSenseBanner slot="3456789013" />
        </aside>
      </div>
    </div>
  );
}
