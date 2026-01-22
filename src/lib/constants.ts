export interface Product {
    id: string;
    name: string;
    brand: string;
    category: string;
    price: number;
    rating: number;
    image: string;
    specs?: {
        storage?: string;
        color?: string;
        material?: string;
    };
    isNew?: boolean;
    originalPrice?: number;
}

export const PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Aramid Fiber MagSafe Case',
        brand: '881 Luxe',
        category: 'Accessories',
        price: 45000,
        rating: 5.0,
        image: '/iphone-15-pro-max.png',
        specs: { material: 'Aramid Fiber', color: 'Carbon Black' },
        isNew: true
    },
    {
        id: '2',
        name: 'Titanium Link Bracelet',
        brand: '881 Luxe',
        category: 'Watches',
        price: 85000,
        rating: 5.0,
        image: '/iphone-15-pro-max.png',
        specs: { material: 'Grade 5 Titanium', color: 'Raw Titanium' },
        isNew: true
    },
    {
        id: '3',
        name: 'iPhone 15 Pro Max',
        brand: 'Apple',
        category: 'Smartphones',
        price: 1850000,
        rating: 5.0,
        image: '/iphone-15-pro-max.png',
        specs: { storage: '256GB', color: 'Natural Titanium' },
        isNew: true
    },
    {
        id: '4',
        name: 'GaN 140W Ultra Fast Charger',
        brand: '881 Power',
        category: 'Accessories',
        price: 65000,
        rating: 4.9,
        image: '/iphone-15-pro-max.png',
        specs: { material: 'Gallium Nitride', color: 'Slate Grey' }
    },
    {
        id: '5',
        name: 'Hi-Fi Audio DAC Dongle',
        brand: '881 Audio',
        category: 'Audio',
        price: 35000,
        rating: 4.8,
        image: '/iphone-15-pro-max.png',
        specs: { color: 'Mirror Silver' }
    }
];

export const BRANDS = ['881 Luxe', '881 Power', 'Apple', 'Samsung', 'Sony', 'Ugreen'];
export const CATEGORIES = ['Accessories', 'Smartphones', 'Audio', 'Watches', 'Power'];

export const CONTACT_INFO = {
    name: '881 Gadget Shop',
    address: '112a Aba Rd, New GRA, Port Harcourt 500272, Rivers',
    plusCode: 'R295+3Q Port Harcourt',
    phone: '0701 897 7776',
    whatsapp: '2347018977776',
    email: 'hello@881gadgets.com',
    rating: '5.0',
    reviews: 'High-rated accessory destination'
};
