import { OsCommand, RoadmapItem, SourceFileNode, HardwareDriverInfo, MemorySegment } from '../types/osDocs';

export const AURORA_REAL_COMMANDS: OsCommand[] = [
  {
    name: 'help',
    syntax: 'help [pagina]',
    description: 'Lista los comandos disponibles de la shell real de AuroraOS.',
    category: 'kernel',
    parameters: 'pagina (opcional, ej: help 1 para ayuda extendida)',
    exampleOutput: `=== AuroraOS Shell Help (Real Commands) ===
help, help 1, clear, about, echo, uptime, mem, boot, alloc, color,
calc, repeat, rand, catalog, arch, longmode, pages, pagealloc, pagefree,
sched, taskadd, yield, ls, cat, write, append, rm, modules, modload,
modunload, syscalls, syscall, user, drivers, probe, net, storage, pci,
devices, usb, mount, passwd, unlock, lock, secure, halt, reboot`,
    details: 'Muestra la tabla de comandos implementados nativamente en kernel/shell.c.',
    isReal: true,
  },
  {
    name: 'about',
    syntax: 'about',
    description: 'Muestra información detallada sobre el kernel AuroraOS, versión y arquitectura.',
    category: 'kernel',
    exampleOutput: `AuroraOS Independent Kernel v0.4.2-freestanding
Arch: i386 Protected Mode (32-bit ELF) -> x86_64 Ready
Bootloader: GNU GRUB Multiboot Specification
VGA: 80x25 Text Mode | Heap: 1 MiB | Pages: 256 Pool
Design: Freestanding C & ASM (No Linux dependency)`,
    isReal: true,
  },
  {
    name: 'uptime',
    syntax: 'uptime',
    description: 'Muestra los ticks acumulados del PIT y el tiempo en segundos desde el arranque.',
    category: 'kernel',
    exampleOutput: `Uptime: 14220 ticks (142.20 seconds at PIT 100 Hz)`,
    isReal: true,
  },
  {
    name: 'clear',
    syntax: 'clear',
    description: 'Limpia la pantalla de la consola VGA 80x25 y restablece el cursor a (0,0).',
    category: 'kernel',
    exampleOutput: `[Pantalla VGA 80x25 limpiada]`,
    isReal: true,
  },
  {
    name: 'echo',
    syntax: 'echo <texto>',
    description: 'Imprime el texto proporcionado en la salida estándar de la consola VGA.',
    category: 'kernel',
    parameters: 'texto: Cadena de caracteres a imprimir',
    exampleOutput: `Hola Mundo desde AuroraOS!`,
    isReal: true,
  },
  {
    name: 'boot',
    syntax: 'boot',
    description: 'Muestra los datos y flags entregados por GRUB mediante la estructura Multiboot.',
    category: 'kernel',
    exampleOutput: `Multiboot Info:
  Flags: 0x00000247
  Mem Lower: 640 KB | Mem Upper: 130048 KB (~128 MB)
  Boot Device: 0x8001FFFF
  Cmdline: "aurora-kernel.elf quiet"
  Mmap Length: 120 bytes @ 0x0002D000`,
    isReal: true,
  },
  {
    name: 'arch',
    syntax: 'arch',
    description: 'Informa el modo actual de la CPU (i386 Protected Mode) y compatibilidad con 64-bit.',
    category: 'kernel',
    exampleOutput: `CPU Architecture Status:
  Current Mode: x86 32-bit Protected Mode (Ring 0)
  CPUID Supported: YES (Vendor: GenuineIntel/AuthenticAMD)
  Long Mode Support (LM bit 29 in 0x80000001:EDX): DETECTED & SUPPORTED
  Status: Ready for transition to x86_64 (PAE, PML4, GDT64)`,
    isReal: true,
  },
  {
    name: 'longmode',
    syntax: 'longmode',
    description: 'Ejecuta diagnóstico exhaustivo de la capacidad x86_64 Long Mode en la CPU actual.',
    category: 'kernel',
    exampleOutput: `[Long Mode Diagnostic]
  - CPUID Function 0x80000000 max extended: 0x80000008
  - CPUID Function 0x80000001 EDX bit 29 (LM): 1 (Supported)
  - PAE capability in CPUID 0x00000001 EDX bit 6: 1 (Supported)
  - Next Steps: GDT64 setup, CR4.PAE=1, PML4 table load in CR3, IA32_EFER.LME=1, CR0.PG=1.`,
    isReal: true,
  },
  {
    name: 'mem',
    syntax: 'mem',
    description: 'Muestra el estado actual y consumo del heap dinámico interno de 1 MiB.',
    category: 'memory',
    exampleOutput: `Heap Memory Manager:
  Base Address: 0x00200000 (2 MiB mark)
  Total Heap Size: 1048576 bytes (1.00 MiB)
  Used: 68416 bytes (66.8 KB)
  Free: 980160 bytes (957.2 KB)
  Allocations active: 14 blocks`,
    isReal: true,
  },
  {
    name: 'alloc',
    syntax: 'alloc <bytes>',
    description: 'Reserva un bloque contiguo de memoria en el heap mediante kmalloc.',
    category: 'memory',
    parameters: 'bytes: Número de bytes a reservar (ej: alloc 64)',
    exampleOutput: `Allocated 64 bytes at heap virtual address: 0x002041C0`,
    isReal: true,
  },
  {
    name: 'pages',
    syntax: 'pages',
    description: 'Muestra el estado del pool estático del allocator de páginas (256 x 4096 bytes).',
    category: 'memory',
    exampleOutput: `Page Frame Allocator Pool:
  Pool Range: 0x00300000 - 0x00400000 (1 MiB total)
  Page Size: 4096 bytes (4 KB)
  Total Pages: 256
  Allocated: 18 pages (72 KB)
  Free Pages: 238 pages (952 KB)
  Bitmap Status: [111111111111111111000000000000000...]`,
    isReal: true,
  },
  {
    name: 'pagealloc',
    syntax: 'pagealloc',
    description: 'Reserva una página física de 4 KB del pool de páginas de AuroraOS.',
    category: 'memory',
    exampleOutput: `Page allocated successfully: Frame #19 at Physical Address 0x00313000`,
    isReal: true,
  },
  {
    name: 'pagefree',
    syntax: 'pagefree <0xADDR>',
    description: 'Libera una página física previamente reservada en el pool.',
    category: 'memory',
    parameters: '0xADDR: Dirección física de la página alineada a 4KB',
    exampleOutput: `Page at 0x00313000 (Frame #19) freed and returned to bitmap pool.`,
    isReal: true,
  },
  {
    name: 'color',
    syntax: 'color <fg> <bg>',
    description: 'Cambia los atributos de color de texto (primer plano) y fondo en la consola VGA.',
    category: 'hardware',
    parameters: 'fg (0-15), bg (0-7). Ej: color 10 0 (Verde brillante sobre negro)',
    exampleOutput: `VGA Console color changed to FG: 0x0A (Light Green), BG: 0x00 (Black)`,
    isReal: true,
  },
  {
    name: 'calc',
    syntax: 'calc <a> <op> <b>',
    description: 'Calculadora aritmética interna básica para números enteros.',
    category: 'kernel',
    parameters: 'a: número, op: +, -, *, /, b: número (ej: calc 2 + 3)',
    exampleOutput: `Result: 2 + 3 = 5`,
    isReal: true,
  },
  {
    name: 'repeat',
    syntax: 'repeat <n> <texto>',
    description: 'Repite e imprime una cadena de texto n veces en la consola.',
    category: 'kernel',
    parameters: 'n: repeticiones, texto: mensaje a repetir',
    exampleOutput: `hola
hola
hola`,
    isReal: true,
  },
  {
    name: 'rand',
    syntax: 'rand',
    description: 'Genera un número entero pseudoaleatorio usando el timer PIT y LCG.',
    category: 'kernel',
    exampleOutput: `Random Number: 48921 (Seed: 0x1A4F)`,
    isReal: true,
  },
  {
    name: 'sched',
    syntax: 'sched',
    description: 'Lista todas las tareas registradas en el scheduler cooperativo del kernel.',
    category: 'tasks',
    exampleOutput: `Cooperative Scheduler Tasks:
  [ID 0] task_idle       | State: READY   | Ticks: 8420 | Priority: 0
  [ID 1] task_vga_blink  | State: READY   | Ticks: 2800 | Priority: 1
  [ID 2] task_heartbeat  | State: SLEEP   | Ticks: 1400 | Priority: 1
Total tasks active: 3`,
    isReal: true,
  },
  {
    name: 'taskadd',
    syntax: 'taskadd <nombre>',
    description: 'Registra una nueva tarea cooperativa en la cola de ejecución del scheduler.',
    category: 'tasks',
    parameters: 'nombre: Identificador de la tarea',
    exampleOutput: `Registered task [ID 3] 'worker_job' into cooperative scheduler list.`,
    isReal: true,
  },
  {
    name: 'yield',
    syntax: 'yield',
    description: 'Cede voluntariamente el tiempo de CPU a la siguiente tarea lista en el scheduler.',
    category: 'tasks',
    exampleOutput: `Task yielded CPU. Scheduler switched to task_vga_blink.`,
    isReal: true,
  },
  {
    name: 'ls',
    syntax: 'ls',
    description: 'Lista los archivos y directorios contenidos en el Virtual File System (VFS/Ramdisk).',
    category: 'vfs',
    exampleOutput: `VFS Ramdisk Contents (/):
  -rw-r--r--   1  root  kernel     420  README
  -rwxr-xr-x   1  root  kernel    1024  init.sh
  drwxr-xr-x   2  root  kernel       0  mnt/
  -rw-rw-rw-   1  root  kernel      64  tmp
  -r--r--r--   1  root  kernel     128  motd`,
    isReal: true,
  },
  {
    name: 'cat',
    syntax: 'cat <archivo>',
    description: 'Lee y muestra el contenido de un archivo en el VFS.',
    category: 'vfs',
    parameters: 'archivo: Ruta absoluta o relativa (ej: cat /README)',
    exampleOutput: `================ AURORA OS ================
Bienvenido al kernel independiente AuroraOS.
Desarrollado en C freestanding y x86 ASM.
Escribe 'help' para ver los comandos disponibles.`,
    isReal: true,
  },
  {
    name: 'write',
    syntax: 'write <archivo> <contenido>',
    description: 'Crea o sobrescribe un archivo en el VFS ramdisk.',
    category: 'vfs',
    parameters: 'archivo: Ruta del archivo, contenido: Texto a guardar',
    exampleOutput: `Wrote 24 bytes to file '/tmp/nota'.`,
    isReal: true,
  },
  {
    name: 'append',
    syntax: 'append <archivo> <contenido>',
    description: 'Agrega contenido al final de un archivo existente en el VFS.',
    category: 'vfs',
    parameters: 'archivo: Ruta del archivo, contenido: Texto adicional',
    exampleOutput: `Appended 12 bytes to '/tmp/nota'. New size: 36 bytes.`,
    isReal: true,
  },
  {
    name: 'rm',
    syntax: 'rm <archivo>',
    description: 'Elimina un archivo del VFS ramdisk.',
    category: 'vfs',
    parameters: 'archivo: Ruta del archivo a eliminar (ej: rm /tmp/nota)',
    exampleOutput: `Removed file '/tmp/nota' from VFS.`,
    isReal: true,
  },
  {
    name: 'passwd',
    syntax: 'passwd <clave>',
    description: 'Establece una clave de seguridad y bloquea las operaciones de escritura en el ramdisk.',
    category: 'security',
    parameters: 'clave: Contraseña para proteger el sistema de archivos',
    exampleOutput: `Security key established. VFS write operations LOCKED. Use 'unlock <key>' to edit.`,
    isReal: true,
  },
  {
    name: 'unlock',
    syntax: 'unlock <clave>',
    description: 'Desbloquea el acceso de escritura, borrado y montaje si la clave coincide.',
    category: 'security',
    parameters: 'clave: Contraseña establecida',
    exampleOutput: `Security password verified: VFS is now UNLOCKED (Read/Write enabled).`,
    isReal: true,
  },
  {
    name: 'lock',
    syntax: 'lock',
    description: 'Bloquea manualmente los permisos de escritura del VFS ramdisk.',
    category: 'security',
    exampleOutput: `VFS write lock ENGAGED. Modifications and unmounts are blocked.`,
    isReal: true,
  },
  {
    name: 'secure',
    syntax: 'secure',
    description: 'Muestra el estado actual de seguridad y protección contra escritura del kernel.',
    category: 'security',
    exampleOutput: `VFS Security Subsystem:
  Password Protection: ACTIVE (Hash: 0x9B8A7F10)
  Write Lock State: LOCKED (Edits forbidden)
  Mounting Restriction: ENFORCED`,
    isReal: true,
  },
  {
    name: 'modules',
    syntax: 'modules',
    description: 'Lista los módulos dinámicos cargados en el kernel.',
    category: 'kernel',
    exampleOutput: `Loaded Kernel Modules:
  [MOD 0] mod_vfs_fat     | Size: 4096 B | State: LOADED | Author: AuroraTeam
  [MOD 1] mod_net_stack   | Size: 8192 B | State: LOADED | Author: AuroraTeam
  [MOD 2] mod_virtio_blk  | Size: 4096 B | State: READY  | Author: AuroraTeam`,
    isReal: true,
  },
  {
    name: 'modload',
    syntax: 'modload <nombre>',
    description: 'Carga e inicializa un módulo en el espacio de ejecución del kernel.',
    category: 'kernel',
    parameters: 'nombre: Identificador del módulo (ej: modload net)',
    exampleOutput: `Module 'net' loaded successfully. Registered 8 new system hooks.`,
    isReal: true,
  },
  {
    name: 'modunload',
    syntax: 'modunload <nombre>',
    description: 'Descarga y libera la memoria de un módulo del kernel.',
    category: 'kernel',
    parameters: 'nombre: Identificador del módulo',
    exampleOutput: `Module 'net' unloaded. Cleaned up symbol table and hooks.`,
    isReal: true,
  },
  {
    name: 'syscalls',
    syntax: 'syscalls',
    description: 'Lista la tabla de llamadas al sistema (syscalls) experimentales registradas.',
    category: 'tasks',
    exampleOutput: `Syscall Dispatch Table (Simulated Ring 3 -> Ring 0):
  [0x01] sys_exit       | params: 1 (status)
  [0x02] sys_read       | params: 3 (fd, buf, count)
  [0x03] sys_write      | params: 3 (fd, buf, count)
  [0x04] sys_open       | params: 2 (path, flags)
  [0x05] sys_close      | params: 1 (fd)
  [0x06] sys_yield      | params: 0
  [0x07] sys_getpid     | params: 0
  [0x08] sys_kmalloc    | params: 1 (bytes)
  [0x09] sys_uptime     | params: 0`,
    isReal: true,
  },
  {
    name: 'syscall',
    syntax: 'syscall <num> <arg1> <arg2> <arg3>',
    description: 'Invoca manualmente una syscall en la tabla para depuración.',
    category: 'tasks',
    parameters: 'num: ID de syscall, arg1..3: Argumentos numéricos (ej: syscall 3 1 2 3)',
    exampleOutput: `Dispatching Syscall 0x03 (sys_write) with args (1, 2, 3) -> Return: 0 (SUCCESS)`,
    isReal: true,
  },
  {
    name: 'user',
    syntax: 'user <on|off>',
    description: 'Activa o desactiva el modo de usuario simulado para pruebas de privilegios ring 3.',
    category: 'tasks',
    parameters: 'on: activa sandbox de privilegios simulados, off: vuelve a Ring 0',
    exampleOutput: `Simulated User Mode (Ring 3 sandbox): ENABLED. Direct port I/O and CLI halts restricted.`,
    isReal: true,
  },
  {
    name: 'drivers',
    syntax: 'drivers',
    description: 'Lista la tabla de controladores de hardware (VGA, PS/2, PIT, AHCI, virtio, e1000, loopback).',
    category: 'hardware',
    exampleOutput: `Registered Hardware Drivers:
  - DRV_VGA_TEXT    : Base 0xB8000 | Status: ACTIVE (80x25)
  - DRV_PS2_KBD     : IRQ 1 (Port 0x60/0x64) | Status: ACTIVE
  - DRV_PIT_TIMER   : IRQ 0 (100 Hz, Channel 0) | Status: ACTIVE
  - DRV_AHCI_SATA   : PCI Class 0x0106 | Status: EXPERIMENTAL
  - DRV_VIRTIO_BLK  : PCI Dev 0x1AF4:0x1001 | Status: PROBED
  - DRV_VIRTIO_NET  : PCI Dev 0x1AF4:0x1000 | Status: PROBED
  - DRV_INTEL_E1000 : PCI Dev 0x8086:0x100E | Status: PROBED
  - DRV_NET_LOOPBACK: Virtual 127.0.0.1 | Status: ACTIVE`,
    isReal: true,
  },
  {
    name: 'probe',
    syntax: 'probe',
    description: 'Sondea activamente los buses de hardware para inicializar drivers detectados.',
    category: 'hardware',
    exampleOutput: `Probing Hardware Buses...
  [OK] VGA Text mode controller confirmed at 0x3D4/0x3D5
  [OK] PS/2 Controller Self-Test passed (0x55)
  [OK] PIT Channel 0 configured to 100 Hz (Divisor: 11931)
  [PCI] Discovered 6 devices on Bus 0.`,
    isReal: true,
  },
  {
    name: 'pci',
    syntax: 'pci',
    description: 'Explora y lista todos los dispositivos encontrados en el espacio de configuración PCI.',
    category: 'hardware',
    exampleOutput: `PCI Bus Enumeration:
  00:00.0 Host bridge: Intel Corporation 440FX - 82441FX PMC (rev 02)
  00:01.0 ISA bridge: Intel Corporation 82371SB PIIX3 ISA [Natoma/Triton II]
  00:01.1 IDE interface: Intel Corporation 82371SB PIIX3 IDE [Natoma/Triton II]
  00:02.0 VGA compatible controller: Device 1234:1111 (Bochs / QEMU VGA)
  00:03.0 Ethernet controller: Intel Corporation 82540EM Gigabit Ethernet (rev 03)
  00:04.0 USB controller: Red Hat, Inc. QEMU XHCI Host Controller`,
    isReal: true,
  },
  {
    name: 'devices',
    syntax: 'devices',
    description: 'Lista los dispositivos reconocidos y registrados en el árbol del kernel.',
    category: 'hardware',
    exampleOutput: `Kernel Device Tree:
  /dev/vga0       (Character Device, 80x25 text console)
  /dev/ps2kbd     (Input Device, Scan Code Set 1)
  /dev/pit0       (Timer Device, 100 Hz interrupt)
  /dev/pci0       (Bus Controller, 32-bit config ports)
  /dev/usb0       (XHCI Host Controller @ PCI 00:04.0)
  /dev/sda        (AHCI SATA Virtual Block Drive)`,
    isReal: true,
  },
  {
    name: 'usb',
    syntax: 'usb',
    description: 'Muestra las controladoras USB detectadas (ej: QEMU XHCI) y puertos asociados.',
    category: 'hardware',
    exampleOutput: `USB Subsystem (XHCI Host Controller):
  Base MMIO: 0xFEB90000 | PCI: 00:04.0
  Protocol: USB 3.0 (xHCI 1.0 Spec)
  Ports detected: 4
  Port 1: Connected (USB Mass Storage Flash Drive, Vendor: 0x090C, Dev: 0x1000)
  Port 2..4: No device`,
    isReal: true,
  },
  {
    name: 'mount',
    syntax: 'mount <indice>',
    description: 'Monta un dispositivo detectado en el punto de montaje VFS /mnt/device.',
    category: 'vfs',
    parameters: 'indice: ID del dispositivo (ej: mount 0 para primer dispositivo USB/disco)',
    exampleOutput: `Device [0] mounted at '/mnt/device'. (VFS facade: ready for file inspection).`,
    isReal: true,
  },
  {
    name: 'net',
    syntax: 'net',
    description: 'Muestra el estado de la pila de red y adaptadores detectados.',
    category: 'hardware',
    exampleOutput: `Network Stack Status:
  Loopback: 127.0.0.1 (UP)
  Interface eth0 (e1000): MAC 52:54:00:12:34:56 | IP: 10.0.2.15 (DHCP Ready)
  Packets RX: 0 | Packets TX: 0 | Errors: 0`,
    isReal: true,
  },
  {
    name: 'storage',
    syntax: 'storage',
    description: 'Muestra el estado de los controladores y unidades de almacenamiento.',
    category: 'hardware',
    exampleOutput: `Storage Controller Status:
  [AHCI] Ports: 2 | Drive 0: QEMU HARDDISK (32 GB) | S-ATA Gen3
  [Ramdisk] Size: 512 KB in kernel memory | File Count: 5`,
    isReal: true,
  },
  {
    name: 'catalog',
    syntax: 'catalog',
    description: 'Muestra los rangos y categorías de los 2048 comandos virtuales escalables.',
    category: 'extension',
    exampleOutput: `Virtual Command Catalog Distribution (cmd0000 - cmd2047):
  [cmd0000 - cmd0255] : Procesos, Scheduler & IPC Subsystem
  [cmd0256 - cmd0511] : VFS, Filesystems (FAT/ext2) & Storage
  [cmd0512 - cmd0767] : Protocolos de Red (Ethernet, IPv4, UDP, ICMP)
  [cmd0768 - cmd1023] : Controladores de Hardware & Bus PCI/USB
  [cmd1024 - cmd1535] : Seguridad, Criptografía & Multi-Usuario
  [cmd1536 - cmd2047] : Diagnóstico, Telemetría de CPU & Testing`,
    isReal: true,
  },
  {
    name: 'halt',
    syntax: 'halt',
    description: 'Detiene la CPU mediante la instrucción HLT en un ciclo protegido.',
    category: 'kernel',
    exampleOutput: `System Halted. CPU entered low-power idle state.`,
    isReal: true,
  },
  {
    name: 'reboot',
    syntax: 'reboot',
    description: 'Reinicia la máquina emulada enviando 0xFE al controlador de teclado PS/2 (puerto 0x64).',
    category: 'kernel',
    exampleOutput: `Sending reset pulse to 8042 Keyboard Controller... Rebooting system!`,
    isReal: true,
  },
];

