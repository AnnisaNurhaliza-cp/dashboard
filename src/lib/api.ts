export type Program = {
  id: string;
  name: string;
  level: number;
  category: "kids" | "adult";
  focusArea: string;
  durationWeeks: number;
  price: number;
  mode: "offline" | "online" | "hybrid";
  isActive: boolean;
};

export type Schedule = {
  id: string;
  classProgramId: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  mode: "offline" | "online" | "hybrid";
  maxStudents: number;
};

export type Registration = {
  id: string;
  fullName: string;
  whatsappNumber: string;
  age: number;
  classProgramId: string;
  scheduleId: string;
  address: string;
  status: "pending" | "confirmed" | "cancelled";
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

export type SiteStats = {
  activeStudents: number;
  expertTutors: number;
  classLevels: number;
};

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    credentials: "include",
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers
    }
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(result?.error ?? "Request failed");
  }

  return result as T;
}

export function getPrograms() {
  return api<{ data: Program[] }>("/api/programs");
}

export function getSchedules() {
  return api<{ data: Schedule[] }>("/api/schedules");
}

export function getSiteStats() {
  return api<{ data: SiteStats }>("/api/stats");
}

export function createRegistration(input: {
  fullName: string;
  whatsappNumber: string;
  age: string;
  classProgramId: string;
  scheduleId: string;
  address: string;
}) {
  return api<{ data: Registration }>("/api/registrations", {
    method: "POST",
    body: JSON.stringify(input)
  });
}

export function getAdminRegistrations() {
  return api<{ data: Registration[] }>("/api/admin/registrations");
}

export function updateAdminRegistration(
  id: string,
  input: Partial<Pick<Registration, "status" | "notes">>
) {
  return api<{ data: Registration }>(`/api/admin/registrations/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input)
  });
}

export function formatMode(mode: Program["mode"] | Schedule["mode"]) {
  return mode.charAt(0).toUpperCase() + mode.slice(1);
}

export function formatCategory(category: Program["category"]) {
  return category === "kids" ? "Kids" : "Dewasa";
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    currency: "IDR",
    maximumFractionDigits: 0,
    style: "currency"
  }).format(value);
}
