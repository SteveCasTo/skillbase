import { useEffect, useState } from "react";
import {
  BookOpen,
  ClipboardList,
  CalendarCheck,
  FileBadge,
  Users,
  RotateCcw,
  ArrowLeft,
} from "lucide-react";
import { demoCourses } from "./data";

type Role = "admin" | "instructor";
type Section =
  | "cursos"
  | "preinscripciones"
  | "asistencia"
  | "evaluaciones"
  | "certificados"
  | "grupos";
type Person = {
  id: number;
  name: string;
  registered: boolean;
  attended: boolean;
  grade: number;
};
type CourseState = {
  slug: string;
  status: "Publicado" | "Borrador" | "Archivado";
};
type DemoState = {
  people: Person[];
  courses: CourseState[];
  certificates: number[];
};
const initial = (): DemoState => ({
  people: [
    "Estudiante de ejemplo A",
    "Estudiante de ejemplo B",
    "Estudiante de ejemplo C",
    "Estudiante de ejemplo D",
  ].map((name, index) => ({
    id: index + 1,
    name,
    registered: index < 3,
    attended: index === 0,
    grade: [86, 74, 0, 0][index] ?? 0,
  })),
  courses: demoCourses.map((c) => ({ slug: c.slug, status: "Publicado" })),
  certificates: [],
});
const key = "skillbase-portfolio-state-v1";
const read = (): DemoState => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState;
      if (
        Array.isArray(parsed.people) &&
        Array.isArray(parsed.courses) &&
        Array.isArray(parsed.certificates)
      )
        return parsed;
    }
  } catch {
    /* local session can still work */
  }
  return initial();
};
const nav = [
  { id: "cursos", label: "Cursos", icon: BookOpen },
  { id: "preinscripciones", label: "Preinscripciones", icon: ClipboardList },
  { id: "grupos", label: "Grupos", icon: Users },
  { id: "asistencia", label: "Asistencia", icon: CalendarCheck },
  { id: "evaluaciones", label: "Evaluaciones", icon: ClipboardList },
  { id: "certificados", label: "Certificados", icon: FileBadge },
] as const;
const headings: Record<Section, string> = {
  cursos: "Gestiona la publicación de cursos.",
  preinscripciones:
    "Simula la confirmación administrativa de una preinscripción.",
  grupos: "Consulta el grupo de estudiantes de ejemplo.",
  asistencia: "Registra la asistencia de una sesión ficticia.",
  evaluaciones: "Actualiza las notas de los participantes.",
  certificados:
    "Simula la emisión de credenciales de ejemplo, sin validez oficial.",
};
export function DemoDashboard() {
  const [role, setRole] = useState<Role>(() =>
    new URLSearchParams(location.search).get("role") === "instructor"
      ? "instructor"
      : "admin",
  );
  const [section, setSection] = useState<Section>(() =>
    role === "instructor" ? "asistencia" : "cursos",
  );
  const [state, setState] = useState<DemoState>(read);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* optional persistence */
    }
  }, [state]);
  const switchRole = (r: Role) => {
    setRole(r);
    setSection(r === "admin" ? "cursos" : "asistencia");
    setSearch("");
    setNotice("");
  };
  const setPerson = (id: number, patch: Partial<Person>) => {
    setState((prev) => ({
      ...prev,
      people: prev.people.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
    setNotice("Cambio guardado en esta demostración.");
  };
  const reset = () => {
    setState(initial());
    setSearch("");
    setNotice("Datos de ejemplo restablecidos.");
  };
  const filteredPeople = state.people.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );
  const activePeople = filteredPeople.filter((p) => p.registered);
  return (
    <div className="bg-background text-foreground min-h-screen md:grid md:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="bg-card border-b p-4 md:border-r md:border-b-0 md:p-6">
        <a
          href="/"
          className="text-muted-foreground flex items-center gap-2 text-sm"
        >
          <ArrowLeft size={16} /> Volver al portal
        </a>
        <p className="mt-5 text-2xl font-semibold">SkillBase</p>
        <p className="text-muted-foreground mt-1 text-xs">
          Panel de demostración
        </p>
        <div
          className="mt-5 flex gap-2 md:flex-col"
          aria-label="Seleccionar rol"
        >
          {(
            [
              ["admin", "Administrador"],
              ["instructor", "Instructor"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              className={`min-h-11 rounded-md border px-3 text-left text-sm font-medium ${role === id ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`}
              aria-pressed={role === id}
              onClick={() => switchRole(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <nav
          className="mt-6 grid grid-cols-2 gap-1 sm:grid-cols-3 md:grid-cols-1"
          aria-label="Módulos de la demo"
        >
          {nav
            .filter(
              (n) =>
                role === "admin" ||
                ["cursos", "grupos", "asistencia", "evaluaciones"].includes(
                  n.id,
                ),
            )
            .map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                aria-current={section === id ? "page" : undefined}
                onClick={() => {
                  setSection(id);
                  setSearch("");
                  setNotice("");
                }}
                className={`flex min-h-11 min-w-0 items-center gap-2 rounded-md px-3 text-left text-sm ${section === id ? "bg-secondary font-semibold" : "hover:bg-accent"}`}
              >
                <Icon size={17} className="shrink-0" />
                {label}
              </button>
            ))}
        </nav>
        <button
          onClick={reset}
          className="text-muted-foreground hover:text-foreground mt-6 flex min-h-11 items-center gap-2 text-sm"
        >
          <RotateCcw size={16} /> Restablecer demo
        </button>
      </aside>
      <main id="main-content" className="min-w-0 p-5 sm:p-9">
        <p className="text-primary text-sm font-medium">
          {role === "admin" ? "Administración" : "Instructor"} · Ejemplo
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {nav.find((n) => n.id === section)?.label}
        </h1>
        <p className="text-muted-foreground mt-3">{headings[section]}</p>
        <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {[
            [
              "Cursos publicados",
              state.courses.filter((c) => c.status === "Publicado").length,
            ],
            ["Inscripciones", state.people.filter((p) => p.registered).length],
            ["Certificados de demo", state.certificates.length],
          ].map(([label, value]) => (
            <div key={label} className="bg-card rounded-xl border p-4 sm:p-5">
              <p className="text-muted-foreground text-xs sm:text-sm">
                {label}
              </p>
              <div className="mt-2 text-2xl font-semibold">{value}</div>
            </div>
          ))}
        </div>
        <label className="mt-7 block text-sm font-medium" htmlFor="demo-search">
          Buscar {section === "cursos" ? "curso" : "participante"}
        </label>
        <input
          id="demo-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="bg-background focus-visible:ring-ring mt-2 w-full max-w-md rounded-md border px-3 py-3 focus-visible:ring-2"
          placeholder="Buscar…"
        />
        <p
          className="text-primary mt-3 min-h-5 text-sm"
          aria-live="polite"
          role="status"
        >
          {notice}
        </p>
        <div className="mt-4 grid gap-3">
          {section === "cursos"
            ? demoCourses
                .filter((c) =>
                  c.name.toLowerCase().includes(search.toLowerCase()),
                )
                .map((c) => (
                  <article
                    key={c.slug}
                    className="bg-card flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h2 className="font-semibold">{c.name}</h2>
                      <p className="text-muted-foreground mt-1 text-sm">
                        {c.totalHours} h · {c.schedule}
                      </p>
                      <a
                        href={`/cursos/${c.slug}/`}
                        className="text-primary mt-2 inline-block text-sm underline"
                      >
                        Ver detalle público
                      </a>
                    </div>
                    {role === "admin" ? (
                      <label className="text-sm">
                        Estado editorial
                        <select
                          aria-label={`Estado de ${c.name}`}
                          value={
                            state.courses.find((x) => x.slug === c.slug)
                              ?.status ?? "Publicado"
                          }
                          onChange={(e) => {
                            const status = e.target
                              .value as CourseState["status"];
                            setState((prev) => ({
                              ...prev,
                              courses: prev.courses.map((x) =>
                                x.slug === c.slug ? { ...x, status } : x,
                              ),
                            }));
                            setNotice("Estado simulado actualizado.");
                          }}
                          className="bg-background ml-2 rounded-md border p-2"
                        >
                          {["Publicado", "Borrador", "Archivado"].map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </label>
                    ) : (
                      <span className="text-muted-foreground text-sm">
                        Asignación de ejemplo
                      </span>
                    )}
                  </article>
                ))
            : (section === "preinscripciones"
                ? filteredPeople
                : activePeople
              ).map((person) => (
                <article
                  key={person.id}
                  className="bg-card flex flex-col gap-3 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h2 className="font-medium">{person.name}</h2>
                    <p className="text-muted-foreground mt-1 text-sm">
                      Grupo de demostración · G1
                    </p>
                  </div>
                  {section === "preinscripciones" && (
                    <button
                      className="hover:bg-accent min-h-11 rounded-md border px-4 text-sm"
                      onClick={() =>
                        setPerson(person.id, { registered: !person.registered })
                      }
                    >
                      {person.registered
                        ? "Cancelar confirmación"
                        : "Confirmar inscripción"}
                    </button>
                  )}
                  {section === "grupos" && (
                    <span className="text-muted-foreground text-sm">
                      Inscripción confirmada
                    </span>
                  )}
                  {section === "asistencia" && (
                    <label className="flex min-h-11 items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={person.attended}
                        onChange={(e) =>
                          setPerson(person.id, { attended: e.target.checked })
                        }
                      />{" "}
                      Asistió a la sesión
                    </label>
                  )}
                  {section === "evaluaciones" && (
                    <label className="text-sm">
                      Nota / 100{" "}
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="1"
                        value={person.grade}
                        aria-label={`Nota de ${person.name}`}
                        onChange={(e) =>
                          setPerson(person.id, {
                            grade: Math.min(
                              100,
                              Math.max(0, Number(e.target.value) || 0),
                            ),
                          })
                        }
                        className="bg-background w-24 rounded-md border p-2"
                      />
                    </label>
                  )}
                  {section === "certificados" && (
                    <button
                      disabled={
                        person.grade < 71 ||
                        state.certificates.includes(person.id)
                      }
                      className="enabled:hover:bg-accent min-h-11 rounded-md border px-4 text-sm disabled:opacity-50"
                      onClick={() => {
                        setState((prev) => ({
                          ...prev,
                          certificates: [...prev.certificates, person.id],
                        }));
                        setNotice(
                          "Credencial ficticia emitida. No tiene validez oficial.",
                        );
                      }}
                    >
                      {state.certificates.includes(person.id)
                        ? "Emitido (demo)"
                        : person.grade < 71
                          ? "Nota insuficiente (demo)"
                          : "Simular emisión"}
                    </button>
                  )}
                </article>
              ))}
        </div>
        {section === "certificados" && (
          <a
            className="text-primary mt-5 inline-block underline"
            href="/certificados/verificar/"
          >
            Probar verificación pública de ejemplo
          </a>
        )}
      </main>
    </div>
  );
}