export const AURORA_ROADMAP: RoadmapItem[] = [
  {
    id: 1,
    title: 'Completar x86_64 Long Mode real',
    description: 'Crear GDT64, activar PAE en CR4, construir tablas PML4/PDPT/PD con identity map, setear EFER.LME, activar CR0.PG y realizar salto lejano a código de 64 bits.',
    complexity: 'Muy Alta',
    category: 'CPU/Arch',
    status: 'en_progreso',
    technicalDetails: [
      'Configurar GDT64 con descriptores de segmento de código y datos de 64 bits (L-bit=1, D-bit=0).',
      'Habilitar bit 5 (PAE) en el registro CR4.',
      'Construir estructura de paginación de 4 niveles: PML4 -> PDPT -> Page Directory -> Page Table (Identity Map de los primeros 16 MiB).',
      'Escribir en el MSR IA32_EFER (0xC0000080) activando el bit 8 (LME: Long Mode Enable).',
      'Activar bit 31 (PG) en CR0 para ingresar en Compatibility/Long Mode.',
      'Realizar far jump (ljmp) a un segmento de 64 bits y cargar registros de 64 bits (RAX, RBX, etc.).',
    ],
    keyFiles: ['boot/boot.s', 'kernel/arch.c', 'linker.ld'],
  },
  {
    id: 2,
    title: 'Frame Allocator basado en mapa Multiboot',
    description: 'Reemplazar el page allocator estático (256 páginas fijas) por un frame allocator físico dinámico que consuma la memoria reportada por GRUB en mmap.',
    complexity: 'Alta',
    category: 'Memoria',
    status: 'en_progreso',
    technicalDetails: [
      'Parsear `multiboot_info->mmap_addr` y `mmap_length` para extraer regiones tipo MULTIBOOT_MEMORY_AVAILABLE (tipo 1).',
      'Implementar bitmap o buddy allocator indexando todos los frames de 4096 bytes disponibles en RAM física (ej: 128 MB / 4KB = 32,768 frames).',
      'Proteger la zona baja (0x0 a 0x100000) y el espacio reservado del kernel ELF para evitar sobrescrituras.',
    ],
    keyFiles: ['kernel/memory.c', 'include/multiboot.h'],
  },
  {
    id: 3,
    title: 'Paginación real con map_page / unmap_page y Page Fault',
    description: 'Implementar funciones para mapear y desmapear direcciones virtuales a físicas con flags RW, User, Present y handler de Page Fault (INT 14).',
    complexity: 'Alta',
    category: 'Memoria',
    status: 'pendiente',
    technicalDetails: [
      'Crear handler para ISR 14 (Page Fault) leyendo el registro CR2 para obtener la dirección que generó la falta.',
      'Decodificar el código de error de la excepción (Present bit, Write violation, User mode, Reserved bit, Instruction fetch).',
      'Implementar `map_page(uint32_t virt, uint32_t phys, uint32_t flags)` que cree tablas si no existen dinámicamente.',
      'Implementar `unmap_page(uint32_t virt)` e invalidar la TLB con `invlpg`.',
    ],
    keyFiles: ['kernel/memory.c', 'kernel/idt.c', 'include/paging.h'],
  },
  {
    id: 4,
    title: 'Scheduler con Context Switch de Registros y Stacks',
    description: 'Convertir el scheduler cooperativo simple en un scheduler con guardado completo del estado de registros de CPU y pilas independientes por tarea.',
    complexity: 'Alta',
    category: 'Scheduler',
    status: 'pendiente',
    technicalDetails: [
      'Diseñar la estructura `task_t` con `esp`, `ebp`, `cr3`, `state`, `time_slice` y stack propio de 8 KB.',
      'Escribir función en ensamblador `switch_to(task_t *next)` que guarde `eax, ebx, ecx, edx, esi, edi, ebp, esp, eflags` y cargue los de la tarea destino.',
      'Sincronizar el tick del PIT (IRQ0) para conmutar tareas automáticamente cuando el time slice expire.',
    ],
    keyFiles: ['kernel/scheduler.c', 'boot/boot.s', 'include/scheduler.h'],
  },
  {
    id: 5,
    title: 'Ramdisk real desde Módulo Multiboot',
    description: 'Montar un archivo ramdisk (tar / cpio / formato propio) suministrado por GRUB como `module` en lugar del arreglo C compilado estáticamente.',
    complexity: 'Media',
    category: 'VFS/Storage',
    status: 'pendiente',
    technicalDetails: [
      'Configurar `grub.cfg` para cargar `module /boot/initrd.img initrd`.',
      'Leer `multiboot_info->mods_count` y `multiboot_info->mods_addr` en `kernel_main`.',
      'Vincular el inicio del ramdisk (`mod_start`) al subsistema VFS dinámico.',
    ],
    keyFiles: ['kernel/vfs.c', 'grub.cfg', 'kernel/kernel.c'],
  },
  {
    id: 6,
    title: 'Separación de Comandos en Módulos con Tablas Exportadas',
    description: 'Modularizar la shell para que los comandos `ext000-ext149` y `cmd0000-cmd2047` se registren mediante punteros a función cargados bajo demanda.',
    complexity: 'Media',
    category: 'CPU/Arch',
    status: 'pendiente',
    technicalDetails: [
      'Definir estructura `module_command_t { const char *name; int (*handler)(int argc, char **argv); };`.',
      'Permitir que `modload` registre nuevos comandos en la tabla hash de la shell sin recompilar el kernel.',
    ],
    keyFiles: ['kernel/modules.c', 'kernel/shell.c', 'include/modules.h'],
  },
  {
    id: 7,
    title: 'Implementar Ring 3 real: GDT/TSS y salto con iret',
    description: 'Configurar Task State Segment (TSS) en la GDT con `esp0`, construir stack de usuario y cambiar a nivel de privilegio de usuario (Ring 3) con `iret`.',
    complexity: 'Muy Alta',
    category: 'Seguridad/Ring3',
    status: 'pendiente',
    technicalDetails: [
      'Crear descriptores User Code (DPL=3) y User Data (DPL=3) en la GDT.',
      'Crear y cargar el descriptor TSS con `ltr` conteniendo el puntero de stack del kernel (`esp0`) para interrupciones.',
      'Poner en la pila: User SS, User ESP, EFLAGS (con IF=1), User CS y User EIP, luego ejecutar instrucción `iret`.',
    ],
    keyFiles: ['boot/boot.s', 'kernel/syscall.c', 'kernel/idt.c'],
  },
  {
    id: 8,
    title: 'Syscalls nativas con int 0x80 o sysenter/syscall',
    description: 'Reemplazar la función de simulación por un handler de interrupción de software `int 0x80` o las instrucciones rápidas `SYSENTER`/`SYSCALL`.',
    complexity: 'Alta',
    category: 'Seguridad/Ring3',
    status: 'pendiente',
    technicalDetails: [
      'Configurar la compuerta de interrupción 0x80 en la IDT con DPL=3 para permitir ser disparada desde Ring 3.',
      'Crear `syscall_handler_asm` para preservar registros y pasar `EAX` (código de syscall), `EBX, ECX, EDX, ESI, EDI` como argumentos.',
      'Escribir la biblioteca estándar en espacio de usuario para invocar las syscalls de forma transparente.',
    ],
    keyFiles: ['kernel/syscall.c', 'kernel/idt.c', 'boot/boot.s'],
  },
  {
    id: 9,
    title: 'PCI Config Space para AHCI, virtio-blk, virtio-net, e1000',
    description: 'Implementar lectura y escritura en los puertos de E/S 0xCF8 (CONFIG_ADDRESS) y 0xCFC (CONFIG_DATA) para enumerar todos los dispositivos PCI.',
    complexity: 'Alta',
    category: 'Hardware/PCI',
    status: 'en_progreso',
    technicalDetails: [
      'Implementar `pci_read_config_32(bus, slot, func, offset)` y `pci_write_config_32`.',
      'Escanear los 256 buses, 32 slots y 8 funciones para encontrar Vendor ID != 0xFFFF.',
      'Identificar clase/subclase (0x0106 para AHCI, 0x0200 para Ethernet) y mapear Base Address Registers (BARs).',
    ],
    keyFiles: ['kernel/drivers.c', 'include/pci.h'],
  },
  {
    id: 10,
    title: 'AHCI Read Sector y VirtIO Queue Init',
    description: 'Implementar comandos FIS para lectura de sectores en unidades SATA por AHCI y configurar las colas virtuales (virtqueues) de VirtIO.',
    complexity: 'Muy Alta',
    category: 'Hardware/PCI',
    status: 'pendiente',
    technicalDetails: [
      'Configurar Generic Host Control (GHC) de AHCI y habilitar interrupciones por MSI/legacy.',
      'Armar estructuras Command Header, Command Table y PRDT (Physical Region Descriptor Table) para DMA.',
      'Para VirtIO: negociar Device Features, inicializar descriptores circulares, cola disponible y cola usada.',
    ],
    keyFiles: ['kernel/drivers.c', 'include/storage.h'],
  },
  {
    id: 11,
    title: 'Stack de Red Mínimo: Ethernet, ARP, IPv4, ICMP y UDP',
    description: 'Crear el pipeline de procesamiento de paquetes de red para responder a ping (ICMP Echo Request) y enviar/recibir datagramas UDP.',
    complexity: 'Muy Alta',
    category: 'Red',
    status: 'pendiente',
    technicalDetails: [
      'Capa 2: Decodificador de tramas Ethernet II con filtrado de direcciones MAC.',
      'Capa 2.5: Tabla ARP con resolución y envío de ARP Requests / ARP Replies.',
      'Capa 3: Parser de cabeceras IPv4 con cálculo de checksum de 16 bits en complemento a 1.',
      'Capa 4: Handler de ICMP Type 8 (Echo) devolviendo Type 0 (Echo Reply), y socket UDP sin conexión.',
    ],
    keyFiles: ['kernel/drivers.c', 'kernel/modules.c', 'include/net.h'],
  },
  {
    id: 12,
    title: 'Tests de arranque automatizados con QEMU Serial',
    description: 'Escribir salidas del kernel al puerto serie COM1 (0x3F8) y crear scripts de integración continua que verifiquen el boot y ejecución de comandos sin GUI.',
    complexity: 'Baja',
    category: 'Testing/Dev',
    status: 'completado',
    technicalDetails: [
      'Inicializar UART 16550A en puerto 0x3F8 con velocidad 115200 baudios (Divisor = 1).',
      'Emitir logs de inicialización del kernel a COM1 simultáneamente con la consola VGA.',
      'Ejecutar QEMU con `-nographic -serial stdio` y aserciones automáticas.',
    ],
    keyFiles: ['kernel/vga.c', 'Makefile'],
  },
  {
    id: 13,
    title: 'Scheduler Preemptivo con Multitasking',
    description: 'Implementar multitasking apropiativo donde el timer PIT interrumpe tareas largas y conmuta hilos sin necesidad de llamadas explícitas a `yield`.',
    complexity: 'Alta',
    category: 'Scheduler',
    status: 'pendiente',
    technicalDetails: [
      'Conectar IRQ0 a una rutina de context switch en ASM que salve el marco de interrupción de la tarea actual.',
      'Implementar colas de prioridad y algoritmos Round-Robin o MLFQ con quantum dinámico.',
      'Manejar sincronización mediante mutexes primitivos usando instrucciones atómicas como `xchg` o `lock cmpxchg`.',
    ],
    keyFiles: ['kernel/scheduler.c', 'kernel/idt.c'],
  },
  {
    id: 14,
    title: 'VFS avanzado con archivos en memoria y nodos dinámicos',
    description: 'Integrar sistema de archivos en memoria con inodos dinámicos, soporte para subdirectorios ilimitados, permisos UNIX y descriptores de archivo por proceso.',
    complexity: 'Media',
    category: 'VFS/Storage',
    status: 'en_progreso',
    technicalDetails: [
      'Estructuras `vfs_node_t` con punteros de función para `read`, `write`, `open`, `close`, `readdir`, `finddir`.',
      'Tabla de File Descriptors (FD) por proceso que mapea enteros (0, 1, 2...) a nodos VFS abiertos con offset.',
    ],
    keyFiles: ['kernel/vfs.c', 'include/vfs.h'],
  },
  {
    id: 15,
    title: 'Shell interactiva por UART (Puerto Serie)',
    description: 'Habilitar la ejecución de comandos de la shell no solo en la pantalla VGA, sino también mediante el puerto serie para depuración remota.',
    complexity: 'Media',
    category: 'Testing/Dev',
    status: 'en_progreso',
    technicalDetails: [
      'Handler de interrupción IRQ4 (COM1) para recibir caracteres del teclado por puerto serie.',
      'Desacoplar la shell de la consola VGA para dirigir entrada/salida a cualquier flujo de tipo `stream_t`.',
    ],
    keyFiles: ['kernel/shell.c', 'kernel/keyboard.c', 'kernel/vga.c'],
  },
];

export const AURORA_SOURCE_TREE: SourceFileNode = {
  path: '/',
  name: 'AuroraOS-Root',
  type: 'dir',
  description: 'Árbol de código fuente del kernel AuroraOS independiente',
  role: 'Raíz del proyecto',
  children: [
    {
      path: '/boot',
      name: 'boot',
      type: 'dir',
      description: 'Código de arranque en ensamblador x86 e inicialización temprana',
      role: 'Bootloader & Low-Level CPU',
      children: [
        {
          path: '/boot/boot.s',
          name: 'boot.s',
          type: 'file',
          description: 'Cabecera Multiboot 1, salto a 32-bit protected mode, pila del kernel (16 KB), stubs de interrupción ISR/IRQ y wrappers de puertos de E/S (inb, outb, inw, outw).',
          role: 'Punto de entrada ensamblador del kernel',
          linesApprox: '210 líneas ASM NASM/GAS',
          codeSnippet: `; Header Multiboot para GRUB
MAGIC_NUMBER    equ 0x1BADB002
FLAGS           equ 0x00000003
CHECKSUM        equ -(MAGIC_NUMBER + FLAGS)

section .multiboot
    align 4
    dd MAGIC_NUMBER
    dd FLAGS
    dd CHECKSUM

section .text
global _start
extern kernel_main

_start:
    cli
    mov esp, kernel_stack_top
    push ebx            ; Puntero a estructura Multiboot
    push eax            ; Magic number (0x2BADB002)
    call kernel_main
.halt:
    hlt
    jmp .halt`,
        },
      ],
    },
    {
      path: '/kernel',
      name: 'kernel',
      type: 'dir',
      description: 'Implementación de los subsistemas centrales en C freestanding',
      role: 'Núcleo del Sistema Operativo',
      children: [
        {
          path: '/kernel/kernel.c',
          name: 'kernel.c',
          type: 'file',
          description: 'Función `kernel_main`, inicialización en secuencia: VGA, GDT, IDT, PIC, PIT, teclado, heap de 1MB, allocator de 256 páginas, VFS, módulos, scheduler y arranque de la shell.',
          role: 'Punto de entrada principal en C',
          linesApprox: '180 líneas C',
        },
        {
          path: '/kernel/arch.c',
          name: 'arch.c',
          type: 'file',
          description: 'Detección de capacidades de CPU con CPUID, verificación de x86_64 Long Mode (bit 29 en 0x80000001:EDX) y preparación de tablas para transición a 64 bits.',
          role: 'Detección de Arquitectura y CPU',
          linesApprox: '140 líneas C',
        },
        {
          path: '/kernel/drivers.c',
          name: 'drivers.c',
          type: 'file',
          description: 'Tabla de controladores y sondeo de hardware: VGA texto, teclado PS/2, timer PIT, AHCI, virtio-blk, virtio-net, Intel e1000 y loopback virtual.',
          role: 'Driver Manager & Sondeo de Dispositivos',
          linesApprox: '290 líneas C',
        },
        {
          path: '/kernel/vga.c',
          name: 'vga.c',
          type: 'file',
          description: 'Driver para buffer de memoria de video en 0xB8000 (80 columnas x 25 filas), manejo de cursor hardware vía puertos 0x3D4/0x3D5, scroll y atributos de color.',
          role: 'Consola VGA de Texto',
          linesApprox: '190 líneas C',
        },
        {
          path: '/kernel/idt.c',
          name: 'idt.c',
          type: 'file',
          description: 'Interrupt Descriptor Table (256 compuertas), remapeo del 8259 PIC (maestro a 0x20-0x27, esclavo a 0x28-0x2F), PIT a 100 Hz y dispatch de interrupciones.',
          role: 'Interrupciones, PIC y Timer',
          linesApprox: '240 líneas C',
        },
        {
          path: '/kernel/keyboard.c',
          name: 'keyboard.c',
          type: 'file',
          description: 'Driver para teclado PS/2 estándar (puerto 0x60, IRQ 1), traducción de scan codes Set 1 con soporte para Shift, CapsLock y buffer circular de entrada.',
          role: 'Controlador de Teclado PS/2',
          linesApprox: '170 líneas C',
        },
        {
          path: '/kernel/memory.c',
          name: 'memory.c',
          type: 'file',
          description: 'Heap de 1 MiB con algoritmo de bloques `kmalloc`/`kfree`, y allocator por páginas físicas con pool estático de 256 páginas de 4096 bytes con bitmap.',
          role: 'Gestor de Memoria Dinámica y Páginas',
          linesApprox: '220 líneas C',
        },
        {
          path: '/kernel/scheduler.c',
          name: 'scheduler.c',
          type: 'file',
          description: 'Scheduler cooperativo con registro de tareas, estados (READY, SLEEP, FINISHED), ciclo idle amigable con `pause` y función `yield`.',
          role: 'Planificador de Tareas',
          linesApprox: '160 líneas C',
        },
        {
          path: '/kernel/vfs.c',
          name: 'vfs.c',
          type: 'file',
          description: 'Virtual File System con ramdisk inicial en memoria, sistema de permisos y clave de seguridad para protección de escritura (`lock`/`unlock`).',
          role: 'Sistema de Archivos y Seguridad',
          linesApprox: '310 líneas C',
        },
        {
          path: '/kernel/modules.c',
          name: 'modules.c',
          type: 'file',
          description: 'Sistema de módulos cargables/descargables del kernel (`modload`/`modunload`) con tabla de registro y ganchos de eventos.',
          role: 'Gestión de Módulos Dinámicos',
          linesApprox: '150 líneas C',
        },
        {
          path: '/kernel/syscall.c',
          name: 'syscall.c',
          type: 'file',
          description: 'Tabla experimental de llamadas al sistema y sandbox de usuario simulado para preparación de transiciones a Ring 3.',
          role: 'Llamadas al Sistema y Modo Usuario',
          linesApprox: '180 líneas C',
        },
        {
          path: '/kernel/shell.c',
          name: 'shell.c',
          type: 'file',
          description: 'Shell interactiva con parser de argumentos, 36 comandos reales nativos, 150 comandos extendidos (`ext000`-`ext149`) y catálogo de 2048 comandos virtuales.',
          role: 'Intérprete de Comandos de la Shell',
          linesApprox: '620 líneas C',
        },
        {
          path: '/kernel/lib.c',
          name: 'lib.c',
          type: 'file',
          description: 'Biblioteca mínima propia (freestanding libc): `strlen`, `strcmp`, `strncmp`, `memset`, `memcpy`, `itoa`, `atoi`, `sprintf` simplificado.',
          role: 'Libc Freestanding Independiente',
          linesApprox: '190 líneas C',
        },
      ],
    },
    {
      path: '/include',
      name: 'include',
      type: 'dir',
      description: 'Cabeceras C (.h) con estructuras, definiciones y firmas de funciones',
      role: 'Headers de Kernel y Hardware',
      children: [
        { path: '/include/multiboot.h', name: 'multiboot.h', type: 'file', description: 'Estructuras de la especificación GNU Multiboot v1.', role: 'Header' },
        { path: '/include/kernel.h', name: 'kernel.h', type: 'file', description: 'Firmas principales del núcleo y macros de utilidad.', role: 'Header' },
        { path: '/include/vga.h', name: 'vga.h', type: 'file', description: 'Constantes de colores VGA y funciones de pantalla.', role: 'Header' },
        { path: '/include/idt.h', name: 'idt.h', type: 'file', description: 'Estructuras de compuertas IDT y registros del PIC.', role: 'Header' },
        { path: '/include/memory.h', name: 'memory.h', type: 'file', description: 'Definición de bloques de heap y funciones de página.', role: 'Header' },
        { path: '/include/vfs.h', name: 'vfs.h', type: 'file', description: 'Nodos de archivos, permisos y funciones VFS.', role: 'Header' },
        { path: '/include/drivers.h', name: 'drivers.h', type: 'file', description: 'Estructuras de drivers, PCI y controladoras.', role: 'Header' },
      ],
    },
    {
      path: '/linker.ld',
      name: 'linker.ld',
      type: 'file',
      description: 'Script del enlazador GNU ld que define el mapa de memoria física: carga el kernel en 1 MiB (0x100000), ordena las secciones `.multiboot`, `.text`, `.rodata`, `.data` y `.bss`.',
      role: 'Memory Layout Linker Script',
      linesApprox: '35 líneas LD',
    },
    {
      path: '/grub.cfg',
      name: 'grub.cfg',
      type: 'file',
      description: 'Configuración del menú de arranque de GRUB para la ISO con timeout 0 o 3 y comando `multiboot /boot/aurora-kernel.elf`.',
      role: 'Menú de Arranque GRUB',
      linesApprox: '15 líneas CFG',
    },
    {
      path: '/Makefile',
      name: 'Makefile',
      type: 'file',
      description: 'Reglas de compilación con `gcc -m32 -ffreestanding -nostdlib`, ensamblado con `nasm`/`as`, empaquetado ISO con `grub-mkrescue` y ejecución en QEMU.',
      role: 'Automatización de Build y Test',
      linesApprox: '80 líneas Makefile',
    },
  ],
};

