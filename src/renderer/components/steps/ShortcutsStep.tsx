import { motion } from 'framer-motion';
import { InstallConfig } from '../../App';

interface StepProps {
  config: InstallConfig;
  updateConfig: (updates: Partial<InstallConfig>) => void;
  nextStep: () => void;
  prevStep: () => void;
  startInstall: () => void;
}

export default function ShortcutsStep({ config, updateConfig, prevStep, startInstall }: StepProps) {
  const getComponentNames = () => {
    const names: Record<string, string> = {
      core: 'Ana Sistem',
      database: 'Veritabanı',
      reporting: 'Raporlama',
      ui: 'Kullanıcı Arayüzü',
      finance: 'Finans',
      inventory: 'Stok Yönetimi',
      hr: 'İnsan Kaynakları',
      crm: 'Müşteri İlişkileri'
    };
    return config.components.map(id => names[id] || id);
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
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400 to-rose-600 flex items-center justify-center shadow-lg shadow-rose-500/30">
              <span className="text-xl">🔗</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Kısayol Seçenekleri</h2>
              <p className="text-slate-500 text-xs">Kısayol ve ek ayarları yapılandırın</p>
            </div>
          </div>
        </motion.div>

        {/* Shortcut Options */}
        <motion.div 
          className="space-y-3 mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Desktop Shortcut */}
          <label className="flex items-center gap-3 p-3 bg-white rounded-xl border-2 border-slate-200 hover:border-sky-300 cursor-pointer transition-all group">
            <input
              type="checkbox"
              checked={config.createDesktopShortcut}
              onChange={(e) => updateConfig({ createDesktopShortcut: e.target.checked })}
              className="custom-checkbox"
            />
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-sky-100 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Masaüstü Kısayolu</h4>
              <p className="text-xs text-slate-500">Masaüstüne EmirERP kısayolu oluştur</p>
            </div>
          </label>

          {/* Start Menu Shortcut */}
          <label className="flex items-center gap-3 p-3 bg-white rounded-xl border-2 border-slate-200 hover:border-sky-300 cursor-pointer transition-all group">
            <input
              type="checkbox"
              checked={config.createStartMenuShortcut}
              onChange={(e) => updateConfig({ createStartMenuShortcut: e.target.checked })}
              className="custom-checkbox"
            />
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Başlat Menüsü Kısayolu</h4>
              <p className="text-xs text-slate-500">Başlat menüsüne EmirERP klasörü oluştur</p>
            </div>
          </label>

          {/* Launch After Install */}
          <label className="flex items-center gap-3 p-3 bg-white rounded-xl border-2 border-slate-200 hover:border-sky-300 cursor-pointer transition-all group">
            <input
              type="checkbox"
              checked={config.launchAfterInstall}
              onChange={(e) => updateConfig({ launchAfterInstall: e.target.checked })}
              className="custom-checkbox"
            />
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">Kurulumdan Sonra Başlat</h4>
              <p className="text-xs text-slate-500">Kurulum tamamlandıktan sonra EmirERP'yi otomatik başlat</p>
            </div>
          </label>
        </motion.div>

        {/* Summary */}
        <motion.div 
          className="bg-gradient-to-br from-sky-50 to-indigo-50 rounded-xl p-4 border border-sky-100"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2 text-sm">
            <span className="text-base">📋</span>
            Kurulum Özeti
          </h3>
          
          <div className="space-y-2 text-xs">
            <div className="flex items-start gap-2">
              <span className="text-sky-500 font-bold">📁</span>
              <div className="flex-1 min-w-0">
                <p className="text-slate-500">Kurulum Yolu:</p>
                <p className="font-medium text-slate-800 break-all text-xs">{config.installPath}</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span className="text-sky-500 font-bold">🧩</span>
              <div>
                <p className="text-slate-500">Yüklenecek Bileşenler:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {getComponentNames().map(name => (
                    <span key={name} className="px-1.5 py-0.5 bg-white text-sky-700 text-[10px] rounded-full border border-sky-200">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span className="text-sky-500 font-bold">🔗</span>
              <div>
                <p className="text-slate-500">Kısayollar:</p>
                <p className="font-medium text-slate-800">
                  {config.createDesktopShortcut && 'Masaüstü'}
                  {config.createDesktopShortcut && config.createStartMenuShortcut && ', '}
                  {config.createStartMenuShortcut && 'Başlat Menüsü'}
                  {!config.createDesktopShortcut && !config.createStartMenuShortcut && 'Kısayol oluşturulmayacak'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fixed Footer Actions */}
      <motion.div 
        className="flex-shrink-0 flex items-center justify-between p-4 border-t border-slate-100 bg-white/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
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
          onClick={startInstall}
          className="btn-success flex items-center gap-2 px-6"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Kurulumu Başlat</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
