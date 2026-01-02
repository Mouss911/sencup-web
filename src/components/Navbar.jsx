import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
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
                        className="md:hidden cursor-pointer"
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
    );
};

export default Navbar;
