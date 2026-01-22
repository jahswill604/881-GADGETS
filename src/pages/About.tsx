import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle2, Trophy, Users, Building2 } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-100">
                <Container>
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 uppercase tracking-tight font-display italic">
                            Redefining Tech <br />
                            <span className="text-brand-blue not-italic">Excellence.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
                            Founded in Port Harcourt, 881 Gadget Shop has grown from a local boutique into the premier destination for authentic mobile technology and luxury accessories.
                        </p>
                    </div>
                </Container>
            </section>

            {/* Story Section */}
            <section className="py-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <img
                                src="/store-interior.png"
                                alt="881 Studio Interior"
                                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                            <div className="absolute bottom-10 left-10 text-white">
                                <p className="text-xs font-black uppercase tracking-widest text-blue-400 mb-2">Our Flagship</p>
                                <p className="text-2xl font-black uppercase tracking-tight">112a Aba Road, GRA</p>
                            </div>
                        </div>

                        <div className="space-y-10">
                            <div className="space-y-4">
                                <h2 className="text-3xl font-black uppercase tracking-tighter text-slate-900">Why We Exist</h2>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    We believe that in a world full of imitations, authenticity is the greatest luxury. Every piece of technology we stock is 100% genuine, vetted by experts, and backed by a commitment to excellence that is unmatched in the region.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {[
                                    { icon: CheckCircle2, title: "Verified", desc: "100% Authentic sourcing from global brands." },
                                    { icon: Trophy, title: "Awarded", desc: "Top-rated gadget hub in Rivers State." },
                                    { icon: Users, title: "10K+ Fans", desc: "A growing community of tech enthusiasts." },
                                    { icon: Building2, title: "Studio", desc: "A premium physical hub for tech art." }
                                ].map((stat, i) => (
                                    <div key={i} className="space-y-3">
                                        <div className="h-10 w-10 text-brand-blue flex items-center justify-center bg-blue-50 rounded-lg">
                                            <stat.icon size={24} />
                                        </div>
                                        <h4 className="text-lg font-black uppercase tracking-tighter text-slate-900">{stat.title}</h4>
                                        <p className="text-sm text-slate-500 font-medium leading-snug">{stat.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Quote Section */}
            <section className="py-24 bg-slate-900 text-white text-center">
                <Container>
                    <blockquote className="max-w-4xl mx-auto space-y-8">
                        <p className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic leading-tight">
                            "We don't just sell gadgets. We curate the artifacts that power your personalized lifestyle."
                        </p>
                        <footer className="text-blue-400 font-black uppercase tracking-widest text-sm">— The 881 Philosophy</footer>
                    </blockquote>
                </Container>
            </section>

            <Footer />
        </main>
    );
}
