import React from 'react';
import { Terminal, Search, Moon, Monitor } from 'lucide-react';
import { AuroraLogo } from './AuroraLogo';
import { ThemeMode } from '../types/osDocs';

export const Navbar: React.FC<{
  currentTheme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  onOpenSearch: () => void;
  onJumpToSection: (id: string) => void;
}> = ({ currentTheme, onThemeChange, onOpenSearch, onJumpToSection }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand with Sleek Gradient Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 hover:opacity-90 transition-opacity text-left cursor-pointer"
        >
          <AuroraLogo mode="transparent" />
        </button>

        {/* Center Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 font-sans text-xs text-zinc-400">
          <button
            onClick={() => onJumpToSection('quickstart')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-zinc-800/50 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            Inicio Rápido
          </button>
          <button
            onClick={() => onJumpToSection('architecture')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-zinc-800/50 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
            Arquitectura
          </button>
          <button
            onClick={() => onJumpToSection('commands')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-zinc-800/50 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
            Comandos
          </button>
          <button
            onClick={() => onJumpToSection('vfs-security')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-zinc-800/50 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
            VFS & Seguridad
          </button>
          <button
            onClick={() => onJumpToSection('source-tree')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-zinc-800/50 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
            Código Fuente
          </button>
          <button
            onClick={() => onJumpToSection('roadmap')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-zinc-800/50 hover:text-white transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
            Roadmap
          </button>
        </nav>

        {/* Telemetry metadata & Controls */}
        <div className="flex items-center gap-4">
          <div className="hidden xl:flex items-center gap-4 text-[10px] font-mono tracking-widest uppercase">
            <div className="flex flex-col items-end">
              <span className="text-zinc-500">Target Arch</span>
              <span className="text-indigo-400 font-bold">x86_32 / x86_64</span>
            </div>
            <div className="h-7 w-px bg-zinc-800"></div>
            <div className="flex flex-col items-end">
              <span className="text-zinc-500">Kernel</span>
              <span className="text-cyan-400 font-bold">Independent</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 transition-colors font-mono text-xs"
              title="Buscar en la documentación (Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Buscar...</span>
              <kbd className="hidden sm:inline px-1.5 py-0.5 text-[10px] bg-zinc-800 text-zinc-400 rounded border border-zinc-700 font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Jump to Live Terminal Shell */}
            <button
              onClick={() => onJumpToSection('terminal-section')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/20 transition-colors font-mono text-xs font-bold"
            >
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">Shell VGA</span>
            </button>

            {/* Theme Palette Switcher */}
            <div className="flex items-center bg-zinc-900 rounded-lg border border-zinc-800 p-0.5">
              <button
                onClick={() => onThemeChange('aurora-dark')}
                className={`p-1.5 rounded-md transition-colors ${
                  currentTheme === 'aurora-dark'
                    ? 'bg-zinc-800 text-cyan-400 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
                title="Tema Sleek Dark"
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onThemeChange('vga-green')}
                className={`p-1.5 rounded-md transition-colors ${
                  currentTheme === 'vga-green'
                    ? 'bg-emerald-950 text-emerald-400 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
                title="Tema VGA Fósforo Verde Retro"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
