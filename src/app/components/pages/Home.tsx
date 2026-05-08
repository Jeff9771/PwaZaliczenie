// Strona glowna - landing page z hero section i feature cards
import { motion } from 'motion/react';
import { Layers, Zap, Box, Sparkles } from 'lucide-react';
import { PWAInfoBanner } from '../pwa/PWAInfoBanner';

export function Home() {
  // Funkcje drukarni - mozna pozniej wyniesc do osobnego pliku z danymi
  const features = [
    {
      icon: Layers,
      title: 'Druk warstwowy FDM',
      description: 'Precyzyjny druk metodą nakładania warstw z różnorodnych materiałów',
      color: 'amber'
    },
    {
      icon: Zap,
      title: 'Szybka realizacja',
      description: 'Ekspresowe prototypowanie i produkcja małoseryjnych projektów',
      color: 'emerald'
    },
    {
      icon: Box,
      title: 'Niestandardowe wymiary',
      description: 'Możliwość druku obiektów od miniaturowych po wielkoformatowe',
      color: 'amber'
    },
    {
      icon: Sparkles,
      title: 'Materiały specjalistyczne',
      description: 'PLA, PETG, ABS, TPU i materiały kompozytowe z włóknem węglowym',
      color: 'emerald'
    }
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-stone-50 to-emerald-50">
      {/* Efekty gradientowe w tle - dla ladniejszego wygladu */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-amber-200/20 blur-3xl rounded-full" />
      <div className="absolute bottom-40 left-20 w-80 h-80 bg-emerald-200/20 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 py-24">
        {/* Hero section z animacjami */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2 border border-amber-300 rounded-full mb-8 bg-white/80 shadow-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span style={{ fontFamily: 'Quicksand, sans-serif' }} className="text-sm text-amber-800 font-semibold">
              Profesjonalny druk 3D
            </span>
          </motion.div>

          <motion.h1
            className="mb-6"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-6xl md:text-7xl font-bold mb-4 leading-tight text-stone-900">
              Twórz coś
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-emerald-600 to-amber-600">
                wyjątkowego
              </span>
            </div>
          </motion.h1>

          <motion.p
            className="text-xl text-stone-600 max-w-2xl mx-auto mb-12"
            style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 400 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Przekształcamy Twoje cyfrowe projekty w rzeczywistość dzięki najnowocześniejszej technologii druku 3D.
            Od prototypów po finalne produkty.
          </motion.p>

          <motion.div
            className="flex gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <a
              href="/produkty"
              className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-all"
              style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 700 }}
            >
              <span className="relative z-10 text-white">Odwiedź sklep</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <a
              href="/kontakt"
              className="group relative px-8 py-4 border-2 border-stone-300 hover:border-amber-500 transition-colors rounded-full overflow-hidden bg-white"
              style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 700 }}
            >
              <span className="relative z-10 text-stone-700 group-hover:text-amber-700">Kontakt</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Karty z funkcjami - grid responsywny */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative p-8 rounded-3xl bg-white border border-stone-200 shadow-sm hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <div className={`w-14 h-14 rounded-2xl mb-4 flex items-center justify-center ${
                feature.color === 'amber' ? 'bg-amber-100' : 'bg-emerald-100'
              }`}>
                <feature.icon
                  className={`w-7 h-7 ${
                    feature.color === 'amber' ? 'text-amber-600' : 'text-emerald-600'
                  }`}
                  strokeWidth={2}
                />
              </div>

              <h3
                className="text-lg mb-3 text-stone-900"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }}
              >
                {feature.title}
              </h3>

              <p
                className="text-sm text-stone-600 leading-relaxed"
                style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 400 }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Sekcja ze statystykami - liczby troche na wyrost ale fajnie wygladaja :) */}
        <motion.div
          className="relative rounded-3xl border border-stone-200 bg-white shadow-lg p-12 overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-200/20 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-200/20 blur-3xl rounded-full" />

          <div className="relative z-10 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div
                className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-br from-amber-600 to-amber-700"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                500+
              </div>
              <div
                className="text-stone-600"
                style={{ fontFamily: 'Quicksand, sans-serif', fontSize: '14px', fontWeight: 500 }}
              >
                Zrealizowanych projektów
              </div>
            </div>

            <div>
              <div
                className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-br from-emerald-600 to-emerald-700"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                24H
              </div>
              <div
                className="text-stone-600"
                style={{ fontFamily: 'Quicksand, sans-serif', fontSize: '14px', fontWeight: 500 }}
              >
                Ekspresowa realizacja
              </div>
            </div>

            <div>
              <div
                className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-br from-amber-600 to-emerald-600"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                15+
              </div>
              <div
                className="text-stone-600"
                style={{ fontFamily: 'Quicksand, sans-serif', fontSize: '14px', fontWeight: 500 }}
              >
                Rodzajów materiałów
              </div>
            </div>
          </div>
        </motion.div>

        {/* Banner informujacy o statusie PWA */}
        <PWAInfoBanner />
      </div>
    </div>
  );
}
