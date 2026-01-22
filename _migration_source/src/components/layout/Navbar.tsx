"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Search, ShoppingCart, User, Menu, X, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white/90 backdrop-blur-md shadow-sm py-2"
                    : "bg-transparent py-4"
            )}
        >
            <Container>
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        {/* Placeholder for Logo Icon */}
                        <div className="h-8 w-8 rounded-lg bg-gadget-blue flex items-center justify-center text-white font-bold text-xl">
                            G
                        </div>
                        <span className={cn("text-xl font-bold tracking-tight", isScrolled ? "text-gadget-blue" : "text-white")}>
                            Gadget Means
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {["Shop", "Services", "About Us", "Contact"].map((item) => (
                            <Link
                                key={item}
                                href={`/${item.toLowerCase().replace(" ", "-")}`}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-gadget-cyan",
                                    isScrolled ? "text-gray-700" : "text-white/90"
                                )}
                            >
                                {item}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        {/* Search (Icon for now) */}
                        <Button variant="ghost" size="icon" className={cn(isScrolled ? "text-gray-700" : "text-white")}>
                            <Search className="h-5 w-5" />
                        </Button>

                        <Button variant="ghost" size="icon" className={cn(isScrolled ? "text-gray-700" : "text-white")}>
                            <User className="h-5 w-5" />
                        </Button>

                        <Button variant="ghost" size="icon" className={cn("relative", isScrolled ? "text-gray-700" : "text-white")}>
                            <ShoppingCart className="h-5 w-5" />
                            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-gadget-cyan" />
                        </Button>

                        {/* Mobile Menu Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className={cn("md:hidden", isScrolled ? "text-gray-700" : "text-white")}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-white border-t p-4 shadow-lg md:hidden flex flex-col gap-4 animate-in slide-in-from-top-2">
                        {["Shop", "Services", "About Us", "Contact"].map((item) => (
                            <Link
                                key={item}
                                href={`/${item.toLowerCase().replace(" ", "-")}`}
                                className="text-lg font-medium text-gray-800 py-2 border-b border-gray-100"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item}
                            </Link>
                        ))}
                        <div className="flex gap-2 mt-2">
                            <Button className="w-full">Sign In</Button>
                            <Button variant="outline" className="w-full">Cart (0)</Button>
                        </div>
                    </div>
                )}
            </Container>
        </header>
    );
};
