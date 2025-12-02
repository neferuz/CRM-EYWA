"use client";

import Card from "@/components/Card";
import { MapPin, Users, Building2, Sparkles, Waves, LayoutGrid, Gauge } from "lucide-react";

type CapsuleType = "capsule" | "event";

interface Capsule {
  id: string;
  name: string;
  seats: number;
  description?: string;
  type: CapsuleType;
}

const CAPSULES: Capsule[] = [
  { id: "capsule-1", name: "Капсула 1", seats: 4, description: "Командная капсула на 4 места", type: "capsule" },
  { id: "capsule-2", name: "Капсула 2", seats: 6, description: "Увеличенная капсула с meeting-зоной", type: "capsule" },
  { id: "capsule-3", name: "Капсула 3", seats: 1, description: "Индивидуальная капсула", type: "capsule" },
  { id: "capsule-4", name: "Капсула 4", seats: 1, description: "Индивидуальная капсула", type: "capsule" },
  { id: "capsule-5", name: "Капсула 5", seats: 1, description: "Индивидуальная капсула", type: "capsule" },
  { id: "event-zone", name: "Ивент-зона", seats: 20, description: "Гибкая зона для воркшопов, ивентов и презентаций", type: "event" },
];

const typeLabel: Record<CapsuleType, string> = {
  capsule: "Капсула",
  event: "Ивент‑зона",
};

const typeTone: Record<CapsuleType, string> = {
  capsule: "#6366F1",
  event: "#F97316",
};

export default function CoworkingPlacesPage() {
  const totalSeats = CAPSULES.reduce((sum, capsule) => sum + capsule.seats, 0);
  const capsuleCount = CAPSULES.filter((capsule) => capsule.type === "capsule").length;
  const eventSeats = CAPSULES.find((capsule) => capsule.type === "event")?.seats ?? 0;
  const highlightStats = [
    { label: "Командные капсулы", value: capsuleCount, detail: "гибкие & индивидуальные", icon: Building2 },
    { label: "Посадочных мест", value: totalSeats, detail: "актуальный лимит", icon: LayoutGrid },
    { label: "Ивент‑зона", value: eventSeats, detail: "open space", icon: Sparkles },
  ];

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border border-[var(--card-border)]" style={{ background: "var(--panel)" }}>
        <div className="relative z-10 flex flex-col gap-6">
          <header className="flex flex-col gap-3">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--panel)]/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--foreground)]">
              <MapPin className="h-3.5 w-3.5" />
              Eywa Coworking
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-semibold" style={{ color: "var(--foreground)" }}>Капсулы и места</h1>
              <p className="text-sm max-w-2xl" style={{ color: "var(--muted-foreground)" }}>
                Живой план посадочных зон: индивидуальные капсулы, командные пространства и ивент-зона. Обновляется вместе с CRM.
              </p>
            </div>
          </header>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {highlightStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border px-4 py-3 shadow-sm"
                  style={{ borderColor: "var(--card-border)", background: "var(--panel)" }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--muted-foreground)" }}>
                        {stat.label}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-semibold" style={{ color: "var(--foreground)" }}>
                          {stat.value}
                        </span>
                        <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                          {stat.detail}
                        </span>
                      </div>
                    </div>
                    <div className="rounded-xl border p-2" style={{ borderColor: "var(--card-border)", color: "var(--muted-foreground)" }}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {CAPSULES.map((capsule) => {
          const tone = typeTone[capsule.type];
          const Icon = capsule.type === "event" ? Sparkles : Building2;
          const capacityPercent = Math.min(100, Math.round((capsule.seats / totalSeats) * 100));
          return (
            <Card
              key={capsule.id}
              className="flex h-full flex-col gap-4"
              style={{
                background: "var(--panel)",
                borderColor: "var(--card-border)",
                boxShadow: "0 24px 45px -50px rgba(15,23,42,0.65)",
              }}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-lg font-semibold" style={{ color: "var(--foreground)" }}>
                    {capsule.name}
                  </div>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold"
                    style={{ background: `${tone}15`, color: tone }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {typeLabel[capsule.type]}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "var(--muted-foreground)" }}>
                    Capacity
                  </p>
                  <div className="text-3xl font-semibold" style={{ color: tone }}>
                    {capsule.seats}
                  </div>
                  <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                    мест
                  </span>
                </div>
              </div>

              {capsule.description && (
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                  {capsule.description}
                </p>
              )}

              <div
                className="flex flex-col gap-2 rounded-2xl border p-3 text-sm"
                style={{ borderColor: "var(--card-border)", background: "var(--background)", color: "var(--muted-foreground)" }}
              >
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" style={{ color: "var(--muted-foreground)" }} />
                  <span>Подключено рабочих мест: {capsule.seats}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Gauge className="h-4 w-4" style={{ color: "var(--muted-foreground)" }} />
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs" style={{ color: "var(--muted-foreground)" }}>
                      <span>Использование</span>
                      <span>{capacityPercent}% от общего пула</span>
                    </div>
                    <div className="mt-1 h-1.5 rounded-full" style={{ background: "var(--muted)" }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${capacityPercent}%`, background: tone }}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className="flex items-center justify-between text-xs uppercase tracking-[0.25em]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  <span>ID: {capsule.id}</span>
                  <span>Online</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
