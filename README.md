# EmirERP Kurulum Sihirbazı

Profesyonel, modern ve kullanıcı dostu bir Windows kurulum sihirbazı.

![EmirERP](assets/icon.svg)

## Özellikler

- 🎨 **Modern UI** - Açık renkli, şık ve profesyonel arayüz
- 📱 **7 Adımlı Kurulum** - Hoş geldiniz, lisans, yol seçimi, bileşenler, kısayollar, kurulum, tamamlanma
- ✨ **Animasyonlar** - Framer Motion ile akıcı geçişler
- 🖥️ **Windows Uyumlu** - Windows 10 ve 11 için optimize edilmiş
- 📁 **Masaüstü İkonu** - Otomatik kısayol oluşturma
- 🔧 **Modül Seçimi** - İstenen bileşenleri seçme imkanı

## Teknolojiler

- **Electron** - Cross-platform masaüstü uygulama
- **React 18** - Modern UI framework
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animasyonlar
- **Vite** - Hızlı build aracı

## Kurulum

### Gereksinimler

- Node.js 18+ 
- npm veya yarn

### Geliştirme

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme modunda çalıştır
npm run dev
```

### Build

```bash
# Production build
npm run build

# Windows installer oluştur
npm run dist:win
```

## Proje Yapısı

```
kurulum_sihirbazi/
├── assets/                 # İkonlar ve görseller
├── src/
│   ├── main/              # Electron ana süreç
│   │   ├── main.ts        # Ana giriş noktası
│   │   └── preload.ts     # Preload script
│   └── renderer/          # React UI
│       ├── components/    # UI bileşenleri
│       │   ├── steps/     # Kurulum adımları
│       │   ├── TitleBar.tsx
│       │   └── Sidebar.tsx
│       ├── styles/        # CSS dosyaları
│       ├── types/         # TypeScript tipleri
│       ├── App.tsx        # Ana uygulama
│       └── main.tsx       # React giriş noktası
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Kurulum Adımları

1. **Hoş Geldiniz** - Kullanıcıyı karşılama ve özellik tanıtımı
2. **Lisans Sözleşmesi** - EULA kabul ekranı
3. **Kurulum Yeri** - Hedef klasör seçimi ve disk kontrolü
4. **Bileşen Seçimi** - Modül ve özellik seçimi
5. **Kısayol Seçenekleri** - Masaüstü/Başlat menüsü kısayolları
6. **Kurulum** - İlerleme çubuğu ve günlük
7. **Tamamlama** - Başarı mesajı ve başlatma seçenekleri

## Özelleştirme

### Logo Değiştirme

`assets/icon.svg` dosyasını kendi logonuzla değiştirin. Windows installer için `.ico` formatında da eklemeniz önerilir.

### Renk Şeması

`tailwind.config.js` dosyasındaki `colors` bölümünü düzenleyerek renkleri özelleştirebilirsiniz.

### Lisans Metni

`src/renderer/components/steps/LicenseStep.tsx` dosyasındaki `LICENSE_TEXT` değişkenini düzenleyin.

## ERP Entegrasyonu

Bu kurulum sihirbazını ERP sisteminize entegre etmek için:

1. `src/main/main.ts` dosyasındaki `install:start` handler'ını gerçek kurulum mantığıyla değiştirin
2. Kurulum dosyalarınızı `resources/` klasörüne ekleyin
3. `electron-builder` yapılandırmasını güncelleyin

## Lisans

MIT © EmirERP

## Destek

Sorularınız için: destek@emirerp.com
