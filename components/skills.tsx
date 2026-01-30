"use client";

import { DATA } from "@/data/resume";
import { motion } from "framer-motion";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
};

export const Skills = () => {
    return (
        <section id="skills" className="py-20 px-4 bg-secondary/20">
            <div className="max-w-4xl mx-auto space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center space-y-4"
                >
                    <h2 className="text-3xl font-bold md:text-4xl">Skills</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Technologies and tools I work with
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3"
                >
                    {DATA.skills.map((skill, id) => (
                        <motion.div
                            key={id}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05 }}
                            className="px-4 py-2 bg-background border rounded-lg text-sm font-medium shadow-sm hover:shadow-md hover:border-primary/50 transition-colors cursor-default"
                        >
                            {skill}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
