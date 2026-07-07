import React, { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenContact: (initialProblemType?: string) => void;
}

export default function Header({ onOpenContact }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 88, behavior: "smooth" });
  };

  const nav = [
    ["หน้าแรก", "hero"],
    ["เกี่ยวกับ", "about"],
    ["ปัญหาหน้างาน", "problems"],
    ["ผลิตภัณฑ์", "products"],
  ];

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${isScrolled ? "bg-white/90 py-3 shadow-sm backdrop-blur-xl" : "bg-white/70 py-5 backdrop-blur-md"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#hero" onClick={(e) => scrollTo(e, "hero")} className="flex items-center gap-3">
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-yellow-300 via-orange-400 to-fuchsia-500" />
            <span className="text-[11px] font-extrabold tracking-[0.18em] text-slate-900">INNOVAC</span>
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="text-xs text-slate-500">บริษัท อินโนแวค กรุ๊ป จำกัด</p>
            <p className="text-sm font-bold tracking-wide text-slate-950">Industrial Paint & Chemicals</p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={(e) => scrollTo(e, id)} className="text-sm font-semibold text-slate-600 transition hover:text-cyan-700">
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <button onClick={() => onOpenContact("ขอใบเสนอราคา")} className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-slate-800">
            ขอใบเสนอราคา <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="rounded-xl border border-slate-200 bg-white p-2 text-slate-900 md:hidden" aria-label="Toggle menu">
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mx-4 mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl md:hidden">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={(e) => scrollTo(e, id)} className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              {label}
            </a>
          ))}
          <button onClick={() => { setIsMobileMenuOpen(false); onOpenContact("ขอใบเสนอราคา"); }} className="mt-2 w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white">
            ขอใบเสนอราคา
          </button>
        </div>
      )}
    </header>
  );
}
