import "dotenv/config";
import { createClient } from "@libsql/client";

const DATABASE_URL = process.env.DATABASE_URL!;
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY!;

const url = DATABASE_URL.split("?authToken=")[0];
const authToken = DATABASE_URL.split("?authToken=")[1];
const db = createClient({ url, authToken });

// Türkiye'de en çok aranan rüya konuları — kategoriye göre gruplandırılmış
const DREAMS: { keyword: string; catSlug: string; positiveSign: boolean }[] = [
  // HAYVANLAR
  { keyword: "arı", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "kelebek", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "kartal", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "aslan", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "kurt", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "ayı", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "tavşan", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "kaplumbağa", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "timsah", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "fil", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "maymun", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "inek", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "koyun", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "keçi", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "horoz", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "tavuk", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "güvercin", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "karga", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "baykuş", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "yılan balığı", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "akrep", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "örümcek", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "karınca", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "kedi yavrusu", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "köpek yavrusu", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "solucan", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "kurbağa", catSlug: "hayvanlar", positiveSign: false },
  { keyword: "deve", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "zebra", catSlug: "hayvanlar", positiveSign: true },
  { keyword: "geyik", catSlug: "hayvanlar", positiveSign: true },

  // İNSANLAR
  { keyword: "anne", catSlug: "insanlar", positiveSign: true },
  { keyword: "baba", catSlug: "insanlar", positiveSign: true },
  { keyword: "kardeş", catSlug: "insanlar", positiveSign: true },
  { keyword: "bebek", catSlug: "insanlar", positiveSign: true },
  { keyword: "çocuk", catSlug: "insanlar", positiveSign: true },
  { keyword: "sevgili", catSlug: "insanlar", positiveSign: true },
  { keyword: "eş", catSlug: "insanlar", positiveSign: true },
  { keyword: "ölü insan", catSlug: "insanlar", positiveSign: false },
  { keyword: "yabancı", catSlug: "insanlar", positiveSign: false },
  { keyword: "düşman", catSlug: "insanlar", positiveSign: false },
  { keyword: "hoca", catSlug: "insanlar", positiveSign: true },
  { keyword: "doktor", catSlug: "insanlar", positiveSign: true },
  { keyword: "büyükanne", catSlug: "insanlar", positiveSign: true },
  { keyword: "büyükbaba", catSlug: "insanlar", positiveSign: true },
  { keyword: "arkadaş", catSlug: "insanlar", positiveSign: true },
  { keyword: "komşu", catSlug: "insanlar", positiveSign: true },
  { keyword: "kalabalık", catSlug: "insanlar", positiveSign: false },
  { keyword: "asker", catSlug: "insanlar", positiveSign: true },
  { keyword: "polis", catSlug: "insanlar", positiveSign: true },
  { keyword: "hırsız", catSlug: "insanlar", positiveSign: false },

  // DOĞA
  { keyword: "yağmur", catSlug: "doga", positiveSign: true },
  { keyword: "kar", catSlug: "doga", positiveSign: true },
  { keyword: "fırtına", catSlug: "doga", positiveSign: false },
  { keyword: "güneş", catSlug: "doga", positiveSign: true },
  { keyword: "ay", catSlug: "doga", positiveSign: true },
  { keyword: "yıldız", catSlug: "doga", positiveSign: true },
  { keyword: "gökkuşağı", catSlug: "doga", positiveSign: true },
  { keyword: "bulut", catSlug: "doga", positiveSign: true },
  { keyword: "şimşek", catSlug: "doga", positiveSign: false },
  { keyword: "deprem", catSlug: "doga", positiveSign: false },
  { keyword: "sel", catSlug: "doga", positiveSign: false },
  { keyword: "volkan", catSlug: "doga", positiveSign: false },
  { keyword: "ormanlık alan", catSlug: "doga", positiveSign: true },
  { keyword: "çiçek", catSlug: "doga", positiveSign: true },
  { keyword: "ağaç", catSlug: "doga", positiveSign: true },
  { keyword: "meyve", catSlug: "doga", positiveSign: true },
  { keyword: "toprak", catSlug: "doga", positiveSign: true },
  { keyword: "kaya", catSlug: "doga", positiveSign: false },
  { keyword: "çöl", catSlug: "doga", positiveSign: false },
  { keyword: "göl", catSlug: "doga", positiveSign: true },

  // NESNELER
  { keyword: "altın", catSlug: "nesneler", positiveSign: true },
  { keyword: "gümüş", catSlug: "nesneler", positiveSign: true },
  { keyword: "elmas", catSlug: "nesneler", positiveSign: true },
  { keyword: "yüzük", catSlug: "nesneler", positiveSign: true },
  { keyword: "bilezik", catSlug: "nesneler", positiveSign: true },
  { keyword: "ayna", catSlug: "nesneler", positiveSign: false },
  { keyword: "kapı", catSlug: "nesneler", positiveSign: true },
  { keyword: "pencere", catSlug: "nesneler", positiveSign: true },
  { keyword: "merdiven", catSlug: "nesneler", positiveSign: true },
  { keyword: "masa", catSlug: "nesneler", positiveSign: true },
  { keyword: "sandalye", catSlug: "nesneler", positiveSign: true },
  { keyword: "kitap", catSlug: "nesneler", positiveSign: true },
  { keyword: "kalem", catSlug: "nesneler", positiveSign: true },
  { keyword: "bıçak", catSlug: "nesneler", positiveSign: false },
  { keyword: "silah", catSlug: "nesneler", positiveSign: false },
  { keyword: "araba", catSlug: "nesneler", positiveSign: true },
  { keyword: "saat", catSlug: "nesneler", positiveSign: true },
  { keyword: "çanta", catSlug: "nesneler", positiveSign: true },
  { keyword: "ayakkabı", catSlug: "nesneler", positiveSign: true },
  { keyword: "elbise", catSlug: "nesneler", positiveSign: true },
  { keyword: "telefon", catSlug: "nesneler", positiveSign: true },
  { keyword: "bilgisayar", catSlug: "nesneler", positiveSign: true },
  { keyword: "yemek", catSlug: "nesneler", positiveSign: true },
  { keyword: "ekmek", catSlug: "nesneler", positiveSign: true },
  { keyword: "su bardağı", catSlug: "nesneler", positiveSign: true },
  { keyword: "mum", catSlug: "nesneler", positiveSign: true },
  { keyword: "anahtar", catSlug: "nesneler", positiveSign: true },
  { keyword: "kilit", catSlug: "nesneler", positiveSign: false },
  { keyword: "kağıt para", catSlug: "nesneler", positiveSign: true },
  { keyword: "kan", catSlug: "nesneler", positiveSign: false },

  // OLAYLAR
  { keyword: "uçmak", catSlug: "olaylar", positiveSign: true },
  { keyword: "düşmek", catSlug: "olaylar", positiveSign: false },
  { keyword: "koşmak", catSlug: "olaylar", positiveSign: true },
  { keyword: "yüzmek", catSlug: "olaylar", positiveSign: true },
  { keyword: "evlenmek", catSlug: "olaylar", positiveSign: true },
  { keyword: "hamile olmak", catSlug: "olaylar", positiveSign: true },
  { keyword: "doğum yapmak", catSlug: "olaylar", positiveSign: true },
  { keyword: "ölmek", catSlug: "olaylar", positiveSign: false },
  { keyword: "öldürülmek", catSlug: "olaylar", positiveSign: false },
  { keyword: "kavga etmek", catSlug: "olaylar", positiveSign: false },
  { keyword: "ağlamak", catSlug: "olaylar", positiveSign: false },
  { keyword: "gülmek", catSlug: "olaylar", positiveSign: true },
  { keyword: "namaz kılmak", catSlug: "olaylar", positiveSign: true },
  { keyword: "okumak", catSlug: "olaylar", positiveSign: true },
  { keyword: "seyahat etmek", catSlug: "olaylar", positiveSign: true },
  { keyword: "kaybolmak", catSlug: "olaylar", positiveSign: false },
  { keyword: "aranmak", catSlug: "olaylar", positiveSign: false },
  { keyword: "kapıyı kaçırmak", catSlug: "olaylar", positiveSign: false },
  { keyword: "sınava girmek", catSlug: "olaylar", positiveSign: false },
  { keyword: "kazanmak", catSlug: "olaylar", positiveSign: true },
  { keyword: "çarpmak", catSlug: "olaylar", positiveSign: false },
  { keyword: "yanmak", catSlug: "olaylar", positiveSign: false },
  { keyword: "boğulmak", catSlug: "olaylar", positiveSign: false },
  { keyword: "yemek yemek", catSlug: "olaylar", positiveSign: true },
  { keyword: "para bulmak", catSlug: "olaylar", positiveSign: true },
  { keyword: "hırsızlığa uğramak", catSlug: "olaylar", positiveSign: false },
  { keyword: "kaza yapmak", catSlug: "olaylar", positiveSign: false },
  { keyword: "kaçmak", catSlug: "olaylar", positiveSign: false },
  { keyword: "tutuklanmak", catSlug: "olaylar", positiveSign: false },
  { keyword: "şarkı söylemek", catSlug: "olaylar", positiveSign: true },

  // MEKANLAR
  { keyword: "cami", catSlug: "mekanlar", positiveSign: true },
  { keyword: "kilise", catSlug: "mekanlar", positiveSign: false },
  { keyword: "okul", catSlug: "mekanlar", positiveSign: true },
  { keyword: "hastane", catSlug: "mekanlar", positiveSign: false },
  { keyword: "mezarlık", catSlug: "mekanlar", positiveSign: false },
  { keyword: "ev", catSlug: "mekanlar", positiveSign: true },
  { keyword: "yeni ev", catSlug: "mekanlar", positiveSign: true },
  { keyword: "eski ev", catSlug: "mekanlar", positiveSign: false },
  { keyword: "market", catSlug: "mekanlar", positiveSign: true },
  { keyword: "çarşı", catSlug: "mekanlar", positiveSign: true },
  { keyword: "orman", catSlug: "mekanlar", positiveSign: false },
  { keyword: "dağ", catSlug: "mekanlar", positiveSign: true },
  { keyword: "deniz kenarı", catSlug: "mekanlar", positiveSign: true },
  { keyword: "havalimanı", catSlug: "mekanlar", positiveSign: true },
  { keyword: "tren istasyonu", catSlug: "mekanlar", positiveSign: true },
  { keyword: "köprü", catSlug: "mekanlar", positiveSign: true },
  { keyword: "mağara", catSlug: "mekanlar", positiveSign: false },
  { keyword: "bodrum kat", catSlug: "mekanlar", positiveSign: false },
  { keyword: "çatı katı", catSlug: "mekanlar", positiveSign: true },
  { keyword: "bahçe", catSlug: "mekanlar", positiveSign: true },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

function cuid(): string {
  return "c" + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
}

async function callDeepSeek(keyword: string, positiveSign: boolean): Promise<{
  title: string;
  summary: string;
  generalMeaning: string;
  islamicMeaning: string;
  psychMeaning: string;
}> {
  const sign = positiveSign ? "hayırlı" : "dikkat gerektiren";
  const prompt = `Sen Türkiye'nin en iyi rüya tabiri uzmanısın. "${keyword} görmek" rüyası hakkında SEO uyumlu, zengin ve bilgilendirici içerik yaz.

Şu formatta JSON döndür (başka hiçbir şey yazma):
{
  "title": "Rüyada ${keyword.charAt(0).toUpperCase() + keyword.slice(1)} Görmek Ne Anlama Gelir?",
  "summary": "2-3 cümlelik özet. Bu rüyanın ${sign} bir işaret olduğunu belirt.",
  "generalMeaning": "En az 400 kelime. Rüyada ${keyword} görmenin genel anlamı, farklı senaryolar (rengi, boyutu, davranışı vb.), kişinin hayatına yansıması. Akıcı paragraflar halinde yaz.",
  "islamicMeaning": "En az 300 kelime. İslami kaynaklara göre ${keyword} rüyasının anlamı, hadisler ve alimlerden görüşler, hayırlı/şer yorumlar. Paragraflar halinde yaz.",
  "psychMeaning": "En az 250 kelime. Modern psikoloji ve Carl Jung perspektifinden ${keyword} sembolünün bilinçdışı anlamı, kişinin iç dünyasına yansıması. Paragraflar halinde yaz."
}`;

  const response = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    throw new Error(`DeepSeek API error: ${response.status} ${await response.text()}`);
  }

  const data = await response.json() as { choices: { message: { content: string } }[] };
  const raw = data.choices[0].message.content.trim();

  // Kod bloklarını temizle
  const content = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "").trim();

  // JSON parse dene
  try {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("no JSON object found");
    return JSON.parse(jsonMatch[0]);
  } catch {
    // Fallback: alanları regex ile ayıkla
    const extract = (field: string) => {
      const m = content.match(new RegExp(`"${field}"\\s*:\\s*"([\\s\\S]*?)"(?=\\s*,\\s*"[a-z]|\\s*\\})`));
      return m ? m[1].replace(/\\n/g, "\n").replace(/\\"/g, '"') : "";
    };
    const title = extract("title") || `Rüyada ${keyword.charAt(0).toUpperCase() + keyword.slice(1)} Görmek`;
    const summary = extract("summary");
    const generalMeaning = extract("generalMeaning");
    const islamicMeaning = extract("islamicMeaning");
    const psychMeaning = extract("psychMeaning");
    if (!generalMeaning) throw new Error(`JSON parse failed for "${keyword}": ${content.slice(0, 200)}`);
    return { title, summary, generalMeaning, islamicMeaning, psychMeaning };
  }
}

