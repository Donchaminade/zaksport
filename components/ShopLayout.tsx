
import React, { useState, useEffect } from 'react';
import { Product, CartItem } from '../types';
import Header from './Header';
import Cart from './Cart';
import Footer from './Footer';
import CategoryFilters from './CategoryFilters';
import ProductList from './ProductList';
import ProductModal from './ProductModal';
import { INITIAL_CATEGORIES } from '../constants';
import BottomNavBar from './BottomNavBar';
import Pagination from './Pagination';
import Hero from './Hero';

interface ShopLayoutProps {
    products: Product[];
    cart: CartItem[];
    addToCart: (product: Product) => void;
    updateQuantity: (productId: number, quantity: number) => void;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
    categories: string[];
}

const PRODUCTS_PER_PAGE = 20;

const ShopLayout: React.FC<ShopLayoutProps> = ({ products, cart, addToCart, updateQuantity, removeFromCart, clearCart, categories }) => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [currentPage, setCurrentPage] = useState(1);

    const handleViewDetails = (product: Product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    const filteredProducts = products
        .filter(p => selectedCategory === 'Tous' || p.category === selectedCategory)
        .filter(p => 
            searchTerm === '' ||
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    
    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, searchTerm]);

    const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * PRODUCTS_PER_PAGE,
        currentPage * PRODUCTS_PER_PAGE
    );

    const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

    const allCategoryNames = ['Tous', ...new Set([...INITIAL_CATEGORIES.map(c => c.name).filter(c => c !== 'Tous'), ...categories])];


    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <Header 
                onCartClick={() => setIsCartOpen(true)} 
                cartItemCount={cartItemCount} 
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />
            <main className="pb-16 md:pb-0">
                <Hero />
                <div id="product-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <CategoryFilters 
                        categories={allCategoryNames}
                        selectedCategory={selectedCategory} 
                        onSelectCategory={setSelectedCategory} 
                    />
                    <div className="flex justify-between items-center mt-8 mb-4">
                        <h2 className="text-2xl font-bold text-gray-900">{selectedCategory}</h2>
                        <span className="text-sm text-gray-500">{filteredProducts.length} produits</span>
                    </div>
                    <ProductList 
                        products={paginatedProducts} 
                        addToCart={addToCart}
                        onViewDetails={handleViewDetails}
                    />
                    <div className="mt-8">
                         <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </div>
                </div>
            </main>
            <Footer />
            <Cart 
                isOpen={isCartOpen} 
                onClose={() => setIsCartOpen(false)} 
                cartItems={cart} 
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
                clearCart={clearCart}
            />
            <ProductModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                product={selectedProduct}
                addToCart={addToCart}
            />
            <BottomNavBar onCartClick={() => setIsCartOpen(true)} cartItemCount={cartItemCount} />
        </div>
    );
};

export default ShopLayout;