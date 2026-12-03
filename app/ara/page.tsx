import Link from "next/link";
import { db } from "@/lib/db";
import { AdSenseBanner } from "@/components/adsense";
import { Search, ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false },
};

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  const results = query
    ? await db.dream.findMany({
        where: {
          OR: [
            { keyword: { contains: query } },
            { title: { contains: query } },
            { summary: { contains: query } },
          ],
        },
        take: 30,
        select: { slug: true, title: true, keyword: true, summary: true, positiveSign: true, category: { select: { icon: true, name: true } } },
        orderBy: { viewCount: "desc" },
      })
    : [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <nav className="text-xs text-gray-400 flex items-center gap-1 mb-6">
        <Link href="/" className="hover:text-violet-600">Ana Sayfa</Link>
        <ChevronRight size={12} />
        <span className="text-gray-600 font-medium">Arama</span>
      </nav>

      <form action="/ara" method="GET" className="flex gap-2 mb-8">
        <div className="flex-1 flex items-center border border-gray-200 rounded-xl px-4 gap-2 focus-within:border-violet-400 bg-white">
          <Search size={16} className="text-gray-400 shrink-0" />
          <input
            name="q"
            type="text"
            defaultValue={query}
            placeholder="Rüyanızı arayın..."
            className="flex-1 py-3 bg-transparent outline-none text-gray-800 text-sm"
            autoFocus
          />
        </div>
        <button
          type="submit"
          className="text-white font-semibold px-5 py-3 rounded-xl text-sm"
          style={{ backgroundColor: "#7C3AED" }}
        >
          Ara
        </button>
      </form>

      {query && (
        <p className="text-sm text-gray-500 mb-6">
          <strong className="text-gray-800">&ldquo;{query}&rdquo;</strong> için {results.length} sonuç
        </p>
      )}

      {results.length > 0 && (
        <div className="space-y-3">
          {results.map((dream) => (
            <Link
              key={dream.slug}
              href={`/ruya/${dream.slug}`}
              className="bg-white border border-gray-100 rounded-xl p-4 flex items-start gap-3 hover:border-violet-300 hover:shadow-sm transition-all group"
            >
              <span className="text-xl shrink-0 mt-0.5">{dream.positiveSign ? "✨" : "⚠️"}</span>
              <div>
                <div className="text-xs text-violet-600 font-medium mb-0.5">{dream.category.icon} {dream.category.name}</div>
                <h2 className="font-bold text-gray-900 text-sm group-hover:text-violet-700 mb-1">{dream.title}</h2>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{dream.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {query && results.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-3">🔍</div>
          <p className="font-medium mb-2">Sonuç bulunamadı</p>
          <p className="text-sm">Farklı bir kelime deneyin veya kategorilere göz atın.</p>
          <Link href="/ruya" className="mt-4 inline-block text-sm text-violet-600 font-medium hover:underline">
            Tüm rüya tabirlerine git →
          </Link>
        </div>
      )}

      <AdSenseBanner slot="1234567895" className="mt-10" />
    </div>
  );
}
