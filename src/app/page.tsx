import Link from "next/link";
import { Footer } from "@/components/Footer";
import { getTotals, nodes } from "@/lib/data";
import {
  Sun,
  Zap,
  ShieldCheck,
  Users,
  ArrowRight,
  Home as HomeIcon,
  Activity,
  Radio,
  Landmark,
  PlugZap,
  TrendingDown,
  BadgeCheck,
  Leaf,
} from "lucide-react";

const totals = getTotals();

const steps = [
  {
    number: "01",
    title: "Solar Generation",
    desc: "Local entrepreneurs run medium-scale solar plants that generate clean electricity for the neighborhood.",
    icon: Sun,
    color: "bg-amber-50 text-amber-600 border-amber-200",
  },
  {
    number: "02",
    title: "Smart Metering",
    desc: "Smart meters record real-time usage for every connected household cluster, automatically and transparently.",
    icon: Radio,
    color: "bg-blue-50 text-blue-600 border-blue-200",
  },
  {
    number: "03",
    title: "Gov Monitoring",
    desc: "Government authorities monitor production, distribution, and tariff compliance through a live dashboard.",
    icon: Landmark,
    color: "bg-emerald-50 text-emerald-600 border-emerald-200",
  },
  {
    number: "04",
    title: "Neighborhood Supply",
    desc: "Around 100 nearby families receive reliable, affordable solar power at a regulated fair price.",
    icon: PlugZap,
    color: "bg-slate-50 text-slate-700 border-slate-200",
  },
];

export default function Home() {
  const compliant = nodes.filter((n) => n.status === "Compliant").length;
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-emerald-100/50 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 mb-5">
                <ShieldCheck className="w-3.5 h-3.5" />
                ZRF 3rd Annual Science Fair 2026 &middot; Dhaka Division &middot; ES 022
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.08]">
                Local Business
                <span className="block text-amber-500">= Community Power.</span>
              </h1>
              <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-xl">
                SolarGrid connects medium-scale local solar entrepreneurs to ~100 nearby
                households under transparent government oversight and a fair, regulated tariff.
              </p>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed max-w-xl">
                A practical model between large power plants and individual rooftop solar &mdash;
                built to make clean energy local, affordable, and accountable.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/entrepreneur"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors shadow-sm"
                >
                  <Activity className="w-4 h-4" />
                  View Live Portal
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/gov-monitor"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <Landmark className="w-4 h-4 text-slate-600" />
                  Gov Oversight
                </Link>
              </div>
            </div>

            <div className="card p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Community energy snapshot</p>
                  <p className="text-xs text-slate-500 mt-0.5">Live local distribution at a glance</p>
                </div>
                <span className="pill pill-green">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
                  System Live
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 items-stretch">
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <div className="flex items-center gap-2 text-amber-700 mb-2">
                    <Sun className="w-4 h-4" />
                    <span className="text-[11px] font-semibold">Producers</span>
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{totals.totalNodes}</p>
                  <p className="text-[11px] text-slate-500 mt-1">local solar nodes</p>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="w-full space-y-3">
                    <div className="h-px bg-gradient-to-r from-amber-400 via-emerald-400 to-blue-400" />
                    <div className="mx-auto w-max rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm text-center">
                      <Landmark className="w-4 h-4 text-slate-700 mx-auto mb-1" />
                      <p className="text-[9px] font-bold text-slate-700 uppercase tracking-wide leading-tight">Govt.<br />Monitor</p>
                    </div>
                    <div className="h-px bg-gradient-to-r from-amber-400 via-emerald-400 to-blue-400" />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">regulated</p>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                  <div className="flex items-center gap-2 text-blue-700 mb-2">
                    <HomeIcon className="w-4 h-4" />
                    <span className="text-[11px] font-semibold">Households</span>
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 tabular-nums">~100</p>
                  <p className="text-[11px] text-slate-500 mt-1">families powered</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 pt-5 border-t border-slate-200">
                <div>
                  <p className="text-xl font-extrabold text-amber-600 tabular-nums">{totals.currentOutput} kW</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Live generation</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-slate-900 tabular-nums">৳{totals.regulatedTariff.toFixed(2)}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Per kWh (regulated)</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-emerald-600 tabular-nums">{compliant}/{totals.totalNodes}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Nodes compliant</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid sm:grid-cols-3 gap-4 py-10">
          <div className="card card-hover p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Families powered</p>
                <p className="mt-2 text-3xl font-extrabold text-slate-900 tabular-nums">~100</p>
                <p className="mt-2 text-sm text-slate-500">Nearby households connected to local solar supply.</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Users className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="card card-hover p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Gov-regulated tariff</p>
                <p className="mt-2 text-3xl font-extrabold text-slate-900 tabular-nums">৳12.50<span className="text-base font-semibold text-slate-500">/kWh</span></p>
                <p className="mt-2 text-sm text-slate-500">Fair, transparent pricing set and monitored by government.</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
                <BadgeCheck className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="card card-hover p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Grid load reduction</p>
                <p className="mt-2 text-3xl font-extrabold text-slate-900 tabular-nums">38%</p>
                <p className="mt-2 text-sm text-slate-500">Less pressure on the national grid in the served community.</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <TrendingDown className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
          <div className="max-w-2xl">
            <p className="section-kicker mb-2">How SolarGrid works</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              From sunlight to a fair, monitored supply
            </h2>
            <p className="mt-3 text-slate-600">
              Four simple steps connect local solar producers to households, with government oversight
              at the center of every transaction.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${step.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-slate-300 tabular-nums">{step.number}</span>
                  </div>
                  <h3 className="font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 -right-3 text-slate-300">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact + Why */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="section-kicker mb-2">Why it matters</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Clean energy that stays local and accountable
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Instead of relying only on large power plants or individual home systems, SolarGrid
              creates a medium-scale, community-based model. Local businessmen invest in solar,
              families get reliable power, and the government keeps pricing and distribution fair.
            </p>
            <div className="mt-6 space-y-4">
              {[
                { icon: Leaf, title: "Renewable and local", desc: "Increases solar energy use in the community and cuts dependence on fossil fuels." },
                { icon: ShieldCheck, title: "Transparent by design", desc: "Every unit generated, sold, and billed is visible through government monitoring." },
                { icon: Zap, title: "Reliable for families", desc: "Around 100 households receive steady power from nearby producers, easing national grid load." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{item.title}</p>
                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card p-6 sm:p-7">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-semibold text-slate-900">Active local nodes</h3>
                <p className="text-xs text-slate-500 mt-0.5">Sample network across Dhaka Division</p>
              </div>
              <Link href="/gov-monitor" className="text-sm font-medium text-amber-700 hover:text-amber-800 inline-flex items-center gap-1">
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-3">
              {nodes.map((n) => (
                <div key={n.id} className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${n.status === "Compliant" ? "bg-emerald-500" : n.status === "Alert" ? "bg-red-500" : "bg-amber-500"}`} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{n.name}</p>
                      <p className="text-xs text-slate-500">{n.location} &middot; {n.families} families</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-slate-900 tabular-nums">{n.currentKw} kW</p>
                    <p className={`text-[11px] font-medium ${n.status === "Compliant" ? "text-emerald-600" : n.status === "Alert" ? "text-red-600" : "text-amber-600"}`}>{n.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-800">Demo note:</span> This platform uses simulated live data to demonstrate how SolarGrid would monitor production, distribution, and tariff compliance in real time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
