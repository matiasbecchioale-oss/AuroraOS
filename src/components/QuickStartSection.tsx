import React, { useState } from 'react';
import { Terminal, Copy, Check, Play, HardDrive, Usb, AlertTriangle } from 'lucide-react';
import { AURORA_BUILD_STEPS } from '../data/auroraData';

export const QuickStartSection: React.FC<{ onTryCommand?: (cmd: string) => void }> = ({ onTryCommand }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="quickstart" className="space-y-8 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono w-fit">
          <Terminal className="w-3.5 h-3.5" />
          Guía de Compilación & Despliegue
        </div>
        <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
          Instalación, Compilación y Ejecución
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
          Instrucciones verificadas paso a paso para compilar el núcleo ELF de 32 bits, empaquetar la imagen ISO con GRUB y arrancar en QEMU con soporte de depuración y dispositivos USB.
        </p>
      </div>

      {/* Grid of Build Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {AURORA_BUILD_STEPS.map((step) => (
          <div
            key={step.id}
            className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700/80 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                  <div className="w-1 h-3 bg-cyan-400"></div>
                  Paso {step.id}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                  {step.id === '1' ? 'Apt / Debian' : step.id === '2' ? 'GNU Make' : step.id === '3' ? 'Grub-mkrescue' : 'QEMU x86'}
                </span>
              </div>

              <h3 className="text-base font-semibold text-zinc-100">{step.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{step.description}</p>

              {/* Command box with copy button */}
              <div className="relative group p-3.5 rounded-lg bg-black/40 border border-zinc-800 font-mono text-xs text-indigo-400 flex items-center justify-between gap-3">
                <code className="overflow-x-auto whitespace-pre-wrap leading-relaxed flex-1">
                  {step.command}
                </code>
                <button
                  onClick={() => copyToClipboard(step.command, step.id)}
                  className="p-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors border border-zinc-700 flex-shrink-0"
                  title="Copiar comando al portapapeles"
                >
                  {copiedId === step.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {step.outputNote && (
                <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                  <strong className="text-zinc-300">Genera:</strong> {step.outputNote}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Advanced Execution Tips Card */}
      <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-4">
        <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1 h-3 bg-indigo-400"></div>
          Opciones de Ejecución y Arranque Avanzadas
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-black/40 border border-zinc-800 space-y-2">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-cyan-400" />
              Arranque Directo sin xorriso
            </span>
            <p className="text-zinc-400 text-[11px] leading-relaxed">
              Si no tienes <code className="text-indigo-400">grub-mkrescue</code> instalado, puedes arrancar el binario ELF directamente en QEMU:
            </p>
            <div className="p-2 rounded bg-zinc-950 border border-zinc-800 text-cyan-400 text-[11px]">
              make run-kernel
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-zinc-800 space-y-2">
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              <Usb className="w-4 h-4 text-indigo-400" />
              Emulación de Periféricos USB (XHCI)
            </span>
            <p className="text-zinc-400 text-[11px] leading-relaxed">
              Agrega la controladora USB 3.0 XHCI a QEMU para probar los comandos <code className="text-cyan-400">pci</code>, <code className="text-cyan-400">usb</code> y <code className="text-cyan-400">mount 0</code>:
            </p>
            <div className="p-2 rounded bg-zinc-950 border border-zinc-800 text-indigo-400 text-[11px]">
              qemu-system-i386 -boot d -cdrom build/aurora-os.iso -m 128M -device qemu-xhci
            </div>
          </div>
        </div>

        {/* Warning Note */}
        <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-amber-300 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Nota sobre CPU en reposo:</strong> Si el uso de CPU se mantiene alto en QEMU, es normal porque la shell ejecuta un bucle de espera activa con instrucción <code className="font-mono bg-black/40 px-1 py-0.5 rounded border border-amber-500/30">pause</code> en lugar de <code className="font-mono bg-black/40 px-1 py-0.5 rounded border border-amber-500/30">hlt</code> permanente para procesar interrupciones de teclado con latencia cero.
          </p>
        </div>
      </div>
    </section>
  );
};
