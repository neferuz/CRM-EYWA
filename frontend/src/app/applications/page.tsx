"use client";

import { useState, useMemo, useEffect } from "react";
import { DateRange } from "react-day-picker";
import { useRouter } from "next/navigation";
import Card from "@/components/Card";
import DateRangePicker from "@/components/DateRangePicker";
import {
  Instagram,
  Send,
  Clock,
  UserRound,
  Filter,
} from "lucide-react";
import { fetchApplicationsFromApi } from "@/lib/api";

export const STAGES = [
  { id: "inquiry", label: "Спросили цену", tone: "muted" },
  { id: "trial", label: "Записались на пробный", tone: "focus" },
  { id: "sale", label: "Оплатили абонемент", tone: "success" },
];

export const TONE_PRESETS = {
  muted: {
    tagBg: "#EF4444",
    tagColor: "#FFFFFF",
  },
  focus: {
    tagBg: "#6366F1",
    tagColor: "#FFFFFF",
  },
  success: {
    tagBg: "#10B981",
    tagColor: "#FFFFFF",
  },
} satisfies Record<
  (typeof STAGES)[number]["tone"],
  { tagBg: string; tagColor: string }
>;

export const PLATFORMS = [
  {
    id: "instagram",
    name: "Instagram",
    accent: "#F97316",
    icon: <Instagram className="h-4 w-4" />,
    stats: { today: 12, total: 138 },
    lanes: {
      inquiry: [
        {
          id: "inst-01",
          name: "Мария К.",
          username: "@maria.fit",
          message: "Сколько стоит unlimited по Body & Mind?",
          budget: "до 250$",
          owner: "Алина",
          lastActivity: "7 мин назад",
        },
        {
          id: "inst-02",
          name: "Кирилл",
          username: "@kirillexp",
          message: "Есть ли места на reformer утром?",
          budget: "рассматривает 8 занятий",
          owner: "CRM-бот",
          lastActivity: "21 мин назад",
        },
      ],
      trial: [
        {
          id: "inst-03",
          name: "Жанна",
          username: "@zhanna.move",
          message: "Запишите меня на пробный jazz-funk",
          budget: "пробный 19:00",
          owner: "Леся",
          lastActivity: "час назад",
        },
      ],
      sale: [
        {
          id: "inst-04",
          name: "Эмилия",
          username: "@emilia.body",
          message: "Перевела за Combo 12. Проверьте?",
          budget: "Combo 12 / 320$",
          owner: "Алина",
          lastActivity: "2 ч назад",
        },
      ],
    },
  },
  {
    id: "telegram",
    name: "Telegram",
    accent: "#60A5FA",
    icon: <Send className="h-4 w-4" />,
    stats: { today: 8, total: 94 },
    lanes: {
      inquiry: [
        {
          id: "tg-01",
          name: "Олег",
          username: "@oleg.coffee",
          message: "Какой график у пилатеса в выходные?",
          budget: "хочет 4 занятия",
          owner: "Бот",
          lastActivity: "5 мин назад",
        },
      ],
      trial: [
        {
          id: "tg-02",
          name: "Асель",
          username: "@asel_space",
          message: "Можно два человека на reformer пробно?",
          budget: "пробный body duet",
          owner: "Менеджер",
          lastActivity: "32 мин назад",
        },
      ],
      sale: [
        {
          id: "tg-03",
          name: "Иван",
          username: "@ivan_calm",
          message: "Оплатил годовой kidslab, пришлите договор",
          budget: "KidsLab annual / 900$",
          owner: "Ксюша",
          lastActivity: "Сегодня",
        },
        {
          id: "tg-04",
          name: "Сабина",
          username: "@sabina.art",
          message: "Хочу перевести на unlimited coworking",
          budget: "Unlimited / 190$",
          owner: "Роман",
          lastActivity: "3 ч назад",
        },
      ],
    },
  },
];

export type Lead = {
  id: string;
  name: string;
  username: string;
  message: string;
  budget: string;
  owner: string;
  lastActivity: string;
  platform: "instagram" | "telegram";
  platformName: string;
  platformAccent: string;
  platformIcon: React.ReactNode;
  stage?: string;
};

function RequestCard({
  id,
  name,
  username,
  message,
  budget,
  owner,
  lastActivity,
  platformName,
  platformAccent,
  platformIcon,
}: Lead) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/applications/${id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className="rounded-xl border px-3 py-2.5 transition-colors hover:bg-black/[.02] dark:hover:bg-white/[.03] cursor-pointer"
      style={{ 
        borderColor: 'var(--card-border)',
        background: 'var(--panel)',
      }}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="flex h-5 w-5 items-center justify-center rounded-lg"
              style={{ background: platformAccent + "20", color: platformAccent }}
            >
              {platformIcon}
            </span>
            <span className="text-xs font-semibold" style={{ color: platformAccent }}>
              {platformName}
            </span>
          </div>
          <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{name}</p>
          <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{username}</p>
        </div>
        <span className="inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide whitespace-nowrap"
          style={{ 
            borderColor: 'var(--card-border)',
            background: 'var(--muted)',
            color: 'var(--muted-foreground)'
          }}>
          {budget}
        </span>
      </div>
      <p className="mt-2 text-sm leading-snug" style={{ color: 'var(--foreground)' }}>{message}</p>
      <div className="mt-3 flex items-center justify-between text-xs" style={{ color: 'var(--muted-foreground)' }}>
        <span className="inline-flex items-center gap-1">
          <UserRound className="h-3.5 w-3.5" />
          {owner}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {lastActivity}
        </span>
      </div>
    </div>
  );
}

export default function ApplicationsPage() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<string>>(new Set(["instagram", "telegram"]));
  const [dateRange, setDateRange] = useState<DateRange | undefined>(() => {
    const today = new Date();
    return { from: today, to: today };
  });
  const [applications, setApplications] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Загружаем заявки с бекенда
  useEffect(() => {
    const controller = new AbortController();
    async function loadApplications() {
      try {
        setLoading(true);
        const data = await fetchApplicationsFromApi<any>({}, { signal: controller.signal });
        
        // Преобразуем данные в формат Lead
        const leads: Lead[] = data.map((app: any) => {
          const platformIcon = app.platform === "instagram" 
            ? <Instagram className="h-4 w-4" />
            : <Send className="h-4 w-4" />;
          
          // Бекенд возвращает platform_name и platform_accent (snake_case)
          // или platformName и platformAccent (camelCase) в зависимости от настроек сериализации
          const platformName = app.platformName || app.platform_name || (app.platform === "instagram" ? "Instagram" : "Telegram");
          const platformAccent = app.platformAccent || app.platform_accent || (app.platform === "instagram" ? "#F97316" : "#60A5FA");
          const lastActivity = app.lastActivity || app.last_activity || "недавно";
          
          return {
            id: app.id,
            name: app.name || "Клиент",
            username: app.username || `@${(app.name || "client").toLowerCase().replace(/\s+/g, '_')}`,
            message: app.message || "—",
            budget: app.budget || "—",
            owner: app.owner || "CRM-бот",
            lastActivity: lastActivity,
            platform: app.platform || "telegram",
            platformName: platformName,
            platformAccent: platformAccent,
            platformIcon: platformIcon,
            stage: app.stage || "inquiry",
          };
        });
        
        setApplications(leads);
        setError(null);
      } catch (err) {
        if ((err as { name?: string }).name === "AbortError") {
          return;
        }
        // Определяем тип ошибки для более понятного сообщения
        const errorMessage = (err as Error).message || "Неизвестная ошибка";
        if (errorMessage.includes("подключиться к серверу") || errorMessage.includes("CONNECTION")) {
          setError("Бекенд недоступен. Убедитесь, что сервер запущен на http://localhost:8000");
        } else {
          setError(`Не удалось загрузить данные: ${errorMessage}`);
        }
        // НЕ используем моковые данные - показываем пустой список
        setApplications([]);
      } finally {
        setLoading(false);
      }
    }
    loadApplications();
    return () => controller.abort();
  }, []);

  // Фильтруем заявки по выбранным платформам
  const allLeads = useMemo(() => {
    return applications.filter((lead) => selectedPlatforms.has(lead.platform));
  }, [applications, selectedPlatforms]);

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms((prev) => {
      const next = new Set(prev);
      if (next.has(platformId)) {
        next.delete(platformId);
      } else {
        next.add(platformId);
      }
      return next;
    });
  };

  const leadsByStage = useMemo(() => {
    const result: Record<string, Lead[]> = {
      inquiry: [],
      trial: [],
      sale: [],
    };
    allLeads.forEach((lead) => {
      if (lead.stage) {
        result[lead.stage].push(lead);
      }
    });
    return result;
  }, [allLeads]);

  return (
    <div className="space-y-6">
      {/* Фильтры платформ и дат */}
      <div className="flex flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ 
              borderColor: 'var(--card-border)', 
              background: 'var(--panel)',
              color: 'var(--muted-foreground)' 
            }}>
            <Filter className="h-3.5 w-3.5" />
            Платформы
          </span>
          {PLATFORMS.map((platform) => (
            <button
              key={platform.id}
              onClick={() => togglePlatform(platform.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm font-semibold transition-colors ${
                selectedPlatforms.has(platform.id)
                  ? ""
                  : "opacity-60"
              }`}
              style={selectedPlatforms.has(platform.id) ? {
                borderColor: platform.accent,
                background: platform.accent + "20",
                color: platform.accent,
              } : {
                borderColor: 'var(--card-border)',
                background: 'var(--muted)',
                color: 'var(--muted-foreground)',
              }}
            >
              {platform.icon}
              {platform.name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <DateRangePicker value={dateRange} onChange={setDateRange} />
        </div>
      </div>

      {/* Состояние загрузки */}
      {loading && (
        <div className="text-center py-8">
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Загрузка заявок...</p>
        </div>
      )}

      {/* Состояние ошибки */}
      {error && !loading && (
        <Card className="py-8">
          <div className="text-center space-y-2">
            <p className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>Ошибка загрузки</p>
            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              style={{
                background: 'var(--accent)',
                color: 'var(--accent-foreground)',
              }}
            >
              Обновить страницу
            </button>
          </div>
        </Card>
      )}

      {/* Единый канбан */}
      {!loading && !error && (
      <div className="flex flex-col gap-4 lg:flex-row">
        {STAGES.map((stage) => {
          const leads = leadsByStage[stage.id] ?? [];
          const tone = TONE_PRESETS[stage.tone];
          return (
            <Card key={stage.id} className="flex-1 flex flex-col">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium mb-1" style={{ color: 'var(--muted-foreground)' }}>
                    Стадия
                  </p>
                  <h3 className="text-lg font-semibold" style={{ color: 'var(--foreground)' }}>{stage.label}</h3>
                </div>
                <span
                  className="inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-sm font-semibold"
                  style={{ background: tone.tagBg, color: tone.tagColor }}
                >
                  {leads.length}
                </span>
              </div>
              <div className="space-y-2 flex-1">
                {leads.length ? (
                  leads.map((lead) => <RequestCard key={lead.id} {...lead} />)
                ) : (
                  <div className="rounded-xl border border-dashed p-6 text-center" style={{ borderColor: 'var(--card-border)' }}>
                    <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>Заявок пока нет.</p>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
      )}
    </div>
  );
}



