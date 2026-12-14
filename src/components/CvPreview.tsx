"use client";

import React from "react";
import { CvData } from "@/types/cv";
import { getLabels } from "@/data/i18nLabels";
import { CV_THEMES } from "@/data/initialCv";

interface CvPreviewProps {
  data: CvData;
}

export default function CvPreview({ data }: CvPreviewProps) {
  const locale = data.activeLocale;
  const t = getLabels(locale);
  const theme = CV_THEMES[data.themeId] ?? CV_THEMES.slate;

  return (
    <article
      className="print-sheet mx-auto w-full max-w-[210mm] bg-white text-slate-900 shadow-lg border border-slate-200 overflow-hidden"
      aria-label="CV A4 Preview"
    >
      <div className="print-grid grid grid-cols-1 sm:grid-cols-12 min-h-[297mm]">
        {/* Columna lateral izquierda con color dinámico */}
        <aside
          className={`sm:col-span-4 ${theme.sidebarBg} text-slate-100 p-6 flex flex-col gap-5 transition-colors`}
        >
          <div className="flex flex-col items-center text-center gap-3">
            {data.photoDataUrl ? (
              <img
                src={data.photoDataUrl}
                alt={data.fullName || "Foto de perfil"}
                className={`w-28 h-28 rounded-full object-cover border-2 ${theme.accentBorder}`}
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs text-slate-300">
                {t.photoPlaceholder}
              </div>
            )}

            <div>
              <h1
                translate="no"
                className="text-lg font-bold tracking-wide uppercase leading-snug text-white"
              >
                {data.fullName || "NOMBRE COMPLETO"}
              </h1>
              {data.headline[locale] && (
                <p
                  className={`mt-1 text-xs ${theme.accentText} font-medium leading-relaxed`}
                >
                  {data.headline[locale]}
                </p>
              )}
            </div>
          </div>

          {/* Contacto */}
          <section className="space-y-2 text-xs">
            <h2
              className={`text-[11px] font-bold uppercase tracking-wider ${theme.accentText} border-b border-white/15 pb-1`}
            >
              {t.contact}
            </h2>
            {data.phone && (
              <div>
                <span className="text-slate-300/80 block">{t.phone}</span>
                <span translate="no" className="text-slate-100">
                  {data.phone}
                </span>
              </div>
            )}
            {data.email && (
              <div>
                <span className="text-slate-300/80 block">{t.email}</span>
                <span translate="no" className="text-slate-100 break-all">
                  {data.email}
                </span>
              </div>
            )}
            {data.location[locale] && (
              <div>
                <span className="text-slate-300/80 block">{t.location}</span>
                <span className="text-slate-100">{data.location[locale]}</span>
              </div>
            )}
          </section>

          {/* Idiomas */}
          {data.languages.length > 0 && (
            <section className="space-y-2 text-xs">
              <h2
                className={`text-[11px] font-bold uppercase tracking-wider ${theme.accentText} border-b border-white/15 pb-1`}
              >
                {t.languages}
              </h2>
              <ul className="space-y-1.5">
                {data.languages.map((lang) => (
                  <li key={lang.id} className="flex flex-col">
                    <span className="font-semibold text-white">
                      {lang.language[locale]}
                    </span>
                    <span className="text-slate-200/80 text-[11px]">
                      {lang.level[locale]}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Habilidades */}
          {data.skills.length > 0 && (
            <section className="space-y-2 text-xs">
              <h2
                className={`text-[11px] font-bold uppercase tracking-wider ${theme.accentText} border-b border-white/15 pb-1`}
              >
                {t.skills}
              </h2>
              <ul className="list-disc list-inside space-y-1 text-slate-100 text-[11px]">
                {data.skills.map((skill, idx) => (
                  <li key={idx}>{skill[locale]}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Herramientas */}
          {data.tools.length > 0 && (
            <section className="space-y-2 text-xs">
              <h2
                className={`text-[11px] font-bold uppercase tracking-wider ${theme.accentText} border-b border-white/15 pb-1`}
              >
                {t.tools}
              </h2>
              <div translate="no" className="flex flex-wrap gap-1.5">
                {data.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-0.5 rounded ${theme.badgeBg} border ${theme.badgeBorder} text-[11px] text-slate-100`}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </section>
          )}
        </aside>

        {/* Columna principal derecha */}
        <main className="sm:col-span-8 p-6 sm:py-6 sm:pl-7 sm:pr-12 flex flex-col gap-3.5">
          {/* Perfil */}
          {data.profile[locale] && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-900 pb-1 mb-2">
                {t.profile}
              </h2>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                {data.profile[locale]}
              </p>
            </section>
          )}

          {/* Experiencia laboral */}
          {data.experience.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-900 pb-1 mb-2.5">
                {t.experience}
              </h2>
              <div className="space-y-3">
                {data.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                        {exp.role[locale]}
                      </h3>
                      <span className="text-[11px] font-medium text-slate-500">
                        {exp.period[locale]}
                      </span>
                    </div>
                    <p
                      translate="no"
                      className={`text-xs font-semibold ${theme.companyText}`}
                    >
                      {exp.company}
                    </p>
                    {exp.highlights.length > 0 && (
                      <ul className="mt-1 list-disc list-inside space-y-0.5 text-xs text-slate-700">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet.id}>{bullet.text[locale]}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Formación académica */}
          {data.education.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-900 pb-1 mb-2.5">
                {t.education}
              </h2>
              <div className="space-y-2">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xs sm:text-[13px] font-bold text-slate-900">
                        {edu.title[locale]}
                      </h3>
                      <span className="text-[11px] text-slate-500">
                        {edu.period}
                      </span>
                    </div>
                    <p translate="no" className="text-xs text-slate-700">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cursos */}
          {data.courses.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b-2 border-slate-900 pb-1 mb-2">
                {t.courses}
              </h2>
              <div className="space-y-1.5">
                {data.courses.map((course) => (
                  <div
                    key={course.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-slate-900">
                        {course.name[locale]}
                      </span>
                      {course.issuer[locale] && (
                        <span className="text-slate-600">
                          {" "}
                          — {course.issuer[locale]}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {course.year}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </article>
  );
}
