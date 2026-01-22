import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { ArrowRight, Smartphone, ShieldCheck, Zap, Star, ChevronRight } from "lucide-react";

export default function Home() {
    return (
        <div className="bg-white min-h-screen selection:bg-blue-600 selection:text-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900">
                {/* Visual Depth */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/10 to-transparent pointer-events-none" />
                <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative z-10 space-y-10 animate-fade-in text-center lg:text-left">
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-500/5 border border-blue-500/10">
                                <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                                <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em]">Premium Hub • Port Harcourt</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-white leading-[1.1] md:leading-tight tracking-tight uppercase font-display italic">
                                Upgrade Your <br className="hidden sm:block" />
                                <span className="text-blue-500 not-italic">Lifestyle.</span>
                            </h1>

                            <p className="text-base md:text-xl text-slate-300 max-w-lg mx-auto lg:mx-0 font-medium leading-relaxed opacity-90">
                                Discover the most exclusive mobile accessories and premium gadgets in Port Harcourt. Quality you can trust, delivered with absolute excellence.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start pt-6">
                                <Link to="/shop" className="w-full sm:w-auto">
                                    <Button size="lg" className="h-16 px-12 bg-white text-slate-900 hover:bg-blue-600 hover:text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl transition-all active:scale-95 w-full">
                                        Explore Gallery <ArrowRight className="ml-2" size={16} />
                                    </Button>
                                </Link>
                                <Link to="/contact" className="w-full sm:w-auto">
                                    <Button size="lg" variant="outline" className="h-16 px-12 border-white/10 text-white hover:bg-white/5 rounded-2xl font-black uppercase text-xs tracking-widest backdrop-blur-sm w-full">
                                        Contact Us
                                    </Button>
                                </Link>
                            </div>

                            <div className="flex items-center gap-8 pt-10 border-t border-white/5 justify-center lg:justify-start">
                                {[
                                    { label: 'Rating', val: '5.0 Stars' },
                                    { label: 'Orders', val: '10K+' },
                                    { label: 'Genuine', val: '100%' },
                                ].map((stat, i) => (
                                    <div key={i} className="text-left">
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                                        <p className="text-lg font-black text-white">{stat.val}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative hidden lg:block group">
                            <div className="relative z-10 p-12 bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[4rem] group-hover:bg-white/[0.05] transition-all duration-1000 shadow-2xl">
                                <img
                                    src="/iphone-15-pro-max.png"
                                    alt="Elite Gadget Selection"
                                    className="w-full h-auto object-contain drop-shadow-2xl scale-100 group-hover:scale-105 transition-transform duration-1000"
                                />
                                <div className="absolute top-10 right-10 p-6 rounded-3xl bg-blue-600 text-white shadow-2xl shadow-blue-500/40 animate-bounce">
                                    <Star size={32} fill="white" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Featured Section - Professional Grid */}
            <section className="py-32 bg-white">
                <Container>
                    <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
                        <div className="space-y-4 max-w-2xl">
                            <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em]">Excellence Defined</span>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none italic">
                                Built for <span className="text-blue-600 not-italic uppercase">Collectors.</span>
                            </h2>
                        </div>
                        <Link to="/shop" className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-2 group">
                            View All Collections <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            {
                                icon: ShieldCheck,
                                title: "100% Authentic",
                                desc: "No gray market risks. Every artifact in our gallery is sourced from certified global manufacturers."
                            },
                            {
                                icon: Zap,
                                title: "Swift Hand-off",
                                desc: "Standard express delivery within Port Harcourt. Your tech artifacts, where you need them, fast."
                            },
                            {
                                icon: Smartphone,
                                title: "Studio Experts",
                                desc: "Personalized device tailoring and accessory curation at our Aba Road flagship studio."
                            }
                        ].map((item, i) => (
                            <div key={i} className="p-12 rounded-[3.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-premium hover:border-blue-100 transition-all duration-500 group">
                                <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 group-hover:rotate-6 transition-all">
                                    <item.icon size={32} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tighter">{item.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Call to Action - High Impact */}
            <section className="pb-32">
                <Container>
                    <div className="relative bg-blue-600 rounded-[4rem] p-12 md:p-24 overflow-hidden shadow-2xl shadow-blue-500/20">
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 -skew-x-12 translate-x-1/2" />
                        <div className="relative z-10 max-w-3xl space-y-10">
                            <h2 className="text-4xl md:text-7xl font-black text-white leading-tight uppercase tracking-tighter italic">
                                Elevate Your <br />
                                <span className="not-italic">Digital Edge.</span>
                            </h2>
                            <p className="text-xl text-blue-100 font-medium max-w-xl leading-relaxed">
                                Join the thousands of Port Harcourt's tech elite who trust 881 for their essential gadget upgrades.
                            </p>
                            <Link to="/shop" className="inline-block">
                                <button className="h-20 px-12 bg-white text-blue-600 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-xl hover:bg-slate-900 hover:text-white transition-all active:scale-95 group">
                                    Join the Inner Circle <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform inline-block" size={18} />
                                </button>
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>

            <Footer />
        </div>
    );
}