async function getCategoryId(slug: string): Promise<string> {
  const result = await db.execute({ sql: "SELECT id FROM DreamCategory WHERE slug = ?", args: [slug] });
  if (!result.rows[0]) throw new Error(`Category not found: ${slug}`);
  return result.rows[0].id as string;
}

async function dreamExists(slug: string): Promise<boolean> {
  const result = await db.execute({ sql: "SELECT id FROM Dream WHERE slug = ?", args: [slug] });
  return result.rows.length > 0;
}

async function insertDream(params: {
  id: string; slug: string; title: string; keyword: string;
  summary: string; generalMeaning: string; islamicMeaning: string;
  psychMeaning: string; positiveSign: boolean; categoryId: string;
}) {
  await db.execute({
    sql: `INSERT INTO Dream (id, slug, title, keyword, summary, generalMeaning, islamicMeaning, psychMeaning, positiveSign, categoryId, viewCount, createdAt, updatedAt)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, datetime('now'), datetime('now'))`,
    args: [
      params.id, params.slug, params.title, params.keyword,
      params.summary, params.generalMeaning, params.islamicMeaning,
      params.psychMeaning, params.positiveSign ? 1 : 0, params.categoryId,
    ],
  });
}

async function main() {
  console.log(`\n🚀 ${DREAMS.length} rüya için içerik üretimi başlıyor...\n`);

  let success = 0;
  let skipped = 0;
  let errors = 0;

  for (let i = 0; i < DREAMS.length; i++) {
    const { keyword, catSlug, positiveSign } = DREAMS[i];
    const slug = `${slugify(keyword)}-gormek`;

    process.stdout.write(`[${i + 1}/${DREAMS.length}] "${keyword}" → `);

    // Zaten varsa atla
    if (await dreamExists(slug)) {
      console.log("⏭️  zaten var, atlanıyor");
      skipped++;
      continue;
    }

    try {
      const content = await callDeepSeek(keyword, positiveSign);
      const categoryId = await getCategoryId(catSlug);

      await insertDream({
        id: cuid(),
        slug,
        title: content.title,
        keyword,
        summary: content.summary,
        generalMeaning: content.generalMeaning,
        islamicMeaning: content.islamicMeaning,
        psychMeaning: content.psychMeaning,
        positiveSign,
        categoryId,
      });

      console.log(`✅ eklendi (${content.generalMeaning.length + content.islamicMeaning.length + content.psychMeaning.length} karakter)`);
      success++;

      // Rate limit için kısa bekleme
      await new Promise(r => setTimeout(r, 300));
    } catch (err) {
      console.log(`❌ hata: ${(err as Error).message.slice(0, 80)}`);
      errors++;
      await new Promise(r => setTimeout(r, 1000));
    }
  }

  console.log(`\n${"═".repeat(50)}`);
  console.log(`✅ Eklendi:   ${success}`);
  console.log(`⏭️  Atlandı:  ${skipped}`);
  console.log(`❌ Hata:      ${errors}`);
  console.log(`📚 Toplam DB'deki rüya: ${success + skipped + 27} (seed dahil)`);
}

main().catch(e => { console.error(e); process.exit(1); });
