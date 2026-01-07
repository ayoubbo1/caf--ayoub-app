import React from 'react'
import { Link } from 'react-router-dom';
import { Coffee, Clock, Heart } from 'lucide-react';

const Home = () => {
  return (

    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/Cafe.jpg"
            alt="background du café"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Bienvenue au Café Le Rivage Palace</h1>
          <p className="text-xl md:text-2xl mb-8">L'art du café artisanal depuis 2010</p>
          <p className="text-2xl md:text-3xl mb-8 font-semibold italic">"Votre pause café parfaite commence ici"</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg text-lg transition"
            >
              Découvrir notre menu
            </Link>
            <Link
              to="/contact"
              className="inline-block bg-white hover:bg-gray-100 text-amber-900 px-8 py-3 rounded-lg text-lg transition"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      {/* Horaires d'ouverture Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Card l-kbira m3a Animation dyal dkhla khfifa */}
          <div className="max-w-3xl mx-auto bg-amber-50 rounded-3xl shadow-xl p-8 border border-amber-100 transition-all duration-700 hover:shadow-2xl">
            
            <h2 className="text-3xl font-bold text-center mb-8 text-amber-900 flex items-center justify-center gap-3">
              <span className="w-8 h-[2px] bg-amber-600 hidden sm:block"></span>
              Horaires d'ouverture
              <span className="w-8 h-[2px] bg-amber-600 hidden sm:block"></span>
            </h2>
            
            <div className="overflow-x-auto rounded-2xl">
              <table className="w-full text-left border-collapse bg-white shadow-sm overflow-hidden">
                <thead className="bg-amber-600 text-white">
                  <tr>
                    <th className="p-5 font-semibold uppercase text-xs tracking-wider">Service</th>
                    <th className="p-5 font-semibold uppercase text-xs tracking-wider">Lundi - Vendredi</th>
                    <th className="p-4 font-semibold uppercase text-xs tracking-wider">Samedi - Dimanche</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-50">
                  {/* Row 1: Breakfast */}
                  <tr className="group transition-all duration-300 hover:bg-amber-50/80">
                    <td className="p-5 font-bold text-amber-800 italic transition-transform group-hover:translate-x-2">
                      Breakfast
                    </td>
                    <td className="p-5 text-gray-700 group-hover:text-amber-900 transition-colors">07h00 - 10h30</td>
                    <td className="p-5 text-gray-700 group-hover:text-amber-900 transition-colors">08h00 - 11h30</td>
                  </tr>
                  
                  {/* Row 2: Lunch */}
                  <tr className="group transition-all duration-300 hover:bg-amber-50/80">
                    <td className="p-5 font-bold text-amber-800 italic transition-transform group-hover:translate-x-2">
                      Lunch
                    </td>
                    <td className="p-5 text-gray-700 group-hover:text-amber-900 transition-colors">12h00 - 15h00</td>
                    <td className="p-5 text-gray-700 group-hover:text-amber-900 transition-colors">12h30 - 16h00</td>
                  </tr>
                  
                  {/* Row 3: Dinner */}
                  <tr className="group transition-all duration-300 hover:bg-amber-100/40 bg-amber-50/30">
                    <td className="p-5 font-bold text-amber-900 transition-transform group-hover:translate-x-2">
                      Dinner
                    </td>
                    <td className="p-5 text-gray-700 group-hover:text-amber-900 transition-colors font-medium">19h00 - 22h00</td>
                    <td className="p-5 text-gray-700 group-hover:text-amber-900 transition-colors font-medium">19h00 - 23h00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Badge l-t7tani m3a Pulse animation */}
            <div className="mt-8 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium animate-pulse">
                <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                Ouvert tous les jours
              </div>
              <p className="mt-3 text-gray-500 text-sm italic">
                "Même les jours fériés, nous sommes là pour vous."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Feature 1 */}
            <div className="group relative bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-amber-100/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 overflow-hidden text-center">
              {/* Background glow effect on hover */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-amber-200 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center p-5 bg-amber-600 rounded-2xl mb-6 shadow-lg rotate-3 group-hover:rotate-0 transition-transform duration-300">
                  <Coffee className="size-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-amber-950">Café Premium</h3>
                <p className="text-gray-600 leading-relaxed">
                  Grains sélectionnés provenant des meilleures plantations du monde pour un arôme d'exception.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-amber-100/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 overflow-hidden text-center">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-amber-200 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center p-5 bg-amber-600 rounded-2xl mb-6 shadow-lg -rotate-3 group-hover:rotate-0 transition-transform duration-300">
                  <Clock className="size-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-amber-950">Fraîcheur Garantie</h3>
                <p className="text-gray-600 leading-relaxed">
                  Torréfaction quotidienne locale pour garantir une saveur incomparable à chaque dégustation.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-white/60 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-amber-100/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 overflow-hidden text-center">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-amber-200 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center p-5 bg-amber-600 rounded-2xl mb-6 shadow-lg rotate-3 group-hover:rotate-0 transition-transform duration-300">
                  <Heart className="size-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-amber-950">Fait avec Passion</h3>
                <p className="text-gray-600 leading-relaxed">
                  Chaque tasse est une œuvre d'art préparée avec soin par nos baristas experts.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-amber-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Visitez-nous aujourd'hui</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Découvrez notre ambiance chaleureuse et dégustez un café exceptionnel
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-amber-900 hover:bg-amber-100 px-8 py-3 rounded-lg text-lg transition"
          >
            Nous contacter
          </Link>
        </div>
      </section>
    </div>

    
  )
}

export default Home