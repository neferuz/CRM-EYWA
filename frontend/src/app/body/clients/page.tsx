"use client";

import { useMemo, useState, useEffect } from "react";
import Card from "@/components/Card";
import Link from "next/link";
import Modal from "@/components/Modal";
import {
  CalendarCheck,
  Search,
  User,
  BellRing,
  History,
  MessageSquare,
  Plus,
} from "lucide-react";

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

export default function BodyClientsPage() {
  const [search, setSearch] = useState("");
  const [clients, setClients] = useState<ClientProfile[]>(CLIENTS);
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [newClientName, setNewClientName] = useState("");
  const [newClientPhone, setNewClientPhone] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newClientTags, setNewClientTags] = useState("");
  const [newClientNote, setNewClientNote] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

  useEffect(() => {
    const checkSidebarState = () => {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('sidebar-collapsed') : null;
      setSidebarCollapsed(saved === '1');
    };

    checkSidebarState();
    
    // Слушаем изменения в localStorage
    const handleStorageChange = () => {
      checkSidebarState();
    };

    // Проверяем состояние каждые 100ms для синхронизации
    const interval = setInterval(checkSidebarState, 100);
    
    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const filteredClients = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return clients;
    return clients.filter((client) =>
      [client.name, client.phone, client.subscription.title].some((field) =>
        field.toLowerCase().includes(term)
      )
    );
  }, [search, clients]);

  const handleAddClient = () => {
    if (!newClientName.trim() || !newClientPhone.trim()) {
      return;
    }

    const now = new Date();
    const id = `c${clients.length + 1}`;

    const newClient: ClientProfile = {
      id,
      name: newClientName.trim(),
      phone: newClientPhone.trim(),
      email: newClientEmail.trim() || undefined,
      lastVisit: "-",
      attendance30: 0,
      engagement: "new",
      engagementLabel: "новый",
      subscription: {
        title: "Новый клиент · без абонемента",
        remaining: "0 из 0",
        expires: `${now.getDate().toString().padStart(2, "0")}.${(now.getMonth() + 1)
          .toString()
          .padStart(2, "0")}`,
      },
      nextVisit: undefined,
      tags: newClientTags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      notes: newClientNote.trim() || undefined,
      aiSignals: [],
      payments: [],
      attendanceHistory: [],
      upcoming: [],
      past: [],
      cancelled: [],
    };

    setClients((prev) => [newClient, ...prev]);
    setIsAddClientOpen(false);
    setNewClientName("");
    setNewClientPhone("");
    setNewClientEmail("");
    setNewClientTags("");
    setNewClientNote("");
  };

  return (
    <div className="body-clients">
      <div className="body-clients__search-wrapper">
        <div className="body-clients__search">
          <Search className="body-clients__search-icon" />
          <input
            type="text"
            placeholder="Поиск по имени, телефону или абонементу"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <button
          type="button"
          className="btn-outline body-clients__add-btn"
          onClick={() => setIsAddClientOpen(true)}
        >
          <Plus className="h-4 w-4" />
          Добавить клиента
        </button>
      </div>

      <section className={`body-clients__grid ${sidebarCollapsed ? 'grid-cols-4' : 'grid-cols-3'}`}>
        {filteredClients.map((client) => {
          const engagementColor = engagementTone[client.engagement];
          return (
            <Link key={client.id} href={`/body/clients/${client.id}`}>
            <Card
              className="body-clients__card"
              style={{ cursor: "pointer" }}
            >
              <div className="body-clients__card-head">
                <div className="body-clients__avatar">
                  <User className="h-4 w-4" />
                </div>
                <div className="body-clients__card-meta">
                  <div className="body-clients__card-name">{client.name}</div>
                  <span className="body-clients__card-phone">{client.phone}</span>
                </div>
                <div className="body-clients__engagement" style={{ color: engagementColor }}>
                  {client.engagementLabel}
                </div>
              </div>

              <div className="body-clients__card-stats">
                <div>
                  <span>
                    Последний визит{" "}
                  <strong>{client.lastVisit}</strong>
                  </span>
                </div>
                <div>
                  <span>
                    Посещаемость (30д){" "}
                  <strong>{client.attendance30}%</strong>
                  </span>
                </div>
                <div>
                  <span>
                    Абонемент{" "}
                  <strong>{client.subscription.remaining}</strong>
                  </span>
                </div>
              </div>

              <div className="body-clients__card-subscription">
                <div>
                  <span>{client.subscription.title}</span>
                  <span>до {client.subscription.expires}</span>
                </div>
                {client.nextVisit && (
                  <div className="body-clients__next-visit">
                    <CalendarCheck className="h-3.5 w-3.5" />
                    {client.nextVisit}
                  </div>
                )}
              </div>

              <div className="body-clients__card-footer">
                <span>Перейти в профиль</span>
              </div>
            </Card>
            </Link>
          );
        })}
      </section>

      <Modal
        open={isAddClientOpen}
        onClose={() => setIsAddClientOpen(false)}
        title="Добавить клиента"
      >
        <div className="body-clients__add-modal">
          <div className="body-clients__add-modal-grid">
            <div className="body-clients__add-field">
              <label>Имя клиента</label>
              <input
                type="text"
                placeholder="Например, Анна Смирнова"
                value={newClientName}
                onChange={(event) => setNewClientName(event.target.value)}
              />
              </div>
            <div className="body-clients__add-field">
              <label>Телефон</label>
              <input
                type="tel"
                placeholder="+998 90 000 00 00"
                value={newClientPhone}
                onChange={(event) => setNewClientPhone(event.target.value)}
              />
            </div>
            <div className="body-clients__add-field">
              <label>Email (опционально)</label>
              <input
                type="email"
                placeholder="client@example.com"
                value={newClientEmail}
                onChange={(event) => setNewClientEmail(event.target.value)}
              />
                </div>
            <div className="body-clients__add-field">
              <label>Теги</label>
              <input
                type="text"
                placeholder="Например: утро, reformer, vip"
                value={newClientTags}
                onChange={(event) => setNewClientTags(event.target.value)}
              />
              <p className="body-clients__add-hint">
                Используйте запятую, чтобы разделить теги. Они помогут фильтровать клиентов.
              </p>
                  </div>
                </div>

          <div className="body-clients__add-field">
            <label>Заметка о клиенте</label>
            <textarea
              rows={3}
              placeholder="Например: предпочитает вечерние группы, любит reformer, чувствительное колено."
              value={newClientNote}
              onChange={(event) => setNewClientNote(event.target.value)}
            />
            </div>

          <div className="body-clients__add-actions">
            <button
              type="button"
              className="btn-outline body-clients__add-actions-secondary"
              onClick={() => setIsAddClientOpen(false)}
            >
              Отмена
              </button>
            <button
              type="button"
              className="btn-outline body-clients__add-actions-primary"
              onClick={handleAddClient}
            >
              Сохранить
              </button>
            </div>
        </div>
      </Modal>
    </div>
  );
}
