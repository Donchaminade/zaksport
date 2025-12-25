
export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    promoPrice?: number;
    promoActive?: boolean;
    imageUrl: string;
    category: string; // Changed from enum to string
}

export interface CartItem extends Product {
    quantity: number;
    originalPrice?: number;
}
