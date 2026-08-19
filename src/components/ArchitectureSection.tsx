import React, { useState } from 'react';
import { Cpu, Layers, HardDrive, Shield, ArrowRight, CheckCircle2, ChevronRight, Binary, Sparkles } from 'lucide-react';
import { AURORA_MEMORY_SEGMENTS, AURORA_LONG_MODE_STEPS } from '../data/auroraData';

export const ArchitectureSection: React.FC = () => {
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(2); // Default to Kernel ELF at 1MB

  return (
    <section id="architecture" className="space-y-8 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono w-fit">
          <Cpu className="w-3.5 h-3.5" />
          Arquitectura Interna & Modo de Ejecución
        </div>
        <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
          Arquitectura del Kernel & Layout de Memoria
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
          El núcleo arranca en modo protegido i386 de 32 bits (Ring 0) con descriptores GDT planos, IDT para interrupciones de hardware/software, y una ruta de migración arquitectónica lista para activar x86_64 Long Mode.
        </p>
      </div>

      {/* Memory Map Interactive Visualizer */}
      <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1 h-3 bg-cyan-400"></div>
              Mapa de Memoria Física (0x00000000 - 0x01FFFFFF)
            </h3>
            <p className="text-xs text-zinc-500 mt-0.5">
              Haz clic en cualquier segmento para inspeccionar su dirección física y uso en el núcleo.
            </p>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
            Base ELF: 1 MiB (0x100000)
          </span>
        </div>

        {/* Memory Bar Visual Representation */}
        <div className="space-y-2">
          <div className="w-full h-12 rounded-xl bg-black/60 border border-zinc-800 p-1 flex gap-1 overflow-hidden">
            {AURORA_MEMORY_SEGMENTS.map((seg, idx) => {
              const isSelected = activeSegmentIndex === idx;
              const rangeStr = `${seg.startAddr} - ${seg.endAddr}`;
              return (
                <button
                  key={seg.startAddr}
                  onClick={() => setActiveSegmentIndex(idx)}
                  className={`h-full rounded-lg transition-all flex flex-col items-center justify-center font-mono text-[10px] px-2 cursor-pointer truncate ${
                    isSelected
                      ? 'ring-2 ring-cyan-400 font-bold bg-zinc-800 text-cyan-300'
                      : 'bg-zinc-900/80 hover:bg-zinc-800/80 text-zinc-400'
                  }`}
                  style={{ width: `${Math.max(12, 100 / AURORA_MEMORY_SEGMENTS.length)}%` }}
                  title={`${seg.name} (${rangeStr})`}
                >
                  <span className="truncate">{seg.name}</span>
                  <span className="text-[9px] text-zinc-500 truncate">{seg.size}</span>
                </button>
              );
            })}
          </div>

          {/* Segment Details Inspector Card */}
          {AURORA_MEMORY_SEGMENTS[activeSegmentIndex] && (
            <div className="p-4 rounded-xl bg-black/40 border border-zinc-800 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-2">
                <span className="text-sm font-semibold text-white">
                  {AURORA_MEMORY_SEGMENTS[activeSegmentIndex].name}
                </span>
                <span className="font-mono text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                  {AURORA_MEMORY_SEGMENTS[activeSegmentIndex].startAddr} - {AURORA_MEMORY_SEGMENTS[activeSegmentIndex].endAddr} ({AURORA_MEMORY_SEGMENTS[activeSegmentIndex].size})
                </span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {AURORA_MEMORY_SEGMENTS[activeSegmentIndex].description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Transition to x86_64 Long Mode Card */}
      <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div>
            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1 h-3 bg-indigo-400"></div>
              Ruta de Transición a x86_64 Long Mode
            </h3>
            <p className="text-xs text-zinc-500 mt-0.5">
              El kernel detecta soporte de 64 bits en CPU (CPUID 0x80000001) y tiene lista la secuencia de activación.
            </p>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
            PML4 Ready
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AURORA_LONG_MODE_STEPS.map((step) => (
            <div
              key={step.step}
              className="p-4 rounded-xl bg-black/40 border border-zinc-800 space-y-2 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                  Fase {step.step}
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                  {step.register || 'CPU'}
                </span>
              </div>
              <h4 className="text-xs font-bold text-zinc-100">{step.title}</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
