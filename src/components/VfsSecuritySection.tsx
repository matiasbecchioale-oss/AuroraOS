import React, { useState } from 'react';
import { Shield, Lock, Unlock, Key, HardDrive, FileText, CheckCircle, Play, AlertCircle, Sparkles } from 'lucide-react';
import { AURORA_VFS_SECURITY_COMMANDS } from '../data/auroraData';

export const VfsSecuritySection: React.FC<{ onTryCommand?: (cmd: string) => void }> = ({ onTryCommand }) => {
  const [demoPass, setDemoPass] = useState('aurora2026');
  const [isDemoLocked, setIsDemoLocked] = useState(true);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const handleTestUnlock = () => {
    if (demoPass === 'aurora2026') {
      setIsDemoLocked(false);
      setFeedbackMsg('VFS Desbloqueado: Permiso de escritura concedido.');
    } else {
      setFeedbackMsg('Error: Contraseña incorrecta.');
    }
  };

  const handleTestLock = () => {
    setIsDemoLocked(true);
    setFeedbackMsg('VFS Bloqueado: Ramdisk en modo solo lectura.');
  };

  return (
    <section id="vfs-security" className="space-y-8 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono w-fit">
          <Shield className="w-3.5 h-3.5" />
          VFS Ramdisk & Mecanismo de Seguridad
        </div>
        <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
          VFS, Ramdisk y Protección Criptográfica
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
          El sistema de archivos virtual (VFS) reside en memoria RAM con estructura jerárquica de inodos y posee un mecanismo de bloqueo con contraseña para prevenir modificaciones no autorizadas en caliente.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Interactive Security Sandbox */}
        <div className="lg:col-span-6 p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1 h-3 bg-cyan-400"></div>
              Simulador de Flujo de Seguridad VFS
            </h3>
            <span
              className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                isDemoLocked
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              }`}
            >
              {isDemoLocked ? 'Estado: Bloqueado' : 'Estado: Desbloqueado'}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-black/40 border border-zinc-800 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-zinc-400">
              <span>Contraseña actual:</span>
              <span className="text-indigo-400 font-bold">aurora2026</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={demoPass}
                onChange={(e) => setDemoPass(e.target.value)}
                placeholder="Escribe la clave..."
                className="flex-1 px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-cyan-500 text-xs"
              />
              {isDemoLocked ? (
                <button
                  type="button"
                  onClick={handleTestUnlock}
                  className="px-4 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/30 hover:bg-indigo-500/20 text-indigo-300 font-bold transition-colors flex items-center gap-1.5"
                >
                  <Unlock className="w-3.5 h-3.5 text-cyan-400" /> Desbloquear
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleTestLock}
                  className="px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-amber-300 font-bold transition-colors flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" /> Bloquear
                </button>
              )}
            </div>

            {feedbackMsg && (
              <div
                className={`p-2.5 rounded-lg text-xs flex items-center gap-2 ${
                  isDemoLocked
                    ? 'bg-amber-500/5 text-amber-300 border border-amber-500/20'
                    : 'bg-emerald-500/5 text-emerald-300 border border-emerald-500/20'
                }`}
              >
                <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Comandos de Seguridad en la Shell Real:
            </h4>
            <div className="space-y-1.5 font-mono text-xs">
              <div className="p-2.5 rounded-lg bg-black/40 border border-zinc-800 flex items-center justify-between text-zinc-300">
                <span><code>passwd &lt;nueva_clave&gt;</code></span>
                <span className="text-zinc-500 text-[11px]">Establece o cambia la contraseña</span>
              </div>
              <div className="p-2.5 rounded-lg bg-black/40 border border-zinc-800 flex items-center justify-between text-zinc-300">
                <span><code>unlock &lt;clave&gt;</code></span>
                <span className="text-zinc-500 text-[11px]">Habilita write, append, rm</span>
              </div>
              <div className="p-2.5 rounded-lg bg-black/40 border border-zinc-800 flex items-center justify-between text-zinc-300">
                <span><code>lock</code></span>
                <span className="text-zinc-500 text-[11px]">Vuelve a modo solo lectura</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right VFS Commands & Mounting Table */}
        <div className="lg:col-span-6 p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1 h-3 bg-indigo-400"></div>
              Comandos de Archivos & Montaje USB
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
              /mnt/device
            </span>
          </div>

          <div className="space-y-3">
            {AURORA_VFS_SECURITY_COMMANDS.map((cmd) => (
              <div
                key={cmd.name}
                className="p-3 rounded-xl bg-black/40 border border-zinc-800 hover:border-zinc-700 transition-colors flex items-center justify-between gap-3 text-xs font-mono"
              >
                <div className="space-y-0.5 flex-1 truncate">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-cyan-400">{cmd.syntax}</span>
                    {cmd.requiresUnlock && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        Requiere Unlock
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-400 truncate">{cmd.description}</p>
                </div>
                <button
                  onClick={() => onTryCommand?.(cmd.syntax.split(' ')[0])}
                  className="px-2 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[11px] flex items-center gap-1 transition-colors flex-shrink-0"
                >
                  <Play className="w-3 h-3 text-cyan-400" /> Probar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
