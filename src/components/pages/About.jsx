import React from 'react'

const About = () => {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-12 text-amber-900">À propos de nous</h1>
          
          <section className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <img
                src="/images/gallery/pic11.jpeg"
                alt="Barista au travail"
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-semibold mb-4 text-amber-800">Notre Histoire</h2>
              <p className="text-gray-700 mb-4">
                Fondé en 2020, Le Rivage Palace est né de la volonté de créer un lieu convivial à Harhoura,
                 combinant qualité de service, confort et emplacement privilégié entre Rabat et l’océan Atlantique.
              </p>
              <p className="text-gray-700 mb-4">
                Nous parcourons le monde pour trouver les meilleurs grains de café, travaillant 
                directement avec des producteurs qui partagent notre engagement envers la qualité 
                et la durabilité.
              </p>
              <p className="text-gray-700">
                Chaque jour, nos baristas experts torréfient et préparent votre café avec le plus 
                grand soin, garantissant une tasse parfaite à chaque fois.
              </p>
            </div>
          </section>

          {/* Section Nos Valeurs */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <h2 className="text-4xl font-bold mb-12 text-amber-900 text-center relative inline-block w-full">
                Nos Valeurs
                <span className="block w-20 h-1 bg-amber-500 mx-auto mt-2 rounded-full"></span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Card 1: Qualité */}
                <div className="group bg-amber-50 p-8 rounded-2xl shadow-sm border border-amber-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-white text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl">☕</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-amber-800">Qualité</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Cafés, boissons et produits soigneusement sélectionnés
                    pour garantir une expérience satisfaisante et unique.
                  </p>
                </div>

                {/* Card 2: Accueil */}
                <div className="group bg-amber-50 p-8 rounded-2xl shadow-sm border border-amber-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-white text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl">🤝</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-amber-800">Accueil</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Une équipe attentive offrant un service chaleureux
                    et respectueux à chaque moment de votre journée.
                  </p>
                </div>

                {/* Card 3: Responsabilité */}
                <div className="group bg-amber-50 p-8 rounded-2xl shadow-sm border border-amber-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-white text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl">🌱</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-amber-800">Responsabilité</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Respect de l’environnement et maintien d’un cadre
                    propre, durable et agréable pour toute notre communauté.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-12 bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-3xl font-semibold mb-6 text-amber-900 text-center">Notre Concept</h2>
            <p className="text-gray-700 text-center max-w-3xl mx-auto">
              Le Rivage Palace Délice est bien plus qu'un simple café. C'est un lieu de rencontre, de travail et de détente. 
              Nous avons créé un espace confortable où chacun peut profiter d'un moment de qualité, que ce soit 
              pour un café rapide le matin, un déjeuner tranquille ou une session de travail productive. 
              Notre concept repose sur trois piliers : excellence du produit, service attentionné et ambiance 
              chaleureuse.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default About