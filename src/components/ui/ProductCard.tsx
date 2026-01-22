import { Container } from "@/components/ui/Container";
import { Link } from "react-router-dom";
import { Star, ArrowRight, ShoppingCart } from "lucide-react";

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
        <div className="group bg-white border border-slate-100 rounded-[2rem] overflow-hidden hover:shadow-premium transition-all duration-500 flex flex-col h-full">
            {/* Image Section */}
            <Link to={`/product/${id}`} className="relative aspect-square overflow-hidden bg-slate-50/50 p-8 flex items-center justify-center">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                />

                {/* Badges */}
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                    {isNew && (
                        <span className="px-3 py-1 rounded-full bg-brand-blue text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">
                            New
                        </span>
                    )}
                </div>
            </Link>

            {/* Content Section */}
            <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1 group-hover:bg-blue-50 transition-colors px-2 py-0.5 rounded-md border border-slate-50">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="text-[11px] font-black text-slate-900">{rating}</span>
                    </div>
                </div>

                <Link to={`/product/${id}`}>
                    <h3 className="text-xl font-black text-slate-900 line-clamp-2 leading-tight uppercase tracking-tight group-hover:text-brand-blue transition-colors mb-4">
                        {name}
                    </h3>
                </Link>

                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div>
                        {originalPrice && (
                            <p className="text-xs text-slate-400 line-through mb-0.5 font-bold">
                                ₦{originalPrice.toLocaleString()}
                            </p>
                        )}
                        <p className="text-2xl font-black text-brand-blue tracking-tighter">
                            ₦{price.toLocaleString()}
                        </p>
                    </div>

                    <Link to={`/product/${id}`}>
                        <button className="h-12 w-12 rounded-xl bg-slate-900 text-white flex items-center justify-center group-hover:bg-brand-blue transition-all active:scale-95 shadow-sm">
                            <ArrowRight size={20} />
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};
