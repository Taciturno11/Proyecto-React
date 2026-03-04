import {
  Fragment,
  useMemo,
  useState,
  type ComponentProps,
  type ComponentType,
  type ReactNode,
} from "react";
import {
  Combobox,
  Switch,
  Disclosure,
  RadioGroup,
  Transition,
} from "@headlessui/react";
import {
  ArrowRightIcon,
  BeakerIcon,
  BellAlertIcon,
  CalendarDaysIcon,
  ChartPieIcon,
  CircleStackIcon,
  ClipboardDocumentCheckIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  FaceSmileIcon,
  HeartIcon,
  HomeIcon,
  PhoneIcon,
  PhotoIcon,
  PresentationChartLineIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  BuildingStorefrontIcon,
} from "@heroicons/react/24/outline";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";

type ModuleCard = {
  name: string;
  description: string;
  icon: IconComponent;
  accent: string;
};
type StatCard = {
  label: string;
  value: string;
  helper: string;
  progress?: number;
  accent: string;
  icon: IconComponent;
};
type AlertItem = {
  title: string;
  subtitle: string;
  severity: "alta" | "media" | "baja";
  detail: string;
  icon: IconComponent;
};
type Appointment = {
  name: string;
  detail: string;
  time: string;
  tone: "default" | "accent";
};
type Surgery = {
  patient: string;
  procedure: string;
  time: string;
  room: string;
  status: "En curso" | "Programada";
};
type QuickLink = {
  title: string;
  cta: string;
  icon: IconComponent;
  color: string;
};
type Timeframe = "Hoy" | "Semana" | "Mes";
type IconComponent = ComponentType<ComponentProps<"svg">>;

const modules: ModuleCard[] = [
  {
    name: "Dashboard",
    description: "Resumen y analíticas del sistema",
    icon: HomeIcon,
    accent: "from-sky-500/80 to-indigo-500/60",
  },
  {
    name: "Asistencial",
    description: "Atención y admisión de pacientes",
    icon: UserGroupIcon,
    accent: "from-indigo-400/80 to-purple-400/70",
  },
  {
    name: "Centro Quirúrgico",
    description: "Programación y control de quirófanos",
    icon: PresentationChartLineIcon,
    accent: "from-amber-400/80 to-orange-500/70",
  },
  {
    name: "Hospitalización",
    description: "Censo de camas y altas",
    icon: ClipboardDocumentListIcon,
    accent: "from-teal-400/80 to-emerald-500/70",
  },
  {
    name: "Emergencia",
    description: "Triaje y atención inmediata",
    icon: ExclamationTriangleIcon,
    accent: "from-rose-500/90 to-orange-500/80",
  },
  {
    name: "Laboratorio",
    description: "Órdenes y resultados de laboratorio",
    icon: BeakerIcon,
    accent: "from-cyan-400/90 to-sky-400/80",
  },
  {
    name: "Imágenes",
    description: "RX, TAC, resonancias y reportes",
    icon: PhotoIcon,
    accent: "from-fuchsia-400/80 to-indigo-500/80",
  },
  {
    name: "Rehabilitación",
    description: "Sesiones y evolución de pacientes",
    icon: HeartIcon,
    accent: "from-emerald-400/80 to-lime-400/80",
  },
  {
    name: "Salud Ocupacional",
    description: "Programas y evaluaciones médicas",
    icon: ShieldCheckIcon,
    accent: "from-blue-400/80 to-emerald-400/80",
  },
  {
    name: "Odontología",
    description: "Agenda y tratamientos dentales",
    icon: FaceSmileIcon,
    accent: "from-amber-400/80 to-pink-400/80",
  },
  {
    name: "Farmacia",
    description: "Inventario, stock y dispensación",
    icon: BuildingStorefrontIcon,
    accent: "from-purple-400/80 to-indigo-400/80",
  },
  {
    name: "Reportes",
    description: "KPIs y reportería operativa",
    icon: ChartPieIcon,
    accent: "from-sky-400/80 to-blue-400/80",
  },
  {
    name: "Cartas de Garantía",
    description: "Gestión de aseguradoras",
    icon: ClipboardDocumentCheckIcon,
    accent: "from-lime-400/80 to-emerald-400/80",
  },
  {
    name: "Call Center",
    description: "Citas y seguimiento telefónico",
    icon: PhoneIcon,
    accent: "from-cyan-400/80 to-blue-500/80",
  },
  {
    name: "Formularios",
    description: "Plantillas dinámicas y firmas",
    icon: DocumentTextIcon,
    accent: "from-slate-300/80 to-slate-100/60",
  },
  {
    name: "Catálogos",
    description: "Maestros y configuraciones",
    icon: CircleStackIcon,
    accent: "from-teal-300/80 to-cyan-300/70",
  },
];

const stats: StatCard[] = [
  {
    label: "Pacientes hoy",
    value: "45",
    helper: "18.4% vs ayer",
    progress: 0.58,
    accent: "from-sky-400 to-cyan-400",
    icon: UserGroupIcon,
  },
  {
    label: "Citas programadas",
    value: "28",
    helper: "15/28 completadas",
    progress: 0.54,
    accent: "from-emerald-400 to-teal-400",
    icon: CalendarDaysIcon,
  },
  {
    label: "Consultas activas",
    value: "8",
    helper: "12 en espera",
    progress: 0.33,
    accent: "from-purple-400 to-indigo-400",
    icon: ClipboardDocumentListIcon,
  },
  {
    label: "Camas ocupadas",
    value: "18/25",
    helper: "72% ocupación",
    progress: 0.72,
    accent: "from-amber-400 to-orange-400",
    icon: ShieldCheckIcon,
  },
  {
    label: "Cirugías hoy",
    value: "3",
    helper: "Programadas",
    progress: 0.25,
    accent: "from-pink-400 to-rose-400",
    icon: PresentationChartLineIcon,
  },
  {
    label: "Órdenes pendientes",
    value: "24",
    helper: "Laboratorio",
    progress: 0.44,
    accent: "from-cyan-400 to-blue-400",
    icon: BeakerIcon,
  },
];

const alerts: AlertItem[] = [
  {
    title: "Paciente UCI-3 requiere atención inmediata",
    subtitle: "Urgente",
    severity: "alta",
    detail:
      "Paciente con inestabilidad hemodinámica. Activar código rojo y notificar a intensivo.",
    icon: BellAlertIcon,
  },
  {
    title: "5 resultados de laboratorio pendientes de validación",
    subtitle: "Laboratorio",
    severity: "media",
    detail:
      "Hemograma, perfil renal y PCR de pacientes en espera. Validar antes de las 12:00.",
    icon: BeakerIcon,
  },
  {
    title: "3 citas sin confirmar para mañana",
    subtitle: "Citas",
    severity: "baja",
    detail:
      "Enviar recordatorios automáticos y confirmar disponibilidad de médicos.",
    icon: CalendarDaysIcon,
  },
];

const appointments: Appointment[] = [
  {
    name: "Juan Pérez",
    detail: "Control — Dr. Mendoza",
    time: "09:00",
    tone: "accent",
  },
  {
    name: "María López",
    detail: "Consulta — Dra. Fernández",
    time: "09:30",
    tone: "default",
  },
  {
    name: "Carlos Rodríguez",
    detail: "Emergencia — Dr. Torres",
    time: "10:00",
    tone: "default",
  },
  {
    name: "Ana Castillo",
    detail: "Control — Dr. Mendoza",
    time: "10:30",
    tone: "default",
  },
];

const surgeries: Surgery[] = [
  {
    patient: "Roberto Sánchez",
    procedure: "Colecistectomía",
    time: "08:00",
    room: "Q1",
    status: "En curso",
  },
  {
    patient: "Patricia Mendoza",
    procedure: "Apendicectomía",
    time: "11:00",
    room: "Q2",
    status: "Programada",
  },
  {
    patient: "Miguel Torres",
    procedure: "Hernioplastía",
    time: "14:00",
    room: "Q1",
    status: "Programada",
  },
];

const quickLinks: QuickLink[] = [
  {
    title: "Pacientes",
    cta: "Ir al módulo",
    icon: UserGroupIcon,
    color: "from-sky-400/70 to-blue-400/60",
  },
  {
    title: "Laboratorio",
    cta: "Ver órdenes",
    icon: BeakerIcon,
    color: "from-emerald-400/70 to-teal-400/60",
  },
  {
    title: "Farmacia",
    cta: "Ver stock",
    icon: BuildingStorefrontIcon,
    color: "from-purple-400/70 to-indigo-400/60",
  },
  {
    title: "Citas",
    cta: "Agendar",
    icon: CalendarDaysIcon,
    color: "from-amber-400/70 to-orange-400/60",
  },
  {
    title: "Reportes",
    cta: "KPIs",
    icon: ChartPieIcon,
    color: "from-pink-400/70 to-rose-400/60",
  },
  {
    title: "Imágenes",
    cta: "Estudios",
    icon: PhotoIcon,
    color: "from-fuchsia-400/70 to-indigo-400/60",
  },
];

const activities = [
  { title: "Nueva cita programada - Juan Pérez", time: "Hace 5 min" },
  { title: "Consulta completada - María López", time: "Hace 12 min" },
  { title: "Resultados listos - Carlos Rodríguez", time: "Hace 18 min" },
  { title: "Cirugía reprogramada - Q2", time: "Hace 25 min" },
];

function classNames(...classes: Array<string | boolean | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={classNames("glass-card", className)}>{children}</div>;
}

function App() {
  const [lightMode, setLightMode] = useState(false);
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ModulesPage lightMode={lightMode} setLightMode={setLightMode} />
        }
      />
      <Route
        path="/dashboard"
        element={
          <DashboardPage lightMode={lightMode} setLightMode={setLightMode} />
        }
      />
    </Routes>
  );
}

function ModulesPage({
  lightMode,
  setLightMode,
}: {
  lightMode: boolean;
  setLightMode: (v: boolean) => void;
}) {
  const navigate = useNavigate();
  const [selectedModule, setSelectedModule] = useState<ModuleCard | null>(null);
  const [query, setQuery] = useState("");
  const [compact, setCompact] = useState(false);

  const filteredModules = useMemo(() => {
    if (!query) return modules;
    return modules.filter((module) =>
      module.name.toLowerCase().includes(query.toLowerCase()),
    );
  }, [query]);

  return (
    <div
      className={classNames(
        "modules-page",
        lightMode ? "theme-light" : "theme-dark",
      )}
    >
      <div className="bg-aurora-1" aria-hidden />
      <div className="bg-aurora-2" aria-hidden />
      <div className="relative max-w-7xl mx-auto px-6 pb-14 pt-10 space-y-8 text-slate-100">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/10 backdrop-blur">
              <span className="h-8 w-8 rounded-2xl bg-indigo-500 text-white grid place-items-center text-sm font-semibold shadow-lg shadow-indigo-500/40">
                H
              </span>
              <span className="text-sm font-medium text-slate-200">
                Hospital Information System
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-white">
                Seleria — Experiencia Headless UI
              </h1>
              <p className="text-slate-300">
                Replica los módulos y el dashboard con la estética de Headless
                UI.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex items-center gap-3 rounded-full bg-white/10 px-3 py-2 ring-1 ring-white/10">
              <Switch
                checked={lightMode}
                onChange={setLightMode}
                className={classNames(
                  "relative inline-flex h-6 w-11 items-center rounded-full transition focus:outline-none",
                  lightMode ? "bg-amber-300" : "bg-white/20",
                )}
              >
                <span
                  className={classNames(
                    "inline-block h-4 w-4 transform rounded-full bg-white transition",
                    lightMode ? "translate-x-5" : "translate-x-1",
                  )}
                />
              </Switch>
              <span className="text-sm font-medium text-white">
                Fondo claro
              </span>
            </div>
            <div className="hidden md:grid h-12 w-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/10 text-lg font-semibold text-indigo-100">
              H
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Fecha
              </p>
              <p className="text-sm font-semibold text-white">
                martes, 3 de marzo de 2026
              </p>
            </div>
          </div>
        </header>

        <section className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-400">Portal de módulos</p>
              <h2 className="text-2xl font-semibold text-white">
                Elige un módulo para comenzar
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="flex items-center gap-3 rounded-full bg-white/5 px-3 py-2 ring-1 ring-white/10">
                <Switch
                  checked={compact}
                  onChange={setCompact}
                  className={classNames(
                    "relative inline-flex h-6 w-11 items-center rounded-full transition focus:outline-none",
                    compact ? "bg-indigo-500" : "bg-white/20",
                  )}
                >
                  <span
                    className={classNames(
                      "inline-block h-4 w-4 transform rounded-full bg-white transition",
                      compact ? "translate-x-5" : "translate-x-1",
                    )}
                  />
                </Switch>
                <span className="text-sm text-slate-200">Modo compacto</span>
              </div>

              <Combobox
                value={selectedModule}
                onChange={(value) => {
                  setSelectedModule(value);
                  setQuery(value?.name ?? "");
                }}
              >
                <div className="relative w-full min-w-[260px] sm:w-72">
                  <Combobox.Input
                    className="w-full rounded-xl bg-white/5 py-2.5 pl-3 pr-10 text-sm text-white placeholder:text-slate-400 ring-1 ring-white/10 focus:ring-2 focus:ring-indigo-400/70 focus:outline-none backdrop-blur"
                    displayValue={(module: ModuleCard | null) =>
                      module?.name ?? ""
                    }
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Buscar módulo"
                  />
                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12.9 14.32a8 8 0 1 1 1.41-1.41l3.4 3.4a1 1 0 0 1-1.42 1.42l-3.4-3.4Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <Transition
                    as={Fragment}
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                  >
                    <Combobox.Options className="absolute z-10 mt-2 max-h-60 w-full overflow-auto rounded-xl bg-slate-950/90 p-1 shadow-2xl ring-1 ring-white/10 backdrop-blur">
                      {filteredModules.length === 0 && query !== "" ? (
                        <div className="px-3 py-2 text-sm text-slate-400">
                          Sin resultados
                        </div>
                      ) : (
                        filteredModules.map((module) => (
                          <Combobox.Option
                            key={module.name}
                            value={module}
                            className={({ active }) =>
                              classNames(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm cursor-pointer",
                                active
                                  ? "bg-white/10 text-white"
                                  : "text-slate-200",
                              )
                            }
                          >
                            <div
                              className={classNames(
                                "grid h-9 w-9 place-items-center rounded-xl text-white",
                                `bg-gradient-to-br ${module.accent}`,
                              )}
                            >
                              <module.icon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="font-semibold">{module.name}</p>
                              <p className="text-xs text-slate-400">
                                {module.description}
                              </p>
                            </div>
                          </Combobox.Option>
                        ))
                      )}
                    </Combobox.Options>
                  </Transition>
                </div>
              </Combobox>
            </div>
          </div>

          <div
            className={classNames(
              "grid gap-4",
              compact
                ? "sm:grid-cols-3 xl:grid-cols-4"
                : "sm:grid-cols-2 xl:grid-cols-4",
            )}
          >
            {filteredModules.map((module) => (
              <GlassCard
                key={module.name}
                className={classNames(
                  "group relative overflow-hidden p-4 transition",
                  selectedModule?.name === module.name &&
                    "ring-2 ring-indigo-400/70 shadow-indigo-500/30",
                )}
              >
                <div
                  className="absolute inset-0 opacity-0 transition group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.06), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.06), transparent 35%)",
                  }}
                  aria-hidden
                />
                <div className="relative flex items-start gap-4">
                  <div
                    className={classNames(
                      "rounded-2xl p-3 text-white ring-1 ring-white/10 shadow-inner shadow-black/40",
                      "bg-gradient-to-br",
                      module.accent,
                    )}
                  >
                    <module.icon className="h-7 w-7" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-white">
                      {module.name}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {module.description}
                    </p>
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-200 ring-1 ring-white/10">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Disponible
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedModule(module);
                    if (module.name === "Dashboard") navigate("/dashboard");
                  }}
                  className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/10 transition hover:bg-white/20"
                >
                  Abrir módulo
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </GlassCard>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function DashboardPage({
  lightMode,
  setLightMode,
}: {
  lightMode: boolean;
  setLightMode: (v: boolean) => void;
}) {
  const [timeframe, setTimeframe] = useState<Timeframe>("Hoy");
  return (
    <div className={`dashboard-page ${lightMode ? "light" : "dark"}`}>
      <DashboardHeader lightMode={lightMode} setLightMode={setLightMode} />
      <div className="max-w-7xl mx-auto px-6 pb-12 pt-6 space-y-6">
        <DashboardView
          timeframe={timeframe}
          setTimeframe={setTimeframe}
          lightMode={lightMode}
        />
      </div>
    </div>
  );
}

function DashboardHeader({
  lightMode,
  setLightMode,
}: {
  lightMode: boolean;
  setLightMode: (v: boolean) => void;
}) {
  return (
    <div className={`dashboard-topbar ${lightMode ? "light" : "dark"}`}>
      <div className="topbar-left">
        <div className="brand">Seleria</div>
        <div className="nav-buttons">
          <button className="nav-btn active">Dashboard</button>
          <button className="nav-btn">Vista General</button>
        </div>
      </div>
      <div className="topbar-right">
        <div className="icon-chip" aria-label="Notificaciones" />
        <div className="icon-chip" aria-label="Tema">
          <Switch
            checked={lightMode}
            onChange={setLightMode}
            className={classNames(
              "relative inline-flex h-6 w-11 items-center rounded-full transition focus:outline-none",
              lightMode ? "bg-amber-300" : "bg-slate-500",
            )}
          >
            <span
              className={classNames(
                "inline-block h-4 w-4 transform rounded-full bg-white transition",
                lightMode ? "translate-x-5" : "translate-x-1",
              )}
            />
          </Switch>
        </div>
        <div className="avatar">H</div>
        <div className="user-mail">mnauca@dmsolutions.pe</div>
      </div>
    </div>
  );
}

function DashboardView({
  timeframe,
  setTimeframe,
  lightMode,
}: {
  timeframe: Timeframe;
  setTimeframe: (value: Timeframe) => void;
  lightMode: boolean;
}) {
  const severityPalette = lightMode
    ? {
        alta: "bg-rose-100 text-rose-700 ring-rose-200",
        media: "bg-amber-100 text-amber-700 ring-amber-200",
        baja: "bg-emerald-100 text-emerald-700 ring-emerald-200",
      }
    : {
        alta: "bg-rose-500/20 text-rose-100 ring-rose-500/40",
        media: "bg-amber-400/25 text-amber-100 ring-amber-400/40",
        baja: "bg-emerald-400/20 text-emerald-100 ring-emerald-400/40",
      };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p
            className={classNames(
              "text-sm",
              lightMode ? "text-slate-500" : "text-slate-300",
            )}
          >
            Dashboard
          </p>
          <h2
            className={classNames(
              "text-2xl font-semibold",
              lightMode ? "text-slate-900" : "text-white",
            )}
          >
            Resumen general del sistema — martes, 3 de marzo de 2026
          </h2>
        </div>
        <RadioGroup
          value={timeframe}
          onChange={setTimeframe}
          className="flex gap-2"
        >
          {(["Hoy", "Semana", "Mes"] as Timeframe[]).map((value) => (
            <RadioGroup.Option key={value} value={value} as={Fragment}>
              {({ checked }) => (
                <button
                  className={classNames(
                    "rounded-full px-4 py-2 text-sm font-semibold ring-1 transition",
                    lightMode
                      ? checked
                        ? "bg-slate-900 text-white ring-slate-200 shadow"
                        : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
                      : checked
                        ? "bg-white/10 text-white ring-white/20 shadow"
                        : "bg-white/5 text-slate-200 ring-white/10 hover:bg-white/10",
                  )}
                >
                  {value}
                </button>
              )}
            </RadioGroup.Option>
          ))}
        </RadioGroup>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <GlassCard
            key={stat.label}
            className={classNames(
              "p-4 dashboard-card",
              lightMode ? "light" : "dark",
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p
                  className={classNames(
                    "text-xs uppercase tracking-wide",
                    lightMode ? "text-slate-500" : "text-slate-300",
                  )}
                >
                  {stat.label}
                </p>
                <p
                  className={classNames(
                    "text-3xl font-semibold",
                    lightMode ? "text-slate-900" : "text-white",
                  )}
                >
                  {stat.value}
                </p>
                <p
                  className={classNames(
                    "text-sm",
                    lightMode ? "text-slate-600" : "text-slate-300",
                  )}
                >
                  {stat.helper}
                </p>
              </div>
              <div
                className={classNames(
                  "grid h-12 w-12 place-items-center rounded-xl text-white ring-1",
                  lightMode
                    ? "shadow-black/20 ring-white/40"
                    : "shadow-black/30 ring-white/10",
                  "bg-gradient-to-br",
                  stat.accent,
                )}
              >
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
            {stat.progress !== undefined && (
              <div className="mt-4 space-y-2">
                <div
                  className={classNames(
                    "h-2 w-full rounded-full",
                    lightMode ? "bg-slate-100" : "bg-white/10",
                  )}
                >
                  <div
                    className={classNames(
                      "h-full rounded-full bg-gradient-to-r transition-all duration-300",
                      stat.accent,
                    )}
                    style={{ width: `${Math.round(stat.progress * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard
          className={classNames(
            "p-5 space-y-3 dashboard-card",
            lightMode ? "light" : "dark",
          )}
        >
          <div className="flex items-center justify-between">
            <h3
              className={classNames(
                "text-lg font-semibold",
                lightMode ? "text-slate-900" : "text-white",
              )}
            >
              Alertas
            </h3>
            <span
              className={classNames(
                "rounded-full px-3 py-1 text-sm font-semibold ring-1",
                lightMode
                  ? "bg-rose-100 text-rose-700 ring-rose-200"
                  : "bg-rose-500/15 text-rose-100 ring-rose-400/40",
              )}
            >
              {alerts.length}
            </span>
          </div>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <Disclosure key={alert.title} defaultOpen={index === 0}>
                {({ open }) => (
                  <div
                    className={classNames(
                      "overflow-hidden rounded-2xl border",
                      lightMode
                        ? "border-slate-200 bg-white"
                        : "border-white/10 bg-white/5",
                    )}
                  >
                    <Disclosure.Button className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left">
                      <div className="flex items-center gap-3">
                        <div
                          className={classNames(
                            "grid h-10 w-10 place-items-center rounded-xl ring-1",
                            lightMode
                              ? "bg-slate-100 ring-slate-200"
                              : "bg-white/10 ring-white/15",
                          )}
                        >
                          <alert.icon
                            className={classNames(
                              "h-5 w-5",
                              lightMode ? "text-slate-800" : "text-white",
                            )}
                          />
                        </div>
                        <div>
                          <p
                            className={classNames(
                              "text-sm font-semibold",
                              lightMode ? "text-slate-900" : "text-white",
                            )}
                          >
                            {alert.title}
                          </p>
                          <p
                            className={classNames(
                              "text-xs",
                              lightMode ? "text-slate-500" : "text-slate-300",
                            )}
                          >
                            {alert.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className={classNames(
                          "rounded-full px-3 py-1 text-xs font-semibold ring-1 capitalize",
                          severityPalette[alert.severity],
                        )}
                      >
                        {alert.severity}
                      </span>
                    </Disclosure.Button>
                    <Transition
                      show={open}
                      as={Fragment}
                      enter="transition duration-150 ease-out"
                      enterFrom="transform scale-95 opacity-0"
                      enterTo="transform scale-100 opacity-100"
                      leave="transition duration-100 ease-in"
                      leaveFrom="transform scale-100 opacity-100"
                      leaveTo="transform scale-95 opacity-0"
                    >
                      <Disclosure.Panel
                        className={classNames(
                          "px-3 pb-3 text-sm",
                          lightMode ? "text-slate-600" : "text-slate-200",
                        )}
                      >
                        {alert.detail}
                      </Disclosure.Panel>
                    </Transition>
                  </div>
                )}
              </Disclosure>
            ))}
          </div>
        </GlassCard>

        <GlassCard
          className={classNames(
            "p-5 space-y-4 dashboard-card",
            lightMode ? "light" : "dark",
          )}
        >
          <div className="flex items-center justify-between">
            <div>
              <p
                className={classNames(
                  "text-sm",
                  lightMode ? "text-slate-500" : "text-slate-300",
                )}
              >
                Próximas citas
              </p>
              <h3
                className={classNames(
                  "text-lg font-semibold",
                  lightMode ? "text-slate-900" : "text-white",
                )}
              >
                Filtro: Hoy
              </h3>
            </div>
            <button className="text-sm font-semibold text-sky-600 hover:text-sky-500">
              Ver todas
            </button>
          </div>

          <div className="space-y-3">
            {appointments.map((appointment) => (
              <div
                key={appointment.name}
                className={classNames(
                  "flex items-center justify-between rounded-xl px-3 py-3 ring-1",
                  lightMode
                    ? "bg-white ring-slate-200"
                    : "bg-white/5 ring-white/10",
                )}
              >
                <div>
                  <p
                    className={classNames(
                      "text-sm font-semibold",
                      lightMode ? "text-slate-900" : "text-white",
                    )}
                  >
                    {appointment.name}
                  </p>
                  <p
                    className={classNames(
                      "text-xs",
                      lightMode ? "text-slate-500" : "text-slate-300",
                    )}
                  >
                    {appointment.detail}
                  </p>
                </div>
                <div
                  className={classNames(
                    "rounded-full px-3 py-1 text-xs font-semibold",
                    appointment.tone === "accent"
                      ? lightMode
                        ? "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200"
                        : "bg-emerald-500/20 text-emerald-100 ring-emerald-400/40"
                      : lightMode
                        ? "bg-slate-100 text-slate-700 ring-1 ring-slate-200"
                        : "bg-white/10 text-slate-200 ring-1 ring-white/10",
                  )}
                >
                  {appointment.time}
                </div>
              </div>
            ))}
          </div>

          <button
            className={classNames(
              "w-full rounded-full py-3 text-sm font-semibold shadow-lg transition hover:translate-y-0.5",
              lightMode
                ? "bg-slate-900 text-white shadow-slate-400/30"
                : "bg-white text-slate-900 shadow-indigo-500/20",
            )}
          >
            + Nueva cita
          </button>
        </GlassCard>

        <GlassCard
          className={classNames(
            "p-5 space-y-4 dashboard-card",
            lightMode ? "light" : "dark",
          )}
        >
          <div className="flex items-center justify-between">
            <h3
              className={classNames(
                "text-lg font-semibold",
                lightMode ? "text-slate-900" : "text-white",
              )}
            >
              Cirugías de hoy
            </h3>
            <span
              className={classNames(
                "rounded-full px-3 py-1 text-xs font-semibold ring-1",
                lightMode
                  ? "bg-slate-100 text-slate-600 ring-slate-200"
                  : "bg-white/10 text-slate-200 ring-white/10",
              )}
            >
              Quirófanos
            </span>
          </div>

          <div className="space-y-3">
            {surgeries.map((surgery, index) => (
              <div
                key={surgery.patient}
                className={classNames(
                  "rounded-xl px-3 py-3 ring-1",
                  lightMode ? "ring-slate-200" : "ring-white/10",
                  lightMode
                    ? index === 0
                      ? "bg-rose-50"
                      : "bg-white"
                    : index === 0
                      ? "bg-rose-500/10"
                      : "bg-white/5",
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className={classNames(
                        "text-sm font-semibold",
                        lightMode ? "text-slate-900" : "text-white",
                      )}
                    >
                      {surgery.patient}
                    </p>
                    <p
                      className={classNames(
                        "text-xs",
                        lightMode ? "text-slate-500" : "text-slate-300",
                      )}
                    >
                      {surgery.procedure}
                    </p>
                  </div>
                  <span
                    className={classNames(
                      "text-xs font-semibold",
                      lightMode ? "text-slate-600" : "text-slate-200",
                    )}
                  >
                    {surgery.time}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span
                    className={classNames(
                      "text-xs",
                      lightMode ? "text-slate-500" : "text-slate-300",
                    )}
                  >
                    Sala {surgery.room}
                  </span>
                  <span
                    className={classNames(
                      "rounded-full px-3 py-1 text-xs font-semibold ring-1",
                      surgery.status === "En curso"
                        ? lightMode
                          ? "bg-emerald-100 text-emerald-700 ring-emerald-200"
                          : "bg-emerald-500/20 text-emerald-100 ring-emerald-400/40"
                        : lightMode
                          ? "bg-sky-100 text-sky-700 ring-sky-200"
                          : "bg-sky-500/15 text-sky-100 ring-sky-400/40",
                    )}
                  >
                    {surgery.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <GlassCard
          className={classNames(
            "p-5 space-y-4 dashboard-card",
            lightMode ? "light" : "dark",
          )}
        >
          <div className="flex items-center justify-between">
            <h3
              className={classNames(
                "text-lg font-semibold",
                lightMode ? "text-slate-900" : "text-white",
              )}
            >
              Actividad reciente
            </h3>
            <span
              className={classNames(
                "text-xs",
                lightMode ? "text-slate-500" : "text-slate-300",
              )}
            >
              Tiempo real
            </span>
          </div>
          <div className="space-y-2">
            {activities.map((activity) => (
              <div
                key={activity.title}
                className={classNames(
                  "rounded-xl px-3 py-3 text-sm ring-1",
                  lightMode
                    ? "bg-white text-slate-700 ring-slate-200"
                    : "bg-white/5 text-slate-200 ring-white/10",
                )}
              >
                <p
                  className={classNames(
                    "font-semibold",
                    lightMode ? "text-slate-900" : "text-white",
                  )}
                >
                  {activity.title}
                </p>
                <p
                  className={classNames(
                    "text-xs",
                    lightMode ? "text-slate-500" : "text-slate-300",
                  )}
                >
                  {activity.time}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard
          className={classNames(
            "p-5 lg:col-span-2 dashboard-card",
            lightMode ? "light" : "dark",
          )}
        >
          <div className="flex items-center justify-between">
            <h3
              className={classNames(
                "text-lg font-semibold",
                lightMode ? "text-slate-900" : "text-white",
              )}
            >
              Accesos rápidos
            </h3>
            <span
              className={classNames(
                "text-xs",
                lightMode ? "text-slate-500" : "text-slate-300",
              )}
            >
              Hoy
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {quickLinks.map((link) => (
              <div
                key={link.title}
                className={classNames(
                  "flex items-center justify-between rounded-xl px-3 py-3 ring-1",
                  lightMode
                    ? "bg-white ring-slate-200"
                    : "bg-white/5 ring-white/10",
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={classNames(
                      "grid h-10 w-10 place-items-center rounded-xl text-white shadow-inner ring-1",
                      lightMode
                        ? "shadow-black/10 ring-white/40"
                        : "shadow-black/30 ring-white/10",
                      "bg-gradient-to-br",
                      link.color,
                    )}
                  >
                    <link.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p
                      className={classNames(
                        "text-sm font-semibold",
                        lightMode ? "text-slate-900" : "text-white",
                      )}
                    >
                      {link.title}
                    </p>
                    <p
                      className={classNames(
                        "text-xs",
                        lightMode ? "text-slate-500" : "text-slate-300",
                      )}
                    >
                      {link.cta}
                    </p>
                  </div>
                </div>
                <ArrowRightIcon
                  className={classNames(
                    "h-4 w-4",
                    lightMode ? "text-slate-400" : "text-slate-200",
                  )}
                />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

export default App;
