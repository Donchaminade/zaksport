
import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Link } from 'react-router-dom';
import BottomNavBar from './BottomNavBar';

const AboutPage: React.FC = () => {
    // A dummy cart handler for the header on this static page
    const dummyCartHandler = () => console.log("Cart clicked on a static page.");

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800">
            <Header onCartClick={dummyCartHandler} cartItemCount={0} searchTerm="" onSearchChange={() => {}} />
            <main className="pb-16 md:pb-0">
                <div className="relative h-60 bg-cover bg-center bg-gray-200" style={{ backgroundImage: "url('../assets/hero-maillots.jpg')" }}>
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <h1 className="text-5xl font-black text-white" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.5)' }}>Notre Histoire</h1>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="bg-white p-8 rounded-lg shadow-md space-y-12">
                        <div>
                            <h2 className="text-3xl font-bold text-primary mb-4">La Passion du Sport, Notre Moteur</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Zakari Sport est né d'une conviction simple : chaque athlète, amateur ou professionnel, mérite un équipement qui reflète sa passion et son ambition. Fondée en 2023 par des passionnés de sport pour des passionnés, notre mission est de fournir des articles de sport authentiques et de haute qualité qui inspirent la performance et le style.
                            </p>
                        </div>
                        
                        <div>
                            <h2 className="text-3xl font-bold text-primary mb-4">Qualité et Authenticité Garanties</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Nous comprenons l'importance de l'authenticité. C'est pourquoi nous travaillons directement avec les marques et les fournisseurs officiels pour garantir que chaque maillot, chaque paire de crampons et chaque accessoire que nous vendons est 100% authentique. Chez Zakari Sport, la contrefaçon n'a pas sa place. Votre confiance est notre priorité absolue.
                            </p>
                        </div>
                        
                        <div>
                            <h2 className="text-3xl font-bold text-primary mb-4">Plus qu'une Boutique, une Communauté</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Notre vision va au-delà de la simple vente d'articles de sport. Nous aspirons à construire une communauté mondiale de fans et d'athlètes unis par l'amour du jeu. Suivez-nous sur les réseaux sociaux, partagez vos exploits et rejoignez la famille Zakari Sport.
                            </p>
                        </div>
                         <div className="text-center pt-8">
                            <Link to="/" className="bg-primary text-white font-bold px-8 py-3 rounded-md hover:bg-yellow-700 transition-colors">
                                Explorer nos collections
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
            <BottomNavBar onCartClick={dummyCartHandler} cartItemCount={0} />
        </div>
    );
};

export default AboutPage;