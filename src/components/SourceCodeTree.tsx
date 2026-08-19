import React, { useState } from 'react';
import { Folder, FolderOpen, FileCode, ChevronRight, ChevronDown, Code, Info } from 'lucide-react';
import { AURORA_SOURCE_TREE } from '../data/auroraData';
import { SourceFileNode } from '../types/osDocs';

export const SourceCodeTree: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<SourceFileNode>({
    path: '/kernel/kernel.c',
    name: 'kernel.c',
    type: 'file',
    description: 'Punto de entrada principal en C del kernel. Inicializa en orden estricto la consola VGA, descriptores de memoria GDT/IDT, remapeo PIC, temporizador PIT a 100 Hz, controlador de teclado PS/2, heap kmalloc (1 MiB), pool de 256 páginas, VFS con ramdisk, módulos y lanza la shell interactiva.',
    role: 'Punto de Entrada en C (kernel_main)',
    linesApprox: '180 líneas C',
  });

  const [expandedFolders, setExpandedFolders] = useState<{ [path: string]: boolean }>({
    '/': true,
    '/boot': true,
    '/kernel': true,
    '/include': true,
  });

  const toggleFolder = (path: string) => {
    setExpandedFolders((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const renderTree = (node: SourceFileNode, level = 0) => {
    const isExpanded = expandedFolders[node.path];
    const isSelected = selectedFile?.path === node.path;

    if (node.type === 'dir') {
      return (
        <div key={node.path} className="space-y-0.5 select-none">
          <button
            onClick={() => toggleFolder(node.path)}
            className={`w-full flex items-center gap-1.5 py-1 px-2 rounded-lg text-left text-xs font-mono transition-colors ${
              level === 0 ? 'font-bold text-white' : 'text-zinc-300 hover:bg-zinc-800/60'
            }`}
            style={{ paddingLeft: `${level * 14 + 8}px` }}
          >
            {isExpanded ? (
              <ChevronDown className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
            )}
            {isExpanded ? (
              <FolderOpen className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            ) : (
              <Folder className="w-4 h-4 text-cyan-500 flex-shrink-0" />
            )}
            <span className="truncate">{node.name}</span>
          </button>

          {isExpanded && node.children && (
            <div>
              {node.children.map((child) => renderTree(child, level + 1))}
            </div>
          )}
        </div>
      );
    }

    // File Node
    return (
      <button
        key={node.path}
        onClick={() => setSelectedFile(node)}
        className={`w-full flex items-center justify-between gap-1.5 py-1 px-2 rounded-lg text-left text-xs font-mono transition-all ${
          isSelected
            ? 'bg-zinc-800 text-cyan-400 font-bold border border-zinc-700 shadow-sm'
            : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'
        }`}
        style={{ paddingLeft: `${level * 14 + 20}px` }}
      >
        <div className="flex items-center gap-2 truncate">
          <FileCode
            className={`w-3.5 h-3.5 flex-shrink-0 ${
              node.name.endsWith('.s')
                ? 'text-purple-400'
                : node.name.endsWith('.c')
                ? 'text-cyan-400'
                : node.name.endsWith('.h')
                ? 'text-teal-400'
                : 'text-amber-400'
            }`}
          />
          <span className="truncate">{node.name}</span>
        </div>
        {node.linesApprox && (
          <span className="text-[10px] text-zinc-500 flex-shrink-0 hidden sm:inline">
            {node.linesApprox.split(' ')[0]} L
          </span>
        )}
      </button>
    );
  };

  return (
    <section id="source-tree" className="space-y-8 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono w-fit">
          <Code className="w-3.5 h-3.5" />
          Estructura del Proyecto & Archivos Fuentes
        </div>
        <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
          Explorador de Código del Kernel
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
          Conoce la organización de los módulos en C y ensamblador, script del linker y cabeceras que conforman el sistema operativo independiente AuroraOS.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 overflow-hidden">
        {/* Left File Tree Panel */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-zinc-800 pb-4 lg:pb-0 lg:pr-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 border-b border-zinc-800 pb-2">
            <span>Directorio de Fuentes</span>
            <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
              C / ASM / LD / GRUB
            </span>
          </div>

          <div className="space-y-1 max-h-96 overflow-y-auto pr-1">
            {renderTree(AURORA_SOURCE_TREE)}
          </div>
        </div>

        {/* Right Detail & Inspector Panel */}
        <div className="lg:col-span-7 lg:pl-2 flex flex-col justify-between space-y-4">
          {selectedFile ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-cyan-400" />
                  <div>
                    <h3 className="text-sm font-bold font-mono text-white">
                      {selectedFile.path}
                    </h3>
                    <span className="text-[11px] font-mono text-indigo-400">
                      {selectedFile.role}
                    </span>
                  </div>
                </div>
                {selectedFile.linesApprox && (
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-black/40 border border-zinc-800 text-zinc-400">
                    {selectedFile.linesApprox}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-zinc-300 flex items-center gap-1.5 uppercase tracking-wider">
                  <Info className="w-3.5 h-3.5 text-cyan-400" />
                  Propósito y Responsabilidad:
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed bg-black/40 p-4 rounded-xl border border-zinc-800">
                  {selectedFile.description}
                </p>
              </div>

              {selectedFile.codeSnippet && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-zinc-300 font-mono">
                    Fragmento de Código de Ejemplo:
                  </h4>
                  <pre className="p-3.5 rounded-xl bg-black/40 border border-zinc-800 text-xs font-mono text-indigo-400 overflow-x-auto leading-relaxed">
                    {selectedFile.codeSnippet}
                  </pre>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 text-zinc-600 font-mono text-xs">
              Selecciona un archivo del árbol para ver su detalle.
            </div>
          )}

          <div className="p-3 rounded-xl bg-black/40 border border-zinc-800 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
            <span>Compilador: GCC Freestanding 32-bit</span>
            <span>Linker: GNU ld (1 MiB Base)</span>
          </div>
        </div>
      </div>
    </section>
  );
};
