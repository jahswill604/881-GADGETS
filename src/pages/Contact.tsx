import { Container } from "@/components/ui/Container";
import { Mail, Phone, MapPin, Clock, ArrowRight, Instagram, Twitter, Facebook } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CONTACT_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            {/* Header Section */}
            <section className="pt-32 pb-16 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 -skew-x-12 translate-x-1/2" />
                <Container>
                    <div className="max-w-3xl relative z-10">
                        <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight font-display">
                            Get in <span className="text-blue-500">Touch.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-400 font-medium leading-relaxed">
                            Have questions about our latest tech drops or need specialized support? Our team is ready to assist you.
                        </p>
                    </div>
                </Container>
            </section>

            <section className="py-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Contact Information */}
                        <div className="space-y-12">
                            <div className="space-y-8">
                                <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Contact Details</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors group">
                                        <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                            <Phone size={24} />
                                        </div>
                                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Direct Line</h4>
                                        <p className="text-xl font-black text-slate-900">{CONTACT_INFO.phone}</p>
                                    </div>
                                    <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors group">
                                        <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                            <Mail size={24} />
                                        </div>
                                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Email Us</h4>
                                        <p className="text-xl font-black text-slate-900">{CONTACT_INFO.email}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 md:p-12 rounded-[2.5rem] bg-slate-900 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-12 text-white/5 opacity-10 group-hover:scale-110 transition-transform duration-1000">
                                    <MapPin size={120} />
                                </div>
                                <div className="relative z-10 space-y-8">
                                    <div>
                                        <h3 className="text-xs font-black text-blue-500 uppercase tracking-[0.3em] mb-4">Location</h3>
                                        <p className="text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight">
                                            {CONTACT_INFO.address}
                                        </p>
                                        <p className="text-blue-500/50 text-xs mt-4 font-mono">{CONTACT_INFO.plusCode}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Clock size={20} className="text-blue-500" />
                                        <div>
                                            <p className="text-sm font-bold">Mon - Sat: 8:00 AM - 6:00 PM</p>
                                            <p className="text-sm text-slate-500 font-bold">Sunday: Closed</p>
                                        </div>
                                    </div>
                                    <a
                                        href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                                        className="inline-flex items-center justify-center px-10 py-5 bg-blue-600 hover:bg-white hover:text-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest transition-all active:scale-95 shadow-xl shadow-blue-500/20"
                                    >
                                        Chat on WhatsApp <ArrowRight className="ml-2" size={16} />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Section */}
                        <div className="relative lg:translate-y-12">
                            <div className="p-1 rounded-[3rem] bg-gradient-to-br from-blue-500/20 to-transparent">
                                <div className="rounded-[2.8rem] overflow-hidden aspect-[4/5] relative">
                                    <img
                                        src="/store-interior.png"
                                        alt="The Hub"
                                        className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                                    <div className="absolute bottom-10 left-10 space-y-2">
                                        <p className="text-blue-400 font-black uppercase tracking-widest text-xs">Our Studio</p>
                                        <h3 className="text-3xl font-black text-white uppercase tracking-tighter">Port Harcourt flagship</h3>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 flex items-center justify-between px-8">
                                <div className="flex gap-4">
                                    {[Instagram, Twitter, Facebook].map((Icon, i) => (
                                        <a key={i} href="#" className="h-12 w-12 rounded-2xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                                            <Icon size={20} />
                                        </a>
                                    ))}
                                </div>
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Connect Globally</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            <Footer />
        </main>
    );
}
