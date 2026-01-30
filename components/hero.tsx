"use client";

import { DATA } from "@/data/resume";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden pt-20">

            {/* Background Pattern */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>

            {/* Animated Gradient Blobs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                    x: [0, 50, 0],
                    y: [0, -50, 0]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/4 top-1/3 -z-10 h-[300px] w-[300px] rounded-full bg-purple-500/30 blur-[100px]"
            ></motion.div>

            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3],
                    x: [0, -30, 0],
                    y: [0, 30, 0]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute right-1/4 bottom-1/3 -z-10 h-[250px] w-[250px] rounded-full bg-fuchsia-500/30 blur-[100px]"
            ></motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl space-y-8 backdrop-blur-sm p-8 rounded-3xl border border-white/10"
            >
                <div className="space-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="relative mx-auto w-32 h-32 md:w-40 md:h-40 mb-6 group"
                    >
                        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 to-fuchsia-500 blur-[20px] opacity-70 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="relative w-full h-full rounded-full border-2 border-white/20 overflow-hidden bg-black/50 backdrop-blur-sm"
                        >
                            <img src="/me.png" alt="Profile" className="w-full h-full object-cover" />
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="inline-block px-3 py-1 rounded-full border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm mb-4 font-medium"
                    >
                        Available for opportunities
                    </motion.div>
                    <motion.h1
                        className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-gray-900 via-purple-800 to-gray-900 dark:from-white dark:via-purple-200 dark:to-purple-500 pb-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        Hi, I'm {DATA.name.split(" ")[0]}
                    </motion.h1>

                    <motion.p
                        className="text-xl sm:text-2xl text-muted-foreground font-light max-w-xl mx-auto leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        {DATA.description}
                    </motion.p>
                </div>

                <motion.div
                    className="flex flex-wrap justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    <Link
                        href="#projects"
                        className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium text-lg hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-purple-500/25"
                    >
                        View My Work
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    {Object.entries(DATA.contact.social).map(([name, social]) => (
                        <Link
                            key={name}
                            href={social.url}
                            target="_blank"
                            className="p-4 rounded-full bg-secondary hover:bg-secondary/80 transition-colors hover:scale-110"
                            aria-label={name}
                        >
                            <social.icon className="w-6 h-6 text-secondary-foreground" />
                        </Link>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
};
