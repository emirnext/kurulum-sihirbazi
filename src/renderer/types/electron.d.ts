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

export interface ElectronAPI {
  minimizeWindow: () => Promise<void>;
  closeWindow: () => Promise<void>;
  selectFolder: () => Promise<string | null>;
  getDefaultPath: () => Promise<string>;
  checkDiskSpace: (path: string) => Promise<DiskSpaceResult>;
  startInstall: (options: InstallOptions) => Promise<InstallResult>;
  launchApp: (installPath: string) => Promise<void>;
  openFolder: (folderPath: string) => Promise<void>;
  onInstallProgress: (callback: (update: ProgressUpdate) => void) => () => void;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
