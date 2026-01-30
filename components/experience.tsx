"use client";

import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const Experience = () => {
    return (
        <section id="experience" className="py-20 px-4">
            <div className="max-w-4xl mx-auto space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center space-y-4"
                >
                    <h2 className="text-3xl font-bold md:text-4xl">Work Experience</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        My professional journey and internships
                    </p>
                </motion.div>

                <div className="relative border-l border-gray-200 dark:border-gray-800 ml-4 md:ml-0 space-y-12">
                    {DATA.work.map((experience, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-12"
                        >
                            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />

                            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                                <h3 className="text-xl font-semibold">{experience.company}</h3>
                                <span className="text-sm text-muted-foreground font-mono bg-secondary px-2 py-1 rounded">
                                    {experience.start} - {experience.end}
                                </span>
                            </div>

                            <div className="text-base font-medium text-foreground/80 mb-2">
                                {experience.title}
                            </div>

                            <p className="text-muted-foreground leading-relaxed">
                                {experience.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
