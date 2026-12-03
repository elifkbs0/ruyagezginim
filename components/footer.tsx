import Link from "next/link";
import { Moon } from "lucide-react";

const LINK = "text-gray-500 hover:text-violet-700 transition-colors";

const DREAM_CATEGORIES = [
  { slug: "hayvanlar", label: "Hayvanlar" },
  { slug: "insanlar", label: "İnsanlar" },
  { slug: "doga", label: "Doğa" },
  { slug: "nesneler", label: "Nesneler" },
  { slug: "olaylar", label: "Olaylar" },
  { slug: "mekanlar", label: "Mekanlar" },
];

const SIGNS = [
  { slug: "koc", label: "Koç" },
  { slug: "boga", label: "Boğa" },
  { slug: "ikizler", label: "İkizler" },
  { slug: "yengec", label: "Yengeç" },
  { slug: "aslan", label: "Aslan" },
  { slug: "basak", label: "Başak" },
];

export function Footer() {
  return (
    <footer className="border-t border-violet-100 bg-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-1.5 mb-3">
              <Moon size={16} className="text-violet-600 fill-violet-100" />
              <span className="font-black text-lg" style={{ letterSpacing: "-0.04em" }}>
                <span style={{ color: "#7C3AED" }}>Rüya</span>
                <span className="text-gray-900">Gezginim</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              Rüyandaki her sembolün anlamını keşfet. Binlerce rüya tabiri, İslami yorumlar ve burç analizleri.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-3">Rüya Kategorileri</h3>
            <ul className="space-y-2 text-sm">
              {DREAM_CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/ruya/kategori/${c.slug}`} className={LINK}>
                    {c.label}
                  </Link>
                </li>
              ))}
              <li><Link href="/ruya" className={LINK}>Tüm rüyalar</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-3">Burçlar</h3>
            <ul className="space-y-2 text-sm">
              {SIGNS.map((s) => (
                <li key={s.slug}>
                  <Link href={`/burc/${s.slug}`} className={LINK}>
                    {s.label} Burcu
                  </Link>
                </li>
              ))}
              <li><Link href="/burc" className={LINK}>Tüm burçlar</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-3">Yasal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/hakkimizda" className={LINK}>Hakkımızda</Link></li>
              <li><Link href="/iletisim" className={LINK}>İletişim</Link></li>
              <li><Link href="/gizlilik" className={LINK}>Gizlilik Politikası</Link></li>
              <li><Link href="/kullanim" className={LINK}>Kullanım Koşulları</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-violet-50 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Rüya Gezginim. Tüm hakları saklıdır.</p>
          <p>İçerikler bilgilendirme amaçlıdır.</p>
        </div>
      </div>
    </footer>
  );
}
