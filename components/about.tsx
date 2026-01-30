"use client";

import { DATA } from "@/data/resume";
import { motion } from "framer-motion";

export function About() {
    return (
        <section id="about" className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="rounded-2xl bg-secondary/30 p-8 md:p-12 border border-secondary"
                >
                    <h2 className="text-3xl font-bold mb-6">About Me</h2>

                    <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                        <p>{DATA.summary}</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
