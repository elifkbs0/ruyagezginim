import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kullanım Koşulları",
  description: `${SITE_NAME} kullanım koşulları: içeriklerin niteliği, sorumluluk sınırları ve telif hakkı.`,
  alternates: { canonical: "/kullanim" },
};

export default function KullanimPage() {
  return (
    <LegalPage title="Kullanım Koşulları" updated="3 Aralık 2026">
      <p>
        {SITE_NAME}&apos;i (ruyagezginim.com) kullanarak aşağıdaki koşulları kabul etmiş olursunuz.
      </p>

      <h2>Hizmetin niteliği</h2>
      <p>
        {SITE_NAME}, rüya tabirleri ve burç yorumları sunan bilgi amaçlı bir web sitesidir.
        Sunulan yorumlar kültürel, dini ve psikolojik kaynaklardan derlenmekte olup
        profesyonel psikolojik veya tıbbi tavsiye niteliği taşımaz.
      </p>

      <h2>İçerik sorumluluğu</h2>
      <ul>
        <li>Rüya ve burç yorumları yalnızca bilgi ve eğlence amaçlıdır.</li>
        <li>İçerikler kişisel, tıbbi veya hukuki karar almak için esas alınamaz.</li>
        <li>Yorumların doğruluğu ve güncelliği için azami özen gösterilmekle birlikte garanti verilmez.</li>
      </ul>

      <h2>Telif hakkı</h2>
      <p>
        Sitedeki tüm yazılı içerikler, tasarım ve kod {SITE_NAME}&apos;e aittir.
        İzinsiz kopyalanması, çoğaltılması veya dağıtılması yasaktır.
      </p>

      <h2>Kabul edilemez kullanım</h2>
      <p>
        Siteyi otomatik araçlarla aşırı yüklemek, içeriği toplu olarak kopyalamak veya
        hizmetin işleyişini bozmaya yönelik girişimlerde bulunmak yasaktır.
      </p>

      <h2>İletişim</h2>
      <p>
        Sorularınız için <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> adresine yazabilirsiniz.
      </p>
    </LegalPage>
  );
}
