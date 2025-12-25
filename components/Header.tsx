
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
    onCartClick: () => void;
    cartItemCount: number;
    searchTerm: string;
    onSearchChange: (term: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick, cartItemCount, searchTerm, onSearchChange }) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    const handleCloseSearch = () => {
        onSearchChange('');
        setIsSearchOpen(false);
    };

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
      `text-sm font-medium transition-colors ${isActive ? 'text-primary font-bold' : 'text-gray-600 hover:text-primary'}`;

    return (
        <header className="sticky top-0 bg-white/80 backdrop-blur-md z-30 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link to="/login" className="flex items-center space-x-2">
                            <img src="/assets/logo.jpeg" alt="Zakari Sport Logo" className="h-10 object-contain" />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-6">
                        <NavLink to="/" className={navLinkClass}>Accueil</NavLink>
                        <NavLink to="/about" className={navLinkClass}>À Propos</NavLink>
                        <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
                    </nav>

                    {/* Right-side Icons */}
                    <div className="flex items-center space-x-2 sm:space-x-4">
                        <div className="flex items-center">
                            {isSearchOpen ? (
                                <div className="flex items-center bg-gray-100 border border-gray-300 rounded-md transition-all duration-300">
                                    <input
                                        type="text"
                                        placeholder="Rechercher..."
                                        value={searchTerm}
                                        onChange={(e) => onSearchChange(e.target.value)}
                                        className="px-3 py-1 w-32 sm:w-40 bg-transparent focus:outline-none focus:ring-1 focus:ring-primary rounded-md text-sm"
                                        autoFocus
                                    />
                                    <button onClick={handleCloseSearch} className="p-2 text-gray-500 hover:text-gray-800">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </div>
                            ) : (
                                <button onClick={() => setIsSearchOpen(true)} className="p-2 text-gray-600 hover:text-primary transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                </button>
                            )}
                        </div>

                        <button onClick={onCartClick} className="hidden md:flex relative p-2 text-gray-600 hover:text-primary transition-colors">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            {cartItemCount > 0 && (
                                <span className="absolute top-0 right-0 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartItemCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;