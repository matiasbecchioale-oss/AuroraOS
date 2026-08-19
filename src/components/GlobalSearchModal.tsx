import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { AURORA_REAL_COMMANDS, AURORA_ROADMAP } from '../data/auroraData';

interface SearchResultItem {
  id: string;
  title: string;
  category: 'Comando' | 'Roadmap' | 'Código' | 'Sección';
  description: string;
  action: () => void;
}

export const GlobalSearchModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSelectCommand: (cmd: string) => void;
  onNavigateSection: (sectionId: string) => void;
}> = ({ isOpen, onClose, onSelectCommand, onNavigateSection }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results: SearchResultItem[] = [];

  if (query.trim()) {
    const q = query.toLowerCase();

    // 1. Match Commands
    AURORA_REAL_COMMANDS.forEach((cmd) => {
      if (cmd.name.toLowerCase().includes(q) || cmd.description.toLowerCase().includes(q)) {
        results.push({
          id: `cmd-${cmd.name}`,
          title: cmd.syntax,
          category: 'Comando',
          description: cmd.description,
          action: () => {
            onSelectCommand(cmd.syntax.split(' ')[0]);
            onClose();
          },
        });
      }
    });

    // 2. Match Roadmap
    AURORA_ROADMAP.forEach((item) => {
      if (item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)) {
        results.push({
          id: `road-${item.id}`,
          title: `Meta #${item.id}: ${item.title}`,
          category: 'Roadmap',
          description: item.description,
          action: () => {
            onNavigateSection('roadmap');
            onClose();
          },
        });
      }
    });

    // 3. Match Sections
    const sectionList = [
      { id: 'quickstart', title: 'Guía de Inicio Rápido & Requisitos', desc: 'Instalación en Kali/Debian, make, make iso y make run' },
      { id: 'architecture', title: 'Arquitectura & Mapa de Memoria', desc: 'Multiboot, layout de memoria, GDT64 y transición x86_64' },
      { id: 'vfs-security', title: 'VFS, Ramdisk & Clave de Seguridad', desc: 'Bloqueo criptográfico, passwd, unlock y montaje USB' },
      { id: 'terminal-section', title: 'Simulador Shell VGA 80x25', desc: 'Emulador interactivo de terminal de AuroraOS en vivo' },
      { id: 'source-tree', title: 'Explorador de Archivos Fuentes', desc: 'Estructura de boot/, kernel/, include/ y linker script' },
      { id: 'qemu-builder', title: 'Configurador QEMU', desc: 'Generador de comandos con soporte para USB, serie y GDB' },
    ];

    sectionList.forEach((sec) => {
      if (sec.title.toLowerCase().includes(q) || sec.desc.toLowerCase().includes(q)) {
        results.push({
          id: `sec-${sec.id}`,
          title: sec.title,
          category: 'Sección',
          description: sec.desc,
          action: () => {
            onNavigateSection(sec.id);
            onClose();
          },
        });
      }
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-2xl bg-[#09090b] border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col font-mono">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800 bg-zinc-950">
          <Search className="w-5 h-5 text-cyan-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Buscar en la documentación (ej: mem, passwd, longmode, make, qemu)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-500 outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 text-zinc-500 hover:text-zinc-200 rounded-lg hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {query.trim() === '' ? (
            <div className="p-8 text-center text-zinc-500 text-xs space-y-2">
              <p>Escribe cualquier término para buscar comandos, temas o código fuente.</p>
              <div className="flex justify-center gap-2 pt-2">
                <span className="px-2 py-1 rounded bg-zinc-900 text-cyan-400 text-[11px] border border-zinc-800">passwd</span>
                <span className="px-2 py-1 rounded bg-zinc-900 text-cyan-400 text-[11px] border border-zinc-800">longmode</span>
                <span className="px-2 py-1 rounded bg-zinc-900 text-cyan-400 text-[11px] border border-zinc-800">pci</span>
                <span className="px-2 py-1 rounded bg-zinc-900 text-cyan-400 text-[11px] border border-zinc-800">make iso</span>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-zinc-500 text-xs">
              No se encontraron coincidencias para "{query}".
            </div>
          ) : (
            results.map((res) => (
              <button
                key={res.id}
                onClick={res.action}
                className="w-full text-left p-3 rounded-xl hover:bg-zinc-900 transition-colors flex items-center justify-between gap-3 border border-transparent hover:border-zinc-800"
              >
                <div className="space-y-1 truncate">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        res.category === 'Comando'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : res.category === 'Roadmap'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                      }`}
                    >
                      {res.category}
                    </span>
                    <span className="text-xs font-bold text-white truncate">{res.title}</span>
                  </div>
                  <p className="text-xs text-zinc-400 truncate font-sans">{res.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-600 flex-shrink-0" />
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-black/60 border-t border-zinc-800 text-[11px] text-zinc-500 flex items-center justify-between">
          <span>Navegar con teclado</span>
          <span>Presiona ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
};
