export const REGULATED_TARIFF = 12.5; // BDT per kWh
export const TARIFF_CAP = 12.5;

export type NodeStatus = "Compliant" | "Alert" | "Maintenance";

export type SolarNode = {
  id: string;
  name: string;
  entrepreneur: string;
  location: string;
  capacityKw: number;
  currentKw: number;
  families: number;
  todayKwh: number;
  monthKwh: number;
  tariffBdt: number;
  status: NodeStatus;
  uptime: number;
  batteryPct: number;
};

export type HouseholdCluster = {
  id: string;
  cluster: string;
  households: number;
  meterId: string;
  kwhThisMonth: number;
  tariffBdt: number;
  amountBdt: number;
  status: "Paid" | "Due" | "Overdue";
  lastReading: string;
};

export type AuditEntry = {
  id: string;
  time: string;
  node: string;
  type: "Meter Check" | "Tariff Verification" | "Billing Sync" | "Alert" | "Maintenance";
  message: string;
  result: "OK" | "Flagged" | "Info";
};

export const nodes: SolarNode[] = [
  {
    id: "SG-DH04",
    name: "Savar Community Micro-Plant",
    entrepreneur: "Rahim Solar Enterprise",
    location: "Savar, Dhaka",
    capacityKw: 45,
    currentKw: 31.8,
    families: 28,
    todayKwh: 186,
    monthKwh: 4820,
    tariffBdt: 12.5,
    status: "Compliant",
    uptime: 99.2,
    batteryPct: 74,
  },
  {
    id: "SG-DH02",
    name: "Ashulia Green Grid",
    entrepreneur: "Baraka Energy Co.",
    location: "Ashulia, Dhaka",
    capacityKw: 38,
    currentKw: 26.4,
    families: 24,
    todayKwh: 152,
    monthKwh: 4110,
    tariffBdt: 12.5,
    status: "Compliant",
    uptime: 98.7,
    batteryPct: 68,
  },
  {
    id: "SG-DH07",
    name: "Dhamrai Solar Hub",
    entrepreneur: "Shapla Power Services",
    location: "Dhamrai, Dhaka",
    capacityKw: 32,
    currentKw: 19.6,
    families: 20,
    todayKwh: 118,
    monthKwh: 3240,
    tariffBdt: 13.2,
    status: "Alert",
    uptime: 97.1,
    batteryPct: 52,
  },
  {
    id: "SG-DH11",
    name: "Keraniganj Riverside Plant",
    entrepreneur: "Nirapod Solar Ltd.",
    location: "Keraniganj, Dhaka",
    capacityKw: 40,
    currentKw: 0,
    families: 28,
    todayKwh: 44,
    monthKwh: 3890,
    tariffBdt: 12.5,
    status: "Maintenance",
    uptime: 91.4,
    batteryPct: 41,
  },
];

export const householdClusters: HouseholdCluster[] = [
  { id: "C-01", cluster: "Block A (Homes 1-7)", households: 7, meterId: "SM-DH04-01", kwhThisMonth: 486, tariffBdt: 12.5, amountBdt: 6075, status: "Paid", lastReading: "2026-12-23 06:00" },
  { id: "C-02", cluster: "Block B (Homes 8-14)", households: 7, meterId: "SM-DH04-02", kwhThisMonth: 512, tariffBdt: 12.5, amountBdt: 6400, status: "Paid", lastReading: "2026-12-23 06:00" },
  { id: "C-03", cluster: "Block C (Homes 15-21)", households: 7, meterId: "SM-DH04-03", kwhThisMonth: 468, tariffBdt: 12.5, amountBdt: 5850, status: "Due", lastReading: "2026-12-23 06:00" },
  { id: "C-04", cluster: "Block D (Homes 22-28)", households: 7, meterId: "SM-DH04-04", kwhThisMonth: 534, tariffBdt: 12.5, amountBdt: 6675, status: "Paid", lastReading: "2026-12-23 06:00" },
  { id: "C-05", cluster: "Community Shop Cluster", households: 3, meterId: "SM-DH04-05", kwhThisMonth: 312, tariffBdt: 12.5, amountBdt: 3900, status: "Overdue", lastReading: "2026-12-23 06:00" },
];

