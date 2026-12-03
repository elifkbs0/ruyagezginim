import Link from "next/link";
import { AdSenseBanner } from "@/components/adsense";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Burç Yorumları – 12 Burç Hakkında Her Şey",
  description: "12 burcun kişilik özellikleri, aşk hayatı, kariyer yorumları ve burç uyumlarını keşfet.",
  alternates: { canonical: "/burc" },
};

const SIGNS = [
  { slug: "koc", label: "Koç", dates: "21 Mar – 19 Nis", emoji: "♈", element: "Ateş", desc: "Cesur, enerjik, lider ruhlu" },
  { slug: "boga", label: "Boğa", dates: "20 Nis – 20 May", emoji: "♉", element: "Toprak", desc: "Kararlı, güvenilir, sabırlı" },
  { slug: "ikizler", label: "İkizler", dates: "21 May – 20 Haz", emoji: "♊", element: "Hava", desc: "Meraklı, iletişimci, esnek" },
  { slug: "yengec", label: "Yengeç", dates: "21 Haz – 22 Tem", emoji: "♋", element: "Su", desc: "Duygusal, koruyucu, sezgisel" },
  { slug: "aslan", label: "Aslan", dates: "23 Tem – 22 Ağu", emoji: "♌", element: "Ateş", desc: "Karizmatik, cömert, dramatik" },
  { slug: "basak", label: "Başak", dates: "23 Ağu – 22 Eyl", emoji: "♍", element: "Toprak", desc: "Analitik, titiz, pratik" },
  { slug: "terazi", label: "Terazi", dates: "23 Eyl – 22 Eki", emoji: "♎", element: "Hava", desc: "Dengeli, adil, estetik seven" },
  { slug: "akrep", label: "Akrep", dates: "23 Eki – 21 Kas", emoji: "♏", element: "Su", desc: "Yoğun, gizemlı, kararlı" },
  { slug: "yay", label: "Yay", dates: "22 Kas – 21 Ara", emoji: "♐", element: "Ateş", desc: "Özgür ruhlu, iyimser, maceraperest" },
  { slug: "oglak", label: "Oğlak", dates: "22 Ara – 19 Oca", emoji: "♑", element: "Toprak", desc: "Disiplinli, hırslı, pratik" },
  { slug: "kova", label: "Kova", dates: "20 Oca – 18 Şub", emoji: "♒", element: "Hava", desc: "Yenilikçi, bağımsız, insancıl" },
  { slug: "balik", label: "Balık", dates: "19 Şub – 20 Mar", emoji: "♓", element: "Su", desc: "Empatik, hayalperest, yaratıcı" },
];

const ELEMENT_COLORS: Record<string, string> = {
  "Ateş": "text-red-600 bg-red-50",
  "Toprak": "text-amber-700 bg-amber-50",
  "Hava": "text-sky-600 bg-sky-50",
  "Su": "text-blue-600 bg-blue-50",
};

export default function HoroscopeIndexPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <nav className="text-xs text-gray-400 flex items-center gap-1 mb-6">
        <Link href="/" className="hover:text-violet-600">Ana Sayfa</Link>
        <ChevronRight size={12} />
        <span className="text-gray-600 font-medium">Burçlar</span>
      </nav>

      <h1 className="text-2xl md:text-3xl font-black text-gray-900 mb-2" style={{ letterSpacing: "-0.03em" }}>
        ✨ Burç Yorumları
      </h1>
      <p className="text-gray-500 mb-8">Burcunun kişilik özellikleri, aşk hayatı ve kariyer yorumlarını keşfet.</p>

      <AdSenseBanner slot="1234567893" />

      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {SIGNS.map((sign) => (
          <Link
            key={sign.slug}
            href={`/burc/${sign.slug}`}
            className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-violet-300 hover:shadow-md transition-all group text-center"
          >
            <div className="text-4xl mb-3">{sign.emoji}</div>
            <h2 className="font-black text-gray-900 text-lg group-hover:text-violet-700 mb-0.5">{sign.label}</h2>
            <p className="text-xs text-gray-400 mb-2">{sign.dates}</p>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${ELEMENT_COLORS[sign.element]}`}>
              {sign.element}
            </span>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">{sign.desc}</p>
          </Link>
        ))}
      </div>

      <AdSenseBanner slot="2345678905" className="mt-10" />
    </div>
  );
}
