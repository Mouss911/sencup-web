import t1 from '../assets/t1.jpg';
import t2 from '../assets/t2.jpg';
import t3 from '../assets/mug1.jpg';
import t4 from '../assets/t4.jpg';

const Products = () => {
    const products = [
        {
            id: 1,
            name: "Tasse à Café Classique",
            category: "Café",
            image: t1,
            price: "3 500 FCFA"
        },
        {
            id: 2,
            name: "Tasse à Thé Élégante",
            category: "Thé",
            image: t2,
            price: "4 000 FCFA"
        },
        {
            id: 3,
            name: "Mug Isotherme",
            category: "Voyage",
            image: t3,
            price: "6 500 FCFA"
        },
        {
            id: 4,
            name: "Set Tasses Premium",
            category: "Collection",
            image: t4,
            price: "12 000 FCFA"
        }
    ];

    return (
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
                                    className="w-full h-80 object-cover group-hover:scale-110 transition duration-500 relative z-10"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition duration-300 z-0"></div>
                            </div>
                            <div className="text-sm text-gray-500 mb-1">{product.category}</div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                            <p className="text-gray-900 font-bold">{product.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
