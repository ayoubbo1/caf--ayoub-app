import React from 'react'
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Contact = () => {
  return (
    <div className="py-16">
      <section className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-4 text-amber-900">Contactez-nous</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Nous serions ravis de vous accueillir. N'hésitez pas à nous contacter pour toute question
        </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Information */}
        <div>
          <h2 className="text-3xl font-semibold mb-6 text-amber-800">Nos Coordonnées</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <MapPin className="size-6 text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Adresse</h3>
                <p className="text-gray-600">
                  Résidence Faouzi, Harhoura<br />
                  Témara, Maroc
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <Phone className="size-6 text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Téléphone</h3>
                <p className="text-gray-600">+212 6 66 11 11 95</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <Mail className="size-6 text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Email</h3>
                <p className="text-gray-600">contact@cafe-ayoub.ma</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <Clock className="size-6 text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Horaires d'ouverture</h3>
                <p className="text-gray-600">
                  Lundi - Vendredi: 7h - 23h<br />
                  Samedi - Dimanche: 8h - 00h
                </p>
              </div>
            </div>
          </div>

            <div className="mt-8 p-6 bg-amber-50 rounded-lg">
              <h3 className="font-semibold text-lg mb-3 text-amber-900">Accès</h3>
              <p className="text-gray-700 mb-2">
                🚇 Métro: Lignes 1, 7, 14 - Station Châtelet
              </p>
              <p className="text-gray-700 mb-2">
                🚌 Bus: Lignes 21, 27, 38, 47
              </p>
              <p className="text-gray-700">
                🅿️ Parking public à 100m
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-semibold mb-6 text-amber-800">Envoyez-nous un message</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="nom" className="block font-medium mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="nom"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  placeholder="votre@email.fr"
                />
              </div>

              <div>
                <label htmlFor="sujet" className="block font-medium mb-2">
                  Sujet
                </label>
                <input
                  type="text"
                  id="sujet"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
                  placeholder="Sujet de votre message"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none resize-none"
                  placeholder="Votre message..."/>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 px-6 rounded-lg transition font-semibold"
              >
                Envoyer le message
              </button>
            </form>
          </div>
        </div>

        {/* Google Maps Section */}
        <section className="mt-16 max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6 text-amber-800 text-center">Notre Emplacement</h2>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d105894.26616408452!2d-6.9855502!3d33.9618061!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda70d0be9f8f281%3A0x26c704ffd36d4800!2sLe%20Rivage%20Palace!5e0!3m2!1sfr!2sma!4v1767366048894!5m2!1sfr!2sma"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Carte Google Maps - Localisation du Café Délice"/>
          </div>
        </section>

        {/* Social Media Section */}
        <section className="mt-12 text-center">
          <h2 className="text-3xl font-semibold mb-6 text-amber-800">Suivez-nous</h2>
          <p className="text-gray-600 mb-6">
            Restez connectés avec nous sur les réseaux sociaux pour ne rien manquer de nos actualités !
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition flex items-center gap-2"
            >
              <Facebook className="size-5" />
                Facebook
              </a>
            <a
              href="https://www.instagram.com/lerivagepalace?igsh=MXI4MXltOWMzNW5ycQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-lg transition flex items-center gap-2"
            >
              <Instagram className="size-5" />
              Instagram
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-lg transition flex items-center gap-2"
            >
              <Twitter className="size-5" />
                Twitter
            </a>
          </div>
        </section>
      </section>
    </div>
  );
  
}

export default Contact;