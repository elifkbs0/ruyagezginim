import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { AdSenseBanner } from "@/components/adsense";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = await db.dreamCategory.findUnique({ where: { slug } });
  if (!cat) return { title: "Kategori Bulunamadı", robots: { index: false } };

  return {
    title: `${cat.name} Rüya Tabirleri`,
    description: `${cat.name} kategorisindeki rüya tabirlerini incele. ${cat.description ?? ""}`,
    alternates: { canonical: `/ruya/kategori/${slug}` },
  };
}

export async function generateStaticParams() {
  const cats = await db.dreamCategory.findMany({ select: { slug: true } });
  return cats.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  const category = await db.dreamCategory.findUnique({
    where: { slug },
    include: {
      dreams: {
        orderBy: { viewCount: "desc" },
        select: { slug: true, title: true, keyword: true, summary: true, positiveSign: true },
      },
    },
  });

  if (!category) notFound();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 flex items-center gap-1 mb-6">
        <Link href="/" className="hover:text-violet-600">Ana Sayfa</Link>
        <ChevronRight size={12} />
        <Link href="/ruya" className="hover:text-violet-600">Rüya Tabirleri</Link>
        <ChevronRight size={12} />
        <span className="text-gray-600 font-medium">{category.name}</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2" style={{ letterSpacing: "-0.03em" }}>
          {category.icon} {category.name} Rüya Tabirleri
        </h1>
        {category.description && (
          <p className="text-gray-500 leading-relaxed">{category.description}</p>
        )}
        <p className="text-sm text-violet-600 mt-1">{category.dreams.length} rüya tabiri</p>
      </div>

      <AdSenseBanner slot="1234567891" />

      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {category.dreams.map((dream) => (
          <Link
            key={dream.slug}
            href={`/ruya/${dream.slug}`}
            className="bg-white border border-gray-100 rounded-xl p-4 hover:border-violet-300 hover:shadow-sm transition-all group"
          >
            <div className="flex items-start gap-2">
              <span className="text-lg shrink-0">{dream.positiveSign ? "✨" : "⚠️"}</span>
              <div>
                <h2 className="text-sm font-bold text-gray-900 group-hover:text-violet-700 transition-colors line-clamp-2">
                  {dream.title}
                </h2>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">{dream.summary}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <AdSenseBanner slot="2345678903" className="mt-10" />
    </div>
  );
}
