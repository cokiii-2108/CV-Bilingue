import { Locale } from "@/types/cv";

interface LabelsDictionary {
  contact: string;
  phone: string;
  email: string;
  location: string;
  languages: string;
  skills: string;
  tools: string;
  profile: string;
  experience: string;
  education: string;
  courses: string;
  photoPlaceholder: string;
  editorTitle: string;
  editorSubtitle: string;
  privacyNote: string;
  printTip: string;
  previewLocaleLabel: string;
  exportPdf: string;
  exportJson: string;
  importJson: string;
  resetDefault: string;
  clearAll: string;
  savedIndicator: string;
}

const LABELS: Record<Locale, LabelsDictionary> = {
  es: {
    contact: "Contacto",
    phone: "Teléfono",
    email: "Correo",
    location: "Ubicación",
    languages: "Idiomas",
    skills: "Habilidades",
    tools: "Herramientas",
    profile: "Perfil profesional",
    experience: "Experiencia laboral",
    education: "Formación académica",
    courses: "Cursos y certificaciones",
    photoPlaceholder: "Sin foto",
    editorTitle: "Creador de CV Bilingüe",
    editorSubtitle: "Guardado automático en tu navegador + respaldo en JSON",
    privacyNote:
      "Tus datos y fotos se guardan solo en tu navegador (localStorage) y nunca se envían a un servidor.",
    printTip:
      "Tip PDF: marcá 'Gráficos en segundo plano' al imprimir para conservar los colores.",
    previewLocaleLabel: "Idioma de vista previa",
    exportPdf: "Guardar PDF / Imprimir",
    exportJson: "Exportar JSON",
    importJson: "Importar JSON",
    resetDefault: "Restablecer ejemplo",
    clearAll: "Vaciar todo",
    savedIndicator: "Guardado automáticamente",
  },
  en: {
    contact: "Contact",
    phone: "Phone",
    email: "Email",
    location: "Location",
    languages: "Languages",
    skills: "Skills",
    tools: "Tools",
    profile: "Professional Profile",
    experience: "Work Experience",
    education: "Education",
    courses: "Courses & Certifications",
    photoPlaceholder: "No photo",
    editorTitle: "Bilingual CV Builder",
    editorSubtitle: "Auto-saved in your browser + JSON backup support",
    privacyNote:
      "Your data and photo stay only in your browser (localStorage) and are never sent to a server.",
    printTip:
      "PDF tip: enable 'Background graphics' when printing to keep theme colors.",
    previewLocaleLabel: "Preview language",
    exportPdf: "Save PDF / Print",
    exportJson: "Export JSON",
    importJson: "Import JSON",
    resetDefault: "Reset sample",
    clearAll: "Clear all",
    savedIndicator: "Auto-saved",
  },
};

export function getLabels(locale: Locale): LabelsDictionary {
  return LABELS[locale];
}
