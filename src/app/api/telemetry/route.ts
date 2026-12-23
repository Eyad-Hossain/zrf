import { NextResponse } from "next/server";
import { makeTelemetry, nodes } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  // small time-based variation so the endpoint feels live
  const seed = Math.floor(Date.now() / 60000) % 60;
  const telemetry = makeTelemetry(seed);
  const node = nodes.find((n) => n.id === "SG-DH04")!;
  const latest = telemetry[new Date().getHours()];

  return NextResponse.json({
    nodeId: node.id,
    nodeName: node.name,
    timestamp: new Date().toISOString(),
    regulatedTariffBdt: 12.5,
    current: {
      generationKw: latest.generationKw,
      demandKw: latest.demandKw,
      batteryPct: latest.batteryPct,
      netExportKw: Math.max(0, Math.round((latest.generationKw - latest.demandKw) * 10) / 10),
    },
    totals: {
      capacityKw: node.capacityKw,
      families: node.families,
      todayKwh: node.todayKwh,
      monthKwh: node.monthKwh,
    },
    telemetry,
  });
}
