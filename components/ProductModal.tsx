
import React from 'react';
import { Product } from '../types';

interface ProductModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
    addToCart: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, addToCart }) => {
    if (!isOpen || !product) return null;

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', minimumFractionDigits: 0 }).format(price);
    };

    const hasPromo = product.promoActive && product.promoPrice && product.promoPrice < product.price;
    const effectivePrice = hasPromo ? product.promoPrice! : product.price;

    const handleAddToCart = () => {
        addToCart(product);
        onClose(); 
    };

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row transform animate-fade-in-scale overflow-y-auto md:overflow-hidden"
                onClick={e => e.stopPropagation()}
            >
                {/* Image Section */}
                <div className="w-full md:w-1/2 p-4">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain rounded-lg max-h-[80vh] md:max-h-full" />
                </div>

                {/* Details Section */}
                <div className="w-full md:w-1/2 p-6 flex flex-col md:overflow-y-auto">
                    <div className="flex justify-between items-start">
                         <span className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider bg-accent/20 text-yellow-800 px-3 py-1 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a1 1 0 011-1h14a1 1 0 011 1v4.293zM5 6a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" /></svg>
                            <span>{product.category}</span>
                        </span>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-800 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900 mt-4">{product.name}</h1>
                    <p className="text-gray-600 mt-2 flex-grow">{product.description}</p>
                    
                    <div className="mt-6 border-t pt-6">
                        <div className="flex items-baseline mb-6">
                            <p className="text-4xl text-primary font-bold">{formatPrice(effectivePrice)}</p>
                            {hasPromo && (
                                <p className="text-gray-400 text-xl line-through ml-3">{formatPrice(product.price)}</p>
                            )}
                        </div>
                        <button 
                            onClick={handleAddToCart}
                            className="w-full bg-primary text-white font-bold py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-green-700 transition-colors"
                        >
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" /></svg>
                            <span>Ajouter au panier</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
