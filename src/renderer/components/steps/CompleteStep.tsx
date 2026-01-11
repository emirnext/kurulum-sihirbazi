import { motion } from 'framer-motion';
import { InstallConfig } from '../../App';

interface StepProps {
  config: InstallConfig;
  updateConfig: (updates: Partial<InstallConfig>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export default function CompleteStep({ config }: StepProps) {
  const handleLaunchApp = async () => {
    if (window.electronAPI) {
      await window.electronAPI.launchApp(config.installPath);
    }
  };

  const handleOpenFolder = async () => {
    if (window.electronAPI) {
      await window.electronAPI.openFolder(config.installPath);
    }
  };

  const handleClose = () => {
    if (window.electronAPI) {
      window.electronAPI.closeWindow();
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex flex-col items-center">
          {/* Success Animation - Smaller */}
          <motion.div
            className="relative mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          >
            {/* Icon Container */}
            <motion.div 
              className="relative w-20 h-20 bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-500/40"
            >
              <motion.span 
                className="text-4xl"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 300, delay: 0.4 }}
              >
                ✅
              </motion.span>
            </motion.div>
          </motion.div>

          {/* Success Message */}
          <motion.div
            className="text-center mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h1 className="text-2xl font-bold text-slate-800 mb-2">
              Kurulum Başarıyla Tamamlandı!
            </h1>
            <p className="text-sm text-slate-600 max-w-sm">
              EmirERP sisteminize başarıyla yüklendi. Artık uygulamayı kullanmaya başlayabilirsiniz.
            </p>
          </motion.div>

          {/* Installation Summary */}
          <motion.div
            className="w-full max-w-sm bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-100 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="font-semibold text-emerald-800 mb-3 flex items-center gap-2 text-sm">
              <span className="text-base">📋</span>
              Kurulum Detayları
            </h3>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Kurulum Yolu:</span>
                <span className="font-medium text-slate-800 text-right max-w-[160px] truncate" title={config.installPath}>
                  {config.installPath}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Yüklenen Modüller:</span>
                <span className="font-medium text-emerald-700">{config.components.length} adet</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Masaüstü Kısayolu:</span>
                <span className={`font-medium ${config.createDesktopShortcut ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {config.createDesktopShortcut ? '✓ Oluşturuldu' : '✗ Oluşturulmadı'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Başlat Menüsü:</span>
                <span className={`font-medium ${config.createStartMenuShortcut ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {config.createStartMenuShortcut ? '✓ Oluşturuldu' : '✗ Oluşturulmadı'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Footer Info */}
          <motion.div
            className="text-center text-xs text-slate-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p>EmirERP v1.0.0 • © 2026 Tüm Hakları Saklıdır</p>
            <p className="mt-0.5">Destek için: <span className="text-sky-600">destek@emirerp.com</span></p>
          </motion.div>
        </div>
      </div>

      {/* Fixed Action Buttons */}
      <motion.div
        className="flex-shrink-0 p-4 border-t border-slate-100 bg-white/80 backdrop-blur-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <motion.button
          onClick={handleLaunchApp}
          className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2 mb-3"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          EmirERP'yi Başlat
        </motion.button>

        <div className="flex gap-3">
          <motion.button
            onClick={handleOpenFolder}
            className="flex-1 py-2.5 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
            </svg>
            Klasörü Aç
          </motion.button>

          <motion.button
            onClick={handleClose}
            className="flex-1 py-2.5 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Kapat
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
