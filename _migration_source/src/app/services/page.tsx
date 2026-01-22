"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ShieldCheck, Truck, Clock, Wrench, RefreshCw, Smartphone } from "lucide-react";

export default function ServicesPage() {
    const services = [
        {
            icon: Smartphone,
            title: "In-Store Shopping Experience",
            desc: "Visit our showroom for a personalized consultation. Test drive the latest devices and get expert advice from our knowledgeable staff."
        },
        {
            icon: Clock,
            title: "Kerbside Pickup",
            desc: "Order online and pick up in as little as 2 hours. Use our designated parking spots for a contactless experience."
        },
        {
            icon: Truck,
            title: "Home Delivery",
            desc: "Enjoy same-day delivery within Port Harcourt. We offer secure, tracked delivery to your doorstep."
        },
        {
            icon: Wrench,
            title: "Phone Repairs",
            desc: "Expert repairs for screens, batteries, and software issues. We use genuine parts and offer a warranty on all repairs."
        },
        {
            icon: RefreshCw,
            title: "Trade-In Program",
            desc: "Upgrade for less. Get competitive value for your old device when you trade it in for a new one."
        },
        {
            icon: ShieldCheck,
            title: "Extended Warranty",
            desc: "Protect your investment with our extended warranty plans, covering accidental damage and theft."
        }
    ];

    return (
        <main className="pt-24 pb-16 bg-white min-h-screen">
            <Container>
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-gadget-blue">Our Premium Services</h1>
                    <p className="text-xl text-gray-500">Beyond just selling phones, we provide a complete mobile lifestyle support system.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((s, i) => (
                        <div key={i} className="p-8 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group">
                            <div className="h-14 w-14 bg-gadget-blue text-white rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:bg-gadget-cyan group-hover:text-gadget-blue transition-colors">
                                <s.icon className="h-7 w-7" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{s.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-lg">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </main>
    );
}
