import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { VgaTerminalSimulator } from './components/VgaTerminalSimulator';
import { QuickStartSection } from './components/QuickStartSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { VfsSecuritySection } from './components/VfsSecuritySection';
import { CommandsSection } from './components/CommandsSection';
import { SourceCodeTree } from './components/SourceCodeTree';
import { RoadmapSection } from './components/RoadmapSection';
import { QemuConfigGenerator } from './components/QemuConfigGenerator';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { Footer } from './components/Footer';
import { ThemeMode } from './types/osDocs';
import { Terminal } from 'lucide-react';

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>('aurora-dark');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [terminalInitialCmd, setTerminalInitialCmd] = useState<string>('');

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTryCommand = (cmd: string) => {
    setTerminalInitialCmd(cmd);
    jumpToSection('terminal-section');
  };

  return (
    <div
      className={`min-h-screen relative transition-colors duration-300 ${
        currentTheme === 'vga-green'
          ? 'bg-[#031408] text-[#55ff55] selection:bg-[#00aa00] selection:text-black font-mono'
          : 'bg-[#09090b] text-zinc-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-200'
      }`}
    >
      {/* Sleek Ambient Radial Gradient Background */}
      {currentTheme !== 'vga-green' && (
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_-20%,#1e1b4b_0%,transparent_50%)] opacity-40 pointer-events-none z-0" />
      )}

      <div className="relative z-10">
        {/* Top Fixed Header */}
        <Navbar
          currentTheme={currentTheme}
          onThemeChange={setCurrentTheme}
          onOpenSearch={() => setIsSearchOpen(true)}
          onJumpToSection={jumpToSection}
        />

        {/* Main Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-16">
          {/* Hero Section with Official Banner */}
          <HeroBanner
            onJumpToSection={jumpToSection}
            onRunSampleCommand={handleTryCommand}
          />

          {/* Live Interactive VGA Terminal Section */}
          <section id="terminal-section" className="space-y-4 scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono w-fit">
                  <Terminal className="w-3.5 h-3.5" />
                  Simulador Shell en Vivo (80x25 VGA)
                </div>
                <h2 className="text-2xl font-light text-white tracking-tight">
                  Consola Interactiva del Kernel
                </h2>
              </div>
              <p className="text-xs text-zinc-500 max-w-md">
                Prueba los 36 comandos reales, asigna memoria del heap, manipula el VFS y prueba la clave de seguridad directamente en este emulador.
              </p>
            </div>

            <VgaTerminalSimulator initialCommand={terminalInitialCmd} />
          </section>

          {/* Quickstart / Compilation & ISO */}
          <QuickStartSection onTryCommand={handleTryCommand} />

          {/* System Architecture & Memory Map */}
          <ArchitectureSection />

          {/* VFS & Write Protection Password Mechanism */}
          <VfsSecuritySection onTryCommand={handleTryCommand} />

          {/* Full Shell Command Catalog (36 real + 150 ext + 2048 virtual) */}
          <CommandsSection onTryCommand={handleTryCommand} />

          {/* Project Source Code File Hierarchy */}
          <SourceCodeTree />

          {/* Roadmap (15 Future Steps Tracker) */}
          <RoadmapSection />

          {/* Interactive QEMU Command Generator */}
          <QemuConfigGenerator />
        </main>

        {/* Global Search Modal */}
        <GlobalSearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectCommand={handleTryCommand}
          onNavigateSection={jumpToSection}
        />

        {/* Page Footer */}
        <Footer onJumpToSection={jumpToSection} />
      </div>
    </div>
  );
}
