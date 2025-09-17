// src/types/global.d.ts
import type { ElectronAPI } from '@electron-toolkit/preload';

export interface CustomAPI {
  openEditor: () => Promise<void>;
  onEditorInit: (callback: (data: { name: string; folderPath: string }) => void) => void;
  selectFile?: () => Promise<string | null>;
}

declare global {
  interface Window {
    electron: ElectronAPI & CustomAPI;
  }
}

export {};
