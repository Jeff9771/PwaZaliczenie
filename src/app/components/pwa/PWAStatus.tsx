import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export function PWAStatus() {
  const [status, setStatus] = useState({
    serviceWorker: false,
    manifest: false,
    https: false,
    standalone: false
  });

  useEffect(() => {
    // Sprawdź Service Worker
    const checkServiceWorker = 'serviceWorker' in navigator;

    // Sprawdź manifest
    const checkManifest = () => {
      const link = document.querySelector('link[rel="manifest"]');
      return !!link;
    };

    // Sprawdź HTTPS
    const checkHttps = window.location.protocol === 'https:' || window.location.hostname === 'localhost';

    // Sprawdź czy działa w trybie standalone
    const checkStandalone = window.matchMedia('(display-mode: standalone)').matches;

    setStatus({
      serviceWorker: checkServiceWorker,
      manifest: checkManifest(),
      https: checkHttps,
      standalone: checkStandalone
    });
  }, []);

  // Pokaż tylko w trybie development lub gdy jest problem
  if (status.serviceWorker && status.manifest && status.https && !status.standalone) {
    return null;
  }

  return (
    <div className="fixed bottom-20 left-4 right-4 md:left-auto md:right-4 md:max-w-sm bg-white border border-stone-200 rounded-xl shadow-lg p-4 z-40 text-xs">
      <h4 className="font-semibold mb-2 text-stone-900">Status PWA</h4>
      <div className="space-y-1">
        <StatusItem
          label="Service Worker"
          status={status.serviceWorker}
        />
        <StatusItem
          label="Manifest"
          status={status.manifest}
        />
        <StatusItem
          label="HTTPS/Localhost"
          status={status.https}
          warning={!status.https ? "PWA wymaga HTTPS" : undefined}
        />
        <StatusItem
          label="Tryb Standalone"
          status={status.standalone}
          info={!status.standalone ? "Aplikacja nie jest zainstalowana" : undefined}
        />
      </div>
    </div>
  );
}

function StatusItem({
  label,
  status,
  warning,
  info
}: {
  label: string;
  status: boolean;
  warning?: string;
  info?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      {status ? (
        <CheckCircle className="w-4 h-4 text-emerald-600" />
      ) : warning ? (
        <XCircle className="w-4 h-4 text-red-600" />
      ) : (
        <AlertCircle className="w-4 h-4 text-amber-600" />
      )}
      <span className="text-stone-700">
        {label}
      </span>
      {(warning || info) && (
        <span className="text-stone-500 text-[10px]">
          ({warning || info})
        </span>
      )}
    </div>
  );
}
