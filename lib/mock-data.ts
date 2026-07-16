export type Severity = "critical" | "high" | "medium" | "low" | "info";

export const cameras = [
  { id: "GATE-03-EAST", zone: "Perimeter A", status: "online" as const, latency: 42 },
  { id: "LOBBY-01", zone: "Main Entrance", status: "online" as const, latency: 38 },
  { id: "SERVER-L2", zone: "Server Room L2", status: "online" as const, latency: 51 },
  { id: "BAY-04", zone: "Loading Bay 4", status: "degraded" as const, latency: 118 },
  { id: "PARK-N-12", zone: "North Parking", status: "online" as const, latency: 44 },
  { id: "PARK-S-07", zone: "South Parking", status: "online" as const, latency: 47 },
  { id: "STAIR-B3", zone: "Stairwell B3", status: "online" as const, latency: 39 },
  { id: "ROOF-W", zone: "Rooftop West", status: "online" as const, latency: 55 },
  { id: "GATE-01-MAIN", zone: "Main Gate", status: "online" as const, latency: 33 },
  { id: "CORR-C2", zone: "Corridor C2", status: "online" as const, latency: 41 },
  { id: "LAB-A1", zone: "R&D Lab A1", status: "online" as const, latency: 46 },
  { id: "GATE-05-WEST", zone: "Perimeter W", status: "offline" as const, latency: 0 },
];

export type Incident = {
  id: string;
  severity: Severity;
  title: string;
  camera: string;
  zone: string;
  minutesAgo: number;
  aiCaption: string;
};

export const incidents: Incident[] = [
  {
    id: "INC-8241",
    severity: "critical",
    title: "Unauthorized person in Server Room L2",
    camera: "SERVER-L2",
    zone: "Server Room L2",
    minutesAgo: 3,
    aiCaption:
      "Unknown male, black hoodie, tailgated through badge door at 22:04. No enrollment match.",
  },
  {
    id: "INC-8240",
    severity: "high",
    title: "Vehicle overspeed — AP39·XX·1234",
    camera: "GATE-01-MAIN",
    zone: "Main Gate",
    minutesAgo: 11,
    aiCaption: "Silver sedan clocked at 72 km/h in a 30 km/h zone. Plate on watchlist.",
  },
  {
    id: "INC-8239",
    severity: "medium",
    title: "Motionless person — 6m in Corridor C2",
    camera: "CORR-C2",
    zone: "Corridor C2",
    minutesAgo: 22,
    aiCaption: "Individual seated against west wall since 21:37. No prior activity in zone.",
  },
  {
    id: "INC-8238",
    severity: "high",
    title: "Tailgating detected at GATE-03-EAST",
    camera: "GATE-03-EAST",
    zone: "Perimeter A",
    minutesAgo: 34,
    aiCaption: "Two persons on one badge swipe. Second person not enrolled.",
  },
  {
    id: "INC-8237",
    severity: "low",
    title: "Loitering near Loading Bay 4",
    camera: "BAY-04",
    zone: "Loading Bay 4",
    minutesAgo: 48,
    aiCaption: "Same unknown individual within 8m of dock for 12 minutes.",
  },
  {
    id: "INC-8236",
    severity: "medium",
    title: "Object left behind — Lobby 01",
    camera: "LOBBY-01",
    zone: "Main Entrance",
    minutesAgo: 63,
    aiCaption: "Backpack unattended for 9 minutes near reception counter.",
  },
];

export const vehicles = [
  { plate: "AP39·XX·1234", make: "Hyundai", model: "Verna", color: "Silver", risk: "high" as Severity, seen: 14, topKmh: 72 },
  { plate: "AP03·CJ·9921", make: "Toyota", model: "Innova", color: "White", risk: "medium" as Severity, seen: 8, topKmh: 54 },
  { plate: "KA51·MJ·0442", make: "Maruti", model: "Swift", color: "Red", risk: "low" as Severity, seen: 22, topKmh: 41 },
  { plate: "TS09·EQ·7788", make: "Kia", model: "Seltos", color: "Black", risk: "high" as Severity, seen: 5, topKmh: 68 },
  { plate: "MH12·BL·3350", make: "Mahindra", model: "XUV700", color: "Blue", risk: "info" as Severity, seen: 11, topKmh: 47 },
  { plate: "DL8C·AZ·1102", make: "Tata", model: "Nexon", color: "White", risk: "medium" as Severity, seen: 9, topKmh: 58 },
];

