// Glowny komponent aplikacji - entry point
import { RouterProvider } from 'react-router';
import { HelmetProvider } from 'react-helmet-async'; // do meta tagow w head
import { router } from './routes';
import { usePWA } from './hooks/usePWA'; // rejestracja service workera

export default function App() {
  // Uruchom PWA (service worker)
  usePWA();

  return (
    // Helmet provider musi opakowac cala aplikacje
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  );
}