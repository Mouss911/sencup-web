import { IoMdMail } from "react-icons/io";
import { FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
    return (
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
    );
};

export default Contact;
