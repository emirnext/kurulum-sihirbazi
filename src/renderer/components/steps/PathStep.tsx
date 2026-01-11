import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { InstallConfig } from '../../App';

interface StepProps {
  config: InstallConfig;
  updateConfig: (updates: Partial<InstallConfig>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export default function PathStep({ config, updateConfig, nextStep, prevStep }: StepProps) {
  const [diskInfo, setDiskInfo] = useState({ free: '10.0 GB', required: '500 MB', sufficient: true });
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    loadDefaultPath();
  }, []);

  const loadDefaultPath = async () => {
    try {
      if (window.electronAPI) {
        const defaultPath = await window.electronAPI.getDefaultPath();
        updateConfig({ installPath: defaultPath });
      }
    } catch (error) {
      console.error('Error loading default path:', error);
    }
  };

  const handleBrowse = async () => {
    try {
      if (window.electronAPI) {
        const selectedPath = await window.electronAPI.selectFolder();
        if (selectedPath) {
          updateConfig({ installPath: selectedPath + '\\EmirERP' });
          checkDiskSpace(selectedPath);
        }
      }
    } catch (error) {
      console.error('Error selecting folder:', error);
    }
  };

  const checkDiskSpace = async (path: string) => {
    setIsChecking(true);
    try {
      if (window.electronAPI) {
        const result = await window.electronAPI.checkDiskSpace(path);
        if (result.success && result.free && result.required) {
          const freeGB = (result.free / (1024 * 1024 * 1024)).toFixed(1);
          const requiredMB = (result.required / (1024 * 1024)).toFixed(0);
          setDiskInfo({
            free: `${freeGB} GB`,
            required: `${requiredMB} MB`,
            sufficient: result.free > result.required
          });
        }
      }
    } catch (error) {
      console.error('Error checking disk space:', error);
    } finally {
      setIsChecking(false);
    }
  };

  const handlePathChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateConfig({ installPath: e.target.value });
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
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <span className="text-xl">📁</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Kurulum Konumu</h2>
              <p className="text-slate-500 text-xs">EmirERP'nin yükleneceği klasörü seçin</p>
            </div>
          </div>
        </motion.div>

        {/* Path Selection */}
        <motion.div 
          className="mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Kurulum Klasörü
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={config.installPath}
              onChange={handlePathChange}
              className="input-field flex-1 text-sm py-2"
              placeholder="C:\Program Files\EmirERP"
            />
            <motion.button
              onClick={handleBrowse}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-all flex items-center gap-2 text-sm"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
              </svg>
              Gözat
            </motion.button>
          </div>
        </motion.div>

        {/* Disk Space Info */}
        <motion.div 
          className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 mb-4 border border-slate-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2 text-sm">
            <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
            </svg>
            Disk Alanı Bilgisi
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 border border-slate-200">
              <p className="text-xs text-slate-500 mb-1">Gerekli Alan</p>
              <p className="text-lg font-bold text-slate-800">{diskInfo.required}</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-slate-200">
              <p className="text-xs text-slate-500 mb-1">Kullanılabilir Alan</p>
              <p className={`text-lg font-bold ${diskInfo.sufficient ? 'text-emerald-600' : 'text-red-600'}`}>
                {isChecking ? '...' : diskInfo.free}
              </p>
            </div>
          </div>

          {diskInfo.sufficient ? (
            <div className="mt-3 flex items-center gap-2 text-emerald-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs font-medium">Yeterli disk alanı mevcut</span>
            </div>
          ) : (
            <div className="mt-3 flex items-center gap-2 text-red-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs font-medium">Yetersiz disk alanı!</span>
            </div>
          )}
        </motion.div>

        {/* Tips */}
        <motion.div 
          className="bg-sky-50/50 rounded-xl p-3 border border-sky-100"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h4 className="font-medium text-sky-800 mb-2 flex items-center gap-2 text-sm">
            <span className="text-base">💡</span>
            Öneriler
          </h4>
          <ul className="space-y-1 text-xs text-sky-700">
            <li className="flex items-start gap-2">
              <span className="text-sky-500">•</span>
              <span>Varsayılan kurulum yolunu kullanmanız önerilir.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sky-500">•</span>
              <span>Kurulum klasöründe en az 500 MB boş alan bulunmalıdır.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sky-500">•</span>
              <span>Yönetici izni gerektiren klasörler için yetki gerekebilir.</span>
            </li>
          </ul>
        </motion.div>
      </div>

      {/* Fixed Footer Actions */}
      <motion.div 
        className="flex-shrink-0 flex items-center justify-between p-4 border-t border-slate-100 bg-white/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          onClick={prevStep}
          className="btn-secondary flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
          </svg>
          <span>Geri</span>
        </motion.button>
        
        <motion.button
          onClick={nextStep}
          disabled={!diskInfo.sufficient || !config.installPath}
          className="btn-primary flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>Devam Et</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </motion.button>
      </motion.div>
    </div>
  );
}
