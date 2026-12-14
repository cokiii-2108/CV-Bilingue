"use client";

import React, { useState } from "react";
import { CvData, Locale } from "@/types/cv";
import { resizeImageToDataUrl } from "@/lib/cvStorage";

interface CvFormProps {
  data: CvData;
  onChange: (updated: CvData) => void;
}

export default function CvForm({ data, onChange }: CvFormProps) {
  const [editLang, setEditLang] = useState<Locale>("es");
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [newSkillEs, setNewSkillEs] = useState("");
  const [newSkillEn, setNewSkillEn] = useState("");
  const [newTool, setNewTool] = useState("");

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(null);
    try {
      const resized = await resizeImageToDataUrl(file, 600, 0.82);
      onChange({ ...data, photoDataUrl: resized });
    } catch {
      setPhotoError(
        "No se pudo procesar la imagen. Probá con otro archivo JPG/PNG.",
      );
    }
  };

  const addExperience = () => {
    const id = `exp-${Date.now()}`;
    onChange({
      ...data,
      experience: [
        ...data.experience,
        {
          id,
          company: "",
          period: { es: "", en: "" },
          role: { es: "", en: "" },
          highlights: [{ id: `h-${Date.now()}`, text: { es: "", en: "" } }],
        },
      ],
    });
  };

  const removeExperience = (expId: string) => {
    onChange({
      ...data,
      experience: data.experience.filter((item) => item.id !== expId),
    });
  };

  const addHighlight = (expId: string) => {
    onChange({
      ...data,
      experience: data.experience.map((item) =>
        item.id === expId
          ? {
              ...item,
              highlights: [
                ...item.highlights,
                {
                  id: `h-${Date.now()}-${Math.random()}`,
                  text: { es: "", en: "" },
                },
              ],
            }
          : item,
      ),
    });
  };

  const removeHighlight = (expId: string, bulletId: string) => {
    onChange({
      ...data,
      experience: data.experience.map((item) =>
        item.id === expId
          ? {
              ...item,
              highlights: item.highlights.filter((b) => b.id !== bulletId),
            }
          : item,
      ),
    });
  };

  const addEducation = () => {
    onChange({
      ...data,
      education: [
        ...data.education,
        {
          id: `edu-${Date.now()}`,
          institution: "",
          period: "",
          title: { es: "", en: "" },
        },
      ],
    });
  };

  const removeEducation = (eduId: string) => {
    onChange({
      ...data,
      education: data.education.filter((item) => item.id !== eduId),
    });
  };

  const addCourse = () => {
    onChange({
      ...data,
      courses: [
        ...data.courses,
        {
          id: `crs-${Date.now()}`,
          name: { es: "", en: "" },
          issuer: { es: "", en: "" },
          year: "",
        },
      ],
    });
  };

  const removeCourse = (crsId: string) => {
    onChange({
      ...data,
      courses: data.courses.filter((item) => item.id !== crsId),
    });
  };

  const addLanguage = () => {
    onChange({
      ...data,
      languages: [
        ...data.languages,
        {
          id: `lang-${Date.now()}`,
          language: { es: "", en: "" },
          level: { es: "", en: "" },
        },
      ],
    });
  };

  const removeLanguage = (langId: string) => {
    onChange({
      ...data,
      languages: data.languages.filter((item) => item.id !== langId),
    });
  };

  const handleAddSkill = () => {
    if (!newSkillEs.trim() && !newSkillEn.trim()) return;
    onChange({
      ...data,
      skills: [
        ...data.skills,
        {
          es: newSkillEs.trim() || newSkillEn.trim(),
          en: newSkillEn.trim() || newSkillEs.trim(),
        },
      ],
    });
    setNewSkillEs("");
    setNewSkillEn("");
  };

  const handleAddTool = () => {
    if (!newTool.trim()) return;
    onChange({
      ...data,
      tools: [...data.tools, newTool.trim()],
    });
    setNewTool("");
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-6">
      {/* Selector de idioma en el que estás editando los campos */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Completar información
          </h2>
          <p className="text-xs text-slate-500">
            Elegí el idioma de los campos que vas a editar ahora:
          </p>
        </div>
        <div className="inline-flex rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setEditLang("es")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
              editLang === "es"
                ? "bg-slate-900 text-white"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            Campos ES
          </button>
          <button
            type="button"
            onClick={() => setEditLang("en")}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
              editLang === "en"
                ? "bg-slate-900 text-white"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            Campos EN
          </button>
        </div>
      </div>

      {/* Foto de perfil */}
      <section className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
          Foto de perfil
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <label className="cursor-pointer inline-flex items-center px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition">
            Subir foto
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </label>
          {data.photoDataUrl && (
            <button
              type="button"
              onClick={() => onChange({ ...data, photoDataUrl: null })}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-700 hover:bg-slate-50"
            >
              Quitar foto
            </button>
          )}
        </div>
        {photoError && <p className="text-xs text-red-600">{photoError}</p>}
      </section>

      {/* Datos personales */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
          Datos personales
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-slate-600 mb-1">
              Nombre completo
            </label>
            <input
              type="text"
              value={data.fullName}
              onChange={(e) => onChange({ ...data, fullName: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">
              Titular / Rol ({editLang.toUpperCase()})
            </label>
            <input
              type="text"
              value={data.headline[editLang]}
              onChange={(e) =>
                onChange({
                  ...data,
                  headline: { ...data.headline, [editLang]: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">
              Teléfono
            </label>
            <input
              type="text"
              value={data.phone}
              onChange={(e) => onChange({ ...data, phone: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-600 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              value={data.email}
              onChange={(e) => onChange({ ...data, email: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-slate-600 mb-1">
              Ubicación ({editLang.toUpperCase()})
            </label>
            <input
              type="text"
              value={data.location[editLang]}
              onChange={(e) =>
                onChange({
                  ...data,
                  location: { ...data.location, [editLang]: e.target.value },
                })
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-900"
            />
          </div>
        </div>
      </section>

      {/* Perfil profesional */}
      <section className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
          Perfil profesional ({editLang.toUpperCase()})
        </label>
        <textarea
          rows={4}
          value={data.profile[editLang]}
          onChange={(e) =>
            onChange({
              ...data,
              profile: { ...data.profile, [editLang]: e.target.value },
            })
          }
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
        />
      </section>

      {/* Experiencia laboral */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Experiencia laboral ({editLang.toUpperCase()})
          </h3>
          <button
            type="button"
            onClick={addExperience}
            className="px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
          >
            + Agregar puesto
          </button>
        </div>

        <div className="space-y-4">
          {data.experience.map((exp, expIdx) => (
            <div
              key={exp.id}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">
                  Puesto #{expIdx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  className="text-xs text-red-600 hover:underline"
                >
                  Eliminar
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Empresa / Organización"
                  value={exp.company}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      experience: data.experience.map((item) =>
                        item.id === exp.id
                          ? { ...item, company: e.target.value }
                          : item,
                      ),
                    })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder={`Período (${editLang.toUpperCase()})`}
                  value={exp.period[editLang]}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      experience: data.experience.map((item) =>
                        item.id === exp.id
                          ? {
                              ...item,
                              period: {
                                ...item.period,
                                [editLang]: e.target.value,
                              },
                            }
                          : item,
                      ),
                    })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    placeholder={`Cargo / Rol (${editLang.toUpperCase()})`}
                    value={exp.role[editLang]}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        experience: data.experience.map((item) =>
                          item.id === exp.id
                            ? {
                                ...item,
                                role: {
                                  ...item.role,
                                  [editLang]: e.target.value,
                                },
                              }
                            : item,
                        ),
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-600">
                    Tareas / Logros ({editLang.toUpperCase()})
                  </span>
                  <button
                    type="button"
                    onClick={() => addHighlight(exp.id)}
                    className="text-[11px] text-sky-700 font-semibold hover:underline"
                  >
                    + Agregar ítem
                  </button>
                </div>
                {exp.highlights.map((bullet) => (
                  <div key={bullet.id} className="flex gap-1.5">
                    <input
                      type="text"
                      value={bullet.text[editLang]}
                      onChange={(e) =>
                        onChange({
                          ...data,
                          experience: data.experience.map((item) =>
                            item.id === exp.id
                              ? {
                                  ...item,
                                  highlights: item.highlights.map((b) =>
                                    b.id === bullet.id
                                      ? {
                                          ...b,
                                          text: {
                                            ...b.text,
                                            [editLang]: e.target.value,
                                          },
                                        }
                                      : b,
                                  ),
                                }
                              : item,
                          ),
                        })
                      }
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => removeHighlight(exp.id, bullet.id)}
                      className="px-2 text-xs text-slate-500 hover:text-red-600"
                      title="Quitar ítem"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Formación académica */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Formación académica ({editLang.toUpperCase()})
          </h3>
          <button
            type="button"
            onClick={addEducation}
            className="px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
          >
            + Agregar estudio
          </button>
        </div>

        <div className="space-y-3">
          {data.education.map((edu) => (
            <div
              key={edu.id}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-700">
                  Estudio
                </span>
                <button
                  type="button"
                  onClick={() => removeEducation(edu.id)}
                  className="text-xs text-red-600 hover:underline"
                >
                  Eliminar
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Institución"
                  value={edu.institution}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      education: data.education.map((item) =>
                        item.id === edu.id
                          ? { ...item, institution: e.target.value }
                          : item,
                      ),
                    })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Año / Período"
                  value={edu.period}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      education: data.education.map((item) =>
                        item.id === edu.id
                          ? { ...item, period: e.target.value }
                          : item,
                      ),
                    })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    placeholder={`Título o carrera (${editLang.toUpperCase()})`}
                    value={edu.title[editLang]}
                    onChange={(e) =>
                      onChange({
                        ...data,
                        education: data.education.map((item) =>
                          item.id === edu.id
                            ? {
                                ...item,
                                title: {
                                  ...item.title,
                                  [editLang]: e.target.value,
                                },
                              }
                            : item,
                        ),
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cursos y certificaciones */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Cursos ({editLang.toUpperCase()})
          </h3>
          <button
            type="button"
            onClick={addCourse}
            className="px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
          >
            + Agregar curso
          </button>
        </div>

        <div className="space-y-3">
          {data.courses.map((course) => (
            <div
              key={course.id}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-700">
                  Curso
                </span>
                <button
                  type="button"
                  onClick={() => removeCourse(course.id)}
                  className="text-xs text-red-600 hover:underline"
                >
                  Eliminar
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder={`Nombre (${editLang.toUpperCase()})`}
                  value={course.name[editLang]}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      courses: data.courses.map((item) =>
                        item.id === course.id
                          ? {
                              ...item,
                              name: {
                                ...item.name,
                                [editLang]: e.target.value,
                              },
                            }
                          : item,
                      ),
                    })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder={`Entidad (${editLang.toUpperCase()})`}
                  value={course.issuer[editLang]}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      courses: data.courses.map((item) =>
                        item.id === course.id
                          ? {
                              ...item,
                              issuer: {
                                ...item.issuer,
                                [editLang]: e.target.value,
                              },
                            }
                          : item,
                      ),
                    })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Año"
                  value={course.year}
                  onChange={(e) =>
                    onChange({
                      ...data,
                      courses: data.courses.map((item) =>
                        item.id === course.id
                          ? { ...item, year: e.target.value }
                          : item,
                      ),
                    })
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Idiomas */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Idiomas ({editLang.toUpperCase()})
          </h3>
          <button
            type="button"
            onClick={addLanguage}
            className="px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
          >
            + Agregar idioma
          </button>
        </div>

        <div className="space-y-2">
          {data.languages.map((lang) => (
            <div
              key={lang.id}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
            >
              <input
                type="text"
                placeholder={`Idioma (${editLang.toUpperCase()})`}
                value={lang.language[editLang]}
                onChange={(e) =>
                  onChange({
                    ...data,
                    languages: data.languages.map((item) =>
                      item.id === lang.id
                        ? {
                            ...item,
                            language: {
                              ...item.language,
                              [editLang]: e.target.value,
                            },
                          }
                        : item,
                    ),
                  })
                }
                className="sm:col-span-5 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
              />
              <input
                type="text"
                placeholder={`Nivel (${editLang.toUpperCase()})`}
                value={lang.level[editLang]}
                onChange={(e) =>
                  onChange({
                    ...data,
                    languages: data.languages.map((item) =>
                      item.id === lang.id
                        ? {
                            ...item,
                            level: {
                              ...item.level,
                              [editLang]: e.target.value,
                            },
                          }
                        : item,
                    ),
                  })
                }
                className="sm:col-span-6 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={() => removeLanguage(lang.id)}
                className="sm:col-span-1 text-xs text-red-600 hover:underline text-center"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Habilidades */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
          Habilidades
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input
            type="text"
            placeholder="Habilidad en Español"
            value={newSkillEs}
            onChange={(e) => setNewSkillEs(e.target.value)}
            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
          />
          <div className="flex gap-1.5">
            <input
              type="text"
              placeholder="Skill in English"
              value={newSkillEn}
              onChange={(e) => setNewSkillEn(e.target.value)}
              className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {data.skills.map((skill, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-xs text-slate-800"
            >
              {skill[editLang]}
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    skills: data.skills.filter((_, i) => i !== idx),
                  })
                }
                className="text-slate-500 hover:text-red-600"
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* Herramientas */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
          Herramientas
        </h3>
        <div className="flex gap-1.5">
          <input
            type="text"
            placeholder="Ej.: Excel, Canva, CRM..."
            value={newTool}
            onChange={(e) => setNewTool(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
          />
          <button
            type="button"
            onClick={handleAddTool}
            className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium"
          >
            + Agregar
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {data.tools.map((tool, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-xs text-slate-800"
            >
              {tool}
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    tools: data.tools.filter((_, i) => i !== idx),
                  })
                }
                className="text-slate-500 hover:text-red-600"
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
