"use client";

import { use, useState, useEffect } from "react";
import Card from "@/components/Card";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  Mail,
  Clock,
  Activity,
  MapPin,
  CalendarCheck,
  CheckCircle2,
  WalletCards,
  Sparkles,
  User,
  RotateCw,
  BellRing,
  XCircle,
} from "lucide-react";

// Тип клиента (должен совпадать с типом из page.tsx)
interface ClientProfile {
  id: string;
  name: string;
  phone: string;
  email?: string;
  lastVisit: string;
  attendance30: number;
  engagement: "new" | "renewed" | "notRenewed";
  engagementLabel: string;
  subscription: { title: string; remaining: string; expires: string };
  nextVisit?: string;
  tags: string[];
  notes?: string;
  aiSignals: string[];
  payments: { date: string; item: string; amount: string }[];
  attendanceHistory: { date: string; status: "visited" | "missed" }[];
  upcoming: { when: string; service: string; room: string }[];
  past: { when: string; service: string; status: string }[];
  cancelled: { when: string; reason: string }[];
}

// Моковые данные (в будущем можно заменить на API)
const CLIENTS: ClientProfile[] = [
  {
    id: "c1",
    name: "Иван Петров",
    phone: "+998 90 123 45 67",
    email: "ivan.petrov@example.com",
    lastVisit: "09.11",
    attendance30: 72,
    engagement: "new",
    engagementLabel: "новый",
    subscription: { title: "BODY · 12 занятий", remaining: "4 из 12", expires: "24.11" },
    nextVisit: "13 ноя · 10:00 · Body Mix",
    tags: ["Утренние", "Stretching"],
    notes: "Любит утренние занятия, предпочитает тренера Анну.",
    aiSignals: ["Высокая вовлеченность — посещает 3 раза/неделю", "Рекомендуется предложить персональную сессию"],
    payments: [
      { date: "08.10", item: "BODY · 12 занятий", amount: "2 000 000 сум" },
      { date: "02.09", item: "Персональная тренировка", amount: "300 000 сум" },
    ],
    attendanceHistory: [
      { date: "01.11", status: "visited" },
      { date: "03.11", status: "visited" },
      { date: "05.11", status: "missed" },
      { date: "07.11", status: "visited" },
      { date: "09.11", status: "visited" },
    ],
    upcoming: [
      { when: "13 ноя · 10:00", service: "Body Mix", room: "Зал 1" },
      { when: "15 ноя · 09:30", service: "Stretching", room: "Зал 1" },
    ],
    past: [
      { when: "09 ноя", service: "Йога · База", status: "✔ Посещено" },
      { when: "07 ноя", service: "Reformer", status: "✔ Посещено" },
    ],
    cancelled: [
      { when: "05 ноя", reason: "Поездка" },
    ],
  },
  {
    id: "c2",
    name: "Мария Сидорова",
    phone: "+998 90 123 45 67",
    email: "maria.sid@example.com",
    lastVisit: "02.11",
    attendance30: 65,
    engagement: "renewed",
    engagementLabel: "продлился",
    subscription: { title: "BODY · 8 занятий", remaining: "2 из 8", expires: "18.11" },
    nextVisit: "11 ноя · 19:00 · Barre",
    tags: ["Вечерние", "Барре"],
    notes: "После травмы колена предпочитает лёгкие нагрузки.",
    aiSignals: ["Риск паузы — пропустила 2 занятия", "Рекомендуется позвонить и предложить замену слота"],
    payments: [
      { date: "20.10", item: "BODY · 8 занятий", amount: "1 350 000 сум" },
    ],
    attendanceHistory: [
      { date: "28.10", status: "visited" },
      { date: "30.10", status: "missed" },
      { date: "02.11", status: "visited" },
      { date: "04.11", status: "missed" },
    ],
    upcoming: [
      { when: "11 ноя · 19:00", service: "Barre", room: "Зал 2" },
    ],
    past: [
      { when: "02 ноя", service: "Пилатес", status: "✔ Посещено" },
      { when: "30 окт", service: "Barre", status: "✖ Пропуск" },
    ],
    cancelled: [],
  },
  {
    id: "c3",
    name: "Дмитрий Волков",
    phone: "+998 90 123 45 67",
    lastVisit: "11.10",
    attendance30: 34,
    engagement: "notRenewed",
    engagementLabel: "не продлился",
    subscription: { title: "Reformers · 8 занятий", remaining: "6 из 8", expires: "05.12" },
    tags: ["Утро", "Reformer"],
    aiSignals: ["Падение вовлеченности — 1 посещение за месяц", "Рекомендуется персональный звонок"],
    payments: [
      { date: "01.10", item: "Reformer · 8", amount: "1 700 000 сум" },
    ],
    attendanceHistory: [
      { date: "10.10", status: "visited" },
      { date: "15.10", status: "missed" },
      { date: "24.10", status: "missed" },
    ],
    upcoming: [],
    past: [
      { when: "11 окт", service: "Reformer", status: "✔ Посещено" },
    ],
    cancelled: [
      { when: "15 окт", reason: "Болезнь" },
    ],
  },
  {
    id: "c4",
    name: "Алина Орлова",
    phone: "+998 90 123 45 67",
    lastVisit: "08.11",
    attendance30: 84,
    engagement: "renewed",
    engagementLabel: "продлился",
    subscription: { title: "BODY · 12 занятий", remaining: "9 из 12", expires: "12.12" },
    nextVisit: "10 ноя · 18:30 · Jazz-funk",
    tags: ["Вечерние", "Танцы"],
    aiSignals: ["Планирует продление — интересовалась абонементом", "Предложите пакет + индивидуальная"],
    payments: [
      { date: "05.11", item: "BODY · 12 занятий", amount: "2 000 000 сум" },
    ],
    attendanceHistory: [
      { date: "02.11", status: "visited" },
      { date: "04.11", status: "visited" },
      { date: "06.11", status: "visited" },
      { date: "08.11", status: "visited" },
    ],
    upcoming: [
      { when: "10 ноя · 18:30", service: "Jazz-funk", room: "Зал 1" },
      { when: "12 ноя · 20:00", service: "Body Mix", room: "Зал 1" },
    ],
    past: [
      { when: "08 ноя", service: "Jazz-funk", status: "✔ Посещено" },
    ],
    cancelled: [],
  },
];

