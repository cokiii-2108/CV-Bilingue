import { INITIAL_CV_DATA } from "@/data/initialCv";
import { CvData } from "@/types/cv";

const STORAGE_KEY = "cv_bilingue_v1_data";

export function loadCvFromStorage(): CvData {
  if (typeof window === "undefined") {
    return INITIAL_CV_DATA;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CV_DATA;
    const parsed = JSON.parse(raw) as Partial<CvData>;
    return {
      ...INITIAL_CV_DATA,
      ...parsed,
      headline: {
        ...INITIAL_CV_DATA.headline,
        ...(parsed.headline ?? {}),
      },
      location: {
        ...INITIAL_CV_DATA.location,
        ...(parsed.location ?? {}),
      },
      profile: {
        ...INITIAL_CV_DATA.profile,
        ...(parsed.profile ?? {}),
      },
    };
  } catch {
    return INITIAL_CV_DATA;
  }
}

export function saveCvToStorage(data: CvData): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("No se pudo guardar en localStorage:", error);
  }
}

export function resizeImageToDataUrl(
  file: File,
  maxWidth = 600,
  quality = 0.82,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("No se pudo inicializar el canvas."));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => reject(new Error("No se pudo cargar la imagen."));
      img.src = String(reader.result);
    };

    reader.onerror = () => reject(new Error("No se pudo leer el archivo."));
    reader.readAsDataURL(file);
  });
}

export function exportCvAsJson(data: CvData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeName = (data.fullName || "cv")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_");
  link.href = url;
  link.download = `${safeName}_cv_backup.json`;
  link.click();
  URL.revokeObjectURL(url);
}

export function parseCvJsonFile(file: File): Promise<CvData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<CvData>;
        if (!parsed || typeof parsed !== "object") {
          reject(new Error("Archivo JSON inválido."));
          return;
        }
        resolve({
          ...INITIAL_CV_DATA,
          ...parsed,
        });
      } catch {
        reject(new Error("El archivo no contiene un JSON válido."));
      }
    };
    reader.onerror = () => reject(new Error("Error al leer el archivo."));
    reader.readAsText(file);
  });
}
