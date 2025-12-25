
import React from 'react';
import { INITIAL_CATEGORIES, DefaultCategoryIcon } from '../constants';

interface CategoryFiltersProps {
    categories: string[];
    selectedCategory: string;
    onSelectCategory: (category: string) => void;
}

const CategoryFilters: React.FC<CategoryFiltersProps> = ({ categories, selectedCategory, onSelectCategory }) => {

    const getCategoryIcon = (categoryName: string) => {
        const category = INITIAL_CATEGORIES.find(c => c.name === categoryName);
        const iconElement = category?.icon || <DefaultCategoryIcon />;
        // Adjusted icon size for the new pill format
        return React.cloneElement(iconElement, { className: "w-5 h-5" });
    };

    return (
        <div className="flex space-x-3 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide" style={{scrollSnapType: 'x mandatory'}}>
            {categories.map(category => {
                const isActive = category === selectedCategory;
                return (
                    <button
                        key={category}
                        onClick={() => onSelectCategory(category)}
                        className={`flex-shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-full border-2 transition-all duration-200 transform hover:-translate-y-1 ${
                            isActive 
                            ? 'bg-primary border-primary text-white shadow-lg' 
                            : 'bg-white border-gray-200 text-gray-700 hover:border-primary hover:text-primary'
                        }`}
                        style={{ scrollSnapAlign: 'start' }}
                    >
                        {getCategoryIcon(category)}
                        <span className="text-sm font-semibold ml-2">{category}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default CategoryFilters;