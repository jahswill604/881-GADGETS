"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/constants";
import { ShoppingCart, Star, Truck, Shield, RotateCcw, Heart, Share2 } from "lucide-react";
import React, { use } from "react";
import Image from "next/image";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    // Use React.use to unwrap params
    const { id } = use(params);
    const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

    return (
        <main className="min-h-screen bg-white pt-24 pb-16">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Gallery Section */}
                    <div className="space-y-4">
                        <div className="relative aspect-square bg-gray-50 rounded-3xl overflow-hidden border border-gray-100">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-contain p-8 hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="aspect-square bg-gray-50 rounded-xl cursor-pointer hover:border-gadget-blue border-2 border-transparent transition-all">
                                    {/* Thumbnails would go here */}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1">
                                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                                    <span className="font-semibold">{product.rating}</span>
                                    <span className="text-gray-400">(128 Reviews)</span>
                                </div>
                                {product.isNew && (
                                    <span className="px-3 py-1 bg-gadget-cyan/20 text-gadget-blue text-sm font-bold rounded-full">
                                        New Arrival
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="border-t border-b py-6 space-y-4">
                            <div className="flex items-end gap-4">
                                <span className="text-5xl font-bold text-gadget-blue">₦{product.price.toLocaleString()}</span>
                                {product.originalPrice && (
                                    <span className="text-2xl text-gray-400 line-through mb-2">₦{product.originalPrice.toLocaleString()}</span>
                                )}
                            </div>
                            <p className="text-gray-600 leading-relaxed">
                                Experience the pinnacle of mobile technology. Features a stunning display, all-day battery life, and a professional-grade camera system. Unlocked for all carriers in Nigeria.
                            </p>
                        </div>

                        {/* Selectors */}
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold mb-3">Color</h3>
                                <div className="flex gap-3">
                                    {['Natural', 'Blue', 'Black', 'White'].map(color => (
                                        <button key={color} className="h-10 w-10 rounded-full border-2 border-transparent hover:border-gadget-blue ring-2 ring-gray-100 placeholder:bg-gray-200" style={{ backgroundColor: color.toLowerCase() === 'natural' ? '#d1cdca' : color.toLowerCase() }} title={color} />
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-3">Storage</h3>
                                <div className="flex gap-3">
                                    {['256GB', '512GB', '1TB'].map((size, i) => (
                                        <button key={size} className={`px-6 py-2 rounded-lg border-2 ${i === 0 ? 'border-gadget-blue text-gadget-blue bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 pt-4">
                            <Button size="lg" className="flex-1 text-lg rounded-xl">
                                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                            </Button>
                            <Button size="lg" variant="outline" className="px-4 rounded-xl">
                                <Heart className="h-6 w-6" />
                            </Button>
                            <Button size="lg" variant="outline" className="px-4 rounded-xl">
                                <Share2 className="h-6 w-6" />
                            </Button>
                        </div>

                        {/* Trust Signals */}
                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Truck className="h-5 w-5 text-gadget-blue" />
                                <span>Free Delivery in PH</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Shield className="h-5 w-5 text-gadget-blue" />
                                <span>1 Year Warranty</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <RotateCcw className="h-5 w-5 text-gadget-blue" />
                                <span>7 Day Returns</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </main>
    );
}