export const persons = [
  { id: "P-00142", label: "Priya Menon", role: "Facilities Lead", status: "authorized" as const, lastSeen: "GATE-01-MAIN", minutesAgo: 6, confidence: 98 },
  { id: "P-00187", label: "R. Krishnan", role: "IT Ops", status: "authorized" as const, lastSeen: "SERVER-L2", minutesAgo: 14, confidence: 96 },
  { id: "P-00A31C", label: "Unknown #A31C", role: null, status: "unknown" as const, lastSeen: "SERVER-L2", minutesAgo: 3, confidence: 71 },
  { id: "P-00B7F0", label: "Unknown #B7F0", role: null, status: "flagged" as const, lastSeen: "GATE-03-EAST", minutesAgo: 34, confidence: 84 },
  { id: "P-00222", label: "A. Rao", role: "Security Guard", status: "authorized" as const, lastSeen: "CORR-C2", minutesAgo: 22, confidence: 99 },
  { id: "P-00C09D", label: "Unknown #C09D", role: null, status: "unknown" as const, lastSeen: "BAY-04", minutesAgo: 48, confidence: 67 },
  { id: "P-00301", label: "S. Iyer", role: "Engineer", status: "authorized" as const, lastSeen: "LAB-A1", minutesAgo: 41, confidence: 97 },
  { id: "P-00D22A", label: "Unknown #D22A", role: null, status: "flagged" as const, lastSeen: "GATE-05-WEST", minutesAgo: 61, confidence: 78 },
];

export const investigations = [
  {
    id: "CASE-2041",
    title: "After-hours access to Server Room L2",
    severity: "critical" as Severity,
    status: "Open",
    assignees: ["PM", "RK"],
    updatedMin: 4,
  },
  {
    id: "CASE-2040",
    title: "Recurring loitering — Loading Bay 4",
    severity: "medium" as Severity,
    status: "In Review",
    assignees: ["AR"],
    updatedMin: 26,
  },
  {
    id: "CASE-2039",
    title: "Watchlisted plate at Main Gate",
    severity: "high" as Severity,
    status: "Open",
    assignees: ["PM"],
    updatedMin: 51,
  },
  {
    id: "CASE-2038",
    title: "Tailgating pattern at Gate 3",
    severity: "high" as Severity,
    status: "Open",
    assignees: ["RK", "SI"],
    updatedMin: 122,
  },
];

export const notifications = [
  { id: "N1", severity: "critical" as Severity, text: "New incident: Unauthorized entry in Server Room L2", minutesAgo: 3 },
  { id: "N2", severity: "high" as Severity, text: "Watchlist match: AP39·XX·1234 at Main Gate", minutesAgo: 11 },
  { id: "N3", severity: "info" as Severity, text: "Camera BAY-04 latency elevated (118ms)", minutesAgo: 18 },
  { id: "N4", severity: "medium" as Severity, text: "Motionless person > 5m in Corridor C2", minutesAgo: 22 },
  { id: "N5", severity: "low" as Severity, text: "Daily summary ready", minutesAgo: 55 },
];

export const aiInsights = [
  {
    icon: "trending_up",
    headline: "Pattern: 4 unknown persons at Gate 3 between 22:00–23:00 across 3 nights",
    body: "Overlap with Cases #2038 and #2041. Consider adding Gate 3 to critical-zone escalation.",
  },
  {
    icon: "shield",
    headline: "Server Room L2 access up 34% this week",
    body: "Most access outside enrolled roster after 20:00. Review authorization policy for after-hours.",
  },
];
