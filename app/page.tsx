import Link from "next/link";
import { db } from "@/lib/db";
import { AdSenseBanner } from "@/components/adsense";
import { DreamAnalyzer } from "@/components/dream-analyzer";
import { Search, TrendingUp, ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rüya Gezginim | Rüya Tabirleri ve Burç Yorumları",
  description:
    "Rüyanda gördüklerinin anlamını merak mı ediyorsun? Binlerce rüya tabirini, İslami ve psikolojik yorumları, burç analizlerini keşfet.",
};

const CATEGORIES = [
  { slug: "hayvanlar", label: "Hayvanlar", icon: "🐾", desc: "Köpek, kedi, yılan, at..." },
  { slug: "insanlar", label: "İnsanlar", icon: "👤", desc: "Anne, bebek, ölü, düşman..." },
  { slug: "doga", label: "Doğa", icon: "🌊", desc: "Su, ateş, deniz, dağ..." },
  { slug: "nesneler", label: "Nesneler", icon: "🔑", desc: "Ev, para, altın, kapı..." },
  { slug: "olaylar", label: "Olaylar", icon: "✈️", desc: "Uçmak, düşmek, koşmak..." },
  { slug: "mekanlar", label: "Mekanlar", icon: "🏠", desc: "Ev, okul, cami, mezarlık..." },
];

const SIGNS = [
  { slug: "koc", label: "Koç", dates: "21 Mar – 19 Nis", emoji: "♈" },
  { slug: "boga", label: "Boğa", dates: "20 Nis – 20 May", emoji: "♉" },
  { slug: "ikizler", label: "İkizler", dates: "21 May – 20 Haz", emoji: "♊" },
  { slug: "yengec", label: "Yengeç", dates: "21 Haz – 22 Tem", emoji: "♋" },
  { slug: "aslan", label: "Aslan", dates: "23 Tem – 22 Ağu", emoji: "♌" },
  { slug: "basak", label: "Başak", dates: "23 Ağu – 22 Eyl", emoji: "♍" },
  { slug: "terazi", label: "Terazi", dates: "23 Eyl – 22 Eki", emoji: "♎" },
  { slug: "akrep", label: "Akrep", dates: "23 Eki – 21 Kas", emoji: "♏" },
  { slug: "yay", label: "Yay", dates: "22 Kas – 21 Ara", emoji: "♐" },
  { slug: "oglak", label: "Oğlak", dates: "22 Ara – 19 Oca", emoji: "♑" },
  { slug: "kova", label: "Kova", dates: "20 Oca – 18 Şub", emoji: "♒" },
  { slug: "balik", label: "Balık", dates: "19 Şub – 20 Mar", emoji: "♓" },
];

export default async function HomePage() {
  const [popularDreams, recentDreams] = await Promise.all([
    db.dream.findMany({
      orderBy: { viewCount: "desc" },
      take: 12,
      select: { slug: true, title: true, keyword: true, positiveSign: true, category: { select: { slug: true } } },
    }),
    db.dream.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      select: { slug: true, title: true, summary: true, category: { select: { icon: true, slug: true } } },
    }),
  ]);

  return (
    <div className="pb-16">
      {/* Hero */}
      <section className="bg-gradient-to-b from-violet-950 to-violet-800 text-white py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-5xl mb-4">🌙</div>
          <h1 className="text-3xl md:text-4xl font-black mb-3" style={{ letterSpacing: "-0.03em" }}>
            Rüyanın sırrını çöz
          </h1>
          <p className="text-violet-200 mb-8 text-lg">
            Binlerce rüya tabiri, İslami yorumlar ve burç analizleri
          </p>

          <form action="/ara" method="GET" className="flex gap-2 max-w-lg mx-auto">
            <div className="flex-1 flex items-center bg-white rounded-xl px-4 gap-2">
              <Search size={16} className="text-gray-400 shrink-0" />
              <input
                name="q"
                type="text"
                placeholder="Rüyanızı arayın... (köpek, yılan, uçmak)"
                className="flex-1 py-3 bg-transparent outline-none text-gray-800 text-sm placeholder:text-gray-400"
              />
            </div>
            <button
              type="submit"
              className="bg-violet-500 hover:bg-violet-400 text-white font-semibold px-5 py-3 rounded-xl transition-colors text-sm"
            >
              Ara
            </button>
          </form>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 mt-10 space-y-14">

        {/* Rüya Analiz */}
        <DreamAnalyzer />

        {/* Kategoriler */}
        <section>
          <h2 className="text-xl font-black text-gray-900 mb-5" style={{ letterSpacing: "-0.03em" }}>
            Rüya Kategorileri
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/ruya/kategori/${cat.slug}`}
                className="bg-white border border-violet-100 rounded-xl p-4 text-center hover:border-violet-400 hover:shadow-md transition-all group"
              >
                <div className="text-2xl mb-2">{cat.icon}</div>
                <div className="text-sm font-bold text-gray-900 group-hover:text-violet-700">{cat.label}</div>
                <div className="text-xs text-gray-500 mt-1 leading-tight">{cat.desc}</div>
              </Link>
            ))}
          </div>
        </section>

        <AdSenseBanner slot="2345678901" />

        {/* Popüler rüyalar */}
        {popularDreams.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-black text-gray-900 flex items-center gap-2" style={{ letterSpacing: "-0.03em" }}>
                <TrendingUp size={20} className="text-violet-600" />
                En Çok Aranan Rüyalar
              </h2>
              <Link href="/ruya" className="text-sm text-violet-600 hover:text-violet-800 font-medium flex items-center gap-1">
                Tümü <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {popularDreams.map((dream) => (
                <Link
                  key={dream.slug}
                  href={`/ruya/${dream.slug}`}
                  className="bg-white border border-gray-100 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:border-violet-300 hover:text-violet-700 transition-all flex items-center gap-1.5 group"
                >
                  <span className="text-base">{dream.positiveSign ? "✨" : "⚠️"}</span>
                  <span className="font-medium truncate">{dream.keyword}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Son eklenen rüyalar */}
        {recentDreams.length > 0 && (
          <section>
            <h2 className="text-xl font-black text-gray-900 mb-5" style={{ letterSpacing: "-0.03em" }}>
              Son Eklenen Rüya Tabirleri
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentDreams.map((dream) => (
                <Link
                  key={dream.slug}
                  href={`/ruya/${dream.slug}`}
                  className="bg-white border border-gray-100 rounded-xl p-4 hover:border-violet-200 hover:shadow-sm transition-all group"
                >
                  <div className="text-xs text-violet-600 font-medium mb-1">{dream.category.icon}</div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-violet-700 transition-colors line-clamp-2">
                    {dream.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{dream.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <AdSenseBanner slot="3456789012" />

        {/* Burçlar */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-black text-gray-900" style={{ letterSpacing: "-0.03em" }}>
              Burç Yorumları
            </h2>
            <Link href="/burc" className="text-sm text-violet-600 hover:text-violet-800 font-medium flex items-center gap-1">
              Tümü <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {SIGNS.map((sign) => (
              <Link
                key={sign.slug}
                href={`/burc/${sign.slug}`}
                className="bg-white border border-gray-100 rounded-xl p-3 text-center hover:border-violet-300 hover:shadow-sm transition-all group"
              >
                <div className="text-2xl mb-1">{sign.emoji}</div>
                <div className="text-sm font-bold text-gray-900 group-hover:text-violet-700">{sign.label}</div>
                <div className="text-xs text-gray-400 mt-0.5">{sign.dates}</div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
