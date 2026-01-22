import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

export const Footer = () => {
    return (
        <footer className="bg-slate-950 text-white pt-24 pb-12 overflow-hidden border-t border-slate-800">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    {/* Brand Info */}
                    <div className="space-y-10">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="h-12 w-12 rounded-2xl bg-white text-brand-blue flex items-center justify-center text-2xl font-black shadow-xl">
                                8
                            </div>
                            <span className="text-2xl font-black tracking-tight font-display uppercase tracking-widest group-hover:text-blue-400 transition-colors">
                                881 GADGETS
                            </span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed font-semibold text-lg">
                            The definitive premium gadget studio in Port Harcourt. Exclusive technology for the elite.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Twitter, Facebook].map((Icon, i) => (
                                <a key={i} href="#" className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 hover:bg-white hover:text-slate-950 transition-all active:scale-95 group">
                                    <Icon size={20} className="text-slate-400 group-hover:text-slate-950" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="text-sm font-black mb-10 uppercase tracking-[0.3em] text-blue-500">Navigation</h4>
                        <ul className="space-y-5">
                            {["Home", "Shop Gallery", "Elite Services", "About the Hub", "Contact Us"].map((link) => (
                                <li key={link}>
                                    <Link
                                        to={`/${link.toLowerCase().split(" ")[0].replace("gallery", "")}`}
                                        className="text-slate-400 hover:text-white hover:translate-x-2 transition-all flex items-center gap-2 group font-bold"
                                    >
                                        <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connection */}
                    <div>
                        <h4 className="text-sm font-black mb-10 uppercase tracking-[0.3em] text-blue-500">Studio Details</h4>
                        <ul className="space-y-10">
                            <li className="flex gap-4 group">
                                <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:bg-blue-600/10 transition-colors">
                                    <MapPin size={20} className="text-blue-500" />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Office</p>
                                    <p className="text-slate-300 font-bold leading-snug">{CONTACT_INFO.address}</p>
                                    <p className="text-blue-500/50 text-[10px] font-mono mt-2 lowercase">{CONTACT_INFO.plusCode}</p>
                                </div>
                            </li>
                            <li className="flex gap-4 group">
                                <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:bg-blue-600/10 transition-colors">
                                    <Phone size={20} className="text-blue-500" />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Direct</p>
                                    <p className="text-slate-300 font-extrabold text-xl group-hover:text-white transition-colors tracking-tighter">
                                        {CONTACT_INFO.phone}
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-sm font-black mb-10 uppercase tracking-[0.3em] text-blue-500">Elite Access</h4>
                        <p className="text-slate-400 text-sm mb-8 font-bold leading-relaxed italic">
                            Receive early access to limited edition drops and private events at the 881 studio.
                        </p>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <input
                                className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-5 text-sm font-bold focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all"
                                placeholder="Signature Email"
                            />
                            <button className="w-full h-14 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-600/10 active:scale-[0.98] uppercase tracking-[0.2em] text-xs">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
                    <p className="text-slate-600 text-xs font-extrabold uppercase tracking-widest">
                        © {new Date().getFullYear()} 881 GADGET SHOP • THE APEX OF TECH
                    </p>
                    <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">
                        <a href="#" className="hover:text-blue-500 transition-colors underline decoration-slate-800 underline-offset-8">Privacy Policy</a>
                        <a href="#" className="hover:text-blue-500 transition-colors underline decoration-slate-800 underline-offset-8">Legal Terms</a>
                    </div>
                </div>
            </Container>
        </footer>
    );
};
