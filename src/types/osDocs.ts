export type ThemeMode = 'aurora-dark' | 'aurora-light' | 'vga-green' | 'vga-amber';

export type CommandCategory = 
  | 'all'
  | 'kernel'
  | 'memory'
  | 'vfs'
  | 'tasks'
  | 'security'
  | 'hardware'
  | 'extension';

export interface OsCommand {
  name: string;
  syntax: string;
  description: string;
  category: CommandCategory;
  exampleOutput?: string;
  parameters?: string;
  details?: string;
  isReal?: boolean;
}

export interface RoadmapItem {
  id: number;
  title: string;
  description: string;
  complexity: 'Baja' | 'Media' | 'Alta' | 'Muy Alta';
  category: 'CPU/Arch' | 'Memoria' | 'Scheduler' | 'VFS/Storage' | 'Seguridad/Ring3' | 'Hardware/PCI' | 'Red' | 'Testing/Dev';
  status: 'completado' | 'en_progreso' | 'pendiente';
  technicalDetails: string[];
  keyFiles: string[];
}

export interface SourceFileNode {
  path: string;
  name: string;
  type: 'file' | 'dir';
  description: string;
  role: string;
  linesApprox?: string;
  codeSnippet?: string;
  children?: SourceFileNode[];
}

export interface HardwareDriverInfo {
  name: string;
  type: string;
  status: 'Activo' | 'Experimental' | 'En Desarrollo';
  ioPortsOrIrq: string;
  description: string;
}

export interface MemorySegment {
  name: string;
  startAddr: string;
  endAddr: string;
  size: string;
  type: 'system' | 'kernel' | 'heap' | 'page_pool' | 'devices' | 'user';
  description: string;
}
