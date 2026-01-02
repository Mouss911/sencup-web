import { FiShoppingBag } from 'react-icons/fi';

const Hero = () => {
    return (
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
    );
};

export default Hero;
