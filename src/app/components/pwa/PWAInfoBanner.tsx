// Banner na dole strony glownej pokazujacy status PWA i polaczenia
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, Wifi, WifiOff, CheckCircle } from 'lucide-react';

export function PWAInfoBanner() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isInstalled, setIsInstalled] = useState(false);
  const [debugInfo, setDebugInfo] = useState(''); // info do debugowania

  useEffect(() => {
    // Sprawdz czy aplikacja jest zainstalowana - rozne metody dla roznych platform
    const checkInstalled = () => {
      // Chrome/Edge Desktop i Android - standardowa metoda
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;

      // iOS Safari - ma swoje wlasne API
      const isIOS = (navigator as any).standalone === true;

      // Android - czasem mozna sprawdzic przez referrer
      const isAndroid = document.referrer.includes('android-app://');

      // Info do debugowania - mozna usunac pozniej
      const info = `standalone: ${isStandalone}, iOS: ${isIOS}, Android: ${isAndroid}, referrer: ${document.referrer}`;
      setDebugInfo(info);
      console.log('PWA Detection:', info);

      return isStandalone || isIOS || isAndroid;
    };

    setIsInstalled(checkInstalled());

    // Nasluchuj zmian display mode - gdyby sie zmienilo w trakcie dzialania
    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleChange = (e: MediaQueryListEvent) => {
      setIsInstalled(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
    }

    // Nasluchuj zmian polaczenia z internetem
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange);
      }
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <motion.div
      className="mt-16 p-6 rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50/50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4 }}
    >
      <div className="flex flex-col md:flex-row items-center justify-center gap-6">
        {/* Status instalacji */}
        <div className="flex items-center gap-3">
          {isInstalled ? (
            <>
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <div className="text-sm font-semibold text-emerald-700" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                  Uruchomiona jako aplikacja
                </div>
                <div className="text-xs text-stone-500" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                  Tryb standalone (PWA)
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Download className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm font-semibold text-blue-700" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                  Otwarte w przeglądarce
                </div>
                <div className="text-xs text-stone-500" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                  Możesz pobrać jako aplikację
                </div>
              </div>
            </>
          )}
        </div>

        {/* Separator */}
        <div className="hidden md:block w-px h-12 bg-stone-300" />

        {/* Status połączenia */}
        <div className="flex items-center gap-3">
          {isOnline ? (
            <>
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <Wifi className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <div className="text-sm font-semibold text-emerald-700" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                  Online
                </div>
                <div className="text-xs text-stone-500" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                  Połączono z internetem
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <WifiOff className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <div className="text-sm font-semibold text-red-700" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                  Offline
                </div>
                <div className="text-xs text-stone-500" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                  Działa z pamięci cache
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Dodatkowa informacja */}
      <div className="mt-4 pt-4 border-t border-stone-200 text-center">
        <p className="text-xs text-stone-500" style={{ fontFamily: 'Quicksand, sans-serif' }}>
          {isInstalled
            ? '🎉 Świetnie! Możesz korzystać z aplikacji nawet bez internetu'
            : '💡 Ta strona działa jako PWA - pobierz ją aby korzystać offline'
          }
        </p>
        {/* Debug info - usuń po sprawdzeniu */}
        <details className="mt-2">
          <summary className="text-xs text-stone-400 cursor-pointer hover:text-stone-600">
            Info techniczne (debug)
          </summary>
          <p className="text-xs text-stone-400 mt-1 font-mono">
            {debugInfo}
          </p>
        </details>
      </div>
    </motion.div>
  );
}
