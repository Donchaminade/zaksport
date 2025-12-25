
import React from 'react';
import { NavLink } from 'react-router-dom';

interface BottomNavBarProps {
    onCartClick: () => void;
    cartItemCount: number;
}

const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const AboutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ContactIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const CartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;

const BottomNavBar: React.FC<BottomNavBarProps> = ({ onCartClick, cartItemCount }) => {
    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${
            isActive ? 'text-primary' : 'text-gray-500 hover:text-primary'
        }`;

    const cartButtonClass = `flex flex-col items-center justify-center w-full h-full text-gray-500 hover:text-primary transition-colors duration-200`;

    return (
        <nav className="fixed bottom-4 left-4 right-4 h-16 bg-white/90 backdrop-blur-md border border-gray-200 rounded-full shadow-lg md:hidden z-30">
            <div className="h-full flex justify-around items-stretch">
                <NavLink to="/" className={navLinkClass} end>
                    <HomeIcon />
                    <span className="text-xs font-medium mt-1">Accueil</span>
                </NavLink>
                <NavLink to="/about" className={navLinkClass}>
                    <AboutIcon />
                    <span className="text-xs font-medium mt-1">À Propos</span>
                </NavLink>

                <button onClick={onCartClick} className={cartButtonClass}>
                    <div className="relative">
                        <CartIcon />
                        {cartItemCount > 0 && (
                            <span className="absolute -top-1 -right-2.5 bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                                {cartItemCount}
                            </span>
                        )}
                    </div>
                    <span className="text-xs font-medium mt-1">Panier</span>
                </button>

                <NavLink to="/contact" className={navLinkClass}>
                    <ContactIcon />
                    <span className="text-xs font-medium mt-1">Contact</span>
                </NavLink>
            </div>
        </nav>
    );
};

export default BottomNavBar;
