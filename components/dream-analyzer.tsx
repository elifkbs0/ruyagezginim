"use client";

import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";

function parseAnalysis(text: string): { heading: string; body: string }[] {
  const sections: { heading: string; body: string }[] = [];
  const lines = text.split("\n");
  let current: { heading: string; body: string } | null = null;

  for (const line of lines) {
    const headingMatch = line.match(/^#{1,3}\s+(.+)/);
    if (headingMatch) {
      if (current) sections.push(current);
      current = { heading: headingMatch[1].trim(), body: "" };
    } else if (current) {
      current.body += (current.body ? "\n" : "") + line;
    }
  }
  if (current) sections.push(current);
  return sections.filter((s) => s.body.trim());
}

export function DreamAnalyzer() {
  const [dream, setDream] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleAnalyze() {
    if (dream.trim().length < 10) {
      setError("Lütfen rüyanızı daha ayrıntılı anlatın (en az 10 karakter).");
      return;
    }
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/analyze-dream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dream }),
      });
      const data = await res.json() as { analysis?: string; error?: string };
      if (!res.ok || data.error) {
        setError(data.error ?? "Bir hata oluştu.");
      } else {
        setResult(data.analysis ?? "");
      }
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  const sections = result ? parseAnalysis(result) : [];

  return (
    <section className="bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-100 rounded-2xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-white text-lg shrink-0">
          🔮
        </div>
        <div>
          <h2 className="text-lg font-black text-gray-900" style={{ letterSpacing: "-0.03em" }}>
            Rüyanı Yapay Zeka ile Analiz Et
          </h2>
          <p className="text-xs text-gray-500">İslami, psikolojik ve sembolik yorum</p>
        </div>
      </div>

      <textarea
        value={dream}
        onChange={(e) => setDream(e.target.value)}
        placeholder="Rüyanızı buraya yazın... Örn: Rüyamda büyük bir denizin kenarında duruyordum, dalgalar ayaklarıma kadar geliyordu ve çok huzur hissediyordum."
        rows={4}
        className="w-full mt-5 rounded-xl border border-violet-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-violet-400 resize-none"
      />

      <div className="flex items-center justify-between mt-3">
        <span className="text-xs text-gray-400">{dream.length} karakter</span>
        <button
          onClick={handleAnalyze}
          disabled={loading || dream.trim().length < 10}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-300 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
        >
          {loading ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Analiz ediliyor...
            </>
          ) : (
            <>
              <Sparkles size={15} />
              Rüyamı Analiz Et
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="mt-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      {sections.length > 0 && (
        <div className="mt-6 space-y-4">
          <div className="border-t border-violet-200 pt-5">
            <p className="text-xs text-gray-400 mb-4 italic">
              * Bu analiz yapay zeka tarafından üretilmiş olup dinî fetva veya tıbbi tavsiye niteliği taşımaz.
            </p>
            {sections.map((s, i) => (
              <div key={i} className="bg-white border border-violet-100 rounded-xl p-4 mb-3">
                <h3 className="font-bold text-gray-900 text-sm mb-2">{s.heading}</h3>
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{s.body.trim()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
