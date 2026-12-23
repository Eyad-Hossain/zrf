"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Menu, X, LayoutDashboard, Building2, Landmark } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Community Overview", icon: LayoutDashboard },
  { href: "/entrepreneur", label: "Entrepreneur Portal", icon: Building2 },
  { href: "/gov-monitor", label: "Gov Oversight", icon: Landmark },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/95 backdrop-blur border-b border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-md shadow-amber-500/20">
              <Sun className="w-5 h-5" />
            </div>
            <div className="leading-none">
              <div className="font-extrabold tracking-tight text-white text-lg">
                Solar<span className="text-amber-400">Grid</span>
              </div>
              <div className="mt-1 text-[10px] text-slate-400 tracking-wide hidden sm:block">
                LOCAL SOLAR, GOVERNED RIGHT
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => {
              const Icon = l.icon;
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-amber-400" : "text-slate-400"}`} />
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
              ES 022 · Gov-Monitored
            </span>
          </div>

          <button
            className="md:hidden p-2 text-slate-200"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 pt-2 border-t border-slate-800">
            <nav className="flex flex-col gap-1">
              {links.map((l) => {
                const Icon = l.icon;
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg ${
                      active ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? "text-amber-400" : "text-slate-400"}`} />
                    {l.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-3 px-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
                ES 022 · Gov-Monitored
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