export const auditLog: AuditEntry[] = [
  { id: "L-001", time: "10:24 AM", node: "SG-DH07", type: "Alert", message: "Tariff above regulated cap detected (৳13.20/kWh). Notice issued to entrepreneur.", result: "Flagged" },
  { id: "L-002", time: "10:10 AM", node: "SG-DH04", type: "Meter Check", message: "Automated meter reading verified for 5 clusters. No mismatch found.", result: "OK" },
  { id: "L-003", time: "09:45 AM", node: "SG-DH11", type: "Maintenance", message: "Node placed under scheduled maintenance. 28 households shifted to reserve supply.", result: "Info" },
  { id: "L-004", time: "09:30 AM", node: "SG-DH02", type: "Tariff Verification", message: "Tariff rate confirmed at ৳12.50/kWh. Within regulated cap.", result: "OK" },
  { id: "L-005", time: "09:00 AM", node: "SG-DH04", type: "Billing Sync", message: "Monthly bills auto-calculated for 28 households at regulated tariff.", result: "OK" },
  { id: "L-006", time: "08:40 AM", node: "SG-DH07", type: "Meter Check", message: "Smart meter heartbeat received. All 20 household meters online.", result: "OK" },
  { id: "L-007", time: "08:15 AM", node: "SG-DH02", type: "Billing Sync", message: "Payment confirmation received for Block A cluster (৳5,800).", result: "OK" },
  { id: "L-008", time: "Yesterday", node: "SG-DH11", type: "Tariff Verification", message: "Tariff rate confirmed at ৳12.50/kWh. Within regulated cap.", result: "OK" },
];

export function makeTelemetry(seed = 0) {
  // 24-hour profile (05:00 to 22:00 shown as 24 points)
  const hours = [
    "00:00","01:00","02:00","03:00","04:00","05:00","06:00","07:00","08:00","09:00",
    "10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"
  ];
  const solarProfile = [0,0,0,0,0,1,6,14,24,32,38,43,45,44,40,34,26,16,7,1,0,0,0,0];
  const demandProfile = [10,9,8,8,9,11,14,18,20,22,23,24,25,24,23,22,23,26,30,32,28,22,16,12];
  const jitter = (n: number, i: number) => {
    const v = Math.sin((i + seed) * 1.3) * n;
    return Math.round(v * 10) / 10;
  };
  return hours.map((hour, i) => {
    const generation = Math.max(0, Math.round((solarProfile[i] + jitter(1.8, i)) * 10) / 10);
    const demand = Math.max(0, Math.round((demandProfile[i] + jitter(1.2, i + 7)) * 10) / 10);
    const battery = Math.round(Math.min(100, Math.max(20, 55 + (generation - demand) * 1.2 + Math.sin(i / 3) * 8)));
    return { hour, generationKw: generation, demandKw: demand, batteryPct: battery };
  });
}

export function getTotals() {
  const totalFamilies = 100;
  const activeNodes = nodes.filter((n) => n.status !== "Maintenance").length;
  const totalCapacity = nodes.reduce((a, n) => a + n.capacityKw, 0);
  const currentOutput = nodes.reduce((a, n) => a + n.currentKw, 0);
  const todayKwh = nodes.reduce((a, n) => a + n.todayKwh, 0);
  const monthKwh = nodes.reduce((a, n) => a + n.monthKwh, 0);
  return { totalFamilies, activeNodes, totalNodes: nodes.length, totalCapacity, currentOutput, todayKwh, monthKwh, regulatedTariff: REGULATED_TARIFF };
}
