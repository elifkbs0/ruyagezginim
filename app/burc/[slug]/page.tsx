import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { AdSenseBanner } from "@/components/adsense";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SIGNS: Record<string, { label: string; emoji: string; dates: string; element: string }> = {
  koc:     { label: "Koç",     emoji: "♈", dates: "21 Mar – 19 Nis", element: "Ateş" },
  boga:    { label: "Boğa",   emoji: "♉", dates: "20 Nis – 20 May", element: "Toprak" },
  ikizler: { label: "İkizler", emoji: "♊", dates: "21 May – 20 Haz", element: "Hava" },
  yengec:  { label: "Yengeç", emoji: "♋", dates: "21 Haz – 22 Tem", element: "Su" },
  aslan:   { label: "Aslan",  emoji: "♌", dates: "23 Tem – 22 Ağu", element: "Ateş" },
  basak:   { label: "Başak",  emoji: "♍", dates: "23 Ağu – 22 Eyl", element: "Toprak" },
  terazi:  { label: "Terazi", emoji: "♎", dates: "23 Eyl – 22 Eki", element: "Hava" },
  akrep:   { label: "Akrep",  emoji: "♏", dates: "23 Eki – 21 Kas", element: "Su" },
  yay:     { label: "Yay",    emoji: "♐", dates: "22 Kas – 21 Ara", element: "Ateş" },
  oglak:   { label: "Oğlak",  emoji: "♑", dates: "22 Ara – 19 Oca", element: "Toprak" },
  kova:    { label: "Kova",   emoji: "♒", dates: "20 Oca – 18 Şub", element: "Hava" },
  balik:   { label: "Balık",  emoji: "♓", dates: "19 Şub – 20 Mar", element: "Su" },
};

const ALL_SIGNS = Object.entries(SIGNS).map(([slug, s]) => ({ slug, ...s }));

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const sign = SIGNS[slug];
  if (!sign) return { robots: { index: false } };

  return {
    title: `${sign.label} Burcu – Kişilik Özellikleri ve Yorumlar`,
    description: `${sign.label} burcu kişilik özellikleri, aşk hayatı, kariyer ve uyum analizi. ${sign.emoji} ${sign.dates}`,
    alternates: { canonical: `/burc/${slug}` },
  };
}

export const revalidate = 3600; // saatte bir yeni veri çek

export function generateStaticParams() {
  return Object.keys(SIGNS).map((slug) => ({ slug }));
}

export default async function HoroscopePage({ params }: PageProps) {
  const { slug } = await params;
  const sign = SIGNS[slug];
  if (!sign) notFound();

  const horoscopes = await db.horoscope.findMany({
    where: { sign: slug },
    orderBy: { category: "asc" },
  });

  const categories: Record<string, { label: string; icon: string }> = {
    // slug formatı (seed)
    kisilik:      { label: "Kişilik Özellikleri",   icon: "👤" },
    ask:          { label: "Aşk ve İlişkiler",       icon: "❤️" },
    kariyer:      { label: "Kariyer ve İş",          icon: "💼" },
    saglik:       { label: "Sağlık",                 icon: "🌿" },
    para:         { label: "Para ve Finans",          icon: "💰" },
    "aralik-2026":{ label: "Aralık 2026 Yorumu",     icon: "📅" },
    "2027":       { label: "2027 Yılı Yorumu",       icon: "🌟" },
    // label formatı (generate-horoscopes)
    "Kişilik Özellikleri":  { label: "Kişilik Özellikleri",   icon: "👤" },
    "Aşk ve İlişkiler":     { label: "Aşk ve İlişkiler",       icon: "❤️" },
    "Kariyer ve İş":        { label: "Kariyer ve İş",          icon: "💼" },
    "Sağlık":               { label: "Sağlık",                 icon: "🌿" },
    "Para ve Finans":       { label: "Para ve Finans",          icon: "💰" },
    "Aralık 2026 Yorumu":   { label: "Aralık 2026 Yorumu",     icon: "📅" },
    "2027 Yılı Yorumu":     { label: "2027 Yılı Yorumu",       icon: "🌟" },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <nav className="text-xs text-gray-400 flex items-center gap-1 mb-6">
        <Link href="/" className="hover:text-violet-600">Ana Sayfa</Link>
        <ChevronRight size={12} />
        <Link href="/burc" className="hover:text-violet-600">Burçlar</Link>
        <ChevronRight size={12} />
        <span className="text-gray-600 font-medium">{sign.label}</span>
      </nav>

      <div className="grid lg:grid-cols-[1fr_280px] gap-8">
        <div>
          {/* Başlık */}
          <div className="bg-gradient-to-r from-violet-700 to-violet-900 text-white rounded-2xl p-6 mb-8">
            <div className="text-5xl mb-3">{sign.emoji}</div>
            <h1 className="text-3xl font-black mb-1">{sign.label} Burcu</h1>
            <p className="text-violet-200 text-sm">{sign.dates} · {sign.element} elementi</p>
          </div>

          <AdSenseBanner slot="1234567894" />

          {horoscopes.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <div className="text-4xl mb-3">🌙</div>
              <p>Bu burç için içerik yakında eklenecek.</p>
            </div>
          ) : (
            <div className="space-y-6 mt-8">
              {horoscopes.map((h) => {
                const cat = categories[h.category] ?? { label: h.category, icon: "✨" };
                return (
                  <section key={h.id} className="bg-white border border-violet-100 rounded-2xl p-6">
                    <h2 className="text-lg font-black text-gray-900 mb-4">
                      {cat.icon} {cat.label}
                    </h2>
                    <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">
                      {h.content}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          <AdSenseBanner slot="2345678906" className="mt-8" />
        </div>

        {/* Sidebar — diğer burçlar */}
        <aside>
          <div className="bg-white border border-violet-100 rounded-2xl p-5 sticky top-20">
            <h3 className="font-black text-gray-900 mb-4 text-sm">Diğer Burçlar</h3>
            <div className="grid grid-cols-2 gap-2">
              {ALL_SIGNS.filter((s) => s.slug !== slug).map((s) => (
                <Link
                  key={s.slug}
                  href={`/burc/${s.slug}`}
                  className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-violet-700 py-1"
                >
                  <span>{s.emoji}</span>
                  <span className="font-medium">{s.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
