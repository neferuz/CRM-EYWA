"use client";

import { use, useEffect, useState } from "react";
import Card from "@/components/Card";
import Link from "next/link";
import { ArrowLeft, Phone, Mail, CalendarCheck, Activity, User, Clock } from "lucide-react";

interface TrainerProfile {
  id: string;
  name: string;
  phone: string;
  email?: string;
  specialty: string;
  experienceYears: number;
  loadLabel: string;
  tags: string[];
  note?: string;
}

const TRAINERS: TrainerProfile[] = [
  {
    id: "t1",
    name: "Анна Лебедева",
    phone: "+998 90 123 45 67",
    email: "anna.body@example.com",
    specialty: "Body & Mind · Reformer · Stretching",
    experienceYears: 6,
    loadLabel: "Высокая загрузка · утро, вечер",
    tags: ["Reformer", "Stretching", "Утренние"],
    note: "Сильный акцент на технику и безопасное движение. Любят клиенты с травмами спины.",
  },
  {
    id: "t2",
    name: "Роман Ковалёв",
    phone: "+998 90 555 55 55",
    email: "roman.coach@example.com",
    specialty: "Functional · HIIT · Mobility",
    experienceYears: 4,
    loadLabel: "Средняя загрузка · будни",
    tags: ["Functional", "HIIT", "Mobility"],
    note: "Хорошо работает с новичками и теми, кто возвращается после паузы.",
  },
];

type PageProps = { params: Promise<{ id: string }> };

export default function BodyTrainerDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [trainer, setTrainer] = useState<TrainerProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = TRAINERS.find((t) => t.id === id);
    setTrainer(found || null);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Link href="/body/trainers" className="inline-flex items-center gap-2 text-sm hover:underline">
          <ArrowLeft className="h-4 w-4" /> Назад к тренерам
        </Link>
        <div className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Загрузка...
        </div>
      </div>
    );
  }

  if (!trainer) {
    return (
      <div className="space-y-4">
        <Link href="/body/trainers" className="inline-flex items-center gap-2 text-sm hover:underline">
          <ArrowLeft className="h-4 w-4" /> Назад к тренерам
        </Link>
        <div className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Тренер не найден
        </div>
      </div>
    );
  }

  const initials = trainer.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      <Link href="/body/trainers" className="inline-flex items-center gap-2 text-sm hover:underline">
        <ArrowLeft className="h-4 w-4" /> Назад к тренерам
      </Link>

      {/* Шапка тренера */} 
      <div
        className="relative overflow-hidden"
        style={{ borderRadius: 30, background: "var(--panel)", border: "1px solid var(--card-border)" }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.18), transparent)" }}
        />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-5">
          <div className="flex items-center gap-4">
            <div
              className="h-16 w-16 rounded-full flex items-center justify-center shrink-0 text-lg font-semibold"
              style={{ background: "rgba(59,130,246,0.15)", color: "#2563EB" }}
            >
              {initials}
            </div>
            <div className="space-y-1">
              <h1 className="text-2xl font-semibold" style={{ color: "var(--foreground)" }}>
                {trainer.name}
              </h1>
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                {trainer.specialty}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: "var(--muted-foreground)" }}>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> Опыт · {trainer.experienceYears} лет
                </span>
                <span className="inline-flex items-center gap-1">
                  <Activity className="h-3.5 w-3.5" /> {trainer.loadLabel}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <div className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>{trainer.phone}</span>
            </div>
            {trainer.email && (
              <div className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>{trainer.email}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              Профиль тренера
            </h2>
          </div>
          <div className="space-y-3 text-sm" style={{ color: "var(--foreground)" }}>
            {trainer.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {trainer.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs"
                    style={{
                      background: "rgba(15,23,42,0.03)",
                      border: "1px solid rgba(15,23,42,0.06)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {trainer.note && (
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                {trainer.note}
              </p>
            )}
          </div>
        </Card>

        <Card>
          <div className="space-y-2 text-sm" style={{ color: "var(--foreground)" }}>
            <h2 className="text-sm font-semibold mb-2">Быстрые действия</h2>
            <button className="btn-outline w-full justify-between">
              <span className="inline-flex items-center gap-2">
                <CalendarCheck className="h-4 w-4" /> Открыть расписание тренера
              </span>
            </button>
            <button className="btn-outline w-full justify-between">
              <span className="inline-flex items-center gap-2">
                <User className="h-4 w-4" /> Записать клиента к тренеру
              </span>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}


