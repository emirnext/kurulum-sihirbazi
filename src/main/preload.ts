import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';

export interface InstallOptions {
  installPath: string;
  components: string[];
  createDesktopShortcut: boolean;
  createStartMenuShortcut: boolean;
  launchAfterInstall: boolean;
}

export interface ProgressUpdate {
  name: string;
  progress: number;
}

export interface DiskSpaceResult {
  success: boolean;
  free?: number;
  required?: number;
  error?: string;
}

export interface InstallResult {
  success: boolean;
  error?: string;
}

const electronAPI = {
  // Pencere kontrolleri
  minimizeWindow: () => ipcRenderer.invoke('window:minimize'),
  closeWindow: () => ipcRenderer.invoke('window:close'),

  // Klasör seçimi
  selectFolder: (): Promise<string | null> => ipcRenderer.invoke('dialog:selectFolder'),

  // Kurulum işlemleri
  getDefaultPath: (): Promise<string> => ipcRenderer.invoke('install:getDefaultPath'),
  checkDiskSpace: (path: string): Promise<DiskSpaceResult> => 
    ipcRenderer.invoke('install:checkDiskSpace', path),
  startInstall: (options: InstallOptions): Promise<InstallResult> => 
    ipcRenderer.invoke('install:start', options),
  launchApp: (installPath: string): Promise<void> => 
    ipcRenderer.invoke('install:launchApp', installPath),
  openFolder: (folderPath: string): Promise<void> => 
    ipcRenderer.invoke('install:openFolder', folderPath),

  // Progress olayları
  onInstallProgress: (callback: (update: ProgressUpdate) => void) => {
    const handler = (_event: IpcRendererEvent, update: ProgressUpdate) => callback(update);
    ipcRenderer.on('install:progress', handler);
    return () => ipcRenderer.removeListener('install:progress', handler);
  }
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);

// TypeScript için global tip tanımı
declare global {
  interface Window {
    electronAPI: typeof electronAPI;
  }
}
