import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Smartphone, Zap, ShieldCheck, Wrench, RefreshCw, MessageSquare, ChevronRight } from "lucide-react";

export default function ServicesPage() {
    const services = [
        {
            icon: MessageSquare,
            title: "Private Consultation",
            desc: "Bespoke tech audits to help you choose the right devices for your professional career."
        },
        {
            icon: Zap,
            title: "Priority Logistics",
            desc: "Standard express delivery within Port Harcourt for all essential gadget orders."
        },
        {
            icon: ShieldCheck,
            title: "881 Protection",
            desc: "Expertly managed warranty claims and genuine replacement services for all items."
        },
        {
            icon: Wrench,
            title: "Precision Repair",
            desc: "Authorized restoration services using original parts from certified laboratories."
        },
        {
            icon: RefreshCw,
            title: "Trade-In Elite",
            desc: "The fastest way to upgrade your tech by trading in your old devices at premium value."
        },
        {
            icon: Smartphone,
            title: "Custom Finishes",
            desc: "High-end aramid fiber skins and protective applications for a unique device identity."
        }
    ];

    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            <section className="pt-32 pb-16 bg-brand-light border-b border-slate-100 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/5 -skew-x-12 translate-x-1/2" />
                <Container>
                    <nav className="flex items-center gap-2 text-slate-400 text-xs font-black uppercase tracking-widest mb-6">
                        <span>Home</span>
                        <ChevronRight size={10} />
                        <span className="text-brand-blue">Our Services</span>
                    </nav>
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 uppercase tracking-tight font-display italic">
                            Premium <br />
                            <span className="text-brand-blue not-italic">Capabilites.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
                            Discover the specialized services designed to protect, enhance, and maintain your high-performance technology.
                        </p>
                    </div>
                </Container>
            </section>

            <section className="py-24">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, i) => (
                            <div key={i} className="p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:shadow-premium transition-all duration-500 group">
                                <div className="h-16 w-16 bg-blue-50 text-brand-blue rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                                    <service.icon size={32} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tighter">{service.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed mb-8">{service.desc}</p>
                                <button className="text-xs font-black uppercase tracking-widest text-brand-blue flex items-center gap-2 hover:translate-x-1 transition-transform">
                                    Learn More <ChevronRight size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="py-24 bg-slate-900 text-white rounded-[4rem] mx-4 md:mx-10 mb-20 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-24 bg-blue-600/20 blur-[100px] rounded-full" />
                <Container>
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
                        <div className="space-y-4 text-center lg:text-left">
                            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Need Urgent Support?</h2>
                            <p className="text-slate-400 font-medium text-lg">Our tech concierge is standing by to assist you.</p>
                        </div>
                        <a href="https://wa.me/2347018977776" className="px-12 py-5 bg-brand-blue text-white rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95 text-sm">
                            Chat with Concierge
                        </a>
                    </div>
                </Container>
            </section>

            <Footer />
        </main>
    );
}
