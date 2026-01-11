import { motion } from 'framer-motion';
import { InstallConfig } from '../../App';

interface StepProps {
  config: InstallConfig;
  updateConfig: (updates: Partial<InstallConfig>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export default function WelcomeStep({ nextStep }: StepProps) {
  const features = [
    { icon: '📊', title: 'Kapsamlı Raporlama', desc: 'Gelişmiş raporlama ve analiz araçları' },
    { icon: '🔒', title: 'Güvenli Altyapı', desc: 'En üst düzey veri güvenliği' },
    { icon: '⚡', title: 'Yüksek Performans', desc: 'Hızlı ve optimize edilmiş sistem' },
    { icon: '🔄', title: 'Kolay Entegrasyon', desc: 'Mevcut sistemlerle sorunsuz çalışma' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Header */}
        <motion.div 
          className="text-center mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Logo */}
          <motion.div 
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 rounded-2xl shadow-2xl shadow-blue-500/40 mb-4"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          >
            <span className="text-4xl font-bold text-white">E</span>
          </motion.div>

          <motion.h1 
            className="text-3xl font-bold gradient-text mb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            EmirERP'ye Hoş Geldiniz
          </motion.h1>
          
          <motion.p 
            className="text-slate-600 text-base max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Kurulum sihirbazı, EmirERP sistemini bilgisayarınıza yüklemenize yardımcı olacaktır.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-2 gap-3 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-gradient-to-br from-white to-slate-50 rounded-xl p-3 border border-slate-100 hover:border-sky-200 hover:shadow-lg transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -2 }}
            >
              <span className="text-2xl mb-2 block group-hover:scale-110 transition-transform">
                {feature.icon}
              </span>
              <h3 className="font-semibold text-slate-800 text-sm mb-1">{feature.title}</h3>
              <p className="text-xs text-slate-500">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Box */}
        <motion.div 
          className="bg-gradient-to-r from-sky-50 to-indigo-50 rounded-xl p-3 border border-sky-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
              <span className="text-lg">💡</span>
            </div>
            <div>
              <p className="text-sm text-slate-600">
                <strong className="text-sky-700">İpucu:</strong> Kurulum yaklaşık 5 dakika sürecektir. 
                Tüm açık uygulamaları kapatmanız önerilir.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fixed Footer Actions */}
      <motion.div 
        className="flex-shrink-0 flex items-center justify-between p-4 border-t border-slate-100 bg-white/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <div className="text-sm text-slate-500">
          <span className="font-medium">Sürüm:</span> 1.0.0
        </div>
        
        <motion.button
          onClick={nextStep}
          className="btn-primary flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>Başla</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </motion.button>
      </motion.div>
    </div>
  );
}