export const AURORA_MEMORY_MAP: MemorySegment[] = [
  {
    name: 'Real Mode IVT & BDA',
    startAddr: '0x00000000',
    endAddr: '0x00000FFF',
    size: '4 KB',
    type: 'system',
    description: 'Tabla de vectores de interrupción de BIOS en modo real y BIOS Data Area.',
  },
  {
    name: 'Conventional Low Memory',
    startAddr: '0x00001000',
    endAddr: '0x0007FFFF',
    size: '~508 KB',
    type: 'system',
    description: 'Memoria convencional libre utilizada por GRUB durante la carga inicial.',
  },
  {
    name: 'VGA Text Buffer',
    startAddr: '0x000B8000',
    endAddr: '0x000BFFFF',
    size: '32 KB',
    type: 'devices',
    description: 'Memoria de video mapeada para la consola de texto 80x25 en color (2 bytes por caracter: ASCII + Atributo).',
  },
  {
    name: 'BIOS ROM & Extended System Area',
    startAddr: '0x000C0000',
    endAddr: '0x000FFFFF',
    size: '256 KB',
    type: 'system',
    description: 'ROM de extensiones de video y BIOS del sistema.',
  },
  {
    name: 'Kernel ELF Image (1 MiB Mark)',
    startAddr: '0x00100000',
    endAddr: '0x001FFFFF',
    size: '1 MiB',
    type: 'kernel',
    description: 'Sección del kernel cargada por GRUB: cabecera Multiboot, código .text, .rodata, .data y .bss + pila del kernel.',
  },
  {
    name: 'Kernel Dynamic Heap (kmalloc)',
    startAddr: '0x00200000',
    endAddr: '0x002FFFFF',
    size: '1 MiB (1024 KB)',
    type: 'heap',
    description: 'Heap interno gestionado por kmalloc/kfree para buffers dinámicos, nodos de la shell y estructuras VFS.',
  },
  {
    name: 'Static Page Frame Allocator Pool',
    startAddr: '0x00300000',
    endAddr: '0x003FFFFF',
    size: '1 MiB (256 x 4KB)',
    type: 'page_pool',
    description: 'Pool de 256 páginas físicas alineadas a 4096 bytes gestionadas mediante bitmap para paginación y buffers rápidos.',
  },
  {
    name: 'Future Long Mode PML4 / Page Tables & User Space',
    startAddr: '0x00400000',
    endAddr: '0x07FFFFFF',
    size: '~124 MiB',
    type: 'user',
    description: 'Espacio disponible de memoria extendida detectado por Multiboot para tablas PML4 de 64 bits, tareas de usuario y buffers DMA.',
  },
];

