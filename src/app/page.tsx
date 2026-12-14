"use client";

import React, { useEffect, useRef, useState } from "react";
import { CvData, CvThemeId, Locale } from "@/types/cv";
import { CV_THEMES, INITIAL_CV_DATA } from "@/data/initialCv";
import { getLabels } from "@/data/i18nLabels";
import {
  exportCvAsJson,
  loadCvFromStorage,
  parseCvJsonFile,
  saveCvToStorage,
} from "@/lib/cvStorage";
import CvForm from "@/components/CvForm";
import CvPreview from "@/components/CvPreview";

function createEmptyCvData(locale: Locale, themeId: CvThemeId): CvData {
  return {
    activeLocale: locale,
    themeId,
    photoDataUrl: null,
    fullName: "",
    headline: { es: "", en: "" },
    phone: "",
    email: "",
    location: { es: "", en: "" },
    profile: { es: "", en: "" },
    skills: [],
    tools: [],
    languages: [],
    experience: [],
    education: [],
    courses: [],
  };
}

export default function HomePage() {
  const [cvData, setCvData] = useState<CvData>(INITIAL_CV_DATA);
  const [isHydrated, setIsHydrated] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const loaded = loadCvFromStorage();
    setCvData(loaded);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    saveCvToStorage(cvData);
  }, [cvData, isHydrated]);

  const t = getLabels(cvData.activeLocale);

  const notify = (msg: string, duration = 3000) => {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, duration);
  };

  const handleLocaleChange = (locale: Locale) => {
    setCvData((prev) => ({ ...prev, activeLocale: locale }));
  };

  const handleThemeChange = (themeId: CvThemeId) => {
    setCvData((prev) => ({ ...prev, themeId }));
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleExportJson = () => {
    exportCvAsJson(cvData);
    notify(
      cvData.activeLocale === "es"
        ? "Respaldo .json descargado."
        : "JSON backup downloaded.",
    );
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await parseCvJsonFile(file);
      setCvData(imported);
      saveCvToStorage(imported);
      notify(
        cvData.activeLocale === "es"
          ? "Datos importados correctamente."
          : "Data imported successfully.",
      );
    } catch {
      notify(
        cvData.activeLocale === "es"
          ? "No se pudo importar el archivo .json."
          : "Could not import the .json file.",
        3500,
      );
    } finally {
      e.target.value = "";
    }
  };

  const handleResetSample = () => {
    const resetData: CvData = {
      ...INITIAL_CV_DATA,
      activeLocale: cvData.activeLocale,
      themeId: cvData.themeId,
    };
    setCvData(resetData);
    saveCvToStorage(resetData);
    notify(
      cvData.activeLocale === "es"
        ? "Se restauraron los datos de ejemplo."
        : "Sample data restored.",
    );
  };

  const handleClearAll = () => {
    const emptyData = createEmptyCvData(cvData.activeLocale, cvData.themeId);
    setCvData(emptyData);
    saveCvToStorage(emptyData);
    notify(
      cvData.activeLocale === "es"
        ? "Formulario vaciado. Ya podés completar tus datos desde cero."
        : "Form cleared. You can now fill in your details from scratch.",
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {/* Barra superior (se oculta al imprimir/guardar PDF) */}
      <header className="no-print sticky top-0 z-20 bg-white border-b border-slate-200 px-4 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900">
              {t.editorTitle}
            </h1>
            <p className="text-xs text-slate-500">
              {t.editorSubtitle} ·{" "}
              <span className="text-emerald-700 font-medium">
                {t.savedIndicator}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Selector de 5 colores de tema */}
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200"
              title={
                cvData.activeLocale === "es"
                  ? "Color del diseño"
                  : "Theme color"
              }
            >
              <span className="text-[11px] font-medium text-slate-600 mr-0.5">
                {cvData.activeLocale === "es" ? "Color:" : "Theme:"}
              </span>
              {Object.values(CV_THEMES).map((themeOption) => {
                const isSelected = cvData.themeId === themeOption.id;
                return (
                  <button
                    key={themeOption.id}
                    type="button"
                    onClick={() => handleThemeChange(themeOption.id)}
                    title={
                      cvData.activeLocale === "es"
                        ? themeOption.labelEs
                        : themeOption.labelEn
                    }
                    aria-label={themeOption.labelEs}
                    style={{ backgroundColor: themeOption.swatchHex }}
                    className={`w-5 h-5 rounded-full transition cursor-pointer ${
                      isSelected
                        ? "ring-2 ring-offset-2 ring-sky-500 scale-110"
                        : "opacity-80 hover:opacity-100"
                    }`}
                  />
                );
              })}
            </div>

            {/* Selector de idioma de la vista previa A4 */}
            <div
              translate="no"
              className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200"
            >
              <button
                type="button"
                onClick={() => handleLocaleChange("es")}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                  cvData.activeLocale === "es"
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:text-slate-900"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => handleLocaleChange("en")}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                  cvData.activeLocale === "en"
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:text-slate-900"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={handleExportJson}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
            >
              {t.exportJson}
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
            >
              {t.importJson}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportJson}
              className="hidden"
            />

            <button
              type="button"
              onClick={handleClearAll}
              className="px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-xs font-medium text-rose-700 hover:bg-rose-100 transition"
            >
              {t.clearAll}
            </button>

            <button
              type="button"
              onClick={handleResetSample}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
            >
              {t.resetDefault}
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="px-3.5 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition"
            >
              {t.exportPdf}
            </button>
          </div>
        </div>

        {/* Franja informativa de privacidad y tip de PDF */}
        <div className="max-w-7xl mx-auto mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <span>{t.privacyNote}</span>
          <span>{t.printTip}</span>
        </div>

        {statusMessage && (
          <div className="max-w-7xl mx-auto mt-2">
            <p className="text-xs font-semibold text-sky-700">
              {statusMessage}
            </p>
          </div>
        )}
      </header>

      {/* Contenido principal: Formulario a la izquierda + Vista previa A4 a la derecha */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="no-print lg:col-span-5">
          <CvForm data={cvData} onChange={setCvData} />
        </section>

        <section className="lg:col-span-7">
          <CvPreview data={cvData} />
        </section>
      </main>
    </div>
  );
}
