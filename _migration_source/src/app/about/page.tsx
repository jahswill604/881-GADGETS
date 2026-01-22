import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import Image from "next/image";

export default function AboutPage() {
    return (
        <main className="pt-24 pb-16 bg-white min-h-screen">
            <Container>
                {/* Story Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
                    <div className="space-y-6">
                        <h1 className="text-4xl md:text-5xl font-bold text-gadget-blue">Our Story</h1>
                        <h2 className="text-2xl font-medium text-gadget-cyan">Port Harcourt's Trusted Technology Partner</h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Founded with a vision to bring premium mobile technology to Port Harcourt with transparency and trust, Gadget Means has grown from a small kiosk to the city's highest-rated electronics retailer.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            We believe that buying a phone should be a premium experience. That's why we've curated a selection of only the best devices, backed by genuine warranties and a team that truly understands technology.
                        </p>
                    </div>
                    <div className="relative h-[400px] bg-gray-100 rounded-3xl overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                            Store Interior Image Placeholder
                        </div>
                    </div>
                </div>

                {/* Values */}
                <div className="max-w-4xl mx-auto mb-24">
                    <h2 className="text-3xl font-bold text-center text-gadget-blue mb-12">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {[
                            { title: "Integrity", desc: "We never sell fakes or refurbished items as new. Transparency is our currency." },
                            { title: "Excellence", desc: "From our products to our service, we aim for world-class standards." },
                            { title: "Customer First", desc: "Your satisfaction is our only metric for success. We go the extra mile." }
                        ].map((v, i) => (
                            <div key={i} className="p-6">
                                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                                <p className="text-gray-600">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </main>
    );
}