export const AURORA_MEMORY_SEGMENTS = AURORA_MEMORY_MAP;

export const AURORA_BUILD_STEPS = [
  {
    id: '1',
    title: 'Instalación de Dependencias (Debian / Kali / Ubuntu)',
    description: 'Instala la cadena de herramientas GCC multilib para 32-bit, ensamblador, utilidades de GRUB, xorriso y QEMU.',
    command: 'sudo apt update && sudo apt install -y build-essential gcc-multilib binutils grub-pc-bin grub-common qemu-system-x86 xorriso mtools',
    outputNote: 'gcc, ld, nasm, grub-mkrescue y qemu-system-i386 listos.',
  },
  {
    id: '2',
    title: 'Compilación del Kernel ELF (32 bits freestanding)',
    description: 'Compila todos los módulos en C y archivos de ensamblado (.s) enlazando en 1 MiB con el linker script.',
    command: 'make',
    outputNote: 'Genera build/aurora-kernel.elf (ELF 32-bit LSB executable, Intel 80386).',
  },
  {
    id: '3',
    title: 'Generación de la Imagen ISO Booteable',
    description: 'Crea una imagen ISO con formato El Torito y menú de arranque GRUB Multiboot listo para arrancar en hardware o VM.',
    command: 'make iso',
    outputNote: 'Genera build/aurora-os.iso (ISO 9660 con GRUB Multiboot Header 0x1BADB002).',
  },
  {
    id: '4',
    title: 'Ejecución y Depuración en QEMU',
    description: 'Lanza el emulador QEMU con 128 MiB de memoria RAM y el ISO de AuroraOS como disco de arranque.',
    command: 'make run',
    outputNote: 'Inicia qemu-system-i386 -boot d -cdrom build/aurora-os.iso -m 128M',
  },
];

export const AURORA_LONG_MODE_STEPS = [
  {
    step: '1',
    title: 'Detección CPUID Long Mode',
    register: 'CPUID 0x80000001',
    description: 'Comprueba el bit 29 en EDX para verificar soporte de arquitectura x86_64 en el procesador.',
  },
  {
    step: '2',
    title: 'Desactivar Paginación Antigua',
    register: 'CR0.PG = 0',
    description: 'Limpia el bit de paginación en el registro de control CR0 para preparar nuevas tablas.',
  },
  {
    step: '3',
    title: 'Activar Physical Address Extension (PAE)',
    register: 'CR4.PAE = 1',
    description: 'Establece el bit 5 en CR4 para habilitar direcciones de 64 bits y entradas de tabla de 8 bytes.',
  },
  {
    step: '4',
    title: 'Construir Tablas PML4 / PDPT / PD (Identity Mapping)',
    register: 'CR3 -> PML4',
    description: 'Crea las 4 jerarquías de tablas de páginas mapeando los primeros gigabytes de memoria física.',
  },
  {
    step: '5',
    title: 'Activar Long Mode Enable (LME) en MSR',
    register: 'EFER (0xC0000080)',
    description: 'Usa `wrmsr` para encender el bit 8 (LME) en el registro Extended Feature Enable Register.',
  },
  {
    step: '6',
    title: 'Activar Paginación y Salto Lejano a 64-bit',
    register: 'CR0.PG = 1 & jmp 0x08:entry64',
    description: 'Carga la nueva GDT64 de 64 bits, activa CR0.PG y salta al selector de código de 64 bits.',
  },
];

