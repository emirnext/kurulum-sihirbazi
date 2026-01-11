import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TitleBar from './components/TitleBar';
import Sidebar from './components/Sidebar';
import WelcomeStep from './components/steps/WelcomeStep';
import LicenseStep from './components/steps/LicenseStep';
import PathStep from './components/steps/PathStep';
import ComponentsStep from './components/steps/ComponentsStep';
import ShortcutsStep from './components/steps/ShortcutsStep';
import InstallStep from './components/steps/InstallStep';
import CompleteStep from './components/steps/CompleteStep';

export interface InstallConfig {
  installPath: string;
  components: string[];
  createDesktopShortcut: boolean;
  createStartMenuShortcut: boolean;
  launchAfterInstall: boolean;
}

const STEPS = [
  { id: 1, name: 'Hoş Geldiniz', icon: '👋' },
  { id: 2, name: 'Lisans Sözleşmesi', icon: '📜' },
  { id: 3, name: 'Kurulum Yeri', icon: '📁' },
  { id: 4, name: 'Bileşenler', icon: '🧩' },
  { id: 5, name: 'Kısayollar', icon: '🔗' },
  { id: 6, name: 'Kurulum', icon: '⚙️' },
  { id: 7, name: 'Tamamlandı', icon: '✅' },
];

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [config, setConfig] = useState<InstallConfig>({
    installPath: 'C:\\Program Files\\EmirERP',
    components: ['core', 'database', 'reporting', 'ui'],
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    launchAfterInstall: true,
  });
  const [isInstalling, setIsInstalling] = useState(false);
  const [installComplete, setInstallComplete] = useState(false);

  const updateConfig = useCallback((updates: Partial<InstallConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  }, []);

  const nextStep = useCallback(() => {
    if (currentStep < STEPS.length) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep]);

  const prevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const goToStep = useCallback((step: number) => {
    if (step <= currentStep && !isInstalling) {
      setCurrentStep(step);
    }
  }, [currentStep, isInstalling]);

  const startInstall = useCallback(() => {
    setIsInstalling(true);
    setCurrentStep(6);
  }, []);

  const onInstallComplete = useCallback(() => {
    setIsInstalling(false);
    setInstallComplete(true);
    setCurrentStep(7);
  }, []);

  const renderStep = () => {
    const pageVariants = {
      initial: { opacity: 0, x: 30 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -30 }
    };

    const commonProps = {
      config,
      updateConfig,
      nextStep,
      prevStep,
    };

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="h-full"
        >
          {currentStep === 1 && <WelcomeStep {...commonProps} />}
          {currentStep === 2 && <LicenseStep {...commonProps} />}
          {currentStep === 3 && <PathStep {...commonProps} />}
          {currentStep === 4 && <ComponentsStep {...commonProps} />}
          {currentStep === 5 && <ShortcutsStep {...commonProps} startInstall={startInstall} />}
          {currentStep === 6 && <InstallStep {...commonProps} onComplete={onInstallComplete} />}
          {currentStep === 7 && <CompleteStep {...commonProps} />}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-sky-50 to-indigo-50">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-sky-200/40 to-blue-300/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-indigo-200/40 to-purple-300/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-sky-100/20 to-indigo-100/20 rounded-full blur-3xl" />
      </div>

      <TitleBar />
      
      <div className="flex-1 flex overflow-hidden relative z-10">
        <Sidebar 
          steps={STEPS} 
          currentStep={currentStep} 
          onStepClick={goToStep}
          isInstalling={isInstalling}
          installComplete={installComplete}
        />
        
        <main className="flex-1 p-6 overflow-hidden">
          <div className="h-full bg-white/70 backdrop-blur-xl rounded-2xl shadow-soft-lg border border-white/60 overflow-hidden">
            {renderStep()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
