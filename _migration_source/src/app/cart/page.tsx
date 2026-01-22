import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/constants"; // Use dummy data for display

export default function CartPage() {
    // Mock cart items
    const cartItems = [PRODUCTS[0], PRODUCTS[3]];
    const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
    const total = subtotal + 0; // Free delivery

    return (
        <main className="pt-24 pb-16 bg-gray-50 min-h-screen">
            <Container>
                <h1 className="text-3xl font-bold text-gadget-blue mb-8">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item, i) => (
                            <div key={i} className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                <div className="h-24 w-24 bg-gray-100 rounded-lg shrink-0 flex items-center justify-center">
                                    {/* Img placeholder */}
                                    <span className="text-xs text-gray-400">Img</span>
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-gray-900">{item.name}</h3>
                                            <p className="text-sm text-gray-500">{item.brand}</p>
                                        </div>
                                        <span className="font-bold">₦{item.price.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2 border rounded-md px-2">
                                            <button className="px-2 py-1">-</button>
                                            <span className="text-sm px-2">1</span>
                                            <button className="px-2 py-1">+</button>
                                        </div>
                                        <button className="text-red-500 hover:text-red-600">
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4 sticky top-24">
                            <h3 className="font-bold text-lg">Order Summary</h3>
                            <div className="space-y-2 text-sm text-gray-600">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>₦{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Delivery</span>
                                    <span className="text-green-600">Free</span>
                                </div>
                            </div>
                            <div className="border-t pt-4 flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>₦{total.toLocaleString()}</span>
                            </div>
                            <Button className="w-full" size="lg">
                                Proceed to Checkout
                            </Button>
                            <Link href="/shop" className="block text-center text-sm text-gadget-blue hover:underline">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </Container>
        </main>
    );
}
