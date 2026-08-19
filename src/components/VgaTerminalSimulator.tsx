import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Play, RotateCcw, Copy, Check, Sparkles, Shield, Cpu, HardDrive } from 'lucide-react';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'system' | 'error';
  text: string;
}

interface VfsFile {
  name: string;
  content: string;
  size: number;
  perms: string;
}

const VGA_COLORS: { [key: number]: string } = {
  0: '#000000', // Black
  1: '#0000AA', // Blue
  2: '#00AA00', // Green
  3: '#00AAAA', // Cyan
  4: '#AA0000', // Red
  5: '#AA00AA', // Magenta
  6: '#AA5500', // Brown
  7: '#AAAAAA', // Light Gray
  8: '#555555', // Dark Gray
  9: '#5555FF', // Light Blue
  10: '#55FF55', // Light Green
  11: '#55FFFF', // Light Cyan
  12: '#FF5555', // Light Red
  13: '#FF55FF', // Light Magenta
  14: '#FFFF55', // Yellow
  15: '#FFFFFF', // White
};

export const VgaTerminalSimulator: React.FC<{ initialCommand?: string; onCommandExecuted?: (cmd: string) => void }> = ({
  initialCommand,
  onCommandExecuted,
}) => {
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: '1',
      type: 'system',
      text: '================== AURORA OS INDEPENDENT KERNEL ==================',
    },
    {
      id: '2',
      type: 'system',
      text: 'Boot: GNU GRUB Multiboot Specification | Arch: i386 PM (Ring 0)',
    },
    {
      id: '3',
      type: 'system',
      text: 'Heap: 1024 KB OK | Pages: 256 Pool (4KB) OK | PIT: 100 Hz OK',
    },
    {
      id: '4',
      type: 'system',
      text: 'VFS Ramdisk: Loaded | Drivers: VGA, PS/2, PIT, PCI, USB XHCI',
    },
    {
      id: '5',
      type: 'output',
      text: 'Escribe "help" para ver los comandos reales o "about" para diagnostico.',
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [fgColor, setFgColor] = useState<string>('#55FF55'); // Light Green by default
  const [bgColor, setBgColor] = useState<string>('#0f172a');
  const [crtEffect, setCrtEffect] = useState(true);
  const [copied, setCopied] = useState(false);

  // Simulated OS internal states
  const [heapAllocated, setHeapAllocated] = useState(68416); // bytes
  const [allocatedPages, setAllocatedPages] = useState<number[]>([0, 1, 2, 3, 4, 5, 6, 7]);
  const [vfsFiles, setVfsFiles] = useState<{ [path: string]: VfsFile }>({
    '/README': {
      name: 'README',
      content: 'AuroraOS Kernel v0.4.2\nSistema operativo independiente en C y ASM x86.\nNo usa Linux al arrancar.',
      size: 89,
      perms: '-rw-r--r--',
    },
    '/motd': {
      name: 'motd',
      content: 'Bienvenido a la shell de AuroraOS. Transicion a long mode x86_64 preparada.',
      size: 78,
      perms: '-r--r--r--',
    },
    '/init.sh': {
      name: 'init.sh',
      content: '#!/aurora/bin/sh\necho "Iniciando servicios del kernel..."\nprobe\nsched',
      size: 64,
      perms: '-rwxr-xr-x',
    },
    '/tmp/nota': {
      name: 'nota',
      content: 'Archivo temporal de prueba en ramdisk.',
      size: 38,
      perms: '-rw-rw-rw-',
    },
  });

  const [passwordHash, setPasswordHash] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [userModeSim, setUserModeSim] = useState(false);
  const [tasks, setTasks] = useState<{ id: number; name: string; state: string; priority: number }[]>([
    { id: 0, name: 'task_idle', state: 'READY', priority: 0 },
    { id: 1, name: 'task_vga_blink', state: 'READY', priority: 1 },
    { id: 2, name: 'task_heartbeat', state: 'SLEEP', priority: 1 },
  ]);
  const [loadedModules, setLoadedModules] = useState<string[]>(['mod_vfs_fat', 'mod_net_stack', 'mod_virtio_blk']);
  const [mountedDevice, setMountedDevice] = useState<string | null>(null);

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    if (initialCommand) {
      executeCommand(initialCommand);
    }
  }, [initialCommand]);

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    // Add to terminal history
    const newHistory = [...history, { id: Date.now().toString(), type: 'input' as const, text: `aurora> ${trimmed}` }];
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const parts = trimmed.split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    let output = '';
    let type: 'output' | 'error' | 'system' = 'output';

    // Command Dispatcher
    if (command === 'clear') {
      setHistory([]);
      return;
    } else if (command === 'help') {
      if (args[0] === '1') {
        output = `=== AuroraOS Extended Help (Page 1) ===
Comandos de Hardware & Diagnostico:
  pci       - Enumera dispositivos en el bus PCI (0xCF8/0xCFC)
  devices   - Arbol de dispositivos en /dev
  usb       - Deteccion de controladoras USB QEMU xHCI
  mount <n> - Monta dispositivo en /mnt/device
  drivers   - Tabla de drivers (VGA, PS/2, PIT, AHCI, virtio, e1000)
  probe     - Sondea e inicializa hardware disponible
  net       - Muestra estado de la red (loopback / e1000)
  storage   - Controladoras AHCI SATA y Ramdisk
  longmode  - Diagnostico de compatibilidad x86_64 Long Mode
  arch      - Modo actual de CPU y soporte 64-bit`;
      } else {
        output = `=== AuroraOS Shell (36 Comandos Reales) ===
Sistema:    help, help 1, about, uptime, clear, boot, arch, longmode, halt, reboot
Memoria:    mem, alloc <bytes>, pages, pagealloc, pagefree <addr>
VFS/Disco:  ls, cat <file>, write <file> <txt>, append <file> <txt>, rm <file>, mount <id>
Seguridad:  passwd <key>, unlock <key>, lock, secure
Tareas/Sys: sched, taskadd <nombre>, yield, syscalls, syscall <n>, user <on|off>
Hardware:   drivers, probe, pci, devices, usb, net, storage, color <fg> <bg>
Utilidades: echo <txt>, calc <a> <op> <b>, repeat <n> <txt>, rand, catalog
Modulos:    modules, modload <name>, modunload <name>
Extension:  ext000..ext149 (150 comandos extra) | cmd0000..cmd2047 (2048 virtuales)`;
      }
    } else if (command === 'about') {
      output = `AuroraOS Independent Kernel v0.4.2-freestanding
Arch: i386 Protected Mode (32-bit ELF) -> x86_64 Ready
Bootloader: GNU GRUB Multiboot Specification
VGA: 80x25 Text Mode | Heap: 1 MiB | Pages: 256 Pool
Design: Freestanding C & ASM (No Linux dependency)`;
    } else if (command === 'uptime') {
      const seconds = (Math.floor(Date.now() / 1000) % 10000) + 120;
      output = `Uptime: ${seconds * 100} ticks (${seconds}.00 seconds at PIT 100 Hz)`;
    } else if (command === 'echo') {
      output = args.join(' ');
    } else if (command === 'boot') {
      output = `Multiboot Info:
  Flags: 0x00000247 (MEM, BOOT_DEV, CMDLINE, MMAP)
  Mem Lower: 640 KB | Mem Upper: 130048 KB (~128 MB RAM)
  Boot Device: 0x8001FFFF | Cmdline: "aurora-kernel.elf quiet"
  Mmap Length: 120 bytes @ 0x0002D000`;
    } else if (command === 'arch') {
      output = `CPU Architecture Status:
  Current Mode: x86 32-bit Protected Mode (Ring 0)
  CPUID Supported: YES (Vendor: GenuineIntel / AuthenticAMD)
  Long Mode Support (LM bit 29 in 0x80000001:EDX): DETECTED & SUPPORTED
  Status: Ready for transition to x86_64 (PAE, PML4, GDT64)`;
    } else if (command === 'longmode') {
      output = `[Long Mode Diagnostic]
  - CPUID Function 0x80000000 max extended: 0x80000008
  - CPUID Function 0x80000001 EDX bit 29 (LM): 1 (Supported)
  - PAE capability in CPUID 0x00000001 EDX bit 6: 1 (Supported)
  - Next Steps: GDT64 setup, CR4.PAE=1, PML4 table load in CR3, IA32_EFER.LME=1, CR0.PG=1.`;
    } else if (command === 'mem') {
      const free = 1048576 - heapAllocated;
      output = `Heap Memory Manager:
  Base Address: 0x00200000 (2 MiB mark)
  Total Heap Size: 1048576 bytes (1.00 MiB)
  Used: ${heapAllocated} bytes (${(heapAllocated / 1024).toFixed(1)} KB)
  Free: ${free} bytes (${(free / 1024).toFixed(1)} KB)
  Allocations active: ${Math.floor(heapAllocated / 4096) + 4} blocks`;
    } else if (command === 'alloc') {
      const bytes = parseInt(args[0], 10);
      if (isNaN(bytes) || bytes <= 0) {
        output = 'Uso: alloc <bytes> (ej: alloc 64)';
        type = 'error';
      } else if (heapAllocated + bytes > 1048576) {
        output = 'Error: kmalloc fuera de memoria en heap de 1 MiB.';
        type = 'error';
      } else {
        const addr = (0x00200000 + heapAllocated).toString(16).toUpperCase();
        setHeapAllocated((prev) => prev + bytes);
        output = `Allocated ${bytes} bytes at heap virtual address: 0x${addr}`;
      }
    } else if (command === 'pages') {
      output = `Page Frame Allocator Pool:
  Pool Range: 0x00300000 - 0x00400000 (1 MiB total)
  Page Size: 4096 bytes (4 KB) | Total Pages: 256
  Allocated: ${allocatedPages.length} pages (${allocatedPages.length * 4} KB)
  Free Pages: ${256 - allocatedPages.length} pages (${(256 - allocatedPages.length) * 4} KB)
  Bitmap Status: [${allocatedPages.map(() => '1').join('')}${'0'.repeat(Math.max(0, 32 - allocatedPages.length))}...]`;
    } else if (command === 'pagealloc') {
      if (allocatedPages.length >= 256) {
        output = 'Error: Pool de 256 páginas agotado.';
        type = 'error';
      } else {
        const nextFrame = allocatedPages.length;
        const physAddr = (0x00300000 + nextFrame * 4096).toString(16).toUpperCase();
        setAllocatedPages((prev) => [...prev, nextFrame]);
        output = `Page allocated successfully: Frame #${nextFrame} at Physical Address 0x00${physAddr}`;
      }
    } else if (command === 'pagefree') {
      if (allocatedPages.length <= 8) {
        output = 'No hay páginas de usuario dinámicas para liberar.';
      } else {
        const freedFrame = allocatedPages[allocatedPages.length - 1];
        setAllocatedPages((prev) => prev.slice(0, -1));
        output = `Page (Frame #${freedFrame}) freed and returned to bitmap pool.`;
      }
    } else if (command === 'color') {
      const fg = parseInt(args[0], 10);
      const bg = parseInt(args[1], 10);
      if (isNaN(fg) || isNaN(bg) || !VGA_COLORS[fg] || !VGA_COLORS[bg]) {
        output = 'Uso: color <fg: 0-15> <bg: 0-7> (ej: color 10 0 para Verde/Negro, color 14 0 para Amarillo)';
        type = 'error';
      } else {
        setFgColor(VGA_COLORS[fg]);
        setBgColor(VGA_COLORS[bg]);
        output = `VGA Console color changed to FG: 0x0${fg.toString(16).toUpperCase()}, BG: 0x0${bg.toString(16).toUpperCase()}`;
      }
    } else if (command === 'calc') {
      if (args.length < 3) {
        output = 'Uso: calc <a> <op> <b> (ej: calc 2 + 3)';
        type = 'error';
      } else {
        const a = parseFloat(args[0]);
        const op = args[1];
        const b = parseFloat(args[2]);
        let res = 0;
        if (op === '+') res = a + b;
        else if (op === '-') res = a - b;
        else if (op === '*' || op === 'x') res = a * b;
        else if (op === '/') res = b !== 0 ? Math.floor(a / b) : NaN;
        else if (op === '%') res = a % b;
        else {
          output = `Operador no soportado: ${op}`;
          type = 'error';
        }
        if (!type || type !== 'error') {
          output = `Result: ${a} ${op} ${b} = ${isNaN(res) ? 'Division by Zero Error' : res}`;
        }
      }
    } else if (command === 'repeat') {
      const count = parseInt(args[0], 10);
      const text = args.slice(1).join(' ');
      if (isNaN(count) || count <= 0 || !text) {
        output = 'Uso: repeat <n> <texto> (ej: repeat 3 hola)';
        type = 'error';
      } else {
        output = Array(Math.min(count, 10)).fill(text).join('\n');
      }
    } else if (command === 'rand') {
      const r = Math.floor(Math.random() * 65535);
      output = `Random Number: ${r} (Seed: 0x${r.toString(16).toUpperCase()})`;
    } else if (command === 'sched') {
      output = `Cooperative Scheduler Tasks:\n` +
        tasks.map((t) => `  [ID ${t.id}] ${t.name.padEnd(16)} | State: ${t.state.padEnd(7)} | Priority: ${t.priority}`).join('\n') +
        `\nTotal tasks active: ${tasks.length}`;
    } else if (command === 'taskadd') {
      const name = args[0] || `worker_${tasks.length}`;
      const newId = tasks.length;
      setTasks((prev) => [...prev, { id: newId, name, state: 'READY', priority: 1 }]);
      output = `Registered task [ID ${newId}] '${name}' into cooperative scheduler list.`;
    } else if (command === 'yield') {
      output = `Task yielded CPU. Scheduler switched to task [ID 1] 'task_vga_blink'.`;
    } else if (command === 'ls') {
      output = `VFS Ramdisk Contents (/):\n` +
        Object.entries(vfsFiles)
          .map(([path, f]: [string, VfsFile]) => `  ${f.perms}   1  root  kernel   ${f.size.toString().padStart(5)}  ${path}`)
          .join('\n') +
        (mountedDevice ? `\n  drwxr-xr-x   2  root  kernel       0  /mnt/device -> ${mountedDevice}` : '\n  drwxr-xr-x   2  root  kernel       0  /mnt/');
    } else if (command === 'cat') {
      const path = args[0];
      if (!path) {
        output = 'Uso: cat <archivo> (ej: cat /README)';
        type = 'error';
      } else if (path === '/mnt/device' && mountedDevice) {
        output = `=== Dispositivo Montado: ${mountedDevice} ===\nSector 0 (MBR): Boot Signature 0xAA55 OK\nParticion 1: FAT32 | 1024 Sectores | Estado: Listo para lectura`;
      } else if (vfsFiles[path]) {
        output = vfsFiles[path].content;
      } else {
        output = `cat: ${path}: Archivo no encontrado en VFS.`;
        type = 'error';
      }
    } else if (command === 'write') {
      if (isLocked) {
        output = 'Permiso Denegado: VFS bloqueado por clave de seguridad. Usa "unlock <clave>".';
        type = 'error';
      } else if (args.length < 2) {
        output = 'Uso: write <archivo> <contenido> (ej: write /tmp/nota hola)';
        type = 'error';
      } else {
        const path = args[0];
        const content = args.slice(1).join(' ');
        setVfsFiles((prev) => ({
          ...prev,
          [path]: {
            name: path.split('/').pop() || path,
            content,
            size: content.length,
            perms: '-rw-rw-rw-',
          },
        }));
        output = `Wrote ${content.length} bytes to file '${path}'.`;
      }
    } else if (command === 'append') {
      if (isLocked) {
        output = 'Permiso Denegado: VFS bloqueado por clave de seguridad.';
        type = 'error';
      } else if (args.length < 2) {
        output = 'Uso: append <archivo> <contenido>';
        type = 'error';
      } else {
        const path = args[0];
        const added = args.slice(1).join(' ');
        if (vfsFiles[path]) {
          const newContent = vfsFiles[path].content + '\n' + added;
          setVfsFiles((prev) => ({
            ...prev,
            [path]: {
              ...prev[path],
              content: newContent,
              size: newContent.length,
            },
          }));
          output = `Appended ${added.length} bytes to '${path}'. New size: ${newContent.length} bytes.`;
        } else {
          output = `append: ${path}: Archivo no existe. Usa write primero.`;
          type = 'error';
        }
      }
    } else if (command === 'rm') {
      if (isLocked) {
        output = 'Permiso Denegado: VFS bloqueado por clave de seguridad.';
        type = 'error';
      } else if (!args[0]) {
        output = 'Uso: rm <archivo>';
        type = 'error';
      } else {
        const path = args[0];
        if (vfsFiles[path]) {
          setVfsFiles((prev) => {
            const next = { ...prev };
            delete next[path];
            return next;
          });
          output = `Removed file '${path}' from VFS.`;
        } else {
          output = `rm: ${path}: Archivo no encontrado.`;
          type = 'error';
        }
      }
    } else if (command === 'passwd') {
      const key = args[0];
      if (!key) {
        output = 'Uso: passwd <clave> (define clave y bloquea edicion)';
        type = 'error';
      } else {
        setPasswordHash(key);
        setIsLocked(true);
        output = `Security key established. VFS write operations LOCKED. Use 'unlock <key>' to edit.`;
      }
    } else if (command === 'unlock') {
      const key = args[0];
      if (!passwordHash) {
        output = 'No se ha establecido ninguna clave en el sistema. VFS ya esta desbloqueado.';
      } else if (key === passwordHash) {
        setIsLocked(false);
        output = `Security password verified: VFS is now UNLOCKED (Read/Write enabled).`;
      } else {
        output = 'Error de autenticacion: Clave incorrecta.';
        type = 'error';
      }
    } else if (command === 'lock') {
      setIsLocked(true);
      output = `VFS write lock ENGAGED. Modifications and unmounts are blocked.`;
    } else if (command === 'secure') {
      output = `VFS Security Subsystem:
  Password Protection: ${passwordHash ? 'ACTIVE' : 'INACTIVE'}
  Write Lock State: ${isLocked ? 'LOCKED (Edits forbidden)' : 'UNLOCKED (Read/Write allowed)'}
  Mounting Restriction: ${isLocked ? 'ENFORCED' : 'OPEN'}`;
    } else if (command === 'modules') {
      output = `Loaded Kernel Modules:\n` +
        loadedModules.map((m, idx) => `  [MOD ${idx}] ${m.padEnd(16)} | Size: 4096 B | State: LOADED`).join('\n');
    } else if (command === 'modload') {
      const mod = args[0] || 'net';
      if (!loadedModules.includes(`mod_${mod}`)) {
        setLoadedModules((prev) => [...prev, `mod_${mod}`]);
      }
      output = `Module '${mod}' loaded successfully. Registered symbol hooks.`;
    } else if (command === 'modunload') {
      const mod = args[0] || 'net';
      setLoadedModules((prev) => prev.filter((m) => m !== `mod_${mod}` && m !== mod));
      output = `Module '${mod}' unloaded. Cleaned up symbol table.`;
    } else if (command === 'syscalls') {
      output = `Syscall Dispatch Table (Simulated Ring 3 -> Ring 0):
  [0x01] sys_exit       | params: 1 (status)
  [0x02] sys_read       | params: 3 (fd, buf, count)
  [0x03] sys_write      | params: 3 (fd, buf, count)
  [0x04] sys_open       | params: 2 (path, flags)
  [0x05] sys_close      | params: 1 (fd)
  [0x06] sys_yield      | params: 0
  [0x07] sys_getpid     | params: 0
  [0x08] sys_kmalloc    | params: 1 (bytes)
  [0x09] sys_uptime     | params: 0`;
    } else if (command === 'syscall') {
      const num = args[0] || '3';
      output = `Dispatching Syscall 0x0${num} with args (${args.slice(1).join(', ') || '1, 2, 3'}) -> Return: 0 (SUCCESS)`;
    } else if (command === 'user') {
      if (args[0] === 'on') {
        setUserModeSim(true);
        output = `Simulated User Mode (Ring 3 sandbox): ENABLED. Direct port I/O restricted.`;
      } else if (args[0] === 'off') {
        setUserModeSim(false);
        output = `Simulated User Mode: DISABLED. Returned to Kernel Ring 0.`;
      } else {
        output = `User Mode Status: ${userModeSim ? 'ENABLED (Ring 3 sandbox)' : 'DISABLED (Ring 0 Kernel)'}. Uso: user on | user off`;
      }
    } else if (command === 'drivers') {
      output = `Registered Hardware Drivers:
  - DRV_VGA_TEXT    : Base 0xB8000 | Status: ACTIVE (80x25)
  - DRV_PS2_KBD     : IRQ 1 (Port 0x60/0x64) | Status: ACTIVE
  - DRV_PIT_TIMER   : IRQ 0 (100 Hz, Channel 0) | Status: ACTIVE
  - DRV_AHCI_SATA   : PCI Class 0x0106 | Status: EXPERIMENTAL
  - DRV_VIRTIO_BLK  : PCI Dev 0x1AF4:0x1001 | Status: PROBED
  - DRV_VIRTIO_NET  : PCI Dev 0x1AF4:0x1000 | Status: PROBED
  - DRV_INTEL_E1000 : PCI Dev 0x8086:0x100E | Status: PROBED
  - DRV_NET_LOOPBACK: Virtual 127.0.0.1 | Status: ACTIVE`;
    } else if (command === 'probe') {
      output = `Probing Hardware Buses...
  [OK] VGA Text mode controller confirmed at 0x3D4/0x3D5
  [OK] PS/2 Controller Self-Test passed (0x55)
  [OK] PIT Channel 0 configured to 100 Hz (Divisor: 11931)
  [PCI] Discovered 6 devices on Bus 0.`;
    } else if (command === 'pci') {
      output = `PCI Bus Enumeration:
  00:00.0 Host bridge: Intel Corporation 440FX - 82441FX PMC (rev 02)
  00:01.0 ISA bridge: Intel Corporation 82371SB PIIX3 ISA [Natoma/Triton II]
  00:01.1 IDE interface: Intel Corporation 82371SB PIIX3 IDE [Natoma/Triton II]
  00:02.0 VGA compatible controller: Device 1234:1111 (Bochs / QEMU VGA)
  00:03.0 Ethernet controller: Intel Corporation 82540EM Gigabit Ethernet (rev 03)
  00:04.0 USB controller: Red Hat, Inc. QEMU XHCI Host Controller`;
    } else if (command === 'devices') {
      output = `Kernel Device Tree:
  /dev/vga0       (Character Device, 80x25 text console)
  /dev/ps2kbd     (Input Device, Scan Code Set 1)
  /dev/pit0       (Timer Device, 100 Hz interrupt)
  /dev/pci0       (Bus Controller, 32-bit config ports)
  /dev/usb0       (XHCI Host Controller @ PCI 00:04.0)
  /dev/sda        (AHCI SATA Virtual Block Drive)`;
    } else if (command === 'usb') {
      output = `USB Subsystem (XHCI Host Controller):
  Base MMIO: 0xFEB90000 | PCI: 00:04.0
  Protocol: USB 3.0 (xHCI 1.0 Spec)
  Ports detected: 4
  Port 1: Connected (USB Mass Storage Flash Drive, Vendor: 0x090C, Dev: 0x1000)
  Port 2..4: No device`;
    } else if (command === 'mount') {
      const idx = args[0] || '0';
      setMountedDevice(`USB_Mass_Storage_Device_${idx}`);
      output = `Device [${idx}] mounted at '/mnt/device'. (VFS facade: ready for inspection).`;
    } else if (command === 'net') {
      output = `Network Stack Status:
  Loopback: 127.0.0.1 (UP)
  Interface eth0 (e1000): MAC 52:54:00:12:34:56 | IP: 10.0.2.15 (DHCP Ready)
  Packets RX: 0 | Packets TX: 0 | Errors: 0`;
    } else if (command === 'storage') {
      output = `Storage Controller Status:
  [AHCI] Ports: 2 | Drive 0: QEMU HARDDISK (32 GB) | S-ATA Gen3
  [Ramdisk] Size: 512 KB in kernel memory | File Count: ${Object.keys(vfsFiles).length}`;
    } else if (command === 'catalog') {
      output = `Virtual Command Catalog Distribution (cmd0000 - cmd2047):
  [cmd0000 - cmd0255] : Procesos, Scheduler & IPC Subsystem
  [cmd0256 - cmd0511] : VFS, Filesystems (FAT/ext2) & Storage
  [cmd0512 - cmd0767] : Protocolos de Red (Ethernet, IPv4, UDP, ICMP)
  [cmd0768 - cmd1023] : Controladores de Hardware & Bus PCI/USB
  [cmd1024 - cmd1535] : Seguridad, Criptografía & Multi-Usuario
  [cmd1536 - cmd2047] : Diagnóstico, Telemetría de CPU & Testing`;
    } else if (command.startsWith('ext')) {
      const numStr = command.replace('ext', '');
      const num = parseInt(numStr, 10);
      if (!isNaN(num) && num >= 0 && num <= 149) {
        output = `[Extension Hook ext${numStr.padStart(3, '0')}] Dispatched module handler slot #${num}. Return: 0 (OK)`;
      } else {
        output = `Comando extendido inválido. Rango soportado: ext000 a ext149.`;
        type = 'error';
      }
    } else if (command.startsWith('cmd')) {
      const numStr = command.replace('cmd', '');
      const num = parseInt(numStr, 10);
      if (!isNaN(num) && num >= 0 && num <= 2047) {
        let domain = 'Procesos & Scheduler';
        if (num >= 256 && num < 512) domain = 'VFS & Storage Filesystem';
        else if (num >= 512 && num < 768) domain = 'Red & Protocolos';
        else if (num >= 768 && num < 1024) domain = 'Hardware & Bus PCI/USB';
        else if (num >= 1024 && num < 1536) domain = 'Seguridad & Permisos';
        else if (num >= 1536) domain = 'Diagnostico & Telemetria';

        output = `[Virtual Catalog cmd${numStr.padStart(4, '0')}] Category: ${domain} | Dispatched slot #${num}. Module stub ready for registration.`;
      } else {
        output = `Comando virtual fuera de rango. Rango válido: cmd0000 a cmd2047.`;
        type = 'error';
      }
    } else if (command === 'halt') {
      output = `System Halted. CPU entered low-power idle state (hlt loop).`;
    } else if (command === 'reboot') {
      output = `Rebooting AuroraOS in 1 second...`;
      setTimeout(() => {
        setHistory([
          { id: '1', type: 'system', text: '=== AURORA OS REBOOTED ===' },
          { id: '2', type: 'output', text: 'Kernel re-initialized. Ready.' },
        ]);
      }, 1000);
    } else {
      output = `Comando desconocido: "${command}". Escribe "help" para ver los comandos reales.`;
      type = 'error';
    }

    newHistory.push({
      id: (Date.now() + 1).toString(),
      type,
      text: output,
    });

    setHistory(newHistory);
    onCommandExecuted?.(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIdx = historyIndex + 1;
        if (nextIdx < commandHistory.length) {
          setHistoryIndex(nextIdx);
          setInputVal(commandHistory[nextIdx]);
        } else {
          setHistoryIndex(-1);
          setInputVal('');
        }
      }
    }
  };

  const quickCommands = [
    'help',
    'about',
    'arch',
    'mem',
    'pages',
    'pagealloc',
    'sched',
    'ls',
    'cat /README',
    'pci',
    'usb',
    'mount 0',
    'passwd 1234',
    'unlock 1234',
    'calc 2 + 3',
    'ext042',
    'cmd1024',
  ];

  return (
    <div className="w-full rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl flex flex-col font-mono text-sm">
      {/* Top Titlebar with Sleek styling */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-zinc-900/80 border-b border-zinc-800 select-none">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs font-medium text-zinc-200 flex items-center gap-2 ml-2">
            <div className="w-1 h-3 bg-cyan-400"></div>
            AuroraOS VGA 80x25 Shell Simulator
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold uppercase tracking-wider">
            i386 Ring 0
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCrtEffect(!crtEffect)}
            className={`text-[11px] px-2.5 py-1 rounded-md transition-colors border ${
              crtEffect
                ? 'bg-zinc-800 text-cyan-400 border-zinc-700'
                : 'bg-zinc-900 text-zinc-500 border-zinc-800'
            }`}
            title="Efecto de líneas de escaneo CRT"
          >
            Scanlines: {crtEffect ? 'ON' : 'OFF'}
          </button>
          <button
            onClick={() => {
              setHistory([
                {
                  id: Date.now().toString(),
                  type: 'system',
                  text: '=== Pantalla reiniciada ===',
                },
              ]);
            }}
            className="text-[11px] px-2.5 py-1 rounded-md bg-zinc-900 text-zinc-300 hover:bg-zinc-800 transition-colors border border-zinc-800 flex items-center gap-1"
            title="Limpiar pantalla"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Quick Launch Command Bar */}
      <div className="px-3 py-2 bg-zinc-950/60 border-b border-zinc-800/80 flex items-center gap-1.5 overflow-x-auto text-xs scrollbar-none">
        <span className="text-zinc-500 flex items-center gap-1 text-[11px] font-semibold whitespace-nowrap pl-1 pr-2">
          <Sparkles className="w-3 h-3 text-cyan-400" /> Probar:
        </span>
        {quickCommands.map((cmd) => (
          <button
            key={cmd}
            onClick={() => executeCommand(cmd)}
            className="px-2 py-0.5 rounded-md bg-zinc-800/30 hover:bg-zinc-800 hover:text-white text-zinc-300 border border-zinc-800 text-[11px] whitespace-nowrap transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Screen Body (Authentic VGA feel) */}
      <div
        className="relative p-4 sm:p-5 h-80 sm:h-96 overflow-y-auto font-mono text-xs sm:text-sm leading-relaxed transition-colors select-text bg-[#09090b]"
        style={{
          color: fgColor,
          textShadow: '0 0 4px rgba(85,255,85,0.4)',
        }}
        onClick={() => inputRef.current?.focus()}
      >
        {/* CRT Scanline Overlay */}
        {crtEffect && (
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-35 z-20" />
        )}

        {/* History Stream */}
        <div className="relative z-10 space-y-1">
          {history.map((line) => (
            <div
              key={line.id}
              className={`whitespace-pre-wrap ${
                line.type === 'input'
                  ? 'font-bold text-cyan-400'
                  : line.type === 'error'
                  ? 'text-red-400 font-semibold'
                  : line.type === 'system'
                  ? 'text-zinc-500 font-semibold border-b border-zinc-800/60 pb-0.5'
                  : ''
              }`}
            >
              {line.text}
            </div>
          ))}

          {/* Active Input Line */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-cyan-400 font-bold select-none whitespace-nowrap">aurora&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none border-none text-inherit font-mono caret-cyan-400 text-xs sm:text-sm p-0 m-0"
              autoFocus
              spellCheck={false}
              autoComplete="off"
            />
          </div>
          <div ref={terminalEndRef} />
        </div>
      </div>

      {/* Status Bar Footer */}
      <div className="px-4 py-2.5 bg-black/60 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-[11px] text-zinc-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            CPU: <strong className="text-zinc-300 font-mono">i386 Ring 0</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <HardDrive className="w-3.5 h-3.5 text-indigo-400" />
            Heap: <strong className="text-zinc-300 font-mono">{Math.round(heapAllocated / 1024)} KB / 1024 KB</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            VFS Lock: <strong className={isLocked ? 'text-amber-400' : 'text-emerald-400'}>{isLocked ? 'LOCKED' : 'UNLOCKED'}</strong>
          </span>
        </div>
        <span className="text-zinc-500 font-mono text-[10px]">
          Usa <kbd className="px-1 py-0.5 bg-zinc-800 text-zinc-300 rounded text-[10px]">↑</kbd> <kbd className="px-1 py-0.5 bg-zinc-800 text-zinc-300 rounded text-[10px]">↓</kbd> para historial
        </span>
      </div>
    </div>
  );
};
