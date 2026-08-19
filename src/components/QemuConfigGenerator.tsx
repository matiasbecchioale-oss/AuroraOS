import React, { useState } from 'react';
import { Sliders, Copy, Check } from 'lucide-react';

export const QemuConfigGenerator: React.FC = () => {
  const [ram, setRam] = useState('128M');
  const [bootSource, setBootSource] = useState<'iso' | 'kernel'>('iso');
  const [enableUsb, setEnableUsb] = useState(true);
  const [enableSerial, setEnableSerial] = useState(true);
  const [enableGdb, setEnableGdb] = useState(false);
  const [netCard, setNetCard] = useState<'none' | 'e1000' | 'virtio'>('e1000');
  const [attachDisk, setAttachDisk] = useState(false);
  const [copied, setCopied] = useState(false);

  // Generate command string
  const generateCommand = () => {
    let cmd = 'qemu-system-i386';

    if (bootSource === 'iso') {
      cmd += ' -boot d -cdrom build/aurora-os.iso';
    } else {
      cmd += ' -kernel build/aurora-kernel.elf';
    }

    cmd += ` -m ${ram}`;

    if (enableUsb) {
      cmd += ' -device qemu-xhci';
    }

    if (enableSerial) {
      cmd += ' -serial stdio';
    }

    if (netCard === 'e1000') {
      cmd += ' -net nic,model=e1000 -net user';
    } else if (netCard === 'virtio') {
      cmd += ' -net nic,model=virtio -net user';
    }

    if (attachDisk) {
      cmd += ' -drive file=build/disk.img,format=raw,if=ide';
    }

    if (enableGdb) {
      cmd += ' -s -S';
    }

    return cmd;
  };

  const command = generateCommand();

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="qemu-builder" className="space-y-6 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono w-fit">
          <Sliders className="w-3.5 h-3.5" />
          Generador de Flags para QEMU
        </div>
        <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
          Configurador de Ejecución en QEMU
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
          Personaliza los parámetros de hardware virtual para depurar el kernel con puertos serie, depuración remota con GDB o periféricos PCI.
        </p>
      </div>

      <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-6">
        {/* Controls Form Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs font-mono">
          {/* Boot Source */}
          <div className="space-y-2">
            <label className="text-zinc-300 font-bold block">Origen de Arranque:</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setBootSource('iso')}
                className={`flex-1 py-2 px-3 rounded-lg border text-center transition-colors ${
                  bootSource === 'iso'
                    ? 'bg-zinc-800 text-cyan-400 border-zinc-700 font-bold'
                    : 'bg-black/40 text-zinc-400 border-zinc-800'
                }`}
              >
                ISO (build/aurora-os.iso)
              </button>
              <button
                type="button"
                onClick={() => setBootSource('kernel')}
                className={`flex-1 py-2 px-3 rounded-lg border text-center transition-colors ${
                  bootSource === 'kernel'
                    ? 'bg-zinc-800 text-cyan-400 border-zinc-700 font-bold'
                    : 'bg-black/40 text-zinc-400 border-zinc-800'
                }`}
              >
                Kernel ELF Directo
              </button>
            </div>
          </div>

          {/* RAM Size */}
          <div className="space-y-2">
            <label className="text-zinc-300 font-bold block">Memoria RAM Emulada:</label>
            <div className="grid grid-cols-4 gap-1.5">
              {['64M', '128M', '256M', '512M'].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setRam(sz)}
                  className={`py-2 rounded-lg border text-center transition-colors ${
                    ram === sz
                      ? 'bg-zinc-800 text-cyan-400 border-zinc-700 font-bold'
                      : 'bg-black/40 text-zinc-400 border-zinc-800'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Network Device */}
          <div className="space-y-2">
            <label className="text-zinc-300 font-bold block">Tarjeta de Red Virtual:</label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { key: 'none', label: 'Sin Red' },
                { key: 'e1000', label: 'Intel e1000' },
                { key: 'virtio', label: 'VirtIO Net' },
              ].map((n) => (
                <button
                  key={n.key}
                  type="button"
                  onClick={() => setNetCard(n.key as any)}
                  className={`py-2 rounded-lg border text-center transition-colors ${
                    netCard === n.key
                      ? 'bg-zinc-800 text-cyan-400 border-zinc-700 font-bold'
                      : 'bg-black/40 text-zinc-400 border-zinc-800'
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap gap-4 pt-2 border-t border-zinc-800 text-xs font-mono text-zinc-300">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={enableUsb}
              onChange={(e) => setEnableUsb(e.target.checked)}
              className="rounded bg-black border-zinc-700 text-cyan-500 focus:ring-0"
            />
            <span>Controladora USB 3.0 XHCI (-device qemu-xhci)</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={enableSerial}
              onChange={(e) => setEnableSerial(e.target.checked)}
              className="rounded bg-black border-zinc-700 text-cyan-500 focus:ring-0"
            />
            <span>Redirigir Puerto Serie a Terminal (-serial stdio)</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={enableGdb}
              onChange={(e) => setEnableGdb(e.target.checked)}
              className="rounded bg-black border-zinc-700 text-cyan-500 focus:ring-0"
            />
            <span>Depuración Remota GDB en puerto 1234 (-s -S)</span>
          </label>
        </div>

        {/* Generated Command Box */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>Comando QEMU Listo para Ejecutar:</span>
            <span className="text-[11px] text-indigo-400">Pega esto en tu terminal Linux</span>
          </div>
          <div className="relative group p-4 rounded-xl bg-black/40 border border-zinc-800 font-mono text-xs text-cyan-400 flex items-center justify-between gap-4">
            <code className="overflow-x-auto whitespace-pre-wrap leading-relaxed flex-1">
              {command}
            </code>
            <button
              onClick={handleCopy}
              className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors border border-zinc-700 flex items-center gap-1.5 flex-shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
