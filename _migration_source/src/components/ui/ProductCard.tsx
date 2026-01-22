import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    rating: number;
    image: string;
    isNew?: boolean;
}

export const ProductCard = ({
    id,
    name,
    price,
    originalPrice,
    rating,
    image,
    isNew,
}: ProductCardProps) => {
    return (
        <div className="group relative rounded-2xl bg-white p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100">
            {/* Badges */}
            <div className="absolute top-4 left-4 z-10 flex gap-2">
                {isNew && (
                    <span className="rounded-full bg-gadget-cyan px-2 py-1 text-xs font-bold text-gadget-blue">
                        NEW
                    </span>
                )}
                {originalPrice && (
                    <span className="rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
                        SALE
                    </span>
                )}
            </div>

            {/* Image Container */}
            <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-gray-50">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                />
                {/* Quick Actions Overlay (Optional) */}
                <div className="absolute inset-x-0 bottom-0 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 pb-4">
                    <Button size="sm" variant="secondary" className="shadow-lg">
                        Quick View
                    </Button>
                </div>
            </div>

            {/* Product Info */}
            <div className="space-y-2">
                <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-gadget-gold text-gadget-gold" />
                    <span className="text-sm font-medium text-gray-600">{rating}</span>
                </div>

                <Link href={`/product/${id}`} className="block">
                    <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-gadget-blue transition-colors">
                        {name}
                    </h3>
                </Link>

                <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-col">
                        <span className="text-lg font-bold text-gadget-blue">
                            ₦{price.toLocaleString()}
                        </span>
                        {originalPrice && (
                            <span className="text-sm text-gray-400 line-through">
                                ₦{originalPrice.toLocaleString()}
                            </span>
                        )}
                    </div>
                    <Button size="icon" className="h-10 w-10 rounded-full bg-gadget-blue/10 text-gadget-blue hover:bg-gadget-blue hover:text-white">
                        <ShoppingCart className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
};
