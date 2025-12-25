
import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import { WHATSAPP_NUMBER } from '../constants';
import BottomNavBar from './BottomNavBar';

const DEV_WHATSAPP = '+22899181626';
const DEV_LINKEDIN = 'https://www.linkedin.com/in/chaminadeadjolou';

const ContactPage: React.FC = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate a network request
        setTimeout(() => {
            console.log('Form submitted:', formState);
            setLoading(false);
            setSubmitted(true);
            setFormState({ name: '', email: '', message: '' });
        }, 1500);
    };

    const resetForm = () => {
        setSubmitted(false);
    };

    const devWhatsAppMessage = encodeURIComponent("Bonjour Chaminade, j'ai vu votre travail sur Zakari Sport et je souhaiterais discuter d'un projet.");

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800">
            <Header onCartClick={() => {}} cartItemCount={0} searchTerm="" onSearchChange={() => {}} />
            <main className="pb-16 md:pb-0">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="text-center mb-12">
                        <h1 className="text-5xl font-black text-gray-900">Contactez-nous</h1>
                        <p className="mt-4 text-lg text-gray-600">Une question ? Une suggestion ? Nous sommes à votre écoute.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
                            {submitted ? (
                                <div className="flex flex-col items-center justify-center text-center h-full animate-fade-in-scale">
                                    <div className="bg-primary rounded-full p-3 mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-900">Message envoyé !</h2>
                                    <p className="text-gray-600 mt-2 mb-6">Merci de nous avoir contactés. Nous reviendrons vers vous dans les plus brefs délais.</p>
                                    <button
                                        onClick={resetForm}
                                        className="bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-md hover:bg-gray-300 transition-colors"
                                    >
                                        Envoyer un autre message
                                    </button>
                                </div>
                            ) : (
                                <>
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h2>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <fieldset disabled={loading} className="space-y-6 group">
                                        <div className="group-disabled:opacity-50 transition-opacity">
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom complet</label>
                                            <input type="text" name="name" id="name" value={formState.name} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary transition-colors duration-200" />
                                        </div>
                                        <div className="group-disabled:opacity-50 transition-opacity">
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Adresse e-mail</label>
                                            <input type="email" name="email" id="email" value={formState.email} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary transition-colors duration-200" />
                                        </div>
                                        <div className="group-disabled:opacity-50 transition-opacity">
                                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Votre message</label>
                                            <textarea name="message" id="message" rows={4} value={formState.message} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary transition-colors duration-200"></textarea>
                                        </div>
                                    </fieldset>
                                    <div>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full bg-primary text-white font-bold py-3 rounded-md hover:bg-yellow-700 transition-colors flex items-center justify-center disabled:bg-yellow-800 disabled:cursor-not-allowed"
                                        >
                                            {loading ? (
                                                <>
                                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Envoi en cours...
                                                </>
                                            ) : (
                                                'Envoyer le message'
                                            )}
                                        </button>
                                    </div>
                                </form>
                                </>
                            )}
                        </div>
                        
                        <div className="space-y-8">
                             <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Autres moyens de contact</h2>
                                <div className="space-y-4">
                                    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-lg text-gray-600 hover:text-primary"><span className="text-gray-900 font-bold">WhatsApp:</span><span>Discuter maintenant</span></a>
                                    <a href="mailto:contact@zakarisport.com" className="flex items-center space-x-3 text-lg text-gray-600 hover:text-primary"><span className="text-gray-900 font-bold">Email:</span><span>contact@zakarisport.com</span></a>
                                </div>
                            </div>

                             <div className="bg-gray-100 p-8 rounded-lg border border-gray-200">
                                <h2 className="text-xl font-bold text-gray-800 mb-4">Contacter le développeur</h2>
                                <p className="text-sm text-gray-600 mb-4">Ce site a été développé par Chaminade ADJOLOU. Pour toute collaboration ou projet, contactez-le :</p>
                                <div className="flex space-x-4">
                                    <a href={DEV_LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">LinkedIn</a>
                                    <a href={`https://wa.me/${DEV_WHATSAPP}?text=${devWhatsAppMessage}`} target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline">WhatsApp (Pro)</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
            {/* Bottom Navigation Bar */}
            <BottomNavBar onCartClick={() => {}} cartItemCount={0} />

        </div>
    );
};

export default ContactPage;