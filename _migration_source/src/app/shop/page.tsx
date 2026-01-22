"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ProductCard } from "@/components/ui/ProductCard";
import { PRODUCTS, BRANDS, CATEGORIES } from "@/lib/constants";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox"; // Assuming I might need this, but I'll use native for speed or create simple UI
import { Button } from "@/components/ui/Button";
import { Filter, SlidersHorizontal } from "lucide-react";

export default function ShopPage() {
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState([0, 3000000]);

    const toggleBrand = (brand: string) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    };

    const filteredProducts = PRODUCTS.filter(product => {
        const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
        const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
        return matchesBrand && matchesPrice;
    });

    return (
        <main className="bg-white min-h-screen pt-24 pb-16">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b pb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-gadget-blue">Shop All Products</h1>
                        <p className="text-gray-500 mt-2">Browse the best deals in Port Harcourt.</p>
                    </div>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Button variant="outline" className="flex gap-2">
                            <Filter className="h-4 w-4" /> Filter
                        </Button>
                        <Button variant="outline" className="flex gap-2">
                            <SlidersHorizontal className="h-4 w-4" /> Sort: Newest
                        </Button>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-64 space-y-8 shrink-0 hidden lg:block">
                        <div>
                            <h3 className="font-semibold mb-4 text-lg">Brands</h3>
                            <div className="space-y-2">
                                {BRANDS.map(brand => (
                                    <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                                        <div className={`h-4 w-4 rounded border flex items-center justify-center transition-colors ${selectedBrands.includes(brand) ? 'bg-gadget-blue border-gadget-blue' : 'border-gray-300 group-hover:border-gadget-blue'}`}>
                                            {selectedBrands.includes(brand) && <span className="text-[10px] text-white">✓</span>}
                                        </div>
                                        <input
                                            type="checkbox"
                                            className="hidden"
                                            checked={selectedBrands.includes(brand)}
                                            onChange={() => toggleBrand(brand)}
                                        />
                                        <span className="text-gray-600 group-hover:text-gadget-blue transition-colors">{brand}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-4 text-lg">Categories</h3>
                            <div className="space-y-2">
                                {CATEGORIES.map(cat => (
                                    <div key={cat} className="flex items-center gap-2 text-gray-600 hover:text-gadget-blue cursor-pointer">
                                        <span>{cat}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                        </div>
                        {filteredProducts.length === 0 && (
                            <div className="text-center py-20 bg-gray-50 rounded-lg">
                                <p className="text-gray-500 text-lg">No products found matching your filters.</p>
                                <Button variant="link" onClick={() => { setSelectedBrands([]); setPriceRange([0, 3000000]) }} className="mt-2 text-gadget-blue">
                                    Clear all filters
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </Container>
        </main>
    );
}
