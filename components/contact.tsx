"use client";

import { useState } from "react";
import { DATA } from "@/data/resume";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import Link from "next/link";
import { Send } from "lucide-react";

export function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = `Portfolio Contact from ${formData.name}`;
        const body = formData.message;
        window.location.href = `mailto:${DATA.contact.email}?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(body)}`;
    };

    return (
        <section id="contact" className="py-20 px-4 bg-secondary/20">
            <div className="max-w-3xl mx-auto space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h2 className="text-3xl font-bold md:text-5xl mb-4">Get in Touch</h2>
                    <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                        Feel free to reach out for specific questions, collaboration opportunites, or just to say hello!
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="bg-card p-8 rounded-2xl border shadow-lg max-w-xl mx-auto"
                >
                    <form action="https://formsubmit.co/daundasekaradineni@gmail.com" method="POST" className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">Name</label>
                            <Input
                                id="name"
                                name="name"
                                placeholder="Your name"
                                required
                                className="bg-background"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Your email"
                                required
                                className="bg-background"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                placeholder="Your message..."
                                required
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            />
                        </div>
                        <Button type="submit" className="w-full gap-2">
                            Send Message <Send className="w-4 h-4" />
                        </Button>
                    </form>
                </motion.div>

                <div className="mt-16 flex justify-center gap-6">
                    {Object.entries(DATA.contact.social).map(([name, social]) => (
                        <Link
                            key={name}
                            href={social.url}
                            target="_blank"
                            className="text-muted-foreground hover:text-primary transition-colors"
                            aria-label={name}
                        >
                            <social.icon className="w-6 h-6" />
                        </Link>
                    ))}
                </div>

                <footer className="mt-20 pt-8 border-t text-sm text-center text-muted-foreground">
                    <p>© {new Date().getFullYear()} {DATA.name}. All rights reserved.</p>
                </footer>
            </div>
        </section>
    );
}
