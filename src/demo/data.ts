import type { PublicCourseDto } from "@/domain/courses/types";

const date = (value: string) => new Date(`${value}T12:00:00-04:00`);
const definitions = [
  [
    "analisis-de-datos-con-python",
    "Análisis de datos con Python",
    "Convierte datos en decisiones: prepara, explora y comunica resultados con Python.",
    "INTERMEDIATE",
    20,
    "OPEN",
    "Preparación de datos|Análisis exploratorio|Visualización y comunicación",
  ],
  [
    "redes-para-entornos-linux",
    "Redes para entornos Linux",
    "Comprende la conectividad y diagnostica redes con herramientas de Linux.",
    "INTERMEDIATE",
    30,
    "UPCOMING",
    "Direccionamiento y conectividad|Servicios de red|Diagnóstico práctico",
  ],
  [
    "bases-de-datos-con-postgresql",
    "Bases de datos con PostgreSQL",
    "Modela información, diseña consultas y optimiza estructuras relacionales.",
    "BASIC",
    30,
    "OPEN",
    "Modelo relacional|Consultas SQL|Integridad y rendimiento",
  ],
  [
    "diseno-de-interfaces-accesibles",
    "Diseño de interfaces accesibles",
    "Diseña experiencias digitales que puedan utilizar personas con distintas necesidades.",
    "BASIC",
    20,
    "OPEN",
    "Contraste y tipografía|Navegación por teclado|Evaluación de accesibilidad",
  ],
  [
    "desarrollo-web-con-javascript",
    "Desarrollo web con JavaScript",
    "Construye interfaces dinámicas con fundamentos sólidos de la web.",
    "BASIC",
    30,
    "UPCOMING",
    "DOM y eventos|Funciones y módulos|Proyecto práctico",
  ],
  [
    "proteccion-de-informacion",
    "Protección de información en equipos",
    "Identifica riesgos y aplica controles para proteger información en proyectos.",
    "INTERMEDIATE",
    20,
    "CLOSED",
    "Riesgos de información|Acceso y autenticación|Buenas prácticas de protección",
  ],
] as const;

export const demoCourses: readonly PublicCourseDto[] = definitions.map(
  (
    [
      slug,
      name,
      description,
      level,
      totalHours,
      registrationAvailability,
      topics,
    ],
    index,
  ) => ({
    slug,
    name,
    description,
    level,
    totalHours,
    registrationAvailability,
    featured: index === 0,
    schedule: "Martes y jueves · 18:30",
    conditions:
      "Curso ficticio para explorar la interfaz. No constituye una convocatoria real.",
    startsAt: date("2027-03-08"),
    endsAt: date("2027-04-02"),
    registrationStartAt: date("2027-02-10"),
    registrationEndAt: date("2027-03-05"),
    instructorName: "Instructor de demostración",
    contentMarkdown: `## Programa\n${topics
      .split("|")
      .map((topic) => `- ${topic}`)
      .join("\n")}\n\n## Aplicación\nTrabajo guiado y proyecto de ejemplo.`,
    prices: [
      {
        participantType: "STUDENT",
        amount: totalHours === 20 ? "80.00" : "120.00",
        currency: "BOB",
      },
      {
        participantType: "EXTERNAL",
        amount: totalHours === 20 ? "100.00" : "150.00",
        currency: "BOB",
      },
    ],
  }),
);

export const demoCredentialCode = "DEMO-SKILLBASE-2027";
