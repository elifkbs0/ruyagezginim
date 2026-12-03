import "dotenv/config";
import { createClient } from "@libsql/client";

const DATABASE_URL = process.env.DATABASE_URL!;
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY!;

const url = DATABASE_URL.split("?authToken=")[0];
const authToken = DATABASE_URL.split("?authToken=")[1];
const db = createClient({ url, authToken });

const SIGNS = [
  { name: "Koç", slug: "koc", dates: "21 Mart – 19 Nisan", element: "Ateş", planet: "Mars" },
  { name: "Boğa", slug: "boga", dates: "20 Nisan – 20 Mayıs", element: "Toprak", planet: "Venüs" },
  { name: "İkizler", slug: "ikizler", dates: "21 Mayıs – 20 Haziran", element: "Hava", planet: "Merkür" },
  { name: "Yengeç", slug: "yengec", dates: "21 Haziran – 22 Temmuz", element: "Su", planet: "Ay" },
  { name: "Aslan", slug: "aslan", dates: "23 Temmuz – 22 Ağustos", element: "Ateş", planet: "Güneş" },
  { name: "Başak", slug: "basak", dates: "23 Ağustos – 22 Eylül", element: "Toprak", planet: "Merkür" },
  { name: "Terazi", slug: "terazi", dates: "23 Eylül – 22 Ekim", element: "Hava", planet: "Venüs" },
  { name: "Akrep", slug: "akrep", dates: "23 Ekim – 21 Kasım", element: "Su", planet: "Plüton" },
  { name: "Yay", slug: "yay", dates: "22 Kasım – 21 Aralık", element: "Ateş", planet: "Jüpiter" },
  { name: "Oğlak", slug: "oglak", dates: "22 Aralık – 19 Ocak", element: "Toprak", planet: "Satürn" },
  { name: "Kova", slug: "kova", dates: "20 Ocak – 18 Şubat", element: "Hava", planet: "Uranüs" },
  { name: "Balık", slug: "balik", dates: "19 Şubat – 20 Mart", element: "Su", planet: "Neptün" },
];

const CATEGORIES = [
  { slug: "kisilik", label: "Kişilik Özellikleri" },
  { slug: "ask", label: "Aşk ve İlişkiler" },
  { slug: "kariyer", label: "Kariyer ve İş" },
  { slug: "saglik", label: "Sağlık" },
  { slug: "para", label: "Para ve Finans" },
  { slug: "aralik-2026", label: "Aralık 2026 Yorumu" },
  { slug: "2027", label: "2027 Yılı Yorumu" },
];

function cuid(): string {
  return "c" + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
}

