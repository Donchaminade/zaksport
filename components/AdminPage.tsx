
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useAuth } from '../context/AuthContext';

interface AdminPageProps {
    products: Product[];
    addProduct: (product: Omit<Product, 'id'>) => void;
    updateProduct: (product: Product) => void;
    deleteProduct: (productId: number) => void;
    categories: string[];
    addCategory: (categoryName: string) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ products, addProduct, updateProduct, deleteProduct, categories, addCategory }) => {
    const { logout } = useAuth();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);
    const [newCategory, setNewCategory] = useState('');

    const [formState, setFormState] = useState({
        name: '', description: '', price: '', promoPrice: '',
        promoActive: false, imageUrl: '', category: categories.find(c => c !== 'Tous') || '',
    });

    useEffect(() => {
        if (editingProduct) {
            setFormState({
                name: editingProduct.name,
                description: editingProduct.description,
                price: editingProduct.price.toString(),
                promoPrice: editingProduct.promoPrice?.toString() || '',
                promoActive: editingProduct.promoActive || false,
                imageUrl: editingProduct.imageUrl,
                category: editingProduct.category,
            });
            setIsFormOpen(true);
        }
    }, [editingProduct, categories]);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        if (name === 'category' && value === 'ADD_NEW') {
            setShowNewCategoryInput(true);
            return;
        }
        setShowNewCategoryInput(false);
        const isCheckbox = type === 'checkbox';
        setFormState(prev => ({ ...prev, [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setFormState(prev => ({ ...prev, imageUrl: event.target?.result as string }));
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };
    
    const resetForm = () => {
        setFormState({
            name: '', description: '', price: '', promoPrice: '',
            promoActive: false, imageUrl: '', category: categories.find(c => c !== 'Tous') || '',
        });
        setEditingProduct(null);
        setIsFormOpen(false);
        setShowNewCategoryInput(false);
        setNewCategory('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formState.name || !formState.price || !formState.imageUrl) {
            alert('Veuillez remplir au moins le nom, le prix et l\'image.'); return;
        }

        let finalCategory = formState.category;
        if (showNewCategoryInput && newCategory.trim()) {
            finalCategory = newCategory.trim();
            addCategory(finalCategory);
        }

        const productData = {
            name: formState.name, description: formState.description, price: parseFloat(formState.price),
            promoPrice: formState.promoPrice ? parseFloat(formState.promoPrice) : undefined,
            promoActive: formState.promoActive, imageUrl: formState.imageUrl, category: finalCategory,
        };
        
        if (editingProduct) {
            updateProduct({ ...productData, id: editingProduct.id });
        } else {
            addProduct(productData);
        }
        resetForm();
    };

    const handleAddNew = () => {
        setEditingProduct(null);
        resetForm();
        setFormState(prev => ({...prev, category: categories.find(c => c !== 'Tous') || ''}))
        setIsFormOpen(true);
    };

    const handleDeleteConfirm = (productId: number) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ? Cette action est irréversible.')) {
            deleteProduct(productId);
        }
    };
    
    return ( <>
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 bg-gray-100 min-h-screen">
            <div className="flex flex-wrap items-center justify-between mb-6 pb-4 border-b border-gray-200 gap-4">
                <h1 className="text-2xl font-bold text-gray-900">Gestion des Produits</h1>
                <div className="flex items-center gap-4">
                    <button onClick={handleAddNew} className="bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-yellow-700">Ajouter un produit</button>
                    <Link to="/" className="text-sm text-primary hover:underline">Boutique</Link>
                    <button onClick={logout} className="text-sm text-red-500 hover:underline">Déconnexion</button>
                </div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
                <ul className="divide-y divide-gray-200">
                    {products.map(product => (
                        <li key={product.id} className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-gray-50">
                            <div className="flex items-center space-x-4">
                                <img src={product.imageUrl} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                                <div>
                                    <p className="font-semibold text-gray-800">{product.name}</p>
                                    <p className="text-sm text-gray-500">{product.price} FCFA</p>
                                    {product.promoActive && <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Promo Active</span>}
                                </div>
                            </div>
                            <div className="space-x-2">
                                <button onClick={() => setEditingProduct(product)} className="text-blue-600 hover:text-blue-800">Modifier</button>
                                <button onClick={() => handleDeleteConfirm(product.id)} className="text-red-600 hover:text-red-800">Supprimer</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        {isFormOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
                    <form onSubmit={handleSubmit} className="p-6">
                        <h2 className="text-xl font-semibold mb-4 text-gray-900">{editingProduct ? 'Modifier' : 'Ajouter'} un produit</h2>
                        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 text-gray-700">
                            <div>
                                <label className="block text-sm font-medium">Image du produit</label>
                                <div className="mt-1 flex items-center space-x-4">
                                    {formState.imageUrl && <img src={formState.imageUrl} alt="Aperçu" className="w-24 h-24 object-cover rounded-md"/>}
                                    <label className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50">
                                        <span>Télécharger</span>
                                        <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
                                    </label>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium">Nom</label>
                                <input type="text" name="name" value={formState.name} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                            </div>
                             <div>
                                <label htmlFor="description" className="block text-sm font-medium">Description</label>
                                <textarea name="description" value={formState.description} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="price" className="block text-sm font-medium">Prix (FCFA)</label>
                                    <input type="number" name="price" value={formState.price} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                                </div>
                                <div>
                                    <label htmlFor="promoPrice" className="block text-sm font-medium">Prix Promo</label>
                                    <input type="number" name="promoPrice" value={formState.promoPrice} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                                </div>
                            </div>
                            <div className="flex items-center">
                                <input type="checkbox" name="promoActive" checked={formState.promoActive} onChange={handleInputChange} className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary" />
                                <label htmlFor="promoActive" className="ml-2 block text-sm">Activer la promotion</label>
                            </div>
                            <div>
                                <label htmlFor="category" className="block text-sm font-medium">Catégorie</label>
                                <select name="category" value={showNewCategoryInput ? 'ADD_NEW' : formState.category} onChange={handleInputChange} className="mt-1 block w-full pl-3 pr-10 py-2 bg-white border-gray-300 rounded-md">
                                    {categories.filter(c => c !== 'Tous').map(cat => (<option key={cat} value={cat}>{cat}</option>))}
                                    <option value="ADD_NEW">--- Ajouter une nouvelle catégorie ---</option>
                                </select>
                                {showNewCategoryInput && <input type="text" placeholder="Nom de la nouvelle catégorie" value={newCategory} onChange={e => setNewCategory(e.target.value)} className="mt-2 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />}
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end space-x-3">
                            <button type="button" onClick={resetForm} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-md hover:bg-gray-300">Annuler</button>
                            <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-yellow-700">{editingProduct ? 'Mettre à jour' : 'Ajouter'}</button>
                        </div>
                    </form>
                </div>
            </div>
        )}
    </> );
};
export default AdminPage;
