const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:8000";

type ClientFilters = {
  query?: string | null;
  direction?: "Body" | "Coworking" | "Coffee" | null;
  status?: "Активный" | "Новый" | "Ушедший" | null;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  try {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...init?.headers,
    };
    
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE_URL}${path}`, {
      cache: "no-store",
      ...init,
      headers,
    });

    if (res.status === 404) {
      throw Object.assign(new Error("Not found"), { code: 404 });
    }

    if (res.status === 401) {
      // Токен невалидный или истек
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("auth_user");
        window.location.href = "/login";
      }
      throw Object.assign(new Error("Unauthorized"), { code: 401 });
    }

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`API error ${res.status}: ${body || res.statusText}`);
    }

    return res.json() as Promise<T>;
  } catch (error) {
    // Обрабатываем ошибки сети
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw Object.assign(
        new Error("Не удалось подключиться к серверу. Убедитесь, что бекенд запущен на http://localhost:8000"),
        { code: "CONNECTION_ERROR", originalError: error }
      );
    }
    throw error;
  }
}

// Auth API
export type LoginRequest = {
  email: string;
  password: string;
};

export type TokenResponse = {
  access_token: string;
  token_type: string;
};

export type UserResponse = {
  id: number;
  email: string;
  is_super_admin: boolean;
  is_active: boolean;
};

export async function loginApi(data: LoginRequest): Promise<TokenResponse> {
  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || "Неверный email или пароль");
  }

  return res.json();
}

export async function getCurrentUserApi(): Promise<UserResponse> {
  return request<UserResponse>("/api/auth/me");
}

// Clients API
export async function fetchClientsFromApi<TClient>(
  filters?: ClientFilters,
  init?: RequestInit,
): Promise<TClient[]> {
  const search = new URLSearchParams();

  if (filters?.query) search.set("query", filters.query);
  if (filters?.direction) search.set("direction", filters.direction);
  if (filters?.status) search.set("status", filters.status);

  const qs = search.toString() ? `?${search.toString()}` : "";
  return request<TClient[]>(`/api/clients${qs}`, init);
}

export async function fetchClientByIdFromApi<TClient>(
  id: string,
  init?: RequestInit,
): Promise<TClient | null> {
  try {
    return await request<TClient>(`/api/clients/${id}`, init);
  } catch (error) {
    if ((error as { code?: number }).code === 404) {
      return null;
    }
    throw error;
  }
}

export async function fetchDashboardSummary<TSummary>(
  init?: RequestInit,
): Promise<TSummary> {
  return request<TSummary>(`/api/dashboard/summary`, init);
}

export async function fetchTodayBookings<TBooking>(
  init?: RequestInit,
): Promise<TBooking[]> {
  return request<TBooking[]>(`/api/dashboard/today-bookings`, init);
}

// Applications API
export async function fetchApplicationsFromApi<TApplication>(
  filters?: { platform?: "instagram" | "telegram"; stage?: "inquiry" | "trial" | "sale" },
  init?: RequestInit,
): Promise<TApplication[]> {
  const search = new URLSearchParams();
  if (filters?.platform) search.set("platform", filters.platform);
  if (filters?.stage) search.set("stage", filters.stage);

  const qs = search.toString() ? `?${search.toString()}` : "";
  return request<TApplication[]>(`/api/applications${qs}`, init);
}

export async function fetchApplicationByIdFromApi<TApplication>(
  id: string,
  init?: RequestInit,
): Promise<TApplication | null> {
  try {
    return await request<TApplication>(`/api/applications/${id}`, init);
  } catch (error) {
    if ((error as { code?: number }).code === 404) {
      return null;
    }
    throw error;
  }
}

