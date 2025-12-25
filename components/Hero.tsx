
import React from 'react';

const Hero: React.FC = () => {
    const scrollToProducts = () => {
        document.getElementById('product-section')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="relative h-[60vh] min-h-[400px] bg-cover bg-center flex items-center justify-center text-center text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1935&auto=format&fit=crop')" }}>
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 p-4 animate-fade-in-scale">
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-wider" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
                    Équipez-vous pour la <span className="text-primary">Victoire</span>
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl font-light" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>
                    Découvrez notre sélection exclusive de maillots, crampons et équipements pour dominer sur tous les terrains.
                </p>
                <button 
                    onClick={scrollToProducts}
                    className="mt-8 bg-primary text-white font-bold px-8 py-3 rounded-md text-lg transform hover:scale-105 hover:bg-yellow-700 transition-all duration-300 shadow-lg"
                >
                    Découvrir nos collections
                </button>
            </div>
        </div>
    );
};

export default Hero;