const engagementTone: Record<ClientProfile["engagement"], string> = {
  new: "rgba(59, 130, 246, 0.85)",
  renewed: "rgba(22, 163, 74, 0.85)",
  notRenewed: "rgba(220, 38, 38, 0.85)",
};

type PageProps = { params: Promise<{ id: string }> };

export default function BodyClientDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [client, setClient] = useState<ClientProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ищем клиента по ID
    const foundClient = CLIENTS.find((c) => c.id === id);
    setClient(foundClient || null);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Link href="/body/clients" className="inline-flex items-center gap-2 text-sm hover:underline" style={{ color: 'var(--foreground)' }}>
          <ArrowLeft className="h-4 w-4" /> Назад к клиентам
        </Link>
        <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Загрузка...</div>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="space-y-4">
        <Link href="/body/clients" className="inline-flex items-center gap-2 text-sm hover:underline" style={{ color: 'var(--foreground)' }}>
          <ArrowLeft className="h-4 w-4" /> Назад к клиентам
        </Link>
        <div className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Клиент не найден</div>
      </div>
    );
  }

  const engagementColor = engagementTone[client.engagement];
  const initials = client.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      <Link href="/body/clients" className="inline-flex items-center gap-2 text-sm hover:underline" style={{ color: 'var(--foreground)' }}>
        <ArrowLeft className="h-4 w-4" /> Назад к клиентам
      </Link>

      {/* Заголовок с информацией о клиенте */}
      <div className="relative overflow-hidden" style={{ borderRadius: 30, background: "var(--panel)", border: "1px solid var(--card-border)" }}>
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${engagementColor}15, transparent)` }} />
        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-5">
          <div className="flex items-center gap-4">
            <div 
              className="h-16 w-16 rounded-full flex items-center justify-center shrink-0 text-lg font-semibold"
              style={{ background: engagementColor + "20", color: engagementColor }}
            >
              {initials}
            </div>
            <div>
              <h1 className="text-2xl font-semibold mb-2" style={{ color: 'var(--foreground)' }}>{client.name}</h1>
              <div className="flex flex-wrap items-center gap-2">
                <span 
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold"
                  style={{ background: engagementColor + "20", color: engagementColor }}
                >
                  {client.engagementLabel}
                </span>
                {client.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium"
                    style={{ background: 'var(--muted)', color: 'var(--foreground)', border: '1px solid var(--card-border)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition-colors hover:opacity-90"
              style={{ 
                borderColor: engagementColor,
                background: engagementColor + "20",
                color: engagementColor
              }}
            >
              <CalendarCheck className="h-4 w-4" />
              Записать
            </button>
            <button
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition-colors hover:opacity-90"
              style={{ 
                borderColor: 'var(--card-border)',
                background: 'var(--muted)',
                color: 'var(--foreground)'
              }}
            >
              <BellRing className="h-4 w-4" />
              Напомнить
            </button>
          </div>
        </div>
      </div>

      {/* Основная информация */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Phone className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
            <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Контактная информация</div>
          </div>
          <div className="space-y-3">
            <div className="p-3 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" style={{ color: 'var(--muted-foreground)' }} />
                <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{client.phone}</span>
              </div>
            </div>
            {client.email && (
              <div className="p-3 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5" style={{ color: 'var(--muted-foreground)' }} />
                  <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{client.email}</span>
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
            <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Статистика</div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
              <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>Последний визит</div>
              <div className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{client.lastVisit}</div>
            </div>
            <div className="p-3 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
              <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>Посещаемость (30д)</div>
              <div className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{client.attendance30}%</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Абонемент и оплаты */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <WalletCards className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
            <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Абонемент</div>
          </div>
          <div className="p-4 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{client.subscription.title}</span>
              <RotateCw className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
            </div>
            <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>Осталось: {client.subscription.remaining}</div>
            <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Действует до: {client.subscription.expires}</div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <WalletCards className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
            <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>История оплат</div>
          </div>
          <div className="space-y-2">
            {client.payments.length > 0 ? (
              client.payments.map((payment, index) => (
                <div key={index} className="p-3 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>{payment.date}</div>
                      <div className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{payment.item}</div>
                    </div>
                    <div className="text-sm font-bold" style={{ color: 'var(--foreground)' }}>{payment.amount}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-3 rounded-xl text-center text-xs" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)', color: 'var(--muted-foreground)' }}>
                Нет данных об оплатах
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Посещаемость */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
          <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Посещаемость (30 дней)</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {client.attendanceHistory.map((entry, index) => (
            <span
              key={index}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                entry.status === "visited" ? "is-visited" : "is-missed"
              }`}
              style={{
                background: entry.status === "visited" ? "rgba(22, 163, 74, 0.15)" : "rgba(220, 38, 38, 0.15)",
                color: entry.status === "visited" ? "rgba(22, 163, 74, 1)" : "rgba(220, 38, 38, 1)",
                border: `1px solid ${entry.status === "visited" ? "rgba(22, 163, 74, 0.3)" : "rgba(220, 38, 38, 0.3)"}`,
              }}
            >
              {entry.date} {entry.status === "visited" ? "✓" : "✗"}
            </span>
          ))}
        </div>
      </Card>

      {/* Записи */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <CalendarCheck className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
            <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Предстоящие</div>
          </div>
          <div className="space-y-2">
            {client.upcoming.length > 0 ? (
              client.upcoming.map((entry, index) => (
                <div key={index} className="p-3 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
                  <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>{entry.when}</div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{entry.service}</div>
                  <div className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>{entry.room}</div>
                </div>
              ))
            ) : (
              <div className="p-3 rounded-xl text-center text-xs" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)', color: 'var(--muted-foreground)' }}>
                Нет записей
              </div>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
            <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Прошедшие</div>
          </div>
          <div className="space-y-2">
            {client.past.length > 0 ? (
              client.past.map((entry, index) => (
                <div key={index} className="p-3 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
                  <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>{entry.when}</div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{entry.service}</div>
                  <div className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>{entry.status}</div>
                </div>
              ))
            ) : (
              <div className="p-3 rounded-xl text-center text-xs" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)', color: 'var(--muted-foreground)' }}>
                Нет данных
              </div>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <XCircle className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
            <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Отменённые</div>
          </div>
          <div className="space-y-2">
            {client.cancelled.length > 0 ? (
              client.cancelled.map((entry, index) => (
                <div key={index} className="p-3 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
                  <div className="text-xs mb-1" style={{ color: 'var(--muted-foreground)' }}>{entry.when}</div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{entry.reason}</div>
                </div>
              ))
            ) : (
              <div className="p-3 rounded-xl text-center text-xs" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)', color: 'var(--muted-foreground)' }}>
                Нет отмен
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* AI сигналы и заметки */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {client.aiSignals.length > 0 && (
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
              <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>AI сигналы</div>
            </div>
            <div className="space-y-2">
              {client.aiSignals.map((signal, index) => (
                <div key={index} className="p-3 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
                  <div className="flex items-start gap-2">
                    <Sparkles className="h-3.5 w-3.5 mt-0.5" style={{ color: 'var(--muted-foreground)' }} />
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--foreground)' }}>{signal}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {client.notes && (
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-4 w-4" style={{ color: 'var(--muted-foreground)' }} />
              <div className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Заметки</div>
            </div>
            <div className="p-4 rounded-xl" style={{ background: 'var(--muted)', border: '1px solid var(--card-border)' }}>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--foreground)' }}>{client.notes}</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

