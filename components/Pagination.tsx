
import React from 'react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) {
        return null;
    }
    
    const getPaginationItems = () => {
        const pageRange = (start: number, end: number) => Array.from({ length: (end - start) + 1 }, (_, i) => start + i);
    
        if (totalPages <= 7) {
            return pageRange(1, totalPages);
        }
    
        if (currentPage <= 4) {
            return [...pageRange(1, 5), '...', totalPages];
        }
    
        if (currentPage > totalPages - 4) {
            return [1, '...', ...pageRange(totalPages - 4, totalPages)];
        }
        
        return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
    };

    const pageItems = getPaginationItems();

    const buttonClass = "px-3 py-1.5 md:px-4 md:py-2 text-sm font-medium border rounded-md transition-colors duration-200";
    const activeClass = "bg-primary border-primary text-white";
    const inactiveClass = "bg-white border-gray-300 text-gray-600 hover:bg-gray-100";
    const disabledClass = "bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed";

    return (
        <nav aria-label="Pagination" className="flex items-center justify-center space-x-1 md:space-x-2">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`${buttonClass} ${currentPage === 1 ? disabledClass : inactiveClass}`}
            >
                Précédent
            </button>

            {pageItems.map((item, index) => 
                typeof item === 'number' ? (
                    <button
                        key={index}
                        onClick={() => onPageChange(item)}
                        className={`${buttonClass} ${currentPage === item ? activeClass : inactiveClass}`}
                        aria-current={currentPage === item ? 'page' : undefined}
                    >
                        {item}
                    </button>
                ) : (
                    <span key={index} className="px-1.5 md:px-4 py-2 text-sm font-medium text-gray-500">
                        {item}
                    </span>
                )
            )}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`${buttonClass} ${currentPage === totalPages ? disabledClass : inactiveClass}`}
            >
                Suivant
            </button>
        </nav>
    );
};

export default Pagination;
