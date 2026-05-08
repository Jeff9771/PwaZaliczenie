// Glowny layout aplikacji - nawigacja, footer i komponenty PWA
import { Outlet, NavLink } from 'react-router';
import { Layers, Box } from 'lucide-react';

// Komponenty PWA - wszystkie zwiazane z Progressive Web App
import { InstallPWA } from '../pwa/InstallPWA';
import { PWAMeta } from '../pwa/PWAMeta';
import { PWAStatus } from '../pwa/PWAStatus';
import { OfflineIndicator } from '../pwa/OfflineIndicator';

export function Layout() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Meta tagi dla PWA - manifest, apple touch icons itd */}
      <PWAMeta />

      {/* Wskaznik polaczenia - pokazuje sie tylko jak zmieni sie status */}
      <OfflineIndicator />

      {/* Nawigacja - fixed zeby byla zawsze widoczna */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo firmy z ikonkami */}
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <Box className="w-8 h-8 text-amber-600 transition-transform group-hover:rotate-12" strokeWidth={1.5} />
                <Layers className="w-4 h-4 text-emerald-600 absolute -bottom-1 -right-1" strokeWidth={2} />
              </div>
              <div>
                <h1 className="font-bold text-xl tracking-tight" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  duo<span className="text-amber-600">realm</span><span className="text-emerald-600">craft</span>
                </h1>
                <div className="text-[10px] text-stone-500 tracking-wide" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                  3D printing studio
                </div>
              </div>
            </div>

            {/* Linki nawigacyjne - NavLink automatycznie dodaje active class */}
            <div className="flex gap-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-5 py-2 rounded-full transition-all ${
                    isActive
                      ? 'bg-amber-100 text-amber-800'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`
                }
                style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 600 }}
              >
                Home
              </NavLink>

              <NavLink
                to="/produkty"
                className={({ isActive }) =>
                  `px-5 py-2 rounded-full transition-all ${
                    isActive
                      ? 'bg-amber-100 text-amber-800'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`
                }
                style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 600 }}
              >
                Sklep
              </NavLink>

              <NavLink
                to="/kontakt"
                className={({ isActive }) =>
                  `px-5 py-2 rounded-full transition-all ${
                    isActive
                      ? 'bg-amber-100 text-amber-800'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                  }`
                }
                style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 600 }}
              >
                Kontakt
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Glowna zawartosc - pt-20 zeby nie nachodzila na navbar */}
      <main className="pt-20">
        <Outlet />
      </main>

      {/* Stopka */}
      <footer className="border-t border-stone-200 mt-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex justify-between items-center">
            <div style={{ fontFamily: 'Quicksand, sans-serif' }} className="text-sm text-stone-500">
              © 2026 duorealmcraft. Wszystkie prawa zastrzeżone.
            </div>
            <div className="flex gap-4 text-xs text-stone-400" style={{ fontFamily: 'Quicksand, sans-serif' }}>
              <span className="text-amber-600/60">Technologia</span>
              <span>•</span>
              <span className="text-emerald-600/60">Kreatywność</span>
              <span>•</span>
              <span className="text-amber-600/60">Precyzja</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Banner instalacji PWA - pokazuje sie tylko jesli przeglądarka wspiera */}
      <InstallPWA />

      {/* Status PWA - do debugowania, mozna later usunac jak bedzie dzialac */}
      <PWAStatus />
    </div>
  );
}
