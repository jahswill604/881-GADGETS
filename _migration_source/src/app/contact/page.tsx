"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="pt-24 pb-16 bg-gray-50 min-h-screen">
            <Container>
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h1 className="text-4xl font-bold text-gadget-blue mb-4">Get in Touch</h1>
                    <p className="text-gray-600">Have a question about a product or need support? We're here to help.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                            <ul className="space-y-6">
                                <li className="flex gap-4">
                                    <MapPin className="h-6 w-6 text-gadget-cyan shrink-0" />
                                    <div>
                                        <p className="font-semibold">Visit Us</p>
                                        <p className="text-gray-600 text-sm">118 Aba Road, Garrison,<br />Opposite Polaris Bank,<br />Port Harcourt</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <Phone className="h-6 w-6 text-gadget-cyan shrink-0" />
                                    <div>
                                        <p className="font-semibold">Call Us</p>
                                        <p className="text-gray-600 text-sm">+234 905 984 2415</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <Mail className="h-6 w-6 text-gadget-cyan shrink-0" />
                                    <div>
                                        <p className="font-semibold">Email Us</p>
                                        <p className="text-gray-600 text-sm">support@gadgetmeans.com</p>
                                    </div>
                                </li>
                                <li className="flex gap-4">
                                    <Clock className="h-6 w-6 text-gadget-cyan shrink-0" />
                                    <div>
                                        <p className="font-semibold">Business Hours</p>
                                        <p className="text-gray-600 text-sm">Mon-Sat: 8:00 AM - 6:00 PM</p>
                                        <p className="text-gray-600 text-sm">Sun: Closed</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-2xl shadow-sm">
                            <h3 className="text-xl font-bold mb-6">Send us a Message</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Name</label>
                                        <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gadget-blue/20 border-gray-200" placeholder="Your name" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Email</label>
                                        <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gadget-blue/20 border-gray-200" placeholder="Your email" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Subject</label>
                                    <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gadget-blue/20 border-gray-200" placeholder="How can we help?" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Message</label>
                                    <textarea className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gadget-blue/20 border-gray-200 resize-none" placeholder="Your message..." />
                                </div>
                                <Button size="lg" className="w-full md:w-auto">
                                    Send Message
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </Container>
        </main>
    );
}
