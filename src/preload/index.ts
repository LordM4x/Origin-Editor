// src/preload/index.ts
import { contextBridge, ipcRenderer } from 'electron';
import { electronAPI } from '@electron-toolkit/preload';

type EditorInit = { name: string; folderPath: string };

// Alle Funktionen in einem Objekt zusammenfassen
const customElectronAPI = {
  ...electronAPI,
  
  // Beispiel: Editor öffnen
  openEditor: () => ipcRenderer.invoke('open-editor'),

  // Init-Event vom Main-Fenster
  onEditorInit: (callback: (data: EditorInit) => void) => {
    ipcRenderer.once('editor-init', (_event, data) => callback(data));
  },

  // Optional: weitere Methoden hier hinzufügen
  selectFile: () => ipcRenderer.invoke('select-file'),
};

// Expose in MainWorld
if (process.contextIsolated) {
  contextBridge.exposeInMainWorld('electron', customElectronAPI);
} else {
  // Fallback für contextIsolation false
  (window as any).electron = customElectronAPI;
}
