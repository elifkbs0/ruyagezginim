import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { dream } = await req.json();

  if (!dream || typeof dream !== "string" || dream.trim().length < 10) {
    return NextResponse.json({ error: "Lütfen rüyanızı daha ayrıntılı anlatın." }, { status: 400 });
  }

  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Servis şu an kullanılamıyor." }, { status: 503 });
  }

  const prompt = `Kullanıcı şu rüyayı anlattı: "${dream.trim()}"

Bu rüyayı aşağıdaki başlıklarda detaylıca analiz et. Her bölümü net bir başlıkla ayır. Türkçe yaz, samimi ve bilgilendirici bir dil kullan.

## 🌙 Rüyanın Genel Yorumu
Rüyanın genel anlamını 2-3 cümleyle özetle.

## 📖 İslami Yorum
İslami kaynaklara ve rüya tabirine göre bu rüyanın anlamını açıkla. İbn-i Sirin gibi alimlerin yorumlarına atıfta bulunabilirsin.

## 🧠 Psikolojik Analiz
Carl Jung ve modern psikoloji perspektifinden bu rüyanın ne anlama geldiğini açıkla. Bilinçaltı mesajları, duygusal durumlar.

## ✨ Olumlu İşaretler
Bu rüyada hayra yorulan semboller veya işaretler neler?

## ⚠️ Dikkat Edilmesi Gerekenler
Rüyanın uyarı niteliğinde olabilecek unsurları varsa belirt.

## 💡 Tavsiye
Rüyayı gören kişiye pratik bir tavsiye ver.

Her bölüm için 3-5 cümle yaz. Kesinlikle tıbbi veya dinî fetva verme, yorum olduğunu belirt.`;

  try {
    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1200,
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Analiz yapılamadı, lütfen tekrar deneyin." }, { status: 502 });
    }

    const data = (await response.json()) as { choices: { message: { content: string } }[] };
    const analysis = data.choices[0].message.content.trim();

    return NextResponse.json({ analysis });
  } catch {
    return NextResponse.json({ error: "Bir hata oluştu, lütfen tekrar deneyin." }, { status: 500 });
  }
}
