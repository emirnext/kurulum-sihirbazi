import { useState } from 'react';
import { motion } from 'framer-motion';
import { InstallConfig } from '../../App';

interface StepProps {
  config: InstallConfig;
  updateConfig: (updates: Partial<InstallConfig>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

const LICENSE_TEXT = `EmirERP Yazılım Lisans Sözleşmesi

Son Güncelleme: Ocak 2026

Bu Yazılım Lisans Sözleşmesi ("Sözleşme"), EmirERP yazılımının ("Yazılım") kullanımını düzenler.

1. LİSANS VERİLMESİ
EmirERP, bu Sözleşme'nin şartlarına uymanız koşuluyla, Yazılımı yükleme ve kullanma konusunda size sınırlı, münhasır olmayan, devredilemez bir lisans vermektedir.

2. FİKRİ MÜLKİYET HAKLARI
Yazılım ve tüm kopyaları, EmirERP'nin mülkiyetinde kalır. Yazılım, telif hakkı yasaları ve uluslararası telif hakkı anlaşmaları ile korunmaktadır.

3. KISITLAMALAR
Aşağıdaki eylemleri gerçekleştiremezsiniz:
• Yazılımı kopyalamak, değiştirmek veya dağıtmak
• Yazılımı tersine mühendislik yapmak veya kaynak kodunu çıkarmaya çalışmak
• Yazılımı kiraya vermek, ödünç vermek veya alt lisanslamak
• Yazılımdaki telif hakkı veya diğer mülkiyet bildirimlerini kaldırmak

4. GARANTİ REDDİ
Yazılım "OLDUĞU GİBİ" sağlanmaktadır. EmirERP, açık veya zımni hiçbir garanti vermemektedir.

5. SORUMLULUK SINIRLAMASI
EmirERP, Yazılımın kullanımından kaynaklanan herhangi bir dolaylı, özel, arızi veya sonuç olarak ortaya çıkan zararlardan sorumlu olmayacaktır.

6. SÜRE VE FESİH
Bu lisans, feshedilene kadar geçerlidir. Bu Sözleşme'nin herhangi bir hükmüne uymamanız halinde lisansınız otomatik olarak sona erecektir.

7. GENEL HÜKÜMLER
Bu Sözleşme, taraflar arasındaki tam anlaşmayı oluşturur. Bu Sözleşme'nin herhangi bir hükmünün geçersiz bulunması, diğer hükümlerin geçerliliğini etkilemeyecektir.

Bu Sözleşme, Türkiye Cumhuriyeti kanunlarına tabidir.

EmirERP - Tüm Hakları Saklıdır © 2026
`;

export default function LicenseStep({ nextStep, prevStep }: StepProps) {
  const [accepted, setAccepted] = useState(false);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const isAtBottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 50;
    if (isAtBottom) {
      setHasScrolledToBottom(true);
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
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <span className="text-xl">📜</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Lisans Sözleşmesi</h2>
              <p className="text-slate-500 text-xs">Lütfen lisans koşullarını okuyun ve kabul edin</p>
            </div>
          </div>
        </motion.div>

        {/* License Text */}
        <motion.div 
          className="mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div 
            className="h-48 bg-white rounded-xl border-2 border-slate-200 p-4 overflow-y-auto text-sm text-slate-600 leading-relaxed"
            onScroll={handleScroll}
          >
            <pre className="whitespace-pre-wrap font-sans text-xs">{LICENSE_TEXT}</pre>
          </div>
        </motion.div>

        {/* Scroll Hint */}
        {!hasScrolledToBottom && (
          <motion.div 
            className="text-center mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 text-xs text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full">
              <svg className="w-3 h-3 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              Sözleşmenin tamamını okumak için aşağı kaydırın
            </span>
          </motion.div>
        )}

        {/* Accept Checkbox */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="custom-checkbox"
            />
            <span className="text-slate-700 text-sm group-hover:text-sky-600 transition-colors">
              <strong>Lisans sözleşmesini okudum ve kabul ediyorum</strong>
            </span>
          </label>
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
          disabled={!accepted}
          className="btn-primary flex items-center gap-2"
          whileHover={accepted ? { scale: 1.02 } : {}}
          whileTap={accepted ? { scale: 0.98 } : {}}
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
