
import React from 'react';
import { CartItem } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
    cartItems: CartItem[];
    updateQuantity: (productId: number, quantity: number) => void;
    removeFromCart: (productId: number) => void;
    clearCart: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, cartItems, updateQuantity, removeFromCart, clearCart }) => {
    
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const total = subtotal;

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 0 }).format(price) + ' FCFA';
    };

    const generateWhatsAppMessage = () => {
        const header = `🛒 *Nouvelle commande Zakari Sport*\n\n`;
        const articles = `📦 *Articles commandés:*\n` + cartItems.map((item, index) => {
            let priceText = `   Prix unitaire: ${formatPrice(item.price)}`;
            if (item.originalPrice) {
                priceText += ` (Promo, au lieu de ${formatPrice(item.originalPrice)})`;
            }
            return `${index + 1}. ${item.name}\n` +
                   `   Quantité: ${item.quantity}\n` +
                   `${priceText}\n` +
                   `   Sous-total: ${formatPrice(item.price * item.quantity)}`;
        }).join('\n\n') + '\n\n';
        
        const divider = `━━━━━━━━━━━━━━\n`;
        const totalSection = `💰 *TOTAL: ${formatPrice(total)}*\n`;
        const footer = `\n📍 *Ma localisation pour la livraison:* [À compléter]\n\n` +
                       `💳 *Je confirme que j'enverrai la capture d'écran du transfert des fonds.*`;
                       
        return encodeURIComponent(header + articles + divider + totalSection + divider + footer);
    };

    const handleWhatsAppOrder = () => {
        const message = generateWhatsAppMessage();
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
        window.open(url, '_blank');
        clearCart();
        onClose();
    };

    const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose}>
            <div 
                className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Mon Panier ({cartItemCount} articles)</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="flex-grow p-4 overflow-y-auto bg-gray-50">
                    {cartItems.length === 0 ? (
                        <div className="text-center py-12 flex flex-col items-center h-full justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            <h3 className="mt-2 text-sm font-medium text-gray-700">Votre panier est vide</h3>
                            <p className="mt-1 text-sm text-gray-500">Commencez à ajouter des produits !</p>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className="flex items-center space-x-4 mb-3 bg-white p-2 rounded-lg border border-gray-200">
                                <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md" />
                                <div className="flex-grow">
                                    <p className="font-semibold text-sm text-gray-800">{item.name}</p>
                                    {item.originalPrice && <p className="text-xs text-gray-500">Promo appliquée</p>}
                                    <div className="flex items-center space-x-3 mt-2">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="bg-gray-200 rounded-full w-6 h-6 flex items-center justify-center text-gray-700 hover:bg-gray-300">-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="bg-gray-200 rounded-full w-6 h-6 flex items-center justify-center text-gray-700 hover:bg-gray-300">+</button>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-sm text-gray-800">{formatPrice(item.price * item.quantity)}</p>
                                    {item.originalPrice && <p className="text-gray-500 text-xs line-through">{formatPrice(item.originalPrice * item.quantity)}</p>}
                                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 mt-2 text-xs">
                                        Retirer
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                <div className="p-4 border-t border-gray-200 space-y-3 bg-white">
                    <div className="flex justify-between font-bold text-lg text-gray-900">
                        <span>Total</span>
                        <span className="text-primary">{formatPrice(total)}</span>
                    </div>
                    <div className="bg-yellow-50 border-l-4 border-primary text-yellow-800 p-3 text-xs mb-2 rounded">
                        <p>Après validation, envoyez la capture du paiement et votre localisation pour la livraison.</p>
                    </div>
                    <button 
                        onClick={handleWhatsAppOrder}
                        className="w-full bg-primary text-white font-bold py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-yellow-700 transition-colors"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>
                        <span>Passer la commande</span>
                    </button>
                </div>
                )}
            </div>
        </div>
    );
};

export default Cart;