// Banner instalacji PWA - pojawia się automatycznie gdy przeglądarka wykryje ze aplikacja moze byc zainstalowana
import { useState, useEffect } from 'react';
import { X, Download } from 'lucide-react';

// Event z Chrome API dla PWA - nie ma w standardowych typach
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Nasłuchuj eventu beforeinstallprompt - wysyła go przeglądarka
    const handler = (e: Event) => {
      e.preventDefault(); // zapobiegamy defaultowemu mini-infobarowi Chrome
      setDeferredPrompt(e as BeforeInstallPromptEvent);

      // Sprawdź czy uzytkownik już nie zamknoł bannera wczesniej
      const dismissed = localStorage.getItem('pwa-install-dismissed');
      if (!dismissed) {
        setShowBanner(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    // Pokaz natywny dialog instalacji
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      console.log('Uzytkownik zaakceptowal instalacje PWA');
    }

    setDeferredPrompt(null);
    setShowBanner(false);
  };

  const handleDismiss = () => {
    setShowBanner(false);
    // Zapamietaj ze user zamknol banner zeby nie pokazywac ponownie
    localStorage.setItem('pwa-install-dismissed', 'true');
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-white border-2 border-amber-400 rounded-2xl shadow-lg p-4 z-50 animate-in slide-in-from-bottom">
      <button
        onClick={handleDismiss}
        className="absolute top-2 right-2 p-1 hover:bg-amber-50 rounded-full transition-colors"
        aria-label="Zamknij"
      >
        <X className="w-4 h-4 text-gray-600" />
      </button>

      <div className="flex items-start gap-3 pr-6">
        <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0">
          <Download className="w-6 h-6 text-white" />
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">
            Zainstaluj aplikację
          </h3>
          <p className="text-sm text-gray-600 mb-3">
            Dodaj DuoRealm Craft do ekranu głównego dla szybszego dostępu
          </p>

          <button
            onClick={handleInstall}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Zainstaluj
          </button>
        </div>
      </div>
    </div>
  );
}
