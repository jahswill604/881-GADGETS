import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-gadget-blue text-white pt-16 pb-8">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold tracking-tight text-white">Gadget Means</h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Port Harcourt's premier destination for luxury mobile devices and electronics. Trusted by thousands for genuine products and exceptional service.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4 text-white">Quick Links</h4>
                        <ul className="space-y-2">
                            {["Shop", "New Arrivals", "Best Sellers", "Track Order", "Careers"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-gray-400 hover:text-gadget-cyan text-sm transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4 text-white">Support</h4>
                        <ul className="space-y-2">
                            {["Contact Us", "FAQs", "Shipping Policy", "Returns & Warranty", "Privacy Policy"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-gray-400 hover:text-gadget-cyan text-sm transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4 text-white">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-gadget-cyan shrink-0 mt-0.5" />
                                <span className="text-gray-300 text-sm">
                                    118 Aba Road, Garrison,<br />Opposite Polaris Bank,<br />Port Harcourt
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-gadget-cyan shrink-0" />
                                <span className="text-gray-300 text-sm">+234 905 984 2415</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-gadget-cyan shrink-0" />
                                <span className="text-gray-300 text-sm">support@gadgetmeans.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-xs">
                        © {new Date().getFullYear()} Gadget Means. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-xs">
                        Designed for Excellence
                    </p>
                </div>
            </Container>
        </footer>
    );
};
