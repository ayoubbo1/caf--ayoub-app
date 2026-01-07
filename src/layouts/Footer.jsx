import React from 'react'
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-amber-950 text-amber-100 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Le Rivage Palace</h3>
            <p className="text-amber-200">
              Votre café artisanal de quartier, offrant les meilleurs grains du monde avec passion.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Horaires</h3>
            <p className="text-amber-200">
              Lundi - Vendredi: 7h - 22h<br />
              Samedi - Dimanche: 8h - 23h
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Suivez-nous</h3>
            <div className="flex gap-4">
              <a href="#" className="hover:text-amber-300 transition">
                
                <Facebook className="size-6" />
              </a>
              <a href="#" className="hover:text-amber-300 transition">
                <Instagram className="size-6" />
              </a>
              <a href="#" className="hover:text-amber-300 transition">
                <Twitter className="size-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-amber-800 mt-8 pt-6 text-center text-amber-300">
          <p>&copy; 2026 Le Rivage Palace. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
    )
}

export default Footer