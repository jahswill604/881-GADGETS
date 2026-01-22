import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/ui/ProductCard";
import { PRODUCTS, CATEGORIES, BRANDS } from "@/lib/constants";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronRight, SlidersHorizontal, ArrowUpRight, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

export default function ShopPage() {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    const toggleBrand = (brand: string) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    };

    const filteredProducts = PRODUCTS.filter(product => {
        const matchesCategory = !selectedCategory || product.category === selectedCategory;
        const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.brand.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesBrand && matchesSearch;
    });

    const FilterContent = () => (
        <div className="space-y-8">
            {/* Search Card */}
            <div className="bg-white p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Inventory Search</h3>
                <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Keywords..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-12 pl-12 pr-4 rounded-xl bg-slate-50 border-0 focus:bg-white focus:ring-2 focus:ring-blue-500/10 focus:outline-none text-sm font-bold transition-all"
                    />
                </div>
            </div>

            {/* Category Card */}
            <div className="bg-white p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 lg:mb-8">Classification</h3>
                <div className="space-y-2">
                    <button
                        onClick={() => { setSelectedCategory(null); setIsMobileFilterOpen(false); }}
                        className={cn(
                            "w-full text-left px-5 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-between group",
                            !selectedCategory
                                ? "bg-blue-600 text-white shadow-xl shadow-blue-500/20"
                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        )}
                    >
                        All Products
                        {!selectedCategory && <ArrowUpRight size={14} />}
                    </button>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => { setSelectedCategory(cat); setIsMobileFilterOpen(false); }}
                            className={cn(
                                "w-full text-left px-5 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-between group",
                                selectedCategory === cat
                                    ? "bg-blue-600 text-white shadow-xl shadow-blue-500/20"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                            )}
                        >
                            {cat}
                            {selectedCategory === cat && <ArrowUpRight size={14} />}
                        </button>
                    ))}
                </div>
            </div>

            {/* Brand Filters */}
            <div className="bg-white p-6 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] border border-slate-100 shadow-sm">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 lg:mb-8">Premium Brands</h3>
                <div className="grid grid-cols-1 gap-3">
                    {BRANDS.map(brand => (
                        <label key={brand} className="flex items-center gap-3 group cursor-pointer">
                            <div className={cn(
                                "h-5 w-5 rounded-lg border-2 flex items-center justify-center transition-all",
                                selectedBrands.includes(brand) ? "bg-blue-600 border-blue-600" : "border-slate-200 group-hover:border-blue-400"
                            )}>
                                {selectedBrands.includes(brand) && <div className="h-2 w-2 bg-white rounded-full" />}
                            </div>
                            <input
                                type="checkbox"
                                className="hidden"
                                checked={selectedBrands.includes(brand)}
                                onChange={() => toggleBrand(brand)}
                            />
                            <span className={cn(
                                "text-xs font-bold uppercase tracking-tight transition-colors",
                                selectedBrands.includes(brand) ? "text-slate-900" : "text-slate-400 group-hover:text-slate-900"
                            )}>{brand}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <main className="bg-[#F8FAFC] min-h-screen pt-24 pb-32">
            <Navbar />

            <div className="bg-slate-900 py-20 mb-12 lg:mb-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]" />
                <Container>
                    <nav className="flex items-center gap-2 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <ChevronRight size={10} />
                        <span className="text-blue-500">Shop Gallery</span>
                    </nav>
                    <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight uppercase font-display italic">
                        The <span className="text-blue-500 not-italic">Collections.</span>
                    </h1>
                </Container>
            </div>

            <Container>
                {/* Mobile Filter Trigger */}
                <div className="lg:hidden mb-8">
                    <button
                        onClick={() => setIsMobileFilterOpen(true)}
                        className="w-full h-14 bg-white border border-slate-100 rounded-2xl flex items-center justify-center gap-3 text-slate-900 font-black uppercase text-[10px] tracking-widest shadow-sm active:scale-95 transition-all"
                    >
                        <SlidersHorizontal size={16} className="text-blue-600" />
                        Refine Search & Filters
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Desktop Sidebar */}
                    <aside className="hidden lg:block lg:col-span-1">
                        <FilterContent />
                    </aside>

                    {/* Mobile Filter Drawer */}
                    <div className={cn(
                        "fixed inset-0 z-50 bg-white transform transition-transform duration-300 ease-in-out lg:hidden",
                        isMobileFilterOpen ? "translate-x-0" : "-translate-x-full"
                    )}>
                        <div className="flex items-center justify-between p-6 border-b border-slate-100">
                            <h2 className="text-lg font-black uppercase tracking-widest text-slate-900">Filters</h2>
                            <button
                                onClick={() => setIsMobileFilterOpen(false)}
                                className="text-slate-400 hover:text-slate-900 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto h-[calc(100vh-72px)]"> {/* Adjust height based on header */}
                            <FilterContent />
                        </div>
                    </div>

                    {/* Product Grid Area */}
                    <div className="lg:col-span-3">
                        <div className="flex items-center justify-between mb-8 lg:mb-12 border-b border-slate-100 pb-8">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <span className="text-blue-600">{filteredProducts.length}</span> artifacts discovered
                            </p>
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Sort</span>
                                <select className="bg-transparent border-0 text-[10px] font-black text-slate-900 focus:outline-none cursor-pointer uppercase tracking-widest">
                                    <option>Relevance</option>
                                    <option>Price: High to Low</option>
                                    <option>New Arrivals</option>
                                </select>
                            </div>
                        </div>

                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                                {filteredProducts.map(product => (
                                    <ProductCard key={product.id} {...product} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-[3rem] p-24 text-center border border-slate-100 shadow-sm">
                                <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <Search size={32} className="text-slate-300" />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tighter">No results in collection</h3>
                                <p className="text-slate-500 font-medium mb-12 max-w-xs mx-auto">Try refining your classification or brand filters.</p>
                                <button
                                    onClick={() => { setSelectedCategory(null); setSelectedBrands([]); setSearchQuery(""); }}
                                    className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-blue-500/10"
                                >
                                    Reset Discovery
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </Container>

            {/* Mobile Filter Drawer */}
            <div className={cn(
                "fixed inset-0 z-[110] transition-all duration-500 lg:hidden",
                isMobileFilterOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}>
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                    onClick={() => setIsMobileFilterOpen(false)}
                />

                {/* Drawer */}
                <aside className={cn(
                    "absolute top-0 left-0 w-[85%] max-w-[400px] h-full bg-slate-50 shadow-2xl transition-transform duration-500 ease-out flex flex-col p-6 overflow-y-auto",
                    isMobileFilterOpen ? "translate-x-0" : "-translate-x-full"
                )}>
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Filter artifacts</h3>
                        <button
                            onClick={() => setIsMobileFilterOpen(false)}
                            className="h-10 w-10 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all shadow-sm"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <FilterContent />

                    <div className="mt-8 pt-8 border-t border-slate-200">
                        <button
                            onClick={() => setIsMobileFilterOpen(false)}
                            className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
                        >
                            Show {filteredProducts.length} Results
                        </button>
                    </div>
                </aside>
            </div>

            <Footer />
        </main>
    );
}
