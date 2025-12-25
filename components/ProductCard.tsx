
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    addToCart: (product: Product) => void;
    onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, addToCart, onViewDetails }) => {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', minimumFractionDigits: 0 }).format(price);
    };
    
    const hasPromo = product.promoActive && product.promoPrice && product.promoPrice < product.price;
    const effectivePrice = hasPromo ? product.promoPrice! : product.price;

    return (
        <div 
            className="bg-white rounded-xl border border-gray-200 overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
            <div className="aspect-square w-full overflow-hidden relative">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer" onClick={() => onViewDetails(product)} />
                
                {hasPromo && (
                    <div className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded-md shadow-lg">
                        PROMO
                    </div>
                )}
            </div>
            <div className="p-3">
                <h3 className="font-bold text-gray-800 text-sm truncate cursor-pointer h-5" onClick={() => onViewDetails(product)}>{product.name}</h3>
                <p className="text-gray-500 text-xs mt-1 h-8 overflow-hidden">{product.description}</p>
                
                <div className="mt-2 flex items-end justify-between">
                    <div>
                        {hasPromo && (
                            <p className="text-gray-400 text-xs line-through">{formatPrice(product.price)}</p>
                        )}
                        <p className="text-primary font-bold text-base">{formatPrice(effectivePrice)}</p>
                    </div>
                    
                    <button 
                        onClick={() => addToCart(product)}
                        className="bg-primary/10 text-primary rounded-full h-9 w-9 flex-shrink-0 flex items-center justify-center shadow-sm transform hover:scale-110 hover:bg-primary hover:text-white active:scale-95 transition-all"
                        aria-label="Ajouter au panier"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
