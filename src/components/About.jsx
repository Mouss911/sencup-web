import coverImage from '../assets/coversen.jpg';

const About = () => {
    return (
        <section id="apropos" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-6">À Propos de SENCUP</h2>
                        <p className="text-gray-600 mb-4">
                            SENCUP est votre destination pour des tasses et mugs de qualité supérieure. Nous croyons que chaque pause café ou thé mérite dêtre spéciale, c'est pourquoi nous proposons une gamme variée de tasses élégantes et fonctionnelles.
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
                            // src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop"
                            src={coverImage}
                            alt="Notre boutique"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
