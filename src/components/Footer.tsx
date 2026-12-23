import { Sun } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-slate-900 text-lg">
                Solar<span className="text-amber-600">Grid</span>
              </div>
              <p className="text-xs text-slate-500">
                A Government-Monitored Local Solar Electricity Distribution System
              </p>
            </div>
          </div>
          <div className="text-sm text-slate-600 md:text-right">
            <p className="font-medium text-slate-800">
              Team: Afia Jahin Rupali (Lead), Md. Arif Hossain, Abir Hasan Rifat
            </p>
            <p className="mt-1 text-slate-500">
              ZRF 3rd Annual Science Fair 2026 &ndash; Dhaka Division &middot; Reg: ES 022
            </p>
          </div>
        </div>
        <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <p>&copy; 2026 SolarGrid. Community renewable energy, transparently governed.</p>
          <p className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Demo platform &middot; simulated live data
          </p>
        </div>
      </div>
    </footer>
  );
}
