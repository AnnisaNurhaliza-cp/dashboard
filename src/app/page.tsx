"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  Laptop,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  PlayCircle,
  Send,
  Star,
  X,
  ZoomIn
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createRegistration,
  formatCategory,
  formatMode,
  formatRupiah,
  getPrograms,
  getSchedules,
  getSiteStats,
  type Program,
  type SiteStats,
  type Schedule
} from "@/lib/api";
import { cn, waLink } from "@/lib/utils";

const navItems = [
  ["Tentang", "#tentang"],
  ["Program", "#program"],
  ["Gallery", "#gallery"],
  ["Jadwal", "#jadwal"],
  ["Tutor", "#tutor"],
  ["Daftar", "#daftar"]
];

const fallbackPrograms = [
  {
    id: "l1",
    classProgramId: "l1",
    level: "L1",
    name: "Beginner Kids",
    category: "Kids",
    focus: "Vocabulary dasar, fun learning",
    duration: "3 bulan, 12 pertemuan",
    price: "Rp 500.000/bulan",
    mode: "Offline"
  },
  {
    id: "l2",
    classProgramId: "l2",
    level: "L2",
    name: "Elementary Kids",
    category: "Kids",
    focus: "Speaking dasar dan listening",
    duration: "3 bulan, 12 pertemuan",
    price: "Rp 550.000/bulan",
    mode: "Offline"
  },
  {
    id: "l3",
    classProgramId: "l3",
    level: "L3",
    name: "Intermediate Kids",
    category: "Kids",
    focus: "Reading dan writing dasar",
    duration: "3 bulan, 12 pertemuan",
    price: "Rp 600.000/bulan",
    mode: "Hybrid"
  },
  {
    id: "l4",
    classProgramId: "l4",
    level: "L4",
    name: "Beginner Adult",
    category: "Dewasa",
    focus: "Grammar dasar dan vocabulary",
    duration: "3 bulan, 12 pertemuan",
    price: "Rp 600.000/bulan",
    mode: "Online"
  },
  {
    id: "l5",
    classProgramId: "l5",
    level: "L5",
    name: "Intermediate Adult",
    category: "Dewasa",
    focus: "Speaking dan TOEFL basic",
    duration: "3 bulan, 12 pertemuan",
    price: "Rp 700.000/bulan",
    mode: "Hybrid"
  },
  {
    id: "l6",
    classProgramId: "l6",
    level: "L6",
    name: "Advanced Adult",
    category: "Dewasa",
    focus: "Conversation fluency dan TOEFL",
    duration: "3 bulan, 12 pertemuan",
    price: "Rp 800.000/bulan",
    mode: "Offline"
  }
];

const fallbackSchedules = [
  { id: "s1", classProgramId: "l1", day: "Senin & Rabu", time: "08:00-09:30", level: "L1 Kids", mode: "Offline" },
  { id: "s2", classProgramId: "l2", day: "Senin & Rabu", time: "10:00-11:30", level: "L2 Kids", mode: "Offline" },
  { id: "s3", classProgramId: "l3", day: "Selasa & Kamis", time: "14:00-15:30", level: "L3 Kids", mode: "Hybrid" },
  { id: "s4", classProgramId: "l4", day: "Selasa & Kamis", time: "16:00-17:30", level: "L4 Dewasa", mode: "Online" },
  { id: "s5", classProgramId: "l5", day: "Sabtu", time: "09:00-11:00", level: "L5 Dewasa", mode: "Offline" },
  { id: "s6", classProgramId: "l6", day: "Sabtu", time: "13:00-15:00", level: "L6 Dewasa", mode: "Hybrid" }
];

const gallery = [
  {
    title: "Kelas speaking interaktif",
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Fun learning kids",
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Sesi presentasi siswa",
    src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Online class support",
    src: "https://images.unsplash.com/photo-1610484826967-09c5720778c7?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Diskusi kelompok",
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Tutor mentoring",
    src: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?auto=format&fit=crop&w=900&q=80"
  }
];

const tutors = [
  ["Nadya Putri", "Cambridge CELTA", "Kids Education", "6 tahun", 96],
  ["Raka Wijaya", "TOEFL Certified", "TOEFL Preparation", "7 tahun", 94],
  ["Maya Larasati", "TESOL Certified", "Business English", "5 tahun", 92],
  ["Dimas Pratama", "IELTS Band 8.0", "Conversation", "8 tahun", 95]
];

const testimonials = [
  {
    name: "Alya Rahman",
    level: "L2 Kids",
    text: "Anak saya jadi lebih percaya diri bicara Inggris di sekolah.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80"
  },
  {
    name: "Kevin Tan",
    level: "L5 Dewasa",
    text: "Materinya praktis, tutor sabar, dan jadwalnya cocok untuk pekerja.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80"
  },
  {
    name: "Salsa Anindya",
    level: "L6 Dewasa",
    text: "Speaking saya naik banyak karena setiap sesi banyak praktik langsung.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80"
  }
];

type FormState = {
  fullName: string;
  whatsapp: string;
  age: string;
  program: string;
  schedule: string;
  address: string;
};

type ProgramView = {
  id: string;
  level: string;
  name: string;
  category: string;
  focus: string;
  duration: string;
  price: string;
  mode: string;
};

type ScheduleView = {
  id: string;
  classProgramId: string;
  day: string;
  time: string;
  level: string;
  mode: string;
};

const initialForm: FormState = {
  fullName: "",
  whatsapp: "",
  age: "",
  program: "",
  schedule: "",
  address: ""
};

function scrollToId(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

function validateField(name: keyof FormState, value: string) {
  if (name === "fullName" && (value.trim().length < 3 || value.length > 100)) {
    return "Nama lengkap harus 3-100 karakter.";
  }
  if (name === "whatsapp" && !/^(08|\+628)[0-9]{8,13}$/.test(value.trim())) {
    return "Nomor WhatsApp tidak valid.";
  }
  if (name === "age") {
    const age = Number(value);
    if (!age || age < 4 || age > 60) return "Umur harus antara 4-60 tahun.";
  }
  if ((name === "program" || name === "schedule") && !value) {
    return "Pilihan ini wajib diisi.";
  }
  if (name === "address" && (value.trim().length < 10 || value.length > 500)) {
    return "Alamat harus 10-500 karakter.";
  }
  return "";
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [testimonial, setTestimonial] = useState(0);
  const [apiPrograms, setApiPrograms] = useState<Program[]>([]);
  const [apiSchedules, setApiSchedules] = useState<Schedule[]>([]);
  const [siteStats, setSiteStats] = useState<SiteStats>({
    activeStudents: 0,
    expertTutors: tutors.length,
    classLevels: fallbackPrograms.length
  });
  const [catalogError, setCatalogError] = useState("");
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [successOpen, setSuccessOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  useEffect(() => {
    let active = true;

    Promise.all([getPrograms(), getSchedules()])
      .then(([programsResponse, schedulesResponse]) => {
        if (!active) return;
        setApiPrograms(programsResponse.data);
        setApiSchedules(schedulesResponse.data);
        setSiteStats((current) => ({
          ...current,
          classLevels: programsResponse.data.filter((program) => program.isActive).length
        }));
        setCatalogError("");
      })
      .catch((error) => {
        if (!active) return;
        setCatalogError(
          error instanceof Error
            ? error.message
            : "Katalog kelas gagal dimuat dari API."
        );
      });

    getSiteStats()
      .then((statsResponse) => {
        if (!active) return;
        setSiteStats(statsResponse.data);
      })
      .catch(() => {
        if (!active) return;
        setSiteStats((current) => ({
          ...current,
          expertTutors: tutors.length,
          classLevels: current.classLevels || fallbackPrograms.length
        }));
      });

    return () => {
      active = false;
    };
  }, []);

  const programs: ProgramView[] = useMemo(() => {
    if (!apiPrograms.length) return fallbackPrograms;

    return apiPrograms.map((program) => ({
      id: program.id,
      level: `L${program.level}`,
      name: program.name,
      category: formatCategory(program.category),
      focus: program.focusArea,
      duration: `${program.durationWeeks / 4} bulan, ${program.durationWeeks} pertemuan`,
      price: `${formatRupiah(program.price)}/bulan`,
      mode: formatMode(program.mode)
    }));
  }, [apiPrograms]);

  const schedules: ScheduleView[] = useMemo(() => {
    if (!apiSchedules.length) return fallbackSchedules;

    return apiSchedules.map((schedule) => {
      const program = apiPrograms.find((item) => item.id === schedule.classProgramId);
      return {
        id: schedule.id,
        classProgramId: schedule.classProgramId,
        day: schedule.dayOfWeek,
        time: `${schedule.startTime}-${schedule.endTime}`,
        level: program
          ? `L${program.level} ${formatCategory(program.category)}`
          : schedule.classProgramId,
        mode: formatMode(schedule.mode)
      };
    });
  }, [apiPrograms, apiSchedules]);

  const selectableSchedules = useMemo(() => {
    if (!form.program) return schedules;
    return schedules.filter((schedule) => schedule.classProgramId === form.program);
  }, [form.program, schedules]);

  const isInvalid = useMemo(() => {
    const required = Object.values(form).some((value) => !value);
    return required || Object.values(errors).some(Boolean);
  }, [errors, form]);

  function updateField(name: keyof FormState, value: string) {
    setForm((current) => ({
      ...current,
      [name]: value,
      ...(name === "program" ? { schedule: "" } : {})
    }));
  }

  function blurField(name: keyof FormState) {
    setErrors((current) => ({
      ...current,
      [name]: validateField(name, form[name])
    }));
  }

  function chooseProgram(programId: string) {
    updateField("program", programId);
    scrollToId("#daftar");
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = Object.fromEntries(
      (Object.keys(form) as Array<keyof FormState>).map((key) => [
        key,
        validateField(key, form[key])
      ])
    ) as Partial<FormState>;
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setIsSubmitting(true);
    try {
      await createRegistration({
        fullName: form.fullName,
        whatsappNumber: form.whatsapp,
        age: form.age,
        classProgramId: form.program,
        scheduleId: form.schedule,
        address: form.address
      });

      setSubmittedName(form.fullName);
      setSuccessOpen(true);
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      setErrors((current) => ({
        ...current,
        address:
          error instanceof Error
            ? error.message
            : "Pendaftaran gagal dikirim."
      }));
    } finally {
      setIsSubmitting(false);
    }
  }

  const currentTestimonial = testimonials[testimonial];

  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/92 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-display font-bold text-slate-950">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-600 text-white">
              BS
            </span>
            <span>BrightSpeak</span>
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-semibold text-slate-600 hover:text-blue-700">
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <Button asChild size="sm">
              <a href="#daftar">Daftar</a>
            </Button>
          </div>
          <Button
            aria-label="Buka menu"
            className="md:hidden"
            size="icon"
            variant="ghost"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
        {menuOpen && (
          <div className="border-t bg-white md:hidden">
            <div className="container grid gap-2 py-4">
              {navItems.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-md px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section className="relative bg-slate-50 pt-24">
        <div className="container grid min-h-[calc(100vh-3rem)] items-center gap-10 pb-14 md:grid-cols-[1fr_0.9fr] md:pb-20">
          <div className="max-w-3xl">
            <Badge className="mb-5 border-blue-100 bg-blue-50 text-blue-700">
              Speak with Confidence, Learn with Joy
            </Badge>
            <h1 className="font-display text-4xl font-bold leading-tight text-slate-950 md:text-6xl">
              Belajar Bahasa Inggris Lebih Mudah & Menyenangkan
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Program kelas kids dan dewasa dengan tutor berpengalaman, materi interaktif,
              serta pilihan belajar online, offline, dan hybrid.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => scrollToId("#daftar")}>
                Daftar Sekarang <ArrowRight className="h-5 w-5" />
              </Button>
              <Button asChild size="lg" variant="whatsapp">
                <a href={waLink("Halo, saya ingin bertanya tentang kursus Bahasa Inggris di BrightSpeak English Academy")}>
                  <MessageCircle className="h-5 w-5" />
                  Tanya Admin
                </a>
              </Button>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 text-center">
              {[
                [String(siteStats.activeStudents), "Siswa aktif"],
                [String(siteStats.expertTutors), "Tutor ahli"],
                [String(siteStats.classLevels), "Level kelas"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border bg-white p-4 shadow-sm">
                  <div className="font-display text-2xl font-bold text-blue-700">{value}</div>
                  <div className="mt-1 text-xs font-semibold text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-lg border bg-white shadow-soft md:aspect-[5/6]">
              <img
                alt="Siswa belajar Bahasa Inggris di kelas modern"
                className="h-full w-full object-cover"
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"
              />
            </div>
            <div className="absolute -bottom-5 left-4 right-4 rounded-lg border bg-white p-4 shadow-soft md:left-auto md:right-8 md:w-72">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-amber-100 text-amber-700">
                  <PlayCircle className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display font-bold">Trial Class Gratis</div>
                  <p className="text-sm text-slate-500">Konsultasi level sebelum mulai.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tentang" className="section-pad">
        <div className="container grid gap-10 md:grid-cols-[0.9fr_1fr] md:items-center">
          <img
            alt="Suasana belajar BrightSpeak"
            className="aspect-[4/3] w-full rounded-lg object-cover shadow-soft"
            src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1000&q=85"
          />
          <div>
            <Badge className="mb-4 bg-amber-100 text-amber-800">Tentang Lembaga</Badge>
            <h2 className="font-display text-3xl font-bold text-slate-950 md:text-4xl">
              Akademi yang ramah, terarah, dan terasa personal.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              BrightSpeak membantu siswa membangun fondasi Bahasa Inggris melalui kelas kecil,
              aktivitas komunikatif, dan evaluasi berkala. Setiap level dirancang agar siswa
              berani praktik, bukan hanya menghafal.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                [Award, "Tutor Berpengalaman"],
                [BookOpen, "Materi Interaktif"],
                [Laptop, "Offline & Online"],
                [GraduationCap, "Sertifikat Pembelajaran"]
              ].map(([Icon, title]) => (
                <div key={String(title)} className="flex gap-3 rounded-lg border p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="font-display font-bold text-slate-900">{String(title)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="program" className="section-pad bg-slate-50">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-700">Program Kelas</Badge>
            <h2 className="font-display text-3xl font-bold text-slate-950 md:text-4xl">
              Pilih level yang paling sesuai.
            </h2>
            {catalogError ? (
              <p className="mt-3 text-sm font-medium text-amber-700">
                API katalog belum tersedia, menampilkan data fallback.
              </p>
            ) : null}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <Card key={program.id} className="transition hover:-translate-y-1 hover:shadow-soft">
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <Badge className="bg-blue-600 text-white">{program.level}</Badge>
                    <Badge className="bg-amber-100 text-amber-800">{program.category}</Badge>
                  </div>
                  <CardTitle>{program.name}</CardTitle>
                  <CardDescription>{program.focus}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2 text-sm text-slate-600">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-600" /> {program.duration}
                    </span>
                    <span className="flex items-center gap-2">
                      <Laptop className="h-4 w-4 text-blue-600" /> {program.mode}
                    </span>
                    <span className="font-display text-lg font-bold text-slate-950">
                      {program.price}
                    </span>
                  </div>
                  <Button className="w-full" variant="accent" onClick={() => chooseProgram(program.id)}>
                    Pilih Kelas
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="section-pad">
        <div className="container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Badge className="mb-4 bg-amber-100 text-amber-800">Gallery</Badge>
              <h2 className="font-display text-3xl font-bold text-slate-950 md:text-4xl">
                Dokumentasi kegiatan belajar.
              </h2>
            </div>
            <p className="max-w-md text-slate-600">
              Preview kelas offline, online, presentasi siswa, dan aktivitas fun learning.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item, index) => (
              <button
                key={item.title}
                className={cn(
                  "group relative overflow-hidden rounded-lg text-left",
                  index === 1 || index === 4 ? "lg:row-span-2" : ""
                )}
                onClick={() => setSelectedImage(index)}
              >
                <img
                  alt={item.title}
                  className="h-72 w-full object-cover transition duration-300 group-hover:scale-105 lg:h-full"
                  loading="lazy"
                  src={item.src}
                />
                <span className="absolute inset-0 flex items-end justify-between bg-slate-950/0 p-4 text-white transition group-hover:bg-slate-950/45">
                  <span className="font-display font-bold opacity-0 transition group-hover:opacity-100">
                    {item.title}
                  </span>
                  <ZoomIn className="h-5 w-5 opacity-0 transition group-hover:opacity-100" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="jadwal" className="section-pad bg-blue-50/70">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4 bg-white text-blue-700">Jadwal Kelas</Badge>
            <h2 className="font-display text-3xl font-bold text-slate-950 md:text-4xl">
              Jadwal fleksibel untuk rutinitasmu.
            </h2>
          </div>
          <div className="mt-10 overflow-hidden rounded-lg border bg-white shadow-sm">
            <div className="hidden grid-cols-4 bg-slate-950 px-5 py-4 text-sm font-bold text-white md:grid">
              <span>Hari</span>
              <span>Jam</span>
              <span>Level</span>
              <span>Mode</span>
            </div>
            {schedules.map((schedule) => (
              <div key={schedule.id} className="grid gap-2 border-t px-5 py-4 text-sm md:grid-cols-4">
                <span className="font-semibold text-slate-950">{schedule.day}</span>
                <span className="text-slate-600">{schedule.time}</span>
                <span className="text-slate-600">{schedule.level}</span>
                <Badge className="w-fit bg-blue-100 text-blue-700">{schedule.mode}</Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tutor" className="section-pad">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4 bg-amber-100 text-amber-800">Tutor Kami</Badge>
            <h2 className="font-display text-3xl font-bold text-slate-950 md:text-4xl">
              Belajar bersama pengajar tersertifikasi.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {tutors.map(([name, cert, specialty, exp, skill], index) => (
              <Card key={name} className="transition hover:-translate-y-1 hover:shadow-soft">
                <CardContent className="p-5">
                  <img
                    alt={name as string}
                    className="aspect-square w-full rounded-lg object-cover"
                    src={`https://images.unsplash.com/photo-${[
                      "1580489944761-15a19d654956",
                      "1560250097-0b93528c311a",
                      "1592621385612-4d7129426394",
                      "1506794778202-cad84cf45f1d"
                    ][index]}?auto=format&fit=crop&w=500&q=80`}
                  />
                  <h3 className="mt-4 font-display text-lg font-bold">{name}</h3>
                  <p className="text-sm font-semibold text-blue-700">{cert}</p>
                  <p className="mt-2 text-sm text-slate-600">{specialty} · {exp}</p>
                  <div className="mt-4 h-2 rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-amber-400" style={{ width: `${skill}%` }} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="container grid gap-10 md:grid-cols-[0.85fr_1fr] md:items-center">
          <div>
            <Badge className="mb-4 bg-blue-100 text-blue-700">Testimoni</Badge>
            <h2 className="font-display text-3xl font-bold text-slate-950 md:text-4xl">
              Cerita siswa setelah belajar di BrightSpeak.
            </h2>
            <div className="mt-6 flex gap-2">
              <Button
                aria-label="Testimoni sebelumnya"
                size="icon"
                variant="outline"
                onClick={() => setTestimonial((testimonial + testimonials.length - 1) % testimonials.length)}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                aria-label="Testimoni berikutnya"
                size="icon"
                variant="outline"
                onClick={() => setTestimonial((testimonial + 1) % testimonials.length)}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <Card className="shadow-soft">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center gap-4">
                <img
                  alt={currentTestimonial.name}
                  className="h-16 w-16 rounded-full object-cover"
                  src={currentTestimonial.image}
                />
                <div>
                  <h3 className="font-display text-xl font-bold">{currentTestimonial.name}</h3>
                  <p className="text-sm text-slate-500">{currentTestimonial.level}</p>
                </div>
              </div>
              <div className="mt-5 flex text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                &quot;{currentTestimonial.text}&quot;
              </p>
              <div className="mt-6 flex gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    aria-label={`Lihat testimoni ${index + 1}`}
                    className={cn(
                      "h-2.5 rounded-full transition-all",
                      testimonial === index ? "w-8 bg-blue-600" : "w-2.5 bg-slate-300"
                    )}
                    onClick={() => setTestimonial(index)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="daftar" className="section-pad">
        <div className="container grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <Badge className="mb-4 bg-amber-100 text-amber-800">Form Pendaftaran</Badge>
            <h2 className="font-display text-3xl font-bold text-slate-950 md:text-4xl">
              Daftar online, admin akan menghubungi via WhatsApp.
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Isi data calon siswa dengan lengkap. Data akan disimpan lewat API
              route Next.js dan siap ditinjau admin.
            </p>
            <div className="mt-6 grid gap-3">
              {["Validasi real-time", "Auto-fill dari kartu program", "Siap dihubungkan ke API"].map((item) => (
                <span key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <CheckCircle2 className="h-5 w-5 text-blue-600" /> {item}
                </span>
              ))}
            </div>
          </div>
          <Card className="shadow-soft">
            <CardContent className="p-6">
              <form className="grid gap-5" onSubmit={submitForm}>
                <Field label="Nama Lengkap" error={errors.fullName}>
                  <Input
                    value={form.fullName}
                    onBlur={() => blurField("fullName")}
                    onChange={(event) => updateField("fullName", event.target.value)}
                    placeholder="Nama calon siswa"
                  />
                </Field>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Nomor WhatsApp" error={errors.whatsapp}>
                    <Input
                      value={form.whatsapp}
                      onBlur={() => blurField("whatsapp")}
                      onChange={(event) => updateField("whatsapp", event.target.value)}
                      placeholder="08xx atau +628xx"
                      type="tel"
                    />
                  </Field>
                  <Field label="Umur" error={errors.age}>
                    <Input
                      value={form.age}
                      onBlur={() => blurField("age")}
                      onChange={(event) => updateField("age", event.target.value)}
                      placeholder="Contoh: 12"
                      type="number"
                    />
                  </Field>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Pilihan Kelas" error={errors.program}>
                    <select
                      className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      value={form.program}
                      onBlur={() => blurField("program")}
                      onChange={(event) => updateField("program", event.target.value)}
                    >
                      <option value="">Pilih kelas</option>
                      {programs.map((program) => (
                        <option key={program.id} value={program.id}>
                          {program.level} - {program.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Jadwal yang Dipilih" error={errors.schedule}>
                    <select
                      className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      value={form.schedule}
                      onBlur={() => blurField("schedule")}
                      onChange={(event) => updateField("schedule", event.target.value)}
                    >
                      <option value="">Pilih jadwal</option>
                      {selectableSchedules.map((schedule) => (
                        <option key={schedule.id} value={schedule.id}>
                          {schedule.day}, {schedule.time} - {schedule.level}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Alamat Lengkap" error={errors.address}>
                  <Textarea
                    value={form.address}
                    onBlur={() => blurField("address")}
                    onChange={(event) => updateField("address", event.target.value)}
                    placeholder="Alamat lengkap calon siswa"
                  />
                </Field>
                <Button disabled={isInvalid || isSubmitting} size="lg" type="submit">
                  <Send className="h-5 w-5" />
                  {isSubmitting ? "Mengirim..." : "Daftar Sekarang"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="bg-slate-950 py-12 text-white">
        <div className="container grid gap-8 md:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-2 font-display text-xl font-bold">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-blue-600">BS</span>
              BrightSpeak English Academy
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
              Kursus Bahasa Inggris untuk kids dan dewasa dengan kelas kecil,
              tutor bersertifikat, dan pembelajaran yang aktif.
            </p>
          </div>
          <div>
            <h3 className="font-display font-bold">Navigasi</h3>
            <div className="mt-4 grid gap-2 text-sm text-slate-300">
              {navItems.map(([label, href]) => (
                <a key={href} href={href} className="hover:text-white">{label}</a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display font-bold">Kontak</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-300">
              <span className="flex gap-2"><MapPin className="h-4 w-4" /> Jl. Edukasi No. 24, Jakarta</span>
              <a className="flex gap-2 hover:text-white" href="tel:+6281234567890">
                <Phone className="h-4 w-4" /> +62 812-3456-7890
              </a>
              <a className="flex gap-2 hover:text-white" href="mailto:hello@brightspeak.test">
                <Mail className="h-4 w-4" /> hello@brightspeak.test
              </a>
            </div>
          </div>
        </div>
        <div className="container mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
          Copyright 2026 BrightSpeak English Academy. All rights reserved.
        </div>
      </footer>

      <a
        aria-label="Hubungi admin via WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft"
        href={waLink("Halo, saya ingin bertanya tentang kursus Bahasa Inggris di BrightSpeak English Academy")}
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-pulse-ring" />
        <MessageCircle className="relative h-7 w-7" />
      </a>

      <Dialog open={selectedImage !== null} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-3">
          {selectedImage !== null && (
            <>
              <DialogTitle className="sr-only">{gallery[selectedImage].title}</DialogTitle>
              <DialogDescription className="sr-only">Preview foto kegiatan BrightSpeak.</DialogDescription>
              <img
                alt={gallery[selectedImage].title}
                className="max-h-[78vh] w-full rounded-md object-cover"
                src={gallery[selectedImage].src}
              />
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={successOpen} onOpenChange={setSuccessOpen}>
        <DialogContent>
          <DialogTitle>Pendaftaran berhasil disiapkan</DialogTitle>
          <DialogDescription>
            Data pendaftaran sudah tersimpan. Admin dapat meninjau dan
            menghubungi calon siswa melalui WhatsApp.
          </DialogDescription>
          <Button asChild variant="whatsapp">
            <a href={waLink(`Halo admin, saya sudah mengisi form pendaftaran atas nama ${submittedName}.`)}>
              <MessageCircle className="h-5 w-5" />
              Lanjut via WhatsApp
            </a>
          </Button>
        </DialogContent>
      </Dialog>
    </main>
  );
}

function Field({
  children,
  error,
  label
}: {
  children: React.ReactNode;
  error?: string;
  label: string;
}) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
    </div>
  );
}
