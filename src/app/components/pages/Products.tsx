// Komponent do wyswietlania obrazkow z fallbackiem
import { ImageWithFallback } from '../figma/ImageWithFallback';

// Dane produktow - ceny sa przykladowe
const products = [
  {
    id: 1,
    name: 'Gothic Ruins - Zestaw Terrain',
    category: 'Figurki i Gaming',
    price: 89.99,
    oldPrice: 119.99,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800&q=80'
  },
  {
    id: 2,
    name: 'Stojak na Słuchawki "Orbit"',
    category: 'Dodatki do Wnętrz',
    price: 49.99,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800&q=80'
  },
  {
    id: 3,
    name: 'Dragon Dice Tower',
    category: 'Figurki i Gaming',
    price: 79.99,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1611329532992-0b3d0d3b10e2?w=800&q=80'
  },
  {
    id: 4,
    name: 'Organizer Biurkowy "HexGrid"',
    category: 'Dodatki do Wnętrz',
    price: 54.99,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80'
  },
  {
    id: 5,
    name: 'Miniaturki Sci-Fi - Squad 5',
    category: 'Figurki i Gaming',
    price: 64.99,
    inStock: false,
    image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&q=80'
  },
  {
    id: 6,
    name: 'Lampa LED "Geometric Moon"',
    category: 'Dodatki do Wnętrz',
    price: 119.99,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80'
  },
  {
    id: 7,
    name: 'Doniczki Minimalistyczne - Set 3',
    category: 'Dodatki do Wnętrz',
    price: 39.99,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80'
  },
  {
    id: 8,
    name: 'Dungeon Tiles - Starter Pack',
    category: 'Figurki i Gaming',
    price: 129.99,
    oldPrice: 159.99,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80'
  },
  {
    id: 9,
    name: 'Uchwyt na Kable "Cable Snake"',
    category: 'Dodatki do Wnętrz',
    price: 29.99,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
  }
];

export function Products() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Tytul strony */}
      <h1
        className="text-4xl font-bold mb-2 text-stone-900"
        style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
      >
        Sklep
      </h1>
      <p
        className="text-stone-500 mb-12"
        style={{ fontFamily: 'Quicksand, sans-serif' }}
      >
        Wysyłka w 24–48h
      </p>

      {/* Siatka produktow - repsonsive grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-2xl bg-white border border-stone-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Obrazek produktu */}
            <div className="relative h-52 bg-stone-100">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {!product.inStock && (
                <div className="absolute inset-0 bg-stone-900/50 flex items-center justify-center">
                  <span
                    className="text-white font-semibold"
                    style={{ fontFamily: 'Quicksand, sans-serif' }}
                  >
                    Wyprzedane
                  </span>
                </div>
              )}
            </div>

            {/* Informacje o produkcie */}
            <div className="p-5">
              <div
                className="text-xs text-emerald-700 mb-1"
                style={{ fontFamily: 'Quicksand, sans-serif', fontWeight: 600 }}
              >
                {product.category}
              </div>
              <h3
                className="text-base mb-3 text-stone-900"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }}
              >
                {product.name}
              </h3>

              <div className="flex items-center justify-between">
                <div>
                  <span
                    className="text-xl font-bold text-amber-700"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    {product.price} zł
                  </span>
                  {product.oldPrice && (
                    <span
                      className="ml-2 text-sm text-stone-400 line-through"
                      style={{ fontFamily: 'Quicksand, sans-serif' }}
                    >
                      {product.oldPrice} zł
                    </span>
                  )}
                </div>

                <a
                  href="/kontakt"
                  className="px-4 py-2 rounded-full text-sm font-semibold bg-amber-500 hover:bg-amber-600 text-white transition-colors"
                  style={{ fontFamily: 'Quicksand, sans-serif' }}
                >
                  Kontakt
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
