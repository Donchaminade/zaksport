
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Product, CartItem } from './types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from './constants';
import ShopLayout from './components/ShopLayout';
import AdminPage from './components/AdminPage';
import LoginPage from './components/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';

const AppContent: React.FC = () => {
    const [products, setProducts] = useState<Product[]>(() => {
        try {
            const savedProducts = localStorage.getItem('zakarisport_products');
            return savedProducts ? JSON.parse(savedProducts) : INITIAL_PRODUCTS;
        } catch (error) {
            console.error('Error reading products from localStorage', error);
            return INITIAL_PRODUCTS;
        }
    });

    const [cart, setCart] = useState<CartItem[]>(() => {
        try {
            const savedCart = localStorage.getItem('zakarisport_cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error('Error reading cart from localStorage', error);
            return [];
        }
    });

    const [categories, setCategories] = useState<string[]>(() => {
        try {
            const savedCategories = localStorage.getItem('zakarisport_categories');
            if (savedCategories) {
                return JSON.parse(savedCategories);
            }
            // If no saved categories, create from initials
            const initial = new Set(INITIAL_CATEGORIES.map(c => c.name).concat(INITIAL_PRODUCTS.map(p => p.category)));
            return Array.from(initial);
        } catch (error) {
            console.error('Error reading categories from localStorage', error);
            return INITIAL_CATEGORIES.map(c => c.name);
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('zakarisport_products', JSON.stringify(products));
        } catch (error) {
            console.error('Error saving products to localStorage', error);
        }
    }, [products]);

    useEffect(() => {
        try {
            localStorage.setItem('zakarisport_cart', JSON.stringify(cart));
        } catch (error) {
            console.error('Error saving cart to localStorage', error);
        }
    }, [cart]);

    useEffect(() => {
        try {
            localStorage.setItem('zakarisport_categories', JSON.stringify(categories));
        } catch (error) {
            console.error('Error saving categories to localStorage', error);
        }
    }, [categories]);

    const addProduct = (product: Omit<Product, 'id'>) => {
        setProducts(prevProducts => [...prevProducts, { ...product, id: Date.now() }]);
    };

    const updateProduct = (updatedProduct: Product) => {
        setProducts(prevProducts => prevProducts.map(p => (p.id === updatedProduct.id ? updatedProduct : p)));
    };

    const deleteProduct = (productId: number) => {
        setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
    };

    const addCategory = (categoryName: string) => {
        if (categoryName && !categories.includes(categoryName)) {
            setCategories(prev => [...prev, categoryName]);
        }
    };
    
    const addToCart = (product: Product) => {
        const effectivePrice = product.promoActive && product.promoPrice ? product.promoPrice : product.price;
        const originalPrice = product.promoActive && product.promoPrice ? product.price : undefined;

        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1, price: effectivePrice, originalPrice }];
        });
    };

    const updateQuantity = (productId: number, quantity: number) => {
        setCart(prevCart => {
            if (quantity <= 0) {
                return prevCart.filter(item => item.id !== productId);
            }
            return prevCart.map(item =>
                item.id === productId ? { ...item, quantity } : item
            );
        });
    };

    const removeFromCart = (productId: number) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={
                <ProtectedRoute>
                    <AdminPage 
                        products={products}
                        addProduct={addProduct}
                        updateProduct={updateProduct}
                        deleteProduct={deleteProduct}
                        categories={categories}
                        addCategory={addCategory}
                    />
                </ProtectedRoute>
            } />
            <Route path="/" element={
                <ShopLayout
                    products={products}
                    cart={cart}
                    addToCart={addToCart}
                    updateQuantity={updateQuantity}
                    removeFromCart={removeFromCart}
                    clearCart={clearCart}
                    categories={categories.filter(c => c !== 'Tous')}
                />
            } />
        </Routes>
    );
}

const App: React.FC = () => {
    return (
        <HashRouter>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </HashRouter>
    );
};

export default App;