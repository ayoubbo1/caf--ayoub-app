import React from 'react'
//import { img } from '/public/images/figma/img';

const boissonsChaudes = [
  { nom: 'Espresso', description: 'Café pur et intense', prix: '16 Dhs', image: '/images/menu/Boissons-Chaudes/Espresso.jpeg' },
  { nom: 'Cappuccino', description: 'Espresso avec mousse de lait onctueuse', prix: '18 Dhs', image: '/images/menu/Boissons-Chaudes/Cappuccino.jpeg' },
  { nom: 'Latte', description: 'Café au lait crémeux', prix: '16 Dhs', image: '/images/menu/Boissons-Chaudes/Latte.jpeg' },
  { nom: 'Americano', description: 'Espresso allongé', prix: '16 Dhs', image: '/images/menu/Boissons-Chaudes/Americano.jpeg' },
  { nom: 'Macchiato', description: 'Espresso marqué de lait', prix: '18 Dhs', image: '/images/menu/Boissons-Chaudes/Macchiato.jpeg' },
  { nom: 'Mocha', description: 'Café au chocolat et crème', prix: '25 Dhs', image: '/images/menu/Boissons-Chaudes/Mocha.jpeg' },
  { nom: 'Thé', description: 'Sélection de thés premium', prix: '16 Dhs', image: '/images/menu/Boissons-Chaudes/Thé.jpeg' },
  { nom: 'Chocolat chaud', description: 'Chocolat onctueux maison', prix: '18 Dhs', image: '/images/menu/Boissons-Chaudes/Chocolat-chaud.jpeg' },
];

const boissonsFroides = [
  { nom: 'Café glacé', description: 'Café froid et rafraîchissant', prix: '20 Dhs', image: '/images/menu/Boissons-Froides/Café-glacé.jpeg' },
  { nom: 'Frappuccino', description: 'Café frappé onctueux', prix: '25 Dhs', image: '/images/menu/Boissons-Froides/Frappuccino.jpeg' },
  { nom: 'Smoothie', description: 'Smoothie aux fruits frais', prix: '25 Dhs', image: '/images/menu/Boissons-Froides/Smoothie.jpeg' },
  { nom: 'Jus de fruits', description: 'Jus pressés maison', prix: '30 Dhs', image: '/images/menu/Boissons-Froides/Jus-de-fruits.jpeg' },
  { nom: 'Limonade', description: 'Limonade artisanale', prix: '25 Dhs', image: '/images/menu/Boissons-Froides/Limonade.jpeg' },
  { nom: 'Thé glacé', description: 'Thé infusé à froid', prix: '25 Dhs', image: '/images/menu/Boissons-Froides/Thé-glacé.jpeg' },
];

const plats = [
  { nom: 'Sandwich club', description: 'Poulet, bacon, salade, tomate', prix: '27 Dhs', image: '/images/menu/Nos-Plats/Sandwich-club.jpeg' },
  { nom: 'Salade César', description: 'Salade romaine, poulet, parmesan', prix: '40 Dhs', image: '/images/menu/Nos-Plats/Salade-César.jpeg' },
  { nom: 'Croissant jambon-fromage', description: 'Croissant garni', prix: '25 Dhs', image: '/images/menu/Nos-Plats/Croissant-jambon-fromage.jpeg' },
  { nom: 'Panini', description: 'Panini italien grillé', prix: '20 Dhs', image: '/images/menu/Nos-Plats/Panini.jpeg' },
];

const desserts = [
  { nom: 'Croissant', description: 'Croissant au beurre artisanal', prix: '5 Dhs', image: '/images/menu/Nos-Desserts/Croissant.jpeg' },
  { nom: 'Pain au chocolat', description: 'Viennoiserie au chocolat', prix: '7 Dhs', image: '/images/menu/Nos-Desserts/Pain-au-chocolat.jpeg' },
  { nom: 'Muffin', description: 'Muffin du jour', prix: '5 Dhs', image: '/images/menu/Nos-Desserts/Muffin.jpeg' },
  { nom: 'Cookie', description: 'Cookie maison aux pépites', prix: '5 Dhs', image: '/images/menu/Nos-Desserts/Cookie.jpeg' },
  { nom: 'Brownie', description: 'Brownie au chocolat fondant', prix: '8 Dhs', image: '/images/menu/Nos-Desserts/Brownie.jpeg' },
  { nom: 'Tarte', description: 'Tarte du jour', prix: '15 Dhs', image: '/images/menu/Nos-Desserts/Tarte.jpeg' },
  { nom: 'Cheesecake', description: 'Cheesecake crémeux', prix: '15 Dhs', image: '/images/menu/Nos-Desserts/Cheesecake.jpeg' },
  { nom: 'Tiramisu', description: 'Tiramisu italien traditionnel', prix: '25 Dhs', image: '/images/menu/Nos-Desserts/Tiramisu.jpeg' },
];

const Menu = () => {
   return (
    <div className="py-16 bg-stone-50">
      <div className="container mx-auto px-4">
        {/* Header with a small fade-in animation on load */}
        <div className="animate-fadeIn">
          <h1 className="text-5xl font-bold text-center mb-4 text-amber-900">Notre Menu</h1>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Découvrez notre sélection de cafés artisanaux et de pâtisseries fraîches
          </p>
        </div>

        {/* Hot & Cold Beverages Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
          {/* Hot Beverages Section */}
          <div className="flex flex-col h-full">
            <h2 className="text-3xl font-semibold mb-6 text-amber-800 flex items-center gap-2 border-b border-amber-200 pb-2">
              ☕ Boissons Chaudes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {boissonsChaudes.map((item, index) => (
                <MenuCard key={index} item={item} />
              ))}
            </div>
          </div>

          {/* Cold Beverages Section */}
          <div className="flex flex-col h-full">
            <h2 className="text-3xl font-semibold mb-6 text-amber-800 flex items-center gap-2 border-b border-amber-200 pb-2">
              🧊 Boissons Froides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {boissonsFroides.map((item, index) => (
                <MenuCard key={index} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Main Dishes Section */}
        <div className="max-w-6xl mx-auto mt-16">
          <h2 className="text-3xl font-semibold mb-6 text-amber-800 flex items-center gap-2 border-b border-amber-200 pb-2">
            🍽️ Nos Plats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plats.map((item, index) => (
              <MenuCard key={index} item={item} />
            ))}
          </div>
        </div>

        {/* Desserts Section */}
        <div className="max-w-6xl mx-auto mt-16">
          <h2 className="text-3xl font-semibold mb-6 text-amber-800 flex items-center gap-2 border-b border-amber-200 pb-2">
            🧁 Nos Desserts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {desserts.map((item, index) => (
              <MenuCard key={index} item={item} />
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-16 bg-amber-900 text-amber-50 p-8 rounded-2xl max-w-4xl mx-auto text-center shadow-xl transform transition-transform hover:scale-[1.01]">
          <p className="leading-relaxed">
            💡 <strong>Bon à savoir :</strong> Tous nos cafés sont préparés avec des grains torréfiés 
            sur place. Nos pâtisseries sont fraîches et préparées chaque jour par notre équipe.
          </p>
        </div>
      </div>
    </div>
  );
}

// MenuCard Component isolated to manage alignment and animations easily
const MenuCard = ({ item }) => (
  <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 ease-out overflow-hidden flex flex-col h-full border border-gray-100 hover:-translate-y-2">
    {/* Image container with Zoom Effect */}
    <div className="h-48 w-full overflow-hidden relative">
      <img
        src={item.image}
        alt={item.nom}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {/* Small overlay on hover */}
      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
    
    <div className="p-5 flex flex-col flex-grow">
      <h3 className="font-bold text-lg text-amber-950 mb-1 transition-colors group-hover:text-amber-700 line-clamp-1">
        {item.nom}
      </h3>
      
      {/* Description container with fixed height (line-clamp) */}
      <div className="flex-grow">
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 italic leading-snug">
          {item.description}
        </p>
      </div>
      
      {/* Price with color animation */}
      <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
        <span className="font-bold text-amber-800 group-hover:text-amber-600 transition-colors duration-300">
          {item.prix}
        </span>
      </div>
    </div>
  </div>
);

export default Menu