import { NextResponse } from "next/server";
import { nodes, getTotals, TARIFF_CAP } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const totals = getTotals();
  return NextResponse.json({
    timestamp: new Date().toISOString(),
    tariffCapBdt: TARIFF_CAP,
    totals,
    nodes: nodes.map((n) => ({
      ...n,
      tariffCompliant: n.tariffBdt <= TARIFF_CAP,
      loadPct: Math.round((n.currentKw / n.capacityKw) * 100),
    })),
  });
}
