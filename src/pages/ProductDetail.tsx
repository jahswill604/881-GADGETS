import { useParams, Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PRODUCTS, CONTACT_INFO } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChevronLeft, Star, MessageSquare, ShieldCheck, Zap } from "lucide-react";

export default function ProductDetail() {
    const { id } = useParams();
    const product = PRODUCTS.find((p) => p.id === id);

    if (!product) {
        return (
            <div className="min-h-screen bg-obsidian flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-4xl font-black mb-12 uppercase tracking-tighter">Lost in Space.</h2>
                    <Link to="/shop">
                        <Button className="bg-neon-violet">Recall to Gallery</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
        `Hello 881, I am interested in the ${product.name}. Is it currently in the gallery?`
    )}`;

    return (
        <main className="bg-slate-50/50 min-h-screen pt-32 pb-32 selection:bg-blue-100 selection:text-blue-900">
            <Navbar />

            <Container>
                <Link to="/shop" className="inline-flex items-center gap-3 text-slate-400 hover:text-blue-600 mb-12 lg:mb-16 transition-all font-black uppercase text-[10px] tracking-widest group">
                    <div className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-blue-200 group-hover:bg-blue-50 transition-all">
                        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                    </div>
                    Back to Collection
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                    {/* Hero Image Center */}
                    <div className="lg:col-span-7">
                        <div className="relative aspect-square md:aspect-[4/3] bg-white rounded-[3rem] lg:rounded-[4rem] border border-slate-100 shadow-premium flex items-center justify-center p-8 md:p-20 group overflow-hidden">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(37,99,235,0.03),transparent)]" />
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-contain filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-1000 group-hover:scale-105"
                            />

                            {/* Decorative Brand Accent */}
                            <div className="absolute top-10 left-10 flex flex-col items-center gap-3">
                                <div className="w-1 h-12 bg-blue-600/20 rounded-full" />
                                <span className="text-[8px] font-black uppercase tracking-[0.5em] text-blue-600 [writing-mode:vertical-lr] opacity-30">PRO EDITION</span>
                            </div>
                        </div>
                    </div>

                    {/* Meta Sidebar */}
                    <div className="lg:col-span-5 flex flex-col justify-center">
                        <div className="space-y-10 lg:space-y-12">
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <span className="px-4 py-1.5 rounded-full bg-blue-50 text-[10px] font-black uppercase tracking-widest text-blue-600 border border-blue-100/50">{product.brand}</span>
                                    {product.isNew && (
                                        <span className="flex items-center gap-2">
                                            <div className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">New Arrival</span>
                                        </span>
                                    )}
                                </div>
                                <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase font-display italic">
                                    {product.name.split(' ').slice(0, -1).join(' ')} <span className="text-blue-600 not-italic">{product.name.split(' ').slice(-1)}</span>
                                </h1>
                                <div className="flex items-center gap-8 pt-2">
                                    <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-full">
                                        <Star className="h-3 w-3 fill-blue-600 text-blue-600" />
                                        <span className="text-[10px] font-black text-slate-900 tracking-widest">{product.rating}</span>
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Certified Authentic • PH</span>
                                </div>
                            </div>

                            <div className="p-8 lg:p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-premium space-y-10">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Acquisition Value</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-2xl font-black text-blue-600">₦</span>
                                        <p className="text-5xl font-black text-slate-900 tracking-tighter">{product.price.toLocaleString()}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 lg:gap-4">
                                    {Object.entries(product.specs || {}).map(([key, value]) => (
                                        <div key={key} className="p-4 rounded-2xl bg-slate-50 border border-slate-100/50">
                                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">{key}</p>
                                            <p className="text-xs lg:text-sm font-bold text-slate-900 capitalize">{value}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-4 pt-2">
                                    <div className="flex items-center gap-3 text-slate-500">
                                        <Zap size={14} className="text-blue-600" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Immediate PH Delivery Available</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-500">
                                        <ShieldCheck size={14} className="text-blue-600" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Official 881 Artifact Warranty</span>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block"
                                    >
                                        <button className="w-full h-20 rounded-2xl bg-slate-900 text-white flex items-center justify-center gap-3 hover:bg-blue-600 transition-all duration-500 shadow-xl shadow-slate-900/10 active:scale-[0.98]">
                                            <MessageSquare className="h-5 w-5" />
                                            <span className="text-xs font-black uppercase tracking-[0.2em]">Secure Acquisition</span>
                                        </button>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>

            <Footer />
        </main>
    );
}
