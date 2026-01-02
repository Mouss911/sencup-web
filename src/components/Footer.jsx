import { FaInstagram, FaXTwitter, FaFacebookF } from "react-icons/fa6";

const Footer = () => {
    return (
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
    );
};

export default Footer;
