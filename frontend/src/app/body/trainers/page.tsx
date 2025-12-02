"use client";

import { useMemo, useState } from "react";
import Card from "@/components/Card";
import Link from "next/link";
import Modal from "@/components/Modal";
import { Search, User, Phone, Plus, CalendarCheck, Activity } from "lucide-react";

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

export default function BodyTrainersPage() {
  const [search, setSearch] = useState("");
  const [trainers, setTrainers] = useState<TrainerProfile[]>(TRAINERS);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newSpecialty, setNewSpecialty] = useState("");
  const [newExperience, setNewExperience] = useState("");
  const [newTags, setNewTags] = useState("");
  const [newNote, setNewNote] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return trainers;
    return trainers.filter((t) =>
      [t.name, t.phone, t.specialty].some((field) => field.toLowerCase().includes(term)),
    );
  }, [search, trainers]);

  const handleAddTrainer = () => {
    if (!newName.trim() || !newPhone.trim()) return;

    const trainer: TrainerProfile = {
      id: `t${trainers.length + 1}`,
      name: newName.trim(),
      phone: newPhone.trim(),
      email: newEmail.trim() || undefined,
      specialty: newSpecialty.trim() || "Body & Mind",
      experienceYears: Number(newExperience) || 0,
      loadLabel: "Новый тренер · нагрузка не задана",
      tags: newTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      note: newNote.trim() || undefined,
    };

    setTrainers((prev) => [trainer, ...prev]);
    setIsAddOpen(false);
    setNewName("");
    setNewPhone("");
    setNewEmail("");
    setNewSpecialty("");
    setNewExperience("");
    setNewTags("");
    setNewNote("");
  };

  return (
    <div className="body-trainers">
      <div className="body-clients__search-wrapper">
        <div className="body-clients__search">
          <Search className="body-clients__search-icon" />
          <input
            type="text"
            placeholder="Поиск по имени, телефону или направлению"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <button
          type="button"
          className="btn-outline body-clients__add-btn"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus className="h-4 w-4" />
          Добавить тренера
        </button>
      </div>

      <section className="body-trainers__grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((trainer) => (
          <Link key={trainer.id} href={`/body/trainers/${trainer.id}`}>
            <Card className="body-trainers__card" style={{ cursor: "pointer" }}>
              <div className="body-trainers__card-head">
                <div className="body-trainers__avatar">
                  <User className="h-4 w-4" />
                </div>
                <div className="body-trainers__card-meta">
                  <div className="body-trainers__card-name">{trainer.name}</div>
                  <span className="body-trainers__card-phone">{trainer.phone}</span>
                </div>
              </div>

              <div className="body-trainers__card-specialty">
                <span>{trainer.specialty}</span>
                <span>
                  Опыт · <strong>{trainer.experienceYears} лет</strong>
                </span>
              </div>

              <div className="body-trainers__card-stats">
                <div>
                  <CalendarCheck className="h-3.5 w-3.5" />
                  <span>{trainer.loadLabel}</span>
                </div>
                <div>
                  <Activity className="h-3.5 w-3.5" />
                  <span>Загрузка по группам смотрите в расписании</span>
                </div>
              </div>

              {trainer.tags.length > 0 && (
                <div className="body-trainers__tags">
                  {trainer.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              )}

              <div className="body-trainers__card-footer">
                <span>Перейти в профиль тренера</span>
              </div>
            </Card>
          </Link>
        ))}
      </section>

      <Modal open={isAddOpen} onClose={() => setIsAddOpen(false)} title="Добавить тренера">
        <div className="body-clients__add-modal">
          <div className="body-clients__add-modal-grid">
            <div className="body-clients__add-field">
              <label>Имя тренера</label>
              <input
                type="text"
                placeholder="Например, Анна Лебедева"
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
              />
            </div>
            <div className="body-clients__add-field">
              <label>Телефон</label>
              <input
                type="tel"
                placeholder="+998 90 000 00 00"
                value={newPhone}
                onChange={(event) => setNewPhone(event.target.value)}
              />
            </div>
            <div className="body-clients__add-field">
              <label>Email (опционально)</label>
              <input
                type="email"
                placeholder="trainer@example.com"
                value={newEmail}
                onChange={(event) => setNewEmail(event.target.value)}
              />
            </div>
            <div className="body-clients__add-field">
              <label>Направление</label>
              <input
                type="text"
                placeholder="Например: Reformer, Stretching"
                value={newSpecialty}
                onChange={(event) => setNewSpecialty(event.target.value)}
              />
            </div>
            <div className="body-clients__add-field">
              <label>Опыт (лет)</label>
              <input
                type="number"
                min={0}
                placeholder="Например, 3"
                value={newExperience}
                onChange={(event) => setNewExperience(event.target.value)}
              />
            </div>
            <div className="body-clients__add-field">
              <label>Теги</label>
              <input
                type="text"
                placeholder="Например: reformer, вечер, vip"
                value={newTags}
                onChange={(event) => setNewTags(event.target.value)}
              />
              <p className="body-clients__add-hint">
                Используйте запятую, чтобы разделить теги (реформер, вечер, vip и т.д.).
              </p>
            </div>
          </div>

          <div className="body-clients__add-field">
            <label>Заметка о тренере</label>
            <textarea
              rows={3}
              placeholder="Например: сильная работа с осанкой, любит работать в маленьких группах."
              value={newNote}
              onChange={(event) => setNewNote(event.target.value)}
            />
          </div>

          <div className="body-clients__add-actions">
            <button
              type="button"
              className="btn-outline body-clients__add-actions-secondary"
              onClick={() => setIsAddOpen(false)}
            >
              Отмена
            </button>
            <button
              type="button"
              className="btn-outline body-clients__add-actions-primary"
              onClick={handleAddTrainer}
            >
              Сохранить
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}


