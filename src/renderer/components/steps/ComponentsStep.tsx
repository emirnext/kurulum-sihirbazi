import { motion } from 'framer-motion';
import { InstallConfig } from '../../App';

interface StepProps {
  config: InstallConfig;
  updateConfig: (updates: Partial<InstallConfig>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

interface Component {
  id: string;
  name: string;
  description: string;
  size: string;
  icon: string;
  required?: boolean;
}

const AVAILABLE_COMPONENTS: Component[] = [
  {
    id: 'core',
    name: 'Ana Sistem',
    description: 'EmirERP temel modülleri ve çekirdek işlevler',
    size: '150 MB',
    icon: '🏢',
    required: true
  },
  {
    id: 'database',
    name: 'Veritabanı Modülü',
    description: 'SQL Server bağlantısı ve veri yönetimi',
    size: '80 MB',
    icon: '🗄️',
    required: true
  },
  {
    id: 'reporting',
    name: 'Raporlama Modülü',
    description: 'Gelişmiş raporlar, grafikler ve analizler',
    size: '120 MB',
    icon: '📊'
  },
  {
    id: 'ui',
    name: 'Kullanıcı Arayüzü',
    description: 'Modern ve kullanıcı dostu arayüz bileşenleri',
    size: '60 MB',
    icon: '🎨',
    required: true
  },
  {
    id: 'finance',
    name: 'Finans Modülü',
    description: 'Muhasebe, faturalama ve finansal yönetim',
    size: '90 MB',
    icon: '💰'
  },
  {
    id: 'inventory',
    name: 'Stok Yönetimi',
    description: 'Envanter takibi ve depo yönetimi',
    size: '70 MB',
    icon: '📦'
  },
  {
    id: 'hr',
    name: 'İnsan Kaynakları',
    description: 'Personel yönetimi ve bordro işlemleri',
    size: '55 MB',
    icon: '👥'
  },
  {
    id: 'crm',
    name: 'Müşteri İlişkileri',
    description: 'CRM modülü ve müşteri takibi',
    size: '65 MB',
    icon: '🤝'
  }
];

export default function ComponentsStep({ config, updateConfig, nextStep, prevStep }: StepProps) {
  const toggleComponent = (componentId: string) => {
    const component = AVAILABLE_COMPONENTS.find(c => c.id === componentId);
    if (component?.required) return;

    const newComponents = config.components.includes(componentId)
      ? config.components.filter(c => c !== componentId)
      : [...config.components, componentId];
    
    updateConfig({ components: newComponents });
  };

  const selectAll = () => {
    updateConfig({ components: AVAILABLE_COMPONENTS.map(c => c.id) });
  };

  const selectMinimum = () => {
    updateConfig({ components: AVAILABLE_COMPONENTS.filter(c => c.required).map(c => c.id) });
  };

  const calculateTotalSize = () => {
    const total = config.components.reduce((sum, id) => {
      const component = AVAILABLE_COMPONENTS.find(c => c.id === id);
      if (component) {
        const size = parseInt(component.size);
        return sum + size;
      }
      return sum;
    }, 0);
    return `${total} MB`;
  };

  return (
    <div className="h-full flex flex-col">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Header */}
        <motion.div 
          className="mb-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
                <span className="text-xl">🧩</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">Bileşen Seçimi</h2>
                <p className="text-slate-500 text-xs">Yüklemek istediğiniz modülleri seçin</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-2">
              <motion.button
                onClick={selectAll}
                className="px-2 py-1 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Tümünü Seç
              </motion.button>
              <motion.button
                onClick={selectMinimum}
                className="px-2 py-1 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Minimum
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Components Grid */}
        <motion.div 
          className="mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="grid grid-cols-2 gap-2">
            {AVAILABLE_COMPONENTS.map((component, index) => {
              const isSelected = config.components.includes(component.id);
              
              return (
                <motion.div
                  key={component.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.03 }}
                >
                  <label
                    className={`
                      block p-3 rounded-xl border-2 cursor-pointer transition-all duration-200
                      ${isSelected 
                        ? 'bg-gradient-to-br from-sky-50 to-blue-50 border-sky-300 shadow-md' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                      }
                      ${component.required ? 'cursor-default' : 'cursor-pointer'}
                    `}
                    onClick={() => toggleComponent(component.id)}
                  >
                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}}
                        disabled={component.required}
                        className="custom-checkbox mt-0.5 w-4 h-4"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 mb-0.5">
                          <span className="text-base">{component.icon}</span>
                          <h4 className="font-semibold text-slate-800 text-xs truncate">{component.name}</h4>
                          {component.required && (
                            <span className="px-1.5 py-0.5 text-[8px] font-medium bg-amber-100 text-amber-700 rounded-full">
                              Zorunlu
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 line-clamp-1">{component.description}</p>
                        <p className="text-[10px] font-medium text-slate-400">{component.size}</p>
                      </div>
                    </div>
                  </label>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Total Size Info */}
        <motion.div 
          className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-3 border border-slate-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center">
                <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-slate-500">Toplam Kurulum Boyutu</p>
                <p className="font-bold text-slate-800 text-sm">{calculateTotalSize()}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Seçilen Modül</p>
              <p className="font-bold text-sky-600 text-sm">{config.components.length} / {AVAILABLE_COMPONENTS.length}</p>
            </div>
          </div>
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
