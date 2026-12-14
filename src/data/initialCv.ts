import { CvData, CvThemeId } from "@/types/cv";

export interface CvThemeOption {
  id: CvThemeId;
  labelEs: string;
  labelEn: string;
  swatchHex: string;
  sidebarBg: string;
  accentText: string;
  accentBorder: string;
  badgeBg: string;
  badgeBorder: string;
  companyText: string;
}

export const CV_THEMES: Record<CvThemeId, CvThemeOption> = {
  slate: {
    id: "slate",
    labelEs: "Azul Noche",
    labelEn: "Midnight Slate",
    swatchHex: "#0f172a",
    sidebarBg: "bg-slate-900",
    accentText: "text-sky-400",
    accentBorder: "border-sky-400",
    badgeBg: "bg-slate-800",
    badgeBorder: "border-slate-700",
    companyText: "text-sky-700",
  },
  navy: {
    id: "navy",
    labelEs: "Azul Marino",
    labelEn: "Classic Navy",
    swatchHex: "#172554",
    sidebarBg: "bg-blue-950",
    accentText: "text-amber-300",
    accentBorder: "border-amber-300",
    badgeBg: "bg-blue-900",
    badgeBorder: "border-blue-800",
    companyText: "text-blue-800",
  },
  emerald: {
    id: "emerald",
    labelEs: "Verde Bosque",
    labelEn: "Forest Emerald",
    swatchHex: "#022c22",
    sidebarBg: "bg-emerald-950",
    accentText: "text-emerald-300",
    accentBorder: "border-emerald-300",
    badgeBg: "bg-emerald-900",
    badgeBorder: "border-emerald-800",
    companyText: "text-emerald-800",
  },
  burgundy: {
    id: "burgundy",
    labelEs: "Borgoña",
    labelEn: "Deep Burgundy",
    swatchHex: "#4c0519",
    sidebarBg: "bg-rose-950",
    accentText: "text-rose-300",
    accentBorder: "border-rose-300",
    badgeBg: "bg-rose-900",
    badgeBorder: "border-rose-800",
    companyText: "text-rose-800",
  },
  charcoal: {
    id: "charcoal",
    labelEs: "Grafito Neutro",
    labelEn: "Neutral Charcoal",
    swatchHex: "#18181b",
    sidebarBg: "bg-zinc-900",
    accentText: "text-teal-300",
    accentBorder: "border-teal-300",
    badgeBg: "bg-zinc-800",
    badgeBorder: "border-zinc-700",
    companyText: "text-teal-800",
  },
};

export const INITIAL_CV_DATA: CvData = {
  activeLocale: "es",
  themeId: "slate",
  photoDataUrl: null,
  fullName: "VALENTINA MÉNDEZ",
  headline: {
    es: "Atención al Cliente · Soporte y Operaciones",
    en: "Customer Support · Operations & Communication",
  },
  phone: "+54 11 4589-2310",
  email: "valentina.mendez.ejemplo@correo.com",
  location: {
    es: "Ciudad Autónoma de Buenos Aires, Argentina",
    en: "Buenos Aires, Argentina",
  },
  profile: {
    es: "Especialista en Atención al Cliente con más de 3 años de experiencia en soporte multicanal, resolución de consultas y seguimiento postventa. Español nativo e inglés avanzado (B2), enfocada en brindar respuestas claras, empatía y eficiencia operativa.",
    en: "Customer Support Specialist with over 3 years of experience in omnichannel support, inquiry resolution, and post-sale follow-up. Native Spanish and upper-intermediate English (B2), focused on clear communication, empathy, and operational efficiency.",
  },
  skills: [
    {
      es: "Comunicación clara y empática",
      en: "Clear and empathetic communication",
    },
    {
      es: "Resolución ágil de reclamos",
      en: "Fast complaint and issue resolution",
    },
    {
      es: "Trabajo en equipo y adaptabilidad",
      en: "Teamwork and adaptability",
    },
    {
      es: "Gestión de prioridades y seguimiento",
      en: "Priority management and follow-up",
    },
  ],
  tools: ["Excel", "Google Workspace", "Zendesk", "Canva", "Slack"],
  languages: [
    {
      id: "lang-es",
      language: { es: "Español", en: "Spanish" },
      level: { es: "Nativo", en: "Native" },
    },
    {
      id: "lang-en",
      language: { es: "Inglés", en: "English" },
      level: {
        es: "Intermedio-Alto (B2)",
        en: "Upper-Intermediate (B2)",
      },
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "Norte Express Logística",
      period: {
        es: "2023 – Presente",
        en: "2023 – Present",
      },
      role: {
        es: "Representante de Atención al Cliente",
        en: "Customer Service Representative",
      },
      highlights: [
        {
          id: "h-1",
          text: {
            es: "Gestión diaria de consultas, seguimiento de envíos y resolución de incidencias por chat y teléfono.",
            en: "Daily handling of customer inquiries, shipment tracking, and issue resolution via chat and phone.",
          },
        },
        {
          id: "h-2",
          text: {
            es: "Coordinación con áreas internas para reducir tiempos de respuesta y mejorar la satisfacción del cliente.",
            en: "Coordination with internal teams to reduce response times and improve customer satisfaction.",
          },
        },
      ],
    },
    {
      id: "exp-2",
      company: "Tienda TecnoSur",
      period: {
        es: "2021 – 2023",
        en: "2021 – 2023",
      },
      role: {
        es: "Asesora Comercial y Postventa",
        en: "Sales & Post-Sale Advisor",
      },
      highlights: [
        {
          id: "h-3",
          text: {
            es: "Asesoramiento personalizado sobre productos electrónicos, armado de presupuestos y cierre de ventas.",
            en: "Personalized guidance on electronics, quote preparation, and sales closing.",
          },
        },
        {
          id: "h-4",
          text: {
            es: "Seguimiento postventa, gestión de garantías y fidelización de clientes frecuentes.",
            en: "Post-sale follow-up, warranty handling, and retention of returning customers.",
          },
        },
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      institution: "Universidad Nacional de Ejemplo",
      period: "2023 – Actualidad",
      title: {
        es: "Licenciatura en Administración",
        en: "Bachelor's Degree in Business Administration",
      },
    },
    {
      id: "edu-2",
      institution: "Instituto Modelo del Sur",
      period: "2017 – 2022",
      title: {
        es: "Bachiller en Economía y Gestión",
        en: "High School Diploma in Economics and Management",
      },
    },
  ],
  courses: [
    {
      id: "crs-1",
      name: {
        es: "Atención al Cliente y Experiencia de Usuario",
        en: "Customer Service & User Experience",
      },
      issuer: {
        es: "Academia Digital",
        en: "Digital Academy",
      },
      year: "2024",
    },
    {
      id: "crs-2",
      name: {
        es: "Certificación de Inglés B2",
        en: "B2 English Certification",
      },
      issuer: {
        es: "Instituto Cultural de Idiomas",
        en: "Cultural Language Institute",
      },
      year: "2023",
    },
  ],
};
