import {
  User,
  Building2,
  Camera,
  MapPin,
  ShieldCheck,
  Bell,
  DatabaseZap,
  KeyRound,
  Users,
  ScrollText,
  Wallet,
  Boxes,
  Save,
} from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shell/page-header";
import { cn } from "@/lib/utils";

const nav = [
  { key: "profile", label: "Profile", icon: User },
  { key: "workspace", label: "Workspace", icon: Building2 },
  { key: "cameras", label: "Cameras", icon: Camera, active: true },
  { key: "zones", label: "Zones & Authorization", icon: MapPin },
  { key: "watchlists", label: "Watchlists", icon: ShieldCheck },
  { key: "people", label: "Enrolled People", icon: Users },
  { key: "integrations", label: "Integrations", icon: Boxes },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "retention", label: "Retention & Privacy", icon: DatabaseZap },
  { key: "roles", label: "Roles & Access", icon: KeyRound },
  { key: "api", label: "API Keys", icon: KeyRound },
  { key: "billing", label: "Billing", icon: Wallet },
  { key: "audit", label: "Audit Log", icon: ScrollText },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Cameras, zones, integrations, and access controls for Aegis · Vizag HQ."
      />

      <div className="grid grid-cols-12 gap-4">
        {/* Sub-nav */}
        <aside className="col-span-12 lg:col-span-3">
          <Card padding="sm">
            <ul className="space-y-0.5">
              {nav.map((n) => {
                const Icon = n.icon;
                return (
                  <li
                    key={n.key}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] cursor-pointer",
                      n.active
                        ? "bg-white/[0.05] text-ink-primary"
                        : "text-ink-secondary hover:bg-white/[0.03] hover:text-ink-primary"
                    )}
                  >
                    <Icon size={15} strokeWidth={n.active ? 2 : 1.5} className={n.active ? "text-brand-hi" : ""} />
                    <span>{n.label}</span>
                  </li>
                );
              })}
            </ul>
          </Card>
        </aside>

        <div className="col-span-12 lg:col-span-9 space-y-4">
          <Card>
            <CardHeader
              icon={<Camera size={13} />}
              title="Camera fleet"
              subtitle="148 cameras across 3 sites · sub-50ms average inference"
              action={<Button variant="primary" size="sm">Add camera</Button>}
            />
            <table className="w-full text-[13px]">
              <thead className="text-[10px] uppercase tracking-widest text-ink-tertiary">
                <tr className="border-b border-white/[0.06]">
                  <th className="text-left py-2.5">Camera</th>
                  <th className="text-left py-2.5">Zone</th>
                  <th className="text-left py-2.5">Model</th>
                  <th className="text-left py-2.5">Status</th>
                  <th className="text-left py-2.5">AI</th>
                  <th className="text-right py-2.5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {[
                  { id: "GATE-01-MAIN", zone: "Main Gate", model: "Axis P3268-LVE", status: "Online", ai: ["Person", "Plate"] },
                  { id: "SERVER-L2", zone: "Server Room L2", model: "Axis M3068-P", status: "Online", ai: ["Person", "Face"] },
                  { id: "BAY-04", zone: "Loading Bay 4", model: "Hanwha PNM-9084", status: "Degraded", ai: ["Person", "Object"] },
                  { id: "PARK-N-12", zone: "North Parking", model: "Bosch FLEXIDOME 8000i", status: "Online", ai: ["Plate", "Person"] },
                  { id: "GATE-05-WEST", zone: "Perimeter W", model: "Axis P1468-LE", status: "Offline", ai: ["Person"] },
                ].map((c) => (
                  <tr key={c.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 font-mono text-ink-primary">{c.id}</td>
                    <td className="py-3 text-ink-secondary">{c.zone}</td>
                    <td className="py-3 text-ink-tertiary">{c.model}</td>
                    <td className="py-3">
                      <Chip
                        active
                        severity={
                          c.status === "Online" ? "low" : c.status === "Degraded" ? "medium" : "critical"
                        }
                      >
                        {c.status}
                      </Chip>
                    </td>
                    <td className="py-3">
                      <div className="flex gap-1.5">
                        {c.ai.map((a) => <Chip key={a}>{a}</Chip>)}
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <Button variant="ghost" size="sm">Configure</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6">
              <Card>
                <CardHeader icon={<Boxes size={13} />} title="Integrations" subtitle="Connected services" />
                <ul className="space-y-3">
                  {[
                    { name: "Google Maps Platform", desc: "Dark-styled maps + heat overlays", on: true },
                    { name: "Vertex AI · Gemini 1.5", desc: "Multimodal reasoning + summaries", on: true },
                    { name: "Firebase Realtime DB", desc: "Live incident feed sync", on: true },
                    { name: "Twilio", desc: "SMS + voice escalation", on: false },
                    { name: "Slack", desc: "Channel alerts", on: true },
                  ].map((it) => (
                    <li key={it.name} className="flex items-center gap-3 rounded-xl glass-soft p-3">
                      <div className="h-8 w-8 rounded-lg bg-brand-gradient/30 border border-brand/30 grid place-items-center text-[10px] font-mono text-brand-hi">
                        {it.name.split(" ")[0].slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[13px] text-ink-primary truncate">{it.name}</div>
                        <div className="text-[11px] text-ink-tertiary truncate">{it.desc}</div>
                      </div>
                      <Toggle on={it.on} />
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
            <div className="col-span-12 md:col-span-6">
              <Card>
                <CardHeader icon={<DatabaseZap size={13} />} title="Retention & Privacy" subtitle="How long we keep data" />
                <div className="space-y-4">
                  <Field label="Live feed retention" hint="Frames + AI overlays" value="30 days" />
                  <Field label="Face crops" hint="Used for embedding matching" value="90 days" />
                  <Field label="License plate crops" hint="OCR + re-ID" value="180 days" />
                  <Field label="Investigation evidence" hint="Attached to cases" value="Never delete" />
                </div>
              </Card>
              <Card className="mt-4">
                <CardHeader icon={<KeyRound size={13} />} title="Danger zone" subtitle="Type keyword to confirm" />
                <Button variant="danger" size="md">Revoke all API keys</Button>
              </Card>
            </div>
          </div>

          <div className="text-center text-[11px] text-ink-tertiary pt-2">
            Built on <span className="text-ink-secondary">Google Cloud</span> · Gemini · Firebase · Google Maps Platform
          </div>
        </div>
      </div>

      {/* Sticky save bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
        <div className="rounded-full glass px-2 py-2 flex items-center gap-3">
          <span className="text-[12px] text-ink-secondary pl-3 pr-1">3 changes pending</span>
          <Button variant="ghost" size="sm">Discard</Button>
          <Button variant="primary" size="sm"><Save size={14} /> Save</Button>
        </div>
      </div>
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <div
      className={cn(
        "h-6 w-11 rounded-full p-0.5 flex transition-colors",
        on ? "bg-brand-gradient justify-end" : "bg-white/[0.06] justify-start"
      )}
    >
      <div className="h-5 w-5 rounded-full bg-white shadow-md" />
    </div>
  );
}

function Field({ label, hint, value }: { label: string; hint: string; value: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="min-w-0 flex-1">
        <div className="text-[13px] text-ink-primary">{label}</div>
        <div className="text-[11px] text-ink-tertiary">{hint}</div>
      </div>
      <div className="rounded-lg glass-soft h-9 px-3 text-[13px] flex items-center min-w-[140px] justify-between">
        <span className="text-ink-primary">{value}</span>
        <span className="text-ink-tertiary">▾</span>
      </div>
    </div>
  );
}
