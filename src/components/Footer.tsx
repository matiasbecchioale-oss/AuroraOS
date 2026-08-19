import React from 'react';
import { ArrowUp } from 'lucide-react';
import { AuroraLogo } from './AuroraLogo';

export const Footer: React.FC<{ onJumpToSection: (id: string) => void }> = ({ onJumpToSection }) => {
  return (
    <footer className="mt-20 border-t border-zinc-800 bg-black text-xs font-mono text-zinc-500">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
          <AuroraLogo mode="transparent" />
          <p className="text-zinc-500 text-xs mt-1 max-w-md font-sans">
            Documentación técnica oficial y emulador de shell para AuroraOS, un sistema operativo independiente x86/i386 en C & ASM.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-xs text-zinc-400 font-sans">
          <button
            onClick={() => onJumpToSection('quickstart')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Inicio Rápido
          </button>
          <button
            onClick={() => onJumpToSection('architecture')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Arquitectura
          </button>
          <button
            onClick={() => onJumpToSection('commands')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Comandos
          </button>
          <button
            onClick={() => onJumpToSection('vfs-security')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            VFS & Seguridad
          </button>
          <button
            onClick={() => onJumpToSection('roadmap')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Roadmap
          </button>
          <button
            onClick={() => onJumpToSection('terminal-section')}
            className="hover:text-cyan-400 transition-colors cursor-pointer"
          >
            Shell Interactiva
          </button>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 transition-colors flex items-center gap-1.5 cursor-pointer"
          title="Volver arriba"
        >
          <ArrowUp className="w-4 h-4 text-cyan-400" />
          <span>Arriba</span>
        </button>
      </div>

      {/* Telemetry Status Bar from Sleek Interface Theme */}
      <div className="border-t border-zinc-900 bg-black py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
          <span>© Aurora Development Team</span>
          <span className="hidden sm:inline">Multiboot Header: 0x1BADB002 | Kernel Entry: 0x100000</span>
          <div className="flex gap-4">
            <span className="text-cyan-400/80 font-bold">KMALLOC_ACTIVE</span>
            <span className="text-indigo-400/80 font-bold">IRQ_HANDLERS_OK</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
