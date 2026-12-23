"use client";

import { useEffect, useMemo, useState } from "react";
import { Footer } from "@/components/Footer";
import { householdClusters, makeTelemetry, nodes, REGULATED_TARIFF } from "@/lib/data";
import {
  Sun,
  Zap,
  Home,
  Battery,
  MapPin,
  Clock,
  BadgeCheck,
  ArrowUpRight,
  ToggleLeft,
  ToggleRight,
  Wallet,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type TelemetryPoint = { hour: string; generationKw: number; demandKw: number; batteryPct: number };

const node = nodes.find((n) => n.id === "SG-DH04")!;

function formatBdt(n: number) {
  return "৳" + n.toLocaleString("en-BD");
}

type TooltipPayload = { name?: string; value?: number | string; color?: string };
type TooltipProps = { active?: boolean; payload?: TooltipPayload[]; label?: string };
function ChartTooltip({ active, payload, label }: TooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg text-xs">
        <p className="font-semibold text-slate-800 mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} className="flex items-center gap-2" style={{ color: p.color }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            {p.name}: <span className="font-semibold text-slate-900 tabular-nums">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
}

export default function EntrepreneurPage() {
  const [reserveMode, setReserveMode] = useState(false);
  const [tick, setTick] = useState(0);
  const [live, setLive] = useState<{ generationKw: number; demandKw: number; batteryPct: number } | null>(null);

  // Simulate "live" updates
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const applyFallback = () => {
      const t = makeTelemetry(tick);
      const now = t[new Date().getHours()];
      if (!cancelled) {
        setLive({ generationKw: now.generationKw, demandKw: now.demandKw, batteryPct: now.batteryPct });
      }
    };

    // Pull from our own API to demonstrate the endpoint works
    fetch("/api/telemetry", { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error("Telemetry request failed");
        return r.json();
      })
      .then((d) => {
        if (!cancelled && d?.current) setLive(d.current);
      })
      .catch(() => {
        applyFallback();
      });

    return () => {
      cancelled = true;
    };
  }, [tick]);

  const telemetry: TelemetryPoint[] = useMemo(() => {
    const base = makeTelemetry(2);
    if (!reserveMode) return base;
    // Peak-shaving: cap demand peaks by shifting some load, keep a higher battery floor
    return base.map((p) => ({
      ...p,
      demandKw: p.demandKw > 26 ? Math.round((p.demandKw - 3) * 10) / 10 : p.demandKw,
      batteryPct: Math.min(100, p.batteryPct + 6),
    }));
  }, [reserveMode]);

  const currentGen = live?.generationKw ?? node.currentKw;
  const currentDemand = live?.demandKw ?? 24.5;
  const batteryPct = live?.batteryPct ?? node.batteryPct;
  const netExport = Math.max(0, Math.round((currentGen - currentDemand) * 10) / 10);

  const totalKwh = householdClusters.reduce((a, c) => a + c.kwhThisMonth, 0);
  const totalBill = householdClusters.reduce((a, c) => a + c.amountBdt, 0);
  const paidCount = householdClusters.filter((c) => c.status === "Paid").length;

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div>
            <p className="section-kicker mb-2">Entrepreneur / Local Business Portal</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {node.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4" />{node.location}</span>
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="w-4 h-4 text-emerald-500" />Node {node.id}</span>
              <span className="inline-flex items-center gap-1.5"><Home className="w-4 h-4" />{node.families} households connected</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="pill pill-green">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
              Live telemetry
            </span>
            <span className="text-xs text-slate-500 inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Updates every 5s
            </span>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Live generation</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">{currentGen.toFixed(1)} <span className="text-base font-semibold text-slate-500">kW</span></p>
                <p className="mt-1 text-xs text-slate-500">of {node.capacityKw} kW capacity</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
                <Sun className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min(100, (currentGen / node.capacityKw) * 100)}%` }} />
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Neighborhood demand</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">{currentDemand.toFixed(1)} <span className="text-base font-semibold text-slate-500">kW</span></p>
                <p className="mt-1 text-xs text-emerald-600 inline-flex items-center gap-1"><ArrowUpRight className="w-3 h-3" />{netExport.toFixed(1)} kW surplus</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Home className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Battery reserve</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">{batteryPct}<span className="text-base font-semibold text-slate-500">%</span></p>
                <p className="mt-1 text-xs text-slate-500">{reserveMode ? "Peak-shaving active" : "Standard mode"}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Battery className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${batteryPct}%` }} />
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Today&apos;s energy</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">{node.todayKwh} <span className="text-base font-semibold text-slate-500">kWh</span></p>
                <p className="mt-1 text-xs text-slate-500">Month: {node.monthKwh.toLocaleString("en-BD")} kWh</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
                <Zap className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Chart + controls */}
        <div className="grid lg:grid-cols-3 gap-5 mb-6">
          <div className="card p-5 lg:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
              <div>
                <h2 className="text-base font-semibold text-slate-900">Solar generation vs. neighborhood demand</h2>
                <p className="text-sm text-slate-500 mt-1">24-hour simulated telemetry for Node {node.id} (kW)</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" />Generation</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" />Demand</span>
              </div>
            </div>
            <div className="h-72 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={telemetry} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gGen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gDem" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="hour" tickLine={false} axisLine={false} interval={2} />
                  <YAxis tickLine={false} axisLine={false} unit=" kW" width={55} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="generationKw" name="Generation" stroke="#F59E0B" strokeWidth={2.5} fill="url(#gGen)" />
                  <Area type="monotone" dataKey="demandKw" name="Demand" stroke="#3B82F6" strokeWidth={2} fill="url(#gDem)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="text-base font-semibold text-slate-900">Node controls</h2>
            <p className="text-sm text-slate-500 mt-1 mb-5">Manage local supply behavior for this plant.</p>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Peak-shaving / battery reserve</p>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Smooth evening demand peaks by drawing from battery reserve. Helps keep supply stable for all 28 households.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setReserveMode((v) => !v)}
                className={`mt-4 w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  reserveMode
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-white border border-slate-300 text-slate-800 hover:bg-slate-100"
                }`}
              >
                {reserveMode ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                {reserveMode ? "Reserve mode: ON" : "Reserve mode: OFF"}
              </button>
              <p className="mt-3 text-[11px] text-slate-500">
                {reserveMode ? "Active: evening peak demand reduced, battery floor raised." : "Tap to simulate peak-shaving during high-demand hours."}
              </p>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Operator</span>
                <span className="font-medium text-slate-900">{node.entrepreneur}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Regulated tariff</span>
                <span className="font-semibold text-emerald-700 tabular-nums">৳{REGULATED_TARIFF.toFixed(2)}/kWh</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Uptime</span>
                <span className="font-medium text-slate-900 tabular-nums">{node.uptime}%</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-slate-500">Compliance</span>
                <span className="pill pill-green">Compliant</span>
              </div>
            </div>
          </div>
        </div>

        {/* Billing table */}
        <div className="card p-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-amber-600" />
                Smart metering &amp; billing
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Household cluster usage for Node {node.id}. Bills auto-calculated at the government-regulated tariff (৳{REGULATED_TARIFF.toFixed(2)}/kWh).
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="pill pill-green">{paidCount} paid</span>
              <span className="pill pill-amber">{householdClusters.length - paidCount} pending</span>
            </div>
          </div>

          <div className="table-wrap -mx-5 px-5">
            <table>
              <thead>
                <tr>
                  <th>Cluster</th>
                  <th>Households</th>
                  <th>Meter ID</th>
                  <th>Usage (month)</th>
                  <th>Tariff</th>
                  <th>Amount</th>
                  <th>Last reading</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {householdClusters.map((c) => (
                  <tr key={c.id}>
                    <td className="font-medium text-slate-900">{c.cluster}</td>
                    <td className="tabular-nums">{c.households}</td>
                    <td className="font-mono text-xs text-slate-600">{c.meterId}</td>
                    <td className="tabular-nums">{c.kwhThisMonth.toLocaleString("en-BD")} kWh</td>
                    <td className="tabular-nums">৳{c.tariffBdt.toFixed(2)}</td>
                    <td className="font-semibold text-slate-900 tabular-nums">{formatBdt(c.amountBdt)}</td>
                    <td className="text-slate-500 text-xs">{c.lastReading}</td>
                    <td>
                      <span className={`pill ${c.status === "Paid" ? "pill-green" : c.status === "Due" ? "pill-amber" : "pill-red"}`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm">
            <p className="text-slate-500">
              Total this month: <span className="font-semibold text-slate-900 tabular-nums">{totalKwh.toLocaleString("en-BD")} kWh</span> &middot; <span className="font-semibold text-slate-900 tabular-nums">{formatBdt(totalBill)}</span>
            </p>
            <p className="text-xs text-slate-500 inline-flex items-center gap-1.5">
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" />
              All bills calculated at the government-regulated rate
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
