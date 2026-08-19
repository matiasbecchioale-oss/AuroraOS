import React from 'react';
import { Terminal, BookOpen, Sparkles } from 'lucide-react';
import { AuroraLogo } from './AuroraLogo';

export const HeroBanner: React.FC<{
  onJumpToSection: (id: string) => void;
  onRunSampleCommand: (cmd: string) => void;
}> = ({ onJumpToSection, onRunSampleCommand }) => {
  return (
    <div className="space-y-6">
      {/* Official Banner with Sleek Aesthetic */}
      <AuroraLogo mode="hero-banner" className="w-full" />

      {/* Hero Specs & System Core Documentation Card */}
      <div className="p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-900/40 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] uppercase font-bold">
                Build: Passing
              </span>
              <span className="px-3 py-1 rounded bg-zinc-800/80 border border-zinc-700/80 text-zinc-400 text-[10px] uppercase font-bold tracking-wider">
                v1.0.4-dev
              </span>
              <span className="px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] uppercase font-bold">
                Freestanding C/ASM
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
              System Core Documentation
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              AuroraOS es una base de sistema operativo independiente, escrita en C y ASM freestanding. No depende de Linux al arrancar: GRUB carga el kernel mediante Multiboot en 1 MiB, y el núcleo asume el control directo de la consola VGA, IDT, PIC, PIT 100 Hz, teclado PS/2, heap kmalloc (1 MiB), VFS ramdisk, módulos dinámicos y shell propia.
            </p>
          </div>

          {/* Quick CTA Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0">
            <button
              onClick={() => onJumpToSection('terminal-section')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 hover:from-indigo-400 hover:to-cyan-300 text-black font-sans text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.25)] transition-all cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              Probar Shell VGA Interactiva
            </button>
            <button
              onClick={() => onJumpToSection('quickstart')}
              className="px-5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-zinc-200 font-sans text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-cyan-400" />
              Guía de Compilación (Make)
            </button>
          </div>
        </div>

        {/* Technical Specification Chips Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-zinc-800/80 text-xs font-mono">
          <div className="p-3 rounded-xl bg-black/40 border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Modo CPU</span>
            <strong className="text-cyan-400 block text-xs font-medium truncate">i386 Ring 0 PM</strong>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Bootloader</span>
            <strong className="text-indigo-400 block text-xs font-medium truncate">GNU GRUB Multiboot</strong>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Consola Texto</span>
            <strong className="text-emerald-400 block text-xs font-medium truncate">VGA 80x25 Color</strong>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Heap Dinámico</span>
            <strong className="text-indigo-300 block text-xs font-medium truncate">1 MiB (kmalloc)</strong>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Page Allocator</span>
            <strong className="text-cyan-300 block text-xs font-medium truncate">256 Frames (4KB)</strong>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-zinc-800 space-y-1">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider block">Shell & Extensiones</span>
            <strong className="text-white block text-xs font-medium truncate">36 + 2048 Cmds</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
