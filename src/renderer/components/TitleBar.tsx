import { motion } from 'framer-motion';

export default function TitleBar() {
  const handleMinimize = () => {
    window.electronAPI?.minimizeWindow();
  };

  const handleClose = () => {
    window.electronAPI?.closeWindow();
  };

  return (
    <div className="title-bar h-12 bg-white/80 backdrop-blur-lg border-b border-slate-200/60 flex items-center justify-between px-4 relative z-50">
      {/* Logo and Title */}
      <div className="flex items-center gap-3">
        <motion.div 
          className="w-8 h-8 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-sky-500/30"
          whileHover={{ scale: 1.05, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <span className="text-white font-bold text-sm">E</span>
        </motion.div>
        <div>
          <h1 className="text-sm font-bold text-slate-800">EmirERP</h1>
          <p className="text-[10px] text-slate-500 -mt-0.5">Kurulum Sihirbazı</p>
        </div>
      </div>

      {/* Version Badge */}
      <div className="absolute left-1/2 -translate-x-1/2 hidden sm:block">
        <span className="px-3 py-1 bg-gradient-to-r from-sky-100 to-indigo-100 text-sky-700 text-xs font-medium rounded-full border border-sky-200/50">
          v1.0.0
        </span>
      </div>

      {/* Window Controls */}
      <div className="flex items-center gap-2">
        <motion.button
          onClick={handleMinimize}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </motion.button>
        
        <motion.button
          onClick={handleClose}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-red-500 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
