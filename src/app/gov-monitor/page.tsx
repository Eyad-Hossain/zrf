"use client";

import { useMemo, useState } from "react";
import { Footer } from "@/components/Footer";
import { auditLog, nodes as initialNodes, TARIFF_CAP } from "@/lib/data";
import {
  Landmark,
  ShieldCheck,
  AlertTriangle,
  Wrench,
  Download,
  MapPin,
  Users,
  BadgeCheck,
  XCircle,
  Clock,
  FileText,
  Activity,
  Filter,
} from "lucide-react";

type FilterStatus = "All" | "Compliant" | "Alert" | "Maintenance";


export default function GovMonitorPage() {
  const [filter, setFilter] = useState<FilterStatus>("All");
  const [logFilter, setLogFilter] = useState<string>("All");

  const totals = useMemo(() => {
    const totalFamilies = initialNodes.reduce((a, n) => a + n.families, 0);
    const compliant = initialNodes.filter((n) => n.status === "Compliant").length;
    const alerts = initialNodes.filter((n) => n.status === "Alert").length;
    const maintenance = initialNodes.filter((n) => n.status === "Maintenance").length;
    const totalOutput = initialNodes.reduce((a, n) => a + n.currentKw, 0);
    const totalCapacity = initialNodes.reduce((a, n) => a + n.capacityKw, 0);
    return { totalFamilies, compliant, alerts, maintenance, totalOutput, totalCapacity };
  }, []);

  const filteredNodes = useMemo(
    () => (filter === "All" ? initialNodes : initialNodes.filter((n) => n.status === filter)),
    [filter]
  );

  const filteredLog = useMemo(
    () => (logFilter === "All" ? auditLog : auditLog.filter((l) => l.result === logFilter)),
    [logFilter]
  );

  function exportCsv() {
    const header = [
      "Node ID",
      "Name",
      "Location",
      "Entrepreneur",
      "Capacity (kW)",
      "Current Output (kW)",
      "Families",
      "Month kWh",
      "Tariff (BDT/kWh)",
      "Tariff Cap (BDT/kWh)",
      "Tariff Compliant",
      "Status",
      "Uptime (%)",
    ];
    const rows = initialNodes.map((n) => [
      n.id,
      n.name,
      n.location,
      n.entrepreneur,
      n.capacityKw,
      n.currentKw,
      n.families,
      n.monthKwh,
      n.tariffBdt.toFixed(2),
      TARIFF_CAP.toFixed(2),
      n.tariffBdt <= TARIFF_CAP ? "YES" : "NO",
      n.status,
      n.uptime,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "solargrid-compliance-summary.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div>
            <p className="section-kicker mb-2">Government Oversight Dashboard</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Regional monitoring &amp; tariff compliance
            </h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Monitor local solar nodes across the Dhaka Division, verify tariff compliance, and review
              automated audit activity in one place.
            </p>
          </div>
          <button
            onClick={exportCsv}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            Export compliance summary (CSV)
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Nodes monitored</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">{initialNodes.length}</p>
                <p className="mt-1 text-xs text-slate-500">Across Dhaka Division</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
                <Landmark className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Compliant nodes</p>
                <p className="mt-2 text-2xl font-extrabold text-emerald-600 tabular-nums">{totals.compliant}<span className="text-slate-400 text-base font-semibold">/{initialNodes.length}</span></p>
                <p className="mt-1 text-xs text-slate-500">Within tariff &amp; operating rules</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Active alerts</p>
                <p className="mt-2 text-2xl font-extrabold text-red-600 tabular-nums">{totals.alerts}</p>
                <p className="mt-1 text-xs text-slate-500">Tariff or operation issues flagged</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600">
                <AlertTriangle className="w-5 h-5" />
              </div>
            </div>
          </div>
          <div className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Families covered</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">{totals.totalFamilies}</p>
                <p className="mt-1 text-xs text-slate-500">Live output: <span className="tabular-nums font-medium text-slate-700">{totals.totalOutput} kW</span></p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Users className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 mb-6">
          {/* Regional nodes */}
          <div className="card p-5 lg:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
              <div>
                <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  Regional solar nodes
                </h2>
                <p className="text-sm text-slate-500 mt-1">Registered community micro-plants under government monitoring.</p>
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-400" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as FilterStatus)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
                >
                  <option value="All">All statuses</option>
                  <option value="Compliant">Compliant</option>
                  <option value="Alert">Alert</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              {filteredNodes.map((n) => {
                const pct = Math.round((n.currentKw / n.capacityKw) * 100);
                const tariffOk = n.tariffBdt <= TARIFF_CAP;
                return (
                  <div key={n.id} className="rounded-xl border border-slate-200 p-4 hover:bg-slate-50/70 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${
                          n.status === "Compliant" ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                          : n.status === "Alert" ? "bg-red-50 border-red-200 text-red-600"
                          : "bg-amber-50 border-amber-200 text-amber-600"
                        }`}>
                          {n.status === "Compliant" ? <ShieldCheck className="w-5 h-5" /> : n.status === "Alert" ? <AlertTriangle className="w-5 h-5" /> : <Wrench className="w-5 h-5" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-slate-900">{n.name}</h3>
                            <span className={`pill ${n.status === "Compliant" ? "pill-green" : n.status === "Alert" ? "pill-red" : "pill-amber"}`}>{n.status}</span>
                          </div>
                          <p className="text-sm text-slate-500 mt-0.5">{n.id} &middot; {n.entrepreneur}</p>
                          <p className="text-xs text-slate-500 mt-1 inline-flex items-center gap-1"><MapPin className="w-3 h-3" />{n.location}</p>
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-lg font-bold text-slate-900 tabular-nums">{n.currentKw} <span className="text-sm font-medium text-slate-500">kW</span></p>
                        <p className="text-xs text-slate-500">of {n.capacityKw} kW capacity</p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="flex justify-between text-[11px] text-slate-500 mb-1.5">
                        <span>Live output</span>
                        <span className="tabular-nums font-medium text-slate-700">{n.status === "Maintenance" ? "Paused for maintenance" : `${pct}% load`}</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${n.status === "Maintenance" ? "bg-amber-400" : n.status === "Alert" ? "bg-red-400" : "bg-emerald-500"}`}
                          style={{ width: `${n.status === "Maintenance" ? 100 : Math.max(2, pct)}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4 border-t border-slate-100 text-sm">
                      <div>
                        <p className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold">Families</p>
                        <p className="mt-0.5 font-medium text-slate-900 tabular-nums">{n.families}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold">Month energy</p>
                        <p className="mt-0.5 font-medium text-slate-900 tabular-nums">{n.monthKwh.toLocaleString("en-BD")} kWh</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold">Tariff</p>
                        <p className={`mt-0.5 font-semibold tabular-nums ${tariffOk ? "text-slate-900" : "text-red-600"}`}>৳{n.tariffBdt.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold">Tariff check</p>
                        <p className="mt-0.5">
                          {tariffOk ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium text-xs"><BadgeCheck className="w-3.5 h-3.5" />Within cap</span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-red-600 font-medium text-xs"><XCircle className="w-3.5 h-3.5" />Over cap</span>
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold">Uptime</p>
                        <p className="mt-0.5 font-medium text-slate-900 tabular-nums">{n.uptime}%</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tariff compliance monitor */}
          <div className="space-y-5">
            <div className="card p-5">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-emerald-600" />
                Tariff compliance monitor
              </h2>
              <p className="text-sm text-slate-500 mt-1 mb-4">
                Regulated cap: <span className="font-semibold text-slate-900 tabular-nums">৳{TARIFF_CAP.toFixed(2)}/kWh</span>. Any node charging above this is flagged.
              </p>

              <div className="space-y-3">
                {initialNodes.map((n) => {
                  const ok = n.tariffBdt <= TARIFF_CAP;
                  return (
                    <div key={n.id} className={`rounded-lg border p-3 ${ok ? "border-slate-200 bg-white" : "border-red-200 bg-red-50"}`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">{n.id}</p>
                          <p className="text-[11px] text-slate-500 truncate">{n.entrepreneur}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className={`text-sm font-bold tabular-nums ${ok ? "text-slate-900" : "text-red-700"}`}>৳{n.tariffBdt.toFixed(2)}</p>
                          <p className={`text-[11px] font-medium ${ok ? "text-emerald-600" : "text-red-600"}`}>{ok ? "Compliant" : "Over cap"}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 p-3">
                <p className="text-xs text-amber-900 leading-relaxed">
                  <span className="font-semibold">Action required:</span> SG-DH07 (Dhamrai Solar Hub) is charging ৳13.20/kWh, which exceeds the ৳12.50 cap. An automated notice has been issued.
                </p>
              </div>
            </div>

            <div className="card p-5">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" />
                Network health
              </h2>
              <div className="mt-4 space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-600">Capacity utilization</span>
                    <span className="font-semibold text-slate-900 tabular-nums">{Math.round((totals.totalOutput / totals.totalCapacity) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(totals.totalOutput / totals.totalCapacity) * 100}%` }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 tabular-nums">{totals.totalOutput} kW of {totals.totalCapacity} kW</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-600">Compliance rate</span>
                    <span className="font-semibold text-slate-900 tabular-nums">{Math.round((totals.compliant / initialNodes.length) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(totals.compliant / initialNodes.length) * 100}%` }} />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">{totals.compliant} of {initialNodes.length} nodes fully compliant</p>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-500">Tariff cap</span><span className="font-medium text-slate-900 tabular-nums">৳{TARIFF_CAP.toFixed(2)}/kWh</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Maintenance nodes</span><span className="font-medium text-slate-900 tabular-nums">{totals.maintenance}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Audit entries (today)</span><span className="font-medium text-slate-900 tabular-nums">{auditLog.length}</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Audit log */}
        <div className="card p-5">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-700" />
                Live audit log
              </h2>
              <p className="text-sm text-slate-500 mt-1">Automated meter checks, tariff verifications, and system events.</p>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-500">Show</label>
              <select
                value={logFilter}
                onChange={(e) => setLogFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
              >
                <option value="All">All results</option>
                <option value="OK">OK</option>
                <option value="Flagged">Flagged</option>
                <option value="Info">Info</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {filteredLog.map((entry) => (
              <div key={entry.id} className="flex gap-4 rounded-xl border border-slate-200 p-4">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                  entry.result === "OK" ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                  : entry.result === "Flagged" ? "bg-red-50 text-red-600 border border-red-100"
                  : "bg-slate-100 text-slate-600 border border-slate-200"
                }`}>
                  {entry.result === "OK" ? <BadgeCheck className="w-4 h-4" /> : entry.result === "Flagged" ? <AlertTriangle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-slate-900">{entry.type}</span>
                    <span className="pill pill-gray">{entry.node}</span>
                    <span className={`pill ${entry.result === "OK" ? "pill-green" : entry.result === "Flagged" ? "pill-red" : "pill-blue"}`}>{entry.result}</span>
                    <span className="text-xs text-slate-400 ml-auto">{entry.time}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{entry.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
