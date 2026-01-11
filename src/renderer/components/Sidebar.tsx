import { motion } from 'framer-motion';

interface Step {
  id: number;
  name: string;
  icon: string;
}

interface SidebarProps {
  steps: Step[];
  currentStep: number;
  onStepClick: (step: number) => void;
  isInstalling: boolean;
  installComplete: boolean;
}

export default function Sidebar({ steps, currentStep, onStepClick, isInstalling, installComplete }: SidebarProps) {
  const getStepStatus = (stepId: number) => {
    if (installComplete && stepId === 7) return 'completed';
    if (stepId < currentStep) return 'completed';
    if (stepId === currentStep) return 'active';
    return 'pending';
  };

  return (
    <aside className="w-64 bg-white/60 backdrop-blur-lg border-r border-slate-200/60 p-4 flex flex-col">
      {/* Header */}
      <div className="mb-6 px-2">
        <h2 className="text-lg font-bold text-slate-800">Kurulum Adımları</h2>
        <p className="text-xs text-slate-500 mt-1">
          Adım {currentStep} / {steps.length}
        </p>
        {/* Progress Bar */}
        <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-sky-500 to-blue-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / steps.length) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Steps List */}
      <nav className="flex-1 space-y-1">
        {steps.map((step, index) => {
          const status = getStepStatus(step.id);
          const isClickable = step.id <= currentStep && !isInstalling;

          return (
            <motion.button
              key={step.id}
              onClick={() => isClickable && onStepClick(step.id)}
              disabled={!isClickable}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200
                ${status === 'active' 
                  ? 'bg-gradient-to-r from-sky-500/10 to-blue-500/10 border border-sky-200' 
                  : status === 'completed'
                  ? 'bg-emerald-50/50 hover:bg-emerald-50'
                  : 'hover:bg-slate-50'
                }
                ${isClickable ? 'cursor-pointer' : 'cursor-default'}
              `}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={isClickable ? { x: 4 } : {}}
            >
              {/* Step Number/Icon */}
              <div className={`
                step-indicator flex-shrink-0
                ${status === 'active' ? 'step-active' : ''}
                ${status === 'completed' ? 'step-completed' : ''}
                ${status === 'pending' ? 'step-pending' : ''}
              `}>
                {status === 'completed' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span>{step.id}</span>
                )}
              </div>

              {/* Step Info */}
              <div className="flex-1 min-w-0">
                <p className={`
                  text-sm font-medium truncate
                  ${status === 'active' ? 'text-sky-700' : ''}
                  ${status === 'completed' ? 'text-emerald-700' : ''}
                  ${status === 'pending' ? 'text-slate-400' : ''}
                `}>
                  {step.name}
                </p>
              </div>

              {/* Step Icon */}
              <span className="text-base opacity-60">{step.icon}</span>
            </motion.button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-slate-200/60">
        <div className="flex items-center gap-2 px-2 text-xs text-slate-500">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Windows 10/11 Uyumlu</span>
        </div>
      </div>
    </aside>
  );
}