async function callDeepSeek(sign: typeof SIGNS[0], cat: typeof CATEGORIES[0]): Promise<{ title: string; content: string }> {
  const prompts: Record<string, string> = {
    "kisilik": `${sign.name} burcu (${sign.dates}) kişilik özellikleri hakkında kapsamlı bir astroloji yazısı yaz. Element: ${sign.element}, Yönetici gezegen: ${sign.planet}. Olumlu ve olumsuz özellikler, diğer burçlarla uyum, hayata bakış açısı. En az 600 kelime, akıcı paragraflar.`,
    "ask": `${sign.name} burcu aşk hayatı ve ilişkileri hakkında kapsamlı bir astroloji yazısı yaz. Aşkta nasıl davranır, en uyumlu olduğu burçlar, ilişkide güçlü ve zayıf yönleri, flört tarzı. En az 500 kelime.`,
    "kariyer": `${sign.name} burcu kariyer ve iş hayatı hakkında kapsamlı bir astroloji yazısı yaz. En uygun meslekler, iş hayatındaki güçlü yönler, çalışma tarzı, liderlik özellikleri, kariyer tavsiyeleri. En az 500 kelime.`,
    "saglik": `${sign.name} burcu sağlık özellikleri hakkında astroloji yazısı yaz. Vücudun hangi bölgelerine dikkat etmeli, sağlık önerileri, stresle başa çıkma, egzersiz ve beslenme tavsiyeleri. En az 450 kelime.`,
    "para": `${sign.name} burcu para ve finans konusundaki yaklaşımı hakkında astroloji yazısı yaz. Harcama alışkanlıkları, tasarruf eğilimi, yatırım tarzı, para yönetimi tavsiyeleri. En az 450 kelime.`,
    "aralik-2026": `${sign.name} burcu için Aralık 2026 aylık burç yorumu yaz. Bu ay aşk, kariyer, para ve sağlık alanlarında neler bekleniyor, dikkat edilmesi gereken tarihler, şanslı günler. Güncel ve motive edici bir dil kullan. En az 500 kelime.`,
    "2027": `${sign.name} burcu için 2027 yılı genel burç yorumu yaz. Yılın genel enerjisi, aşk, kariyer, para ve sağlık alanlarında öne çıkan dönemler, önemli gezegensel hareketlerin etkisi, tavsiyeler. En az 600 kelime.`,
  };

  const titles: Record<string, string> = {
    "kisilik": `${sign.name} Burcu Kişilik Özellikleri`,
    "ask": `${sign.name} Burcu Aşk Hayatı ve İlişkileri`,
    "kariyer": `${sign.name} Burcu Kariyer ve İş Hayatı`,
    "saglik": `${sign.name} Burcu Sağlık Özellikleri`,
    "para": `${sign.name} Burcu Para ve Finans`,
    "aralik-2026": `${sign.name} Burcu Aralık 2026 Yorumu`,
    "2027": `${sign.name} Burcu 2027 Yılı Yorumu`,
  };

  const response = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompts[cat.slug] + "\n\nSadece yazıyı ver, başlık veya açıklama ekleme." }],
      temperature: 0.75,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) throw new Error(`API error: ${response.status}`);
  const data = await response.json() as { choices: { message: { content: string } }[] };
  const content = data.choices[0].message.content.trim();

  return { title: titles[cat.slug], content };
}

async function horoscopeExists(slug: string): Promise<boolean> {
  const result = await db.execute({ sql: "SELECT id FROM Horoscope WHERE slug = ?", args: [slug] });
  return result.rows.length > 0;
}

async function main() {
  const total = SIGNS.length * CATEGORIES.length;
  console.log(`\n🌟 ${total} burç içeriği üretiliyor (${SIGNS.length} burç × ${CATEGORIES.length} kategori)...\n`);

  let success = 0, skipped = 0, errors = 0;
  let idx = 0;

  for (const sign of SIGNS) {
    for (const cat of CATEGORIES) {
      idx++;
      const slug = `${sign.slug}-${cat.slug}`;
      process.stdout.write(`[${idx}/${total}] ${sign.name} - ${cat.label} → `);

      if (await horoscopeExists(slug)) {
        console.log("⏭️  atlandı");
        skipped++;
        continue;
      }

      try {
        const { title, content } = await callDeepSeek(sign, cat);
        const now = new Date().toISOString();

        await db.execute({
          sql: `INSERT INTO Horoscope (id, sign, slug, title, category, content, createdAt, updatedAt)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [cuid(), sign.slug, slug, title, cat.label, content, now, now],
        });

        console.log(`✅ eklendi (${content.length} karakter)`);
        success++;
        await new Promise(r => setTimeout(r, 300));
      } catch (err) {
        console.log(`❌ ${(err as Error).message.slice(0, 60)}`);
        errors++;
        await new Promise(r => setTimeout(r, 1000));
      }
    }
  }

  console.log(`\n${"═".repeat(50)}`);
  console.log(`✅ Eklendi:  ${success}`);
  console.log(`⏭️  Atlandı: ${skipped}`);
  console.log(`❌ Hata:     ${errors}`);
  console.log(`🌟 Toplam burç içeriği: ${success + skipped}`);
}

main().catch(e => { console.error(e); process.exit(1); });
