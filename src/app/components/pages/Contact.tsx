// Strona kontaktowa z formularzem i infomracjami
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  // Dane formularza - kontrolowane komponenty
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: dodac wysylke emaila lub zapis do bazy
    console.log('Formularz wyslany:', formData);
  };

  // Dane kontaktowe - przykladowe
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'kontakt@duorealmcraft.pl',
      link: 'mailto:kontakt@duorealmcraft.pl',
      color: 'amber'
    },
    {
      icon: Phone,
      label: 'Telefon',
      value: '+48 123 456 789',
      link: 'tel:+48123456789',
      color: 'emerald'
    },
    {
      icon: MapPin,
      label: 'Adres',
      value: 'ul. Innowacyjna 15, 00-001 Warszawa',
      link: '#',
      color: 'amber'
    },
    {
      icon: Clock,
      label: 'Godziny pracy',
      value: 'Pn-Pt: 9:00 - 18:00',
      link: '#',
      color: 'emerald'
    }
  ];

  return (
    // Gradient w tle - taki sam jak na home
    <div className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-stone-50 to-emerald-50">
      <div className="absolute top-20 left-20 w-96 h-96 bg-amber-200/20 blur-3xl rounded-full" />
      <div className="absolute bottom-40 right-20 w-80 h-80 bg-emerald-200/20 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 border border-amber-300 rounded-full mb-6 bg-white shadow-sm">
            <Send className="w-4 h-4 text-amber-700" />
            <span style={{ fontFamily: 'Quicksand, sans-serif' }} className="text-sm text-amber-800 font-semibold">
              Skontaktuj się
            </span>
          </div>

          <h1
            className="text-5xl md:text-6xl font-bold mb-4 leading-tight text-stone-900"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Napisz do nas
          </h1>

          <p
            className="text-xl text-stone-600 max-w-3xl"
            style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 400 }}
          >
            Masz pytania? Potrzebujesz wyceny? Chcesz omówić swój projekt?
            Skontaktuj się z nami, odpowiemy w ciągu 24 godzin.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              className="group relative rounded-2xl bg-white border border-stone-200 p-6 hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  item.color === 'amber' ? 'bg-amber-100' : 'bg-emerald-100'
                }`}>
                  <item.icon
                    className={`w-6 h-6 ${
                      item.color === 'amber' ? 'text-amber-600' : 'text-emerald-600'
                    }`}
                    strokeWidth={2}
                  />
                </div>

                <div>
                  <div
                    className="text-xs text-stone-500 mb-1"
                    style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 600 }}
                  >
                    {item.label}
                  </div>
                  <div
                    className="text-sm text-stone-900"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 600 }}
                  >
                    {item.value}
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="rounded-3xl bg-white border border-stone-200 p-8 shadow-lg">
              <h2
                className="text-2xl font-bold mb-6 text-stone-900"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Formularz kontaktowy
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    className="block text-sm mb-2 text-stone-700"
                    style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 600 }}
                  >
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all text-stone-900"
                    style={{ fontFamily: 'Quicksand, sans-serif' }}
                    placeholder="Jan Kowalski"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm mb-2 text-stone-700"
                    style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 600 }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all text-stone-900"
                    style={{ fontFamily: 'Quicksand, sans-serif' }}
                    placeholder="jan@example.com"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm mb-2 text-stone-700"
                    style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 600 }}
                  >
                    Temat
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all text-stone-900"
                    style={{ fontFamily: 'Quicksand, sans-serif' }}
                    placeholder="Zapytanie o wycenę"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm mb-2 text-stone-700"
                    style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 600 }}
                  >
                    Wiadomość
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none transition-all text-stone-900 resize-none"
                    style={{ fontFamily: 'Quicksand, sans-serif' }}
                    placeholder="Opisz swój projekt..."
                  />
                </div>

                <button
                  type="submit"
                  className="group relative w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 rounded-full shadow-lg hover:shadow-xl transition-all"
                  style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 700 }}
                >
                  <span className="relative z-10 text-white flex items-center justify-center gap-2">
                    <Send className="w-5 h-5" />
                    Wyślij wiadomość
                  </span>
                </button>
              </form>
            </div>
          </motion.div>

          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="rounded-3xl bg-white border border-stone-200 p-8 shadow-lg">
              <h2
                className="text-2xl font-bold mb-6 text-stone-900"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Dlaczego my?
              </h2>

              <div className="space-y-4">
                {[
                  'Szybka realizacja zamówień - od 24h',
                  'Profesjonalne doradztwo techniczne',
                  'Szeroki wybór materiałów i kolorów',
                  'Konkurencyjne ceny bez ukrytych opłat',
                  'Możliwość odbioru osobistego',
                  'Bezpłatna wycena projektów'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-amber-500 to-emerald-500 mt-2" />
                    <span
                      className="text-stone-700"
                      style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 400 }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-amber-100 to-emerald-100 p-8 shadow-lg">
              <div className="text-center">
                <div
                  className="text-3xl font-bold mb-2 text-amber-800"
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  Bezpłatna wycena
                </div>
                <p
                  className="text-stone-700 mb-4"
                  style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 400 }}
                >
                  Prześlij nam swój plik 3D, otrzymasz wycenę w ciągu 2 godzin roboczych
                </p>
                <div
                  className="text-sm text-emerald-700 font-semibold"
                  style={{ fontFamily: 'Quicksand, sans-serif' }}
                >
                  kontakt@duorealmcraft.pl
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
