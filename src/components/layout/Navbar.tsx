import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "Home", path: "/" },
        { name: "Shop", path: "/shop" },
        { name: "Services", path: "/services" },
        { name: "About Us", path: "/about-us" },
        { name: "Contact", path: "/contact" }
    ];

    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
            isScrolled || location.pathname !== "/"
                ? "bg-white border-b border-slate-100 py-3 shadow-sm"
                : "bg-slate-900 md:bg-slate-900/40 md:backdrop-blur-md py-5"
        )}>
            <Container>
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group relative z-[70]">
                        <div className="h-10 w-10 rounded-xl bg-brand-blue flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                            8
                        </div>
                        <span className={cn(
                            "text-xl font-black tracking-tight font-display transition-colors",
                            isScrolled || location.pathname !== "/" ? "text-slate-900" : "text-white"
                        )}>
                            881 GADGETS
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={cn(
                                    "px-4 py-2 rounded-lg text-sm font-bold transition-all",
                                    location.pathname === item.path
                                        ? "text-brand-blue bg-blue-50"
                                        : (isScrolled || location.pathname !== "/"
                                            ? "text-slate-600 hover:text-brand-blue hover:bg-slate-50"
                                            : "text-white/80 hover:text-white hover:bg-white/10")
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Action Button */}
                    <div className="flex items-center gap-4">
                        <Link to="/shop" className="hidden sm:block">
                            <button className={cn(
                                "px-5 py-2.5 rounded-xl text-sm font-black transition-all active:scale-95 shadow-sm",
                                isScrolled || location.pathname !== "/"
                                    ? "bg-brand-blue text-white hover:bg-blue-700"
                                    : "bg-white text-brand-blue hover:bg-slate-50"
                            )}>
                                SHOP NOW
                            </button>
                        </Link>

                        {/* Mobile Menu Toggle */}
                        <button
                            className={cn(
                                "md:hidden p-2 rounded-lg transition-colors",
                                isScrolled || location.pathname !== "/" ? "text-slate-600 hover:bg-slate-100" : "text-white hover:bg-white/10"
                            )}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </Container>

            {/* Mobile Menu Drawer */}
            <div className={cn(
                "fixed inset-0 z-[100] transition-all duration-500 md:hidden",
                isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}>
                {/* Backdrop Overlay */}
                <div
                    className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                />

                {/* Drawer Content */}
                <aside className={cn(
                    "absolute top-0 right-0 w-[85%] max-w-[400px] h-full bg-white shadow-2xl transition-transform duration-500 ease-out flex flex-col p-8",
                    isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                )}>
                    <div className="flex items-center justify-between mb-12">
                        <div className="h-10 w-10 rounded-xl bg-brand-blue flex items-center justify-center text-white font-black text-xl shadow-lg">
                            8
                        </div>
                        <button
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="p-3 rounded-full bg-slate-50 text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <nav className="flex flex-col gap-2">
                        {navItems.map((item, i) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={cn(
                                    "py-4 px-6 rounded-2xl text-lg font-black uppercase tracking-tight flex items-center justify-between group transition-all",
                                    location.pathname === item.path
                                        ? "bg-blue-50 text-brand-blue"
                                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                )}
                                onClick={() => setIsMobileMenuOpen(false)}
                                style={{ transitionDelay: `${i * 50}ms` }}
                            >
                                {item.name}
                                <ArrowUpRight size={18} className={cn(
                                    "transition-all duration-300",
                                    location.pathname === item.path ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                                )} />
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-auto space-y-8">
                        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Support Direct</p>
                            <p className="text-sm font-black text-slate-900">0701 897 7776</p>
                        </div>
                        <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>
                            <button className="w-full py-5 bg-brand-blue text-white rounded-2xl font-black text-xs uppercase tracking-[.2em] shadow-xl shadow-blue-500/20 active:scale-95 transition-all">
                                Shop Collection
                            </button>
                        </Link>
                    </div>
                </aside>
            </div>
        </header>
    );
};
