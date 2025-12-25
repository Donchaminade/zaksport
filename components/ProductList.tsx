
import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductListProps {
    products: Product[];
    addToCart: (product: Product) => void;
    onViewDetails: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, addToCart, onViewDetails }) => {
    if (products.length === 0) {
        return <p className="text-center text-gray-500 mt-8">Aucun produit ne correspond à votre recherche.</p>;
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {products.map(product => (
                <ProductCard 
                    key={product.id} 
                    product={product} 
                    addToCart={addToCart} 
                    onViewDetails={onViewDetails}
                />
            ))}
        </div>
    );
};

export default ProductList;
