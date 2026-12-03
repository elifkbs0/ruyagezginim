"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Menu, X, Moon } from "lucide-react";

export function Header() {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/ara?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <header className="bg-white border-b border-violet-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-4">

        {/* Logo */}
        <Link href="/" className="shrink-0 flex items-center gap-1.5">
          <Moon size={18} className="text-violet-600 fill-violet-100" />
          <span className="font-black text-xl" style={{ color: "#7C3AED", letterSpacing: "-0.04em" }}>
            Rüya
          </span>
          <span className="font-black text-xl text-gray-900" style={{ letterSpacing: "-0.04em" }}>
            Gezginim
          </span>
        </Link>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex-1 max-w-xl flex items-center border border-gray-200 rounded-lg px-3 h-9 gap-2 focus-within:border-violet-400 transition-colors bg-white"
        >
          <Search size={14} className="text-gray-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rüya ara... (köpek, yılan, uçmak...)"
            className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400"
          />
          <button
            type="submit"
            className="text-xs font-semibold text-white px-3 py-1 rounded"
            style={{ backgroundColor: "#7C3AED" }}
          >
            Ara
          </button>
        </form>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex items-center gap-5 shrink-0">
          <Link href="/ruya" className="text-sm text-gray-600 hover:text-violet-700 font-medium transition-colors">
            Rüya Tabirleri
          </Link>
          <Link href="/burc" className="text-sm text-gray-600 hover:text-violet-700 font-medium transition-colors">
            Burçlar
          </Link>
        </nav>

        <button
          className="md:hidden text-gray-500 p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menü"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-violet-50 bg-white px-4 py-3 space-y-1">
          <Link href="/ruya" className="block text-sm text-gray-700 py-2 font-medium" onClick={() => setMobileOpen(false)}>
            Rüya Tabirleri
          </Link>
          <Link href="/burc" className="block text-sm text-gray-700 py-2 font-medium" onClick={() => setMobileOpen(false)}>
            Burçlar
          </Link>
        </div>
      )}
    </header>
  );
}
