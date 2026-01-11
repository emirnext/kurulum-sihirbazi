import { app, BrowserWindow, ipcMain, dialog, shell } from 'electron';
import * as path from 'path';
import * as fs from 'fs';

let mainWindow: BrowserWindow | null = null;

// Development mode: only when explicitly set via environment variable
const isDev = process.env.ELECTRON_DEV === 'true';

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 640,
    minWidth: 800,
    minHeight: 600,
    frame: false,
    resizable: false,
    backgroundColor: '#f8fafc',
    icon: path.join(__dirname, '../../assets/icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    // Use built files
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC Handlers

// Pencere kontrolleri
ipcMain.handle('window:minimize', () => {
  mainWindow?.minimize();
});

ipcMain.handle('window:close', () => {
  mainWindow?.close();
});

// Klasör seçme dialogu
ipcMain.handle('dialog:selectFolder', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openDirectory'],
    title: 'Kurulum Klasörünü Seçin'
  });
  
  if (result.canceled) {
    return null;
  }
  
  return result.filePaths[0];
});

// Varsayılan kurulum yolu
ipcMain.handle('install:getDefaultPath', () => {
  return path.join(process.env.PROGRAMFILES || 'C:\\Program Files', 'EmirERP');
});

// Disk alanı kontrolü
ipcMain.handle('install:checkDiskSpace', async (_event, targetPath: string) => {
  try {
    // Windows'ta disk alanını kontrol et
    const drive = path.parse(targetPath).root;
    // Basit bir kontrol - gerçek uygulamada daha detaylı olabilir
    return {
      success: true,
      free: 10 * 1024 * 1024 * 1024, // 10 GB varsayılan
      required: 500 * 1024 * 1024 // 500 MB gerekli
    };
  } catch {
    return {
      success: false,
      error: 'Disk alanı kontrol edilemedi'
    };
  }
});

// Kurulum işlemi simülasyonu
ipcMain.handle('install:start', async (_event, options: {
  installPath: string;
  components: string[];
  createDesktopShortcut: boolean;
  createStartMenuShortcut: boolean;
  launchAfterInstall: boolean;
}) => {
  try {
    // Kurulum klasörünü oluştur
    if (!fs.existsSync(options.installPath)) {
      fs.mkdirSync(options.installPath, { recursive: true });
    }

    // Simüle edilmiş kurulum adımları
    const steps = [
      { name: 'Dosyalar hazırlanıyor...', progress: 10 },
      { name: 'Ana modül yükleniyor...', progress: 25 },
      { name: 'Veritabanı modülü yükleniyor...', progress: 40 },
      { name: 'Raporlama modülü yükleniyor...', progress: 55 },
      { name: 'Kullanıcı arayüzü yükleniyor...', progress: 70 },
      { name: 'Yapılandırma dosyaları oluşturuluyor...', progress: 85 },
      { name: 'Kısayollar oluşturuluyor...', progress: 95 },
      { name: 'Kurulum tamamlanıyor...', progress: 100 }
    ];

    for (const step of steps) {
      mainWindow?.webContents.send('install:progress', step);
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    // Örnek dosyalar oluştur
    const configContent = JSON.stringify({
      version: '1.0.0',
      installDate: new Date().toISOString(),
      components: options.components,
      settings: {
        language: 'tr-TR',
        theme: 'light'
      }
    }, null, 2);

    fs.writeFileSync(
      path.join(options.installPath, 'config.json'),
      configContent
    );

    // Readme dosyası oluştur
    const readmeContent = `
EmirERP v1.0.0
==============

Kurulum Tarihi: ${new Date().toLocaleDateString('tr-TR')}
Kurulum Yolu: ${options.installPath}

Yüklenen Bileşenler:
${options.components.map(c => `  - ${c}`).join('\n')}

Destek için: destek@emirerp.com
`;

    fs.writeFileSync(
      path.join(options.installPath, 'README.txt'),
      readmeContent
    );

    return { success: true };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Bilinmeyen hata' 
    };
  }
});

// Uygulamayı başlat
ipcMain.handle('install:launchApp', async (_event, installPath: string) => {
  // Gerçek uygulamada burada exe dosyası çalıştırılır
  shell.openPath(installPath);
});

// Klasörü aç
ipcMain.handle('install:openFolder', async (_event, folderPath: string) => {
  shell.openPath(folderPath);
});
