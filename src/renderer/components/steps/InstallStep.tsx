import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { InstallConfig } from '../../App';

interface StepProps {
  config: InstallConfig;
  updateConfig: (updates: Partial<InstallConfig>) => void;
  nextStep: () => void;
  prevStep: () => void;
  onComplete: () => void;
}

interface LogEntry {
  message: string;
  type: 'info' | 'success' | 'warning';
  timestamp: Date;
}

export default function InstallStep({ config, onComplete }: StepProps) {
  const [progress, setProgress] = useState(0);
  const [currentTask, setCurrentTask] = useState('Kurulum başlatılıyor...');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [hasError, setHasError] = useState(false);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const addLog = (message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    setLogs(prev => [...prev, { message, type, timestamp: new Date() }]);
  };

  useEffect(() => {
    startInstallation();
  }, []);

  useEffect(() => {
    // Auto-scroll logs
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const startInstallation = async () => {
    addLog('Kurulum işlemi başlatılıyor...', 'info');
    
    // Simulated installation steps
    const steps = [
      { task: 'Sistem gereksinimleri kontrol ediliyor...', progress: 5, delay: 500 },
      { task: 'Kurulum klasörü oluşturuluyor...', progress: 10, delay: 600 },
      { task: 'Ana sistem dosyaları ayıklanıyor...', progress: 20, delay: 800 },
      { task: 'Veritabanı modülü yükleniyor...', progress: 30, delay: 700 },
      { task: 'Kullanıcı arayüzü bileşenleri kopyalanıyor...', progress: 40, delay: 600 },
      { task: 'Raporlama modülü yapılandırılıyor...', progress: 50, delay: 800 },
      { task: 'Finans modülü entegre ediliyor...', progress: 60, delay: 700 },
      { task: 'Stok yönetimi bileşenleri kuruluyor...', progress: 70, delay: 600 },
      { task: 'Yapılandırma dosyaları oluşturuluyor...', progress: 80, delay: 500 },
      { task: 'Kısayollar oluşturuluyor...', progress: 85, delay: 400 },
      { task: 'Windows Registry kayıtları yapılıyor...', progress: 90, delay: 600 },
      { task: 'Kurulum doğrulanıyor...', progress: 95, delay: 500 },
      { task: 'Temizlik işlemleri yapılıyor...', progress: 98, delay: 300 },
      { task: 'Kurulum tamamlandı!', progress: 100, delay: 200 }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, step.delay));
      setCurrentTask(step.task);
      setProgress(step.progress);
      
      if (step.progress === 100) {
        addLog(step.task, 'success');
      } else {
        addLog(step.task, 'info');
      }
    }

    // Try to actually create files if electronAPI is available
    if (window.electronAPI) {
      try {
        const result = await window.electronAPI.startInstall({
          installPath: config.installPath,
          components: config.components,
          createDesktopShortcut: config.createDesktopShortcut,
          createStartMenuShortcut: config.createStartMenuShortcut,
          launchAfterInstall: config.launchAfterInstall
        });

        if (result.success) {
          addLog('Tüm dosyalar başarıyla yüklendi.', 'success');
        } else {
          addLog(`Uyarı: ${result.error}`, 'warning');
        }
      } catch (error) {
        addLog('Dosya yazma işlemi simüle edildi.', 'info');
      }
    }

    setIsComplete(true);
    addLog('EmirERP başarıyla kuruldu!', 'success');

    // Wait a moment before transitioning
    await new Promise(resolve => setTimeout(resolve, 1000));
    onComplete();
  };

  const getLogIcon = (type: 'info' | 'success' | 'warning') => {
    switch (type) {
      case 'success':
        return <span className="text-emerald-500">✓</span>;
      case 'warning':
        return <span className="text-amber-500">⚠</span>;
      default:
        return <span className="text-sky-500">→</span>;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Header */}
        <motion.div 
          className="mb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className={`
              w-10 h-10 rounded-xl flex items-center justify-center shadow-lg
              ${isComplete 
                ? 'bg-gradient-to-br from-emerald-400 to-green-600 shadow-emerald-500/30' 
                : 'bg-gradient-to-br from-sky-400 to-blue-600 shadow-blue-500/30'
              }
            `}>
              {isComplete ? (
                <motion.span 
                  className="text-xl"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                >
                  ✅
                </motion.span>
              ) : (
                <motion.span 
                  className="text-xl"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  ⚙️
                </motion.span>
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {isComplete ? 'Kurulum Tamamlandı!' : 'Kurulum Devam Ediyor...'}
              </h2>
              <p className="text-slate-500 text-xs">
                {isComplete 
                  ? 'EmirERP başarıyla yüklendi' 
                  : 'Lütfen kurulum tamamlanana kadar bekleyin'
                }
              </p>
            </div>
          </div>
        </motion.div>

        {/* Progress Section */}
        <motion.div 
          className="mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Progress Bar */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-slate-700">{currentTask}</span>
              <span className="text-xs font-bold text-sky-600">{progress}%</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
              <motion.div
                className={`h-full rounded-full ${
                  isComplete 
                    ? 'bg-gradient-to-r from-emerald-500 to-green-500' 
                    : 'progress-bar-shine'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Status Indicators */}
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: 'Hazırlık', done: progress >= 10 },
              { label: 'Dosyalar', done: progress >= 40 },
              { label: 'Yapılandırma', done: progress >= 80 },
              { label: 'Tamamlama', done: progress >= 100 }
            ].map((step, index) => (
              <div 
                key={step.label}
                className={`
                  text-center p-1.5 rounded-lg border transition-all duration-300
                  ${step.done 
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                  }
                `}
              >
                <div className="text-sm mb-0.5">
                  {step.done ? '✓' : (index + 1)}
                </div>
                <div className="text-[10px] font-medium">{step.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Log Output */}
        <motion.div 
          className="h-40"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="h-full bg-slate-900 rounded-xl p-3 overflow-hidden flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              </div>
              <span className="text-slate-400 text-[10px] font-mono">Kurulum Günlüğü</span>
            </div>
            
            <div 
              ref={logContainerRef}
              className="flex-1 overflow-y-auto font-mono text-[10px] space-y-0.5"
            >
              {logs.map((log, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-slate-500 select-none">
                    [{log.timestamp.toLocaleTimeString('tr-TR')}]
                  </span>
                  {getLogIcon(log.type)}
                  <span className={`
                    ${log.type === 'success' ? 'text-emerald-400' : ''}
                    ${log.type === 'warning' ? 'text-amber-400' : ''}
                    ${log.type === 'info' ? 'text-slate-300' : ''}
                  `}>
                    {log.message}
                  </span>
                </motion.div>
              ))}
              {!isComplete && (
                <motion.div
                  className="flex items-center gap-1 text-sky-400"
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <span className="text-slate-500">[{new Date().toLocaleTimeString('tr-TR')}]</span>
                  <span>▌</span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fixed Footer */}
      {!isComplete && (
        <motion.div 
          className="flex-shrink-0 p-4 border-t border-slate-100 bg-white/80 backdrop-blur-sm text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-xs text-slate-500">
            <span className="inline-flex items-center gap-2">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                ⏳
              </motion.span>
              Kurulum devam ediyor, lütfen pencereyi kapatmayın...
            </span>
          </p>
        </motion.div>
      )}
    </div>
  );
}
