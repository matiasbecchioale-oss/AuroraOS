import React, { useState } from 'react';
import { CheckCircle, Circle, Clock, ChevronDown, ChevronUp, Wrench, Sparkles } from 'lucide-react';
import { AURORA_ROADMAP } from '../data/auroraData';
import { RoadmapItem } from '../types/osDocs';

export const RoadmapSection: React.FC = () => {
  const [items, setItems] = useState<RoadmapItem[]>(() => {
    const saved = localStorage.getItem('aurora_roadmap_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return AURORA_ROADMAP.map((item) => ({
          ...item,
          status: parsed[item.id] || item.status,
        }));
      } catch (e) {
        return AURORA_ROADMAP;
      }
    }
    return AURORA_ROADMAP;
  });

  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const toggleStatus = (id: number) => {
    setItems((prev) => {
      const next = prev.map((item) => {
        if (item.id === id) {
          const nextStatus =
            item.status === 'completado'
              ? 'pendiente'
              : item.status === 'pendiente'
              ? 'en_progreso'
              : 'completado';
          return { ...item, status: nextStatus as any };
        }
        return item;
      });

      // Persist to localStorage
      const stateObj: { [id: number]: string } = {};
      next.forEach((i) => {
        stateObj[i.id] = i.status;
      });
      localStorage.setItem('aurora_roadmap_state', JSON.stringify(stateObj));
      return next;
    });
  };

  const completedCount = items.filter((i) => i.status === 'completado').length;
  const inProgressCount = items.filter((i) => i.status === 'en_progreso').length;
  const pendingCount = items.filter((i) => i.status === 'pendiente').length;
  const progressPercent = Math.round((completedCount / items.length) * 100);

  const categories = [
    { key: 'all', label: 'Todas las Metas (15)' },
    { key: 'CPU/Arch', label: 'CPU & Arquitectura 64-bit' },
    { key: 'Memoria', label: 'Gestión de Memoria' },
    { key: 'Scheduler', label: 'Scheduler & Multitasking' },
    { key: 'Seguridad/Ring3', label: 'Seguridad & Ring 3' },
    { key: 'VFS/Storage', label: 'VFS & Almacenamiento' },
    { key: 'Hardware/PCI', label: 'Hardware & PCI' },
    { key: 'Red', label: 'Pila de Red' },
    { key: 'Testing/Dev', label: 'Testing & Serial UART' },
  ];

  const filteredItems = items.filter((item) => {
    if (selectedFilter === 'all') return true;
    return item.category === selectedFilter;
  });

  return (
    <section id="roadmap" className="space-y-8 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono w-fit">
          <Wrench className="w-3.5 h-3.5" />
          Plan de Desarrollo & Próximas Etapas
        </div>
        <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
          Nuevos Pasos a Realizar (Roadmap 15 Metas)
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
          Ruta de ingeniería paso a paso para llevar a AuroraOS desde su núcleo base en 32-bit i386 protected mode hasta un sistema operativo preemptivo x86_64 completo con paginación de 4 niveles, Ring 3 real, stack de red y controladores nativos.
        </p>
      </div>

      {/* Progress Card */}
      <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Progreso de Implementación</span>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-semibold font-mono text-cyan-400">{progressPercent}%</span>
              <span className="text-xs text-zinc-500">({completedCount} completadas / {inProgressCount} en curso / {pendingCount} pendientes)</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20 font-bold uppercase tracking-wider text-[10px]">
              <CheckCircle className="w-3.5 h-3.5" /> {completedCount} Hechas
            </span>
            <span className="flex items-center gap-1.5 text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20 font-bold uppercase tracking-wider text-[10px]">
              <Clock className="w-3.5 h-3.5" /> {inProgressCount} En Curso
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-black/60 rounded-full overflow-hidden border border-zinc-800 flex">
          <div
            style={{ width: `${(completedCount / items.length) * 100}%` }}
            className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full transition-all duration-500"
          />
          <div
            style={{ width: `${(inProgressCount / items.length) * 100}%` }}
            className="bg-gradient-to-r from-indigo-500 to-purple-400 h-full transition-all duration-500"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setSelectedFilter(c.key)}
            className={`px-3 py-1.5 rounded-lg font-mono whitespace-nowrap transition-colors border ${
              selectedFilter === c.key
                ? 'bg-zinc-800 text-cyan-400 border-zinc-700 font-bold'
                : 'bg-zinc-900/40 text-zinc-400 border-zinc-800 hover:text-zinc-200'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Roadmap Items List */}
      <div className="space-y-3">
        {filteredItems.map((item) => {
          const isExpanded = expandedId === item.id;
          const statusBg =
            item.status === 'completado'
              ? 'border-emerald-500/20 bg-emerald-500/5'
              : item.status === 'en_progreso'
              ? 'border-indigo-500/20 bg-indigo-500/5'
              : 'border-zinc-800 bg-zinc-900/40';

          return (
            <div
              key={item.id}
              className={`rounded-xl border transition-all overflow-hidden ${statusBg}`}
            >
              <div className="p-4 flex items-start sm:items-center justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3 flex-1">
                  {/* Status Toggle Button */}
                  <button
                    onClick={() => toggleStatus(item.id)}
                    className="mt-0.5 sm:mt-0 p-1 text-zinc-500 hover:text-zinc-300 transition-colors flex-shrink-0"
                    title="Click para cambiar estado (Completado / En Progreso / Pendiente)"
                  >
                    {item.status === 'completado' ? (
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    ) : item.status === 'en_progreso' ? (
                      <Clock className="w-5 h-5 text-indigo-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-zinc-700" />
                    )}
                  </button>

                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-zinc-500">
                        Paso {item.id}.
                      </span>
                      <h3
                        className={`text-sm sm:text-base font-semibold ${
                          item.status === 'completado' ? 'line-through text-zinc-500' : 'text-white'
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 hidden md:inline">
                    {item.category}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      item.complexity === 'Muy Alta'
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                        : item.complexity === 'Alta'
                        ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                        : 'bg-zinc-800 text-zinc-300'
                    }`}
                  >
                    {item.complexity}
                  </span>
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="p-1 text-zinc-400 hover:text-zinc-200"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Expanded Technical Details */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-zinc-800/80 bg-black/40 space-y-3">
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold text-indigo-400 font-mono flex items-center gap-1.5 uppercase tracking-wider">
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      Guía de Implementación Técnica:
                    </h4>
                    <ul className="space-y-1 text-xs text-zinc-300 font-sans pl-4 list-disc">
                      {item.technicalDetails.map((detail, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-800 text-xs font-mono text-zinc-400">
                    <span className="text-zinc-500">Archivos clave:</span>
                    {item.keyFiles.map((file) => (
                      <code key={file} className="px-2 py-0.5 rounded bg-zinc-900 text-cyan-400 border border-zinc-800">
                        {file}
                      </code>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