export const AURORA_VFS_SECURITY_COMMANDS = [
  {
    name: 'passwd',
    syntax: 'passwd <clave>',
    description: 'Configura o actualiza la clave de seguridad para autorizar operaciones de modificación.',
    requiresUnlock: false,
  },
  {
    name: 'unlock',
    syntax: 'unlock <clave>',
    description: 'Desbloquea el VFS para permitir comandos como write, append y rm.',
    requiresUnlock: false,
  },
  {
    name: 'lock',
    syntax: 'lock',
    description: 'Bloquea el VFS de inmediato, revocando permisos de escritura y eliminación.',
    requiresUnlock: false,
  },
  {
    name: 'secure',
    syntax: 'secure',
    description: 'Muestra el estado criptográfico actual del VFS (LOCKED / UNLOCKED).',
    requiresUnlock: false,
  },
  {
    name: 'write',
    syntax: 'write <archivo> <texto>',
    description: 'Crea o sobrescribe un archivo en el ramdisk VFS.',
    requiresUnlock: true,
  },
  {
    name: 'append',
    syntax: 'append <archivo> <texto>',
    description: 'Agrega contenido al final de un archivo existente en el ramdisk.',
    requiresUnlock: true,
  },
  {
    name: 'rm',
    syntax: 'rm <archivo>',
    description: 'Elimina un archivo del ramdisk.',
    requiresUnlock: true,
  },
  {
    name: 'mount',
    syntax: 'mount <pci_id|dev_id>',
    description: 'Monta un dispositivo de almacenamiento en /mnt/device para lectura.',
    requiresUnlock: false,
  },
];

