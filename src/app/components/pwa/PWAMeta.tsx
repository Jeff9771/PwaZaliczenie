import { Helmet } from 'react-helmet-async';

export function PWAMeta() {
  return (
    <Helmet>
      {/* PWA Manifest */}
      <link rel="manifest" href="/manifest.webmanifest" />

      {/* Theme Color */}
      <meta name="theme-color" content="#f59e0b" />

      {/* Apple Touch Icons */}
      <link rel="apple-touch-icon" href="/icon-192.png" />
      <link rel="apple-touch-icon" sizes="192x192" href="/icon-192.png" />
      <link rel="apple-touch-icon" sizes="512x512" href="/icon-512.png" />

      {/* Apple Mobile Web App */}
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content="DuoRealm" />

      {/* Mobile Optimization */}
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" />

      {/* MS Tile */}
      <meta name="msapplication-TileColor" content="#f59e0b" />
      <meta name="msapplication-TileImage" content="/icon-192.png" />

      {/* Description */}
      <meta name="description" content="Sklep z drukami 3D - figurki, gaming i dodatki do wnętrz" />
    </Helmet>
  );
}
