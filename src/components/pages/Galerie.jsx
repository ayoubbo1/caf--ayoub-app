import React from 'react'
const images = [
  {
    url : '/images/gallery/Intérieur-moderne.jpeg' ,
    titre: 'Intérieur moderne',
  },
  {
    url : '/images/gallery/Nos-baristas.jpeg' ,
  titre: 'Nos baristas',
  },
  {
    url: '/images/gallery/Latte-art.jpeg',
    titre: 'Latte art',
  },
  {
    url: '/images/gallery/Pâtisseries-fraîches.jpeg',
    titre: 'Pâtisseries fraîches',
  },
  {
    url: '/images/gallery/Terrasse-extérieure.jpeg',
    titre: 'Terrasse extérieure',
  },
  {
    url: '/images/gallery/Espresso-parfait.jpeg',
    titre: 'Espresso parfait',
  },
];


const Galerie = () => {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-4 text-amber-900">Galerie</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Découvrez l'ambiance de notre café et nos créations artisanales
        </p>

        <div className="mb-12">
          <h2 className="text-3xl font-semibold mb-6 text-amber-800 text-center">Photos du café</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {images.slice(0, 3).map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 aspect-square"
              >
                <img
                  src={image.url}
                  alt={image.titre}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold text-lg">{image.titre}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-semibold mb-6 text-amber-800 text-center">Ambiance et produits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {images.slice(3).map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 aspect-square"
              >
                <img
                  src={image.url}
                  alt={image.titre}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-semibold text-lg">{image.titre}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Suivez-nous sur les réseaux sociaux pour plus de photos !
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="https://www.instagram.com/lerivagepalace?igsh=MXI4MXltOWMzNW5ycQ=="
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-lg transition"
            >
              Instagram
            </a>
            <a
              href="#"
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-lg transition"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Galerie