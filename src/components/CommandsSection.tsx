import React, { useState } from 'react';
import { Terminal, Search, Copy, Check, Play, Filter, Layers, Sparkles, BookOpen } from 'lucide-react';
import { AURORA_REAL_COMMANDS } from '../data/auroraData';
import { CommandCategory } from '../types/osDocs';

export const CommandsSection: React.FC<{ onTryCommand?: (cmd: string) => void }> = ({ onTryCommand }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CommandCategory>('all');
  const [activeTab, setActiveTab] = useState<'real' | 'extended' | 'virtual'>('real');
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const copySyntax = (syntax: string, name: string) => {
    navigator.clipboard.writeText(syntax);
    setCopiedName(name);
    setTimeout(() => setCopiedName(null), 2000);
  };

  const categories: { key: CommandCategory; label: string }[] = [
    { key: 'all', label: 'Todos los Comandos' },
    { key: 'kernel', label: 'Kernel & Sistema' },
    { key: 'memory', label: 'Memoria & Heap' },
    { key: 'vfs', label: 'VFS & Ramdisk' },
    { key: 'tasks', label: 'Tareas & Syscalls' },
    { key: 'security', label: 'Seguridad' },
    { key: 'hardware', label: 'Hardware & PCI' },
    { key: 'extension', label: 'Catálogo & Extensiones' },
  ];

  const filteredRealCommands = AURORA_REAL_COMMANDS.filter((cmd) => {
    const matchesCategory = selectedCategory === 'all' || cmd.category === selectedCategory;
    const matchesSearch =
      cmd.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cmd.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cmd.syntax.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="commands" className="space-y-8 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono w-fit">
          <Terminal className="w-3.5 h-3.5" />
          Referencia de Comandos de la Shell
        </div>
        <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
          Catálogo de Comandos de AuroraOS
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
          La shell de AuroraOS cuenta con 36 comandos reales implementados en el núcleo, 150 puntos de extensión directa (<code className="text-cyan-400">ext000</code>-<code className="text-cyan-400">ext149</code>) y un catálogo de 2048 comandos virtuales escalables para módulos dinámicos.
        </p>
      </div>

      {/* Main Tabs (Real / Extended / Virtual Catalog) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('real')}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-colors flex items-center gap-2 ${
              activeTab === 'real'
                ? 'bg-zinc-800 text-cyan-400 border border-zinc-700 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            36 Comandos Reales
          </button>
          <button
            onClick={() => setActiveTab('extended')}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-colors flex items-center gap-2 ${
              activeTab === 'extended'
                ? 'bg-zinc-800 text-indigo-400 border border-zinc-700 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            150 Comandos Extra (ext000 - ext149)
          </button>
          <button
            onClick={() => setActiveTab('virtual')}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-colors flex items-center gap-2 ${
              activeTab === 'virtual'
                ? 'bg-zinc-800 text-purple-400 border border-zinc-700 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            2048 Comandos Virtuales
          </button>
        </div>
      </div>

      {/* Tab 1: Real Commands */}
      {activeTab === 'real' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar comando, parámetro o descripción..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none text-xs">
              <Filter className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0 mr-1" />
              {categories.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setSelectedCategory(c.key)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-colors border ${
                    selectedCategory === c.key
                      ? 'bg-zinc-800 text-cyan-400 border-zinc-700 font-bold'
                      : 'bg-zinc-900/40 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Commands Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRealCommands.map((cmd) => (
              <div
                key={cmd.name}
                className="p-5 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700/80 transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold font-mono text-cyan-400 bg-black/40 px-2 py-0.5 rounded border border-zinc-800">
                      {cmd.name}
                    </span>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                      {cmd.category}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed min-h-[36px]">
                    {cmd.description}
                  </p>

                  <div className="p-2.5 rounded-lg bg-black/40 border border-zinc-800 font-mono text-xs text-indigo-400 flex items-center justify-between">
                    <code className="truncate">{cmd.syntax}</code>
                    <button
                      onClick={() => copySyntax(cmd.syntax, cmd.name)}
                      className="p-1 text-zinc-500 hover:text-zinc-300 transition-colors ml-2"
                      title="Copiar sintaxis"
                    >
                      {copiedName === cmd.name ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-end">
                  <button
                    onClick={() => onTryCommand?.(cmd.syntax.split(' ')[0])}
                    className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 text-xs font-mono flex items-center gap-1.5 transition-colors"
                  >
                    <Play className="w-3 h-3 text-cyan-400" /> Probar en Shell
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredRealCommands.length === 0 && (
            <div className="p-8 text-center bg-zinc-900/40 rounded-xl border border-zinc-800 text-zinc-500 font-mono text-xs">
              No se encontraron comandos con los criterios seleccionados.
            </div>
          )}
        </div>
      )}

      {/* Tab 2: 150 Extended Commands */}
      {activeTab === 'extended' && (
        <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-6">
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1 h-3 bg-indigo-400"></div>
              150 Comandos de Extensión Dinámica (ext000 a ext149)
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              AuroraOS reserva 150 puntos de entrada directos en la shell para hooks de módulos cargados dinámicamente mediante <code className="text-cyan-400">modload</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-zinc-800 font-mono text-xs text-zinc-300 space-y-2">
            <div className="flex items-center justify-between text-indigo-400 border-b border-zinc-800 pb-2">
              <span>Sintaxis: <code>ext&lt;000..149&gt;</code></span>
              <span className="text-[11px] text-zinc-500">150 Slots Registrables</span>
            </div>
            <p className="text-xs text-zinc-400">
              Ejemplos listos para interactuar en el simulador:
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['ext000', 'ext001', 'ext010', 'ext042', 'ext100', 'ext149'].map((c) => (
                <button
                  key={c}
                  onClick={() => onTryCommand?.(c)}
                  className="px-3 py-1 rounded bg-zinc-800/80 hover:bg-zinc-700 text-cyan-400 border border-zinc-700 text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Play className="w-3 h-3 text-cyan-400" /> {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: 2048 Virtual Commands Catalog */}
      {activeTab === 'virtual' && (
        <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-6">
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1 h-3 bg-purple-400"></div>
              Catálogo de 2048 Comandos Virtuales (cmd0000 a cmd2047)
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Estructura de distribución escalable diseñada para indexar capacidades modulares en desarrollo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { range: 'cmd0000 - cmd0255', title: 'Procesos & Scheduler', desc: 'Gestión de tareas preemptivas, prioridades, IPC y sincronización.' },
              { range: 'cmd0256 - cmd0511', title: 'VFS & Filesystems', desc: 'Drivers de sistemas de archivos FAT32, ext2, inodos y particionado.' },
              { range: 'cmd0512 - cmd0767', title: 'Protocolos de Red', desc: 'Pila Ethernet, ARP, IPv4, ICMP Ping, sockets UDP y DHCP.' },
              { range: 'cmd0768 - cmd1023', title: 'Controladores & Buses', desc: 'Sondeo de bus PCI, XHCI USB, AHCI SATA y paravirtualización VirtIO.' },
              { range: 'cmd1024 - cmd1535', title: 'Seguridad & Multi-Usuario', desc: 'Ring 3, ACLs, criptografía SHA/AES y tablas de privilegios.' },
              { range: 'cmd1536 - cmd2047', title: 'Diagnóstico & Telemetría', desc: 'Profiling de CPU, volcado de memoria, trazado de interrupciones y tests.' },
            ].map((cat) => (
              <div key={cat.range} className="p-4 rounded-xl bg-black/40 border border-zinc-800 space-y-2">
                <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 inline-block">
                  {cat.range}
                </span>
                <h4 className="text-xs font-bold text-zinc-200">{cat.title}</h4>
                <p className="text-[11px] text-zinc-400 leading-relaxed">{cat.desc}</p>
                <div className="pt-2">
                  <button
                    onClick={() => onTryCommand?.(cat.range.split(' ')[0])}
                    className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                  >
                    <Play className="w-3 h-3" /> Probar {cat.range.split(' ')[0]}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
