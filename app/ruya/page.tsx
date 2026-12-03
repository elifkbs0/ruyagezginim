import Link from "next/link";
import { db } from "@/lib/db";
import { AdSenseBanner } from "@/components/adsense";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rüya Tabirleri – Tüm Kategoriler",
  description: "Tüm rüya tabirlerini kategorilere göre incele. Hayvanlar, insanlar, doğa, nesneler ve daha fazlası.",
  alternates: { canonical: "/ruya" },
};

export default async function DreamsIndexPage() {
  const categories = await db.dreamCategory.findMany({
    include: {
      dreams: { orderBy: { viewCount: "desc" }, take: 6, select: { slug: true, keyword: true, positiveSign: true } },
      _count: { select: { dreams: true } },
    },
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <nav className="text-xs text-gray-400 flex items-center gap-1 mb-6">
        <Link href="/" className="hover:text-violet-600">Ana Sayfa</Link>
        <ChevronRight size={12} />
        <span className="text-gray-600 font-medium">Rüya Tabirleri</span>
      </nav>

      <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2" style={{ letterSpacing: "-0.03em" }}>
        🌙 Rüya Tabirleri
      </h1>
      <p className="text-gray-500 mb-8">Rüyanda gördüklerinin anlamını kat kat keşfet.</p>

      <AdSenseBanner slot="1234567892" />

      <div className="mt-8 space-y-10">
        {categories.map((cat) => (
          <section key={cat.slug}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-gray-900">
                {cat.icon} {cat.name}
              </h2>
              <Link href={`/ruya/kategori/${cat.slug}`} className="text-sm text-violet-600 hover:text-violet-800 font-medium flex items-center gap-1">
                {cat._count.dreams} tabir <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {cat.dreams.map((dream) => (
                <Link
                  key={dream.slug}
                  href={`/ruya/${dream.slug}`}
                  className="bg-white border border-gray-100 rounded-lg px-3 py-2 text-sm text-gray-700 hover:border-violet-300 hover:text-violet-700 transition-all flex items-center gap-1.5"
                >
                  <span>{dream.positiveSign ? "✨" : "⚠️"}</span>
                  <span className="font-medium truncate">{dream.keyword}</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <AdSenseBanner slot="2345678904" className="mt-10" />
    </div>
  );
}
