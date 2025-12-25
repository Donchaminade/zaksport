
import React from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
    const contactNumber = WHATSAPP_NUMBER.replace('+', '');
    
    const socialLinks = [
        { name: 'Facebook', href: '#', icon: <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg> },
        { name: 'Twitter', href: '#', icon: <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg> },
        { name: 'Instagram', href: '#', icon: <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path></svg> }
    ];

    return (
        <footer className="bg-white text-gray-600 border-t border-gray-200">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8 xl:col-span-1">
                        <img src="/assets/logo.jpeg" alt="Zakari Sport Logo" className="h-12 object-contain" />
                        <p className="text-gray-500 text-sm">Votre boutique de référence pour les maillots de football authentiques et équipements sportifs.</p>
                        <div className="flex space-x-6">
                            {socialLinks.map(item => (
                                <a key={item.name} href={item.href} className="text-gray-400 hover:text-gray-600">
                                    <span className="sr-only">{item.name}</span>
                                    {item.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Navigation</h3>
                                <ul className="mt-4 space-y-4">
                                    <li><Link to="/" className="text-base text-gray-500 hover:text-primary">Accueil</Link></li>
                                    <li><Link to="/about" className="text-base text-gray-500 hover:text-primary">À Propos</Link></li>
                                    <li><Link to="/contact" className="text-base text-gray-500 hover:text-primary">Contact</Link></li>
                                </ul>
                            </div>
                            <div className="mt-12 md:mt-0">
                                <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Légal</h3>
                                <ul className="mt-4 space-y-4">
                                    <li><a href="#" className="text-base text-gray-500 hover:text-primary">Confidentialité</a></li>
                                    <li><a href="#" className="text-base text-gray-500 hover:text-primary">Conditions</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-1 md:gap-8">
                             <div>
                                <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Contactez-nous</h3>
                                 <ul className="mt-4 space-y-4">
                                    <li className="flex items-center space-x-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.518.759a11.037 11.037 0 006.255 6.255l.759-1.518a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                                        <a href={`tel:+${contactNumber}`} className="hover:text-primary text-base text-gray-500">{`+${contactNumber}`}</a>
                                    </li>
                                     <li className="flex items-center space-x-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                                        <a href="mailto:contact@zakarisport.com" className="hover:text-primary text-base text-gray-500">contact@zakarisport.com</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-200 pt-8 flex justify-between items-center">
                    <p className="text-base text-gray-400">&copy; {new Date().getFullYear()} Zakari Sport. Tous droits réservés.</p>
                    <Link to="/admin" className="text-xs text-gray-400 hover:text-primary">
                        Administration
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;