import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: `${SITE_NAME}, Türkiye'nin en kapsamlı rüya tabiri ve burç yorumu sitesidir.`,
  alternates: { canonical: "/hakkimizda" },
};

export default function HakkimizdaPage() {
  return (
    <LegalPage title="Hakkımızda">
      <p className="text-lg">
        <strong>{SITE_NAME}</strong>, rüyalarının anlamını merak edenler için kuruldu. Amacımız
        basit: her rüyayı bilimsel, İslami ve kültürel perspektiften yorumlamak.
      </p>

      <h2>Ne yapıyoruz?</h2>
      <p>
        Binlerce rüya tabirini, burç yorumunu ve sembol analizini derleyerek sana sunuyoruz.
        Her rüya içeriği; genel psikolojik anlam, İslami yorum ve günlük hayata yansımaları
        başlıkları altında hazırlanmıştır.
      </p>

      <h2>Neden Rüya Gezginim?</h2>
      <ul>
        <li>Rüyanda gördüğün sembolü ararsın.</li>
        <li>Genel anlam, İslami yorum ve psikolojik yorumu bir arada görürsün.</li>
        <li>Kategori ve burç sayfalarıyla ilgili içeriklere kolayca ulaşırsın.</li>
      </ul>

      <h2>Neden ücretsiz?</h2>
      <p>
        {SITE_NAME} kullanıcılardan ücret almaz ve üyelik istemez. Sitenin giderleri sayfalarda
        gösterilen reklamlarla karşılanır. İçerik kalitesi reklamlardan etkilenmez.
      </p>

      <p>
        Bir önerin ya da hata bildirimin mi var? <Link href="/iletisim">Bize ulaş</Link>.
      </p>
    </LegalPage>
  );
}
