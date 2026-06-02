"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  LogOut,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  UserPlus
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  formatCategory,
  formatMode,
  getAdminRegistrations,
  getPrograms,
  getSchedules,
  updateAdminRegistration,
  type Program,
  type Registration,
  type Schedule
} from "@/lib/api";
import { signIn, signOut, signUp, useSession } from "@/lib/auth-client";
import { waLink } from "@/lib/utils";

type AuthMode = "sign-in" | "sign-up";

export default function AdminPage() {
  const session = useSession();
  const [authMode, setAuthMode] = useState<AuthMode>("sign-in");
  const [name, setName] = useState("Admin BrightSpeak");
  const [email, setEmail] = useState("admin@brightspeak.test");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [adminError, setAdminError] = useState("");
  const [isLoadingData, setIsLoadingData] = useState(false);

  const isSignedIn = Boolean(session.data?.user);

  async function submitAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsAuthLoading(true);
    setAuthError("");

    try {
      const result =
        authMode === "sign-in"
          ? await signIn.email({ email, password })
          : await signUp.email({ email, name, password });

      if (result.error) {
        throw new Error(result.error.message ?? "Autentikasi gagal.");
      }

      await session.refetch?.();
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Autentikasi gagal."
      );
    } finally {
      setIsAuthLoading(false);
    }
  }

  async function loadAdminData() {
    setIsLoadingData(true);
    setAdminError("");

    try {
      const [registrationResponse, programResponse, scheduleResponse] =
        await Promise.all([
          getAdminRegistrations(),
          getPrograms(),
          getSchedules()
        ]);

      setRegistrations(registrationResponse.data);
      setPrograms(programResponse.data);
      setSchedules(scheduleResponse.data);
    } catch (error) {
      setAdminError(
        error instanceof Error ? error.message : "Data admin gagal dimuat."
      );
    } finally {
      setIsLoadingData(false);
    }
  }

  useEffect(() => {
    if (isSignedIn) {
      void loadAdminData();
    }
  }, [isSignedIn]);

  const stats = useMemo(() => {
    return {
      pending: registrations.filter((item) => item.status === "pending").length,
      confirmed: registrations.filter((item) => item.status === "confirmed").length,
      cancelled: registrations.filter((item) => item.status === "cancelled").length
    };
  }, [registrations]);

  function programLabel(id: string) {
    const program = programs.find((item) => item.id === id);
    if (!program) return id;
    return `L${program.level} - ${program.name}`;
  }

  function scheduleLabel(id: string) {
    const schedule = schedules.find((item) => item.id === id);
    if (!schedule) return id;

    const program = programs.find((item) => item.id === schedule.classProgramId);
    const level = program
      ? `L${program.level} ${formatCategory(program.category)}`
      : schedule.classProgramId;

    return `${schedule.dayOfWeek}, ${schedule.startTime}-${schedule.endTime} (${level}, ${formatMode(schedule.mode)})`;
  }

  async function updateStatus(
    registration: Registration,
    status: Registration["status"]
  ) {
    const previous = registrations;
    setRegistrations((current) =>
      current.map((item) =>
        item.id === registration.id ? { ...item, status } : item
      )
    );

    try {
      const response = await updateAdminRegistration(registration.id, { status });
      setRegistrations((current) =>
        current.map((item) =>
          item.id === registration.id ? response.data : item
        )
      );
    } catch (error) {
      setRegistrations(previous);
      setAdminError(
        error instanceof Error ? error.message : "Status gagal diperbarui."
      );
    }
  }

  if (!isSignedIn) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10">
        <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-5xl items-center gap-8 md:grid-cols-[1fr_0.9fr]">
          <div>
            <Badge className="mb-4 bg-blue-100 text-blue-700">
              Admin Area
            </Badge>
            <h1 className="font-display text-4xl font-bold tracking-normal text-slate-950 md:text-5xl">
              Kelola pendaftar BrightSpeak dengan Better Auth.
            </h1>
            <p className="mt-4 max-w-xl leading-7 text-slate-600">
              Masuk untuk melihat pendaftar, memperbarui status, dan membuka
              chat WhatsApp calon siswa langsung dari dashboard.
            </p>
          </div>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>
                {authMode === "sign-in" ? "Masuk Admin" : "Buat Admin"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4" onSubmit={submitAuth}>
                {authMode === "sign-up" ? (
                  <div className="grid gap-2">
                    <Label>Nama</Label>
                    <Input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Nama admin"
                    />
                  </div>
                ) : null}
                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="admin@brightspeak.test"
                    type="email"
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Password</Label>
                  <Input
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Minimal 8 karakter"
                    type="password"
                  />
                </div>
                {authError ? (
                  <p className="text-sm font-medium text-red-600">
                    {authError}
                  </p>
                ) : null}
                <Button disabled={isAuthLoading} type="submit">
                  {authMode === "sign-in" ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <UserPlus className="h-5 w-5" />
                  )}
                  {isAuthLoading
                    ? "Memproses..."
                    : authMode === "sign-in"
                      ? "Masuk"
                      : "Buat Akun"}
                </Button>
              </form>
              <Button
                className="mt-3 w-full"
                onClick={() =>
                  setAuthMode((mode) =>
                    mode === "sign-in" ? "sign-up" : "sign-in"
                  )
                }
                variant="ghost"
              >
                {authMode === "sign-in"
                  ? "Belum punya akun? Buat admin"
                  : "Sudah punya akun? Masuk"}
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container flex min-h-16 flex-col justify-between gap-3 py-4 md:flex-row md:items-center">
          <div>
            <Badge className="mb-2 bg-blue-100 text-blue-700">
              Dashboard Admin
            </Badge>
            <h1 className="font-display text-2xl font-bold text-slate-950">
              Pendaftar BrightSpeak
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              disabled={isLoadingData}
              onClick={loadAdminData}
              variant="outline"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
            <Button
              onClick={async () => {
                await signOut();
                await session.refetch?.();
              }}
              variant="outline"
            >
              <LogOut className="h-4 w-4" />
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <section className="container py-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Pending", stats.pending, "bg-amber-100 text-amber-800"],
            ["Confirmed", stats.confirmed, "bg-emerald-100 text-emerald-800"],
            ["Cancelled", stats.cancelled, "bg-slate-200 text-slate-700"]
          ].map(([label, value, className]) => (
            <Card key={String(label)}>
              <CardContent className="p-5">
                <Badge className={String(className)}>{label}</Badge>
                <div className="mt-3 font-display text-3xl font-bold">
                  {String(value)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {adminError ? (
          <p className="mt-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">
            {adminError}
          </p>
        ) : null}

        <Card className="mt-6 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-slate-950 text-white">
                <tr>
                  <th className="px-4 py-3">Nama</th>
                  <th className="px-4 py-3">WhatsApp</th>
                  <th className="px-4 py-3">Kelas</th>
                  <th className="px-4 py-3">Jadwal</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((registration) => (
                  <tr key={registration.id} className="border-t bg-white">
                    <td className="px-4 py-4">
                      <div className="font-semibold text-slate-950">
                        {registration.fullName}
                      </div>
                      <div className="text-xs text-slate-500">
                        {registration.age} tahun
                      </div>
                    </td>
                    <td className="px-4 py-4">{registration.whatsappNumber}</td>
                    <td className="px-4 py-4">
                      {programLabel(registration.classProgramId)}
                    </td>
                    <td className="px-4 py-4">
                      {scheduleLabel(registration.scheduleId)}
                    </td>
                    <td className="px-4 py-4">
                      <select
                        className="h-10 rounded-md border border-input bg-white px-3 text-sm"
                        value={registration.status}
                        onChange={(event) =>
                          updateStatus(
                            registration,
                            event.target.value as Registration["status"]
                          )
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <Button asChild size="sm" variant="whatsapp">
                        <a
                          href={waLink(
                            `Halo ${registration.fullName}, terima kasih sudah mendaftar di BrightSpeak English Academy. Kami ingin mengonfirmasi pilihan kelas ${programLabel(registration.classProgramId)}.`
                          )}
                        >
                          <MessageCircle className="h-4 w-4" />
                          WA
                        </a>
                      </Button>
                    </td>
                  </tr>
                ))}
                {!registrations.length ? (
                  <tr>
                    <td
                      className="px-4 py-10 text-center text-slate-500"
                      colSpan={6}
                    >
                      <CheckCircle2 className="mx-auto mb-2 h-6 w-6 text-blue-600" />
                      Belum ada pendaftar.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </main>
  );
}
