import { useState } from 'react';
import { FiMenu, FiX, FiShoppingBag } from 'react-icons/fi';
import { IoMdMail } from "react-icons/io";
import { FaPhone, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { FaMapMarkerAlt, FaFacebookF } from "react-icons/fa";

function App() {

 const [menuOpen, setMenuOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: "Tasse à Café Classique",
      category: "Café",
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&h=600&fit=crop",
      price: "3 500 FCFA"
    },
    {
      id: 2,
      name: "Tasse à Thé Élégante",
      category: "Thé",
      image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=500&h=600&fit=crop",
      price: "4 000 FCFA"
    },
    {
      id: 3,
      name: "Mug Isotherme",
      category: "Voyage",
      image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&h=600&fit=crop",
      price: "6 500 FCFA"
    },
    {
      id: 4,
      name: "Set Tasses Premium",
      category: "Collection",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=600&fit=crop",
      price: "12 000 FCFA"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-gray-900">SENCUP</div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#accueil" className="text-gray-700 hover:text-gray-900 transition">Accueil</a>
              <a href="#produits" className="text-gray-700 hover:text-gray-900 transition">Produits</a>
              <a href="#apropos" className="text-gray-700 hover:text-gray-900 transition">À Propos</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900 transition">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#accueil" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Accueil</a>
              <a href="#produits" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Produits</a>
              <a href="#apropos" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">À Propos</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="pt-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Bienvenue chez SENCUP
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Découvrez notre collection de tasses et mugs élégants pour sublimer vos moments café et thé
            </p>
            <div className="flex justify-center gap-4">
              <a href="#produits" className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition flex items-center gap-2">
                <FiShoppingBag size={20} />
                Découvrir
              </a>
              <a href="#contact" className="border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-900 hover:text-white transition">
                Nous Contacter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produits" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Produits</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Des tasses et mugs pour tous les moments de la journée
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg mb-4 bg-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition duration-300"></div>
                </div>
                <div className="text-sm text-gray-500 mb-1">{product.category}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-900 font-bold">{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="apropos" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">À Propos de SENCUP</h2>
              <p className="text-gray-600 mb-4">
                SENCUP est votre destination pour des tasses et mugs de qualité supérieure. Nous croyons que chaque pause café ou thé mérite d'être spéciale, c'est pourquoi nous proposons une gamme variée de tasses élégantes et fonctionnelles.
              </p>
              <p className="text-gray-600 mb-4">
                De la tasse à café classique au mug isotherme pour vos déplacements, en passant par des ensembles raffinés pour recevoir vos invités, notre collection répond à tous vos besoins. Chaque produit est sélectionné pour sa qualité, son design et sa durabilité.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Clients Satisfaits</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">200+</div>
                  <div className="text-sm text-gray-600">Produits</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">5+</div>
                  <div className="text-sm text-gray-600">Ans d'Excellence</div>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop" 
                alt="Notre boutique"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Contactez-Nous</h2>
            <p className="text-gray-600">Nous sommes là pour répondre à toutes vos questions</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 text-white rounded-full mb-4">
                <FaPhone size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Téléphone</h3>
              <p className="text-gray-600">+221 XX XXX XX XX</p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 text-white rounded-full mb-4">
                <IoMdMail size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-gray-600">contact@sencup.sn</p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 text-white rounded-full mb-4">
                <FaMapMarkerAlt size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Adresse</h3>
              <p className="text-gray-600">Dakar, Sénégal</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">SENCUP</h3>
              <p className="text-gray-400">Vos tasses préférées au Sénégal</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#accueil" className="hover:text-white transition">Accueil</a></li>
                <li><a href="#produits" className="hover:text-white transition">Produits</a></li>
                <li><a href="#apropos" className="hover:text-white transition">À Propos</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Informations</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Livraison à Dakar</li>
                <li>Paiement sécurisé</li>
                <li>Service client</li>
                <li>Retours & Échanges</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Suivez-nous</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-gray-300 transition">
                  <FaInstagram size={24} />
                </a>
                <a href="#" className="hover:text-gray-300 transition">
                  <FaFacebookF size={24} />
                </a>
                <a href="#" className="hover:text-gray-300 transition">
                  <FaXTwitter size={24} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 SENCUP. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App
