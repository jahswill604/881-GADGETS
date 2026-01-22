"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";
import Link from "next/link";
import { ArrowRight, CheckCircle, Truck, ShieldCheck, Clock } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-light-bg font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-gadget-blue text-white pt-20">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
            style={{ backgroundImage: "url('/hero-bg.png')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gadget-blue via-gadget-blue/90 to-[#051a2e]" />
        </div>

        <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-gadget-cyan animate-pulse" />
              <span className="text-xs font-medium tracking-wide uppercase text-gadget-cyan">New Arrivals In Stock</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1]">
              Premium Tech,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gadget-cyan to-white">
                Elevated Lifestyle
              </span>
            </h1>

            <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
              Experience the future of mobile technology with Port Harcourt's most trusted retailer. Genuine products, extensive warranty, and premium service.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="rounded-full px-8 text-lg bg-gadget-cyan text-gadget-blue hover:bg-white hover:text-gadget-blue shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                Shop Collection
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 text-lg border-white/30 text-white hover:bg-white/10 backdrop-blur-sm">
                Visit Our Store
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-white/10 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-gadget-cyan" />
                <span>Free Delivery in PH</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-gadget-cyan" />
                <span>Generic Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-gadget-cyan" />
                <span>4.8/5 Customer Rating</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden lg:block animate-in fade-in zoom-in duration-1000 delay-300">
            <div className="absolute inset-0 bg-gadget-cyan/20 blur-[100px] rounded-full" />
            <img
              src="/iphone-15-pro-max.png"
              alt="iPhone 15 Pro Max"
              className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-700"
            />
          </div>
        </Container>
      </section>

      {/* Featured Products */}
      <Section className="bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 -skew-x-12 translate-x-1/2 z-0" />
        <Container className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold text-gadget-blue">Latest Arrivals</h2>
              <p className="text-gray-500 text-lg">Discover the newest technology making waves.</p>
            </div>
            <Link href="/shop" className="group flex items-center gap-2 text-gadget-blue font-semibold hover:text-gadget-cyan transition-colors">
              View All Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { id: '1', name: 'iPhone 15 Pro Max Titanium', price: 1850000, image: '/iphone-15-pro-max.png', rating: 5.0, isNew: true },
              { id: '2', name: 'Samsung Galaxy S24 Ultra', price: 1950000, image: '/iphone-15-pro-max.png', rating: 4.9, isNew: true },
              { id: '3', name: 'Google Pixel 8 Pro', price: 1450000, image: '/iphone-15-pro-max.png', rating: 4.8 },
              { id: '4', name: 'Apple Watch Ultra 2', price: 1150000, image: '/iphone-15-pro-max.png', rating: 4.9, originalPrice: 1250000 },
            ].map((product) => (
              <ProductCard
                key={product.id}
                {...product}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* Services/Why Us */}
      <Section className="bg-gadget-blue text-white relative isolate overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[url('/hero-bg.png')] bg-cover bg-center opacity-10 mix-blend-soft-light" />
        <Container className="relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose Gadget Means?</h2>
            <p className="text-gray-300 text-lg">We don't just sell phones; we sell trust, quality, and peace of mind.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Genuine Products", desc: "100% original devices sourced directly from manufacturers." },
              { icon: Truck, title: "Fast Delivery", desc: "Same-day delivery across Port Harcourt for orders before 2PM." },
              { icon: Clock, title: "Expert Support", desc: "Dedicated support team available 6 days a week." },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="h-12 w-12 rounded-xl bg-gadget-cyan/20 flex items-center justify-center text-gadget-cyan mb-6">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Map Section */}
      <section className="h-[450px] bg-gray-100 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.641619665727!2d7.0056!3d4.8261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwNDknMzQuMCJOIDfCsDAwJzIwLjIiRQ!5e0!3m2!1sen!2sng!4v1600000000000!5m2!1sen!2sng"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(100%) contrast(1.2) opacity(0.8)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale hover:grayscale-0 transition-all duration-500"
        ></iframe>

        <div className="absolute top-1/2 left-4 md:left-12 -translate-y-1/2 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl max-w-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gadget-blue mb-2">Visit Our Store</h3>
          <p className="text-gray-600 mb-4 text-sm">
            118 Aba Road, Along New Flyover,<br />
            Opposite Polaris Bank,<br />
            Port Harcourt, Nigeria
          </p>
          <div className="flex gap-2 text-sm font-medium">
            <span className="text-green-600">Open Now</span>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600">Closes 6PM</span>
          </div>
          <Button className="w-full mt-4" size="sm">
            Get Directions
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
