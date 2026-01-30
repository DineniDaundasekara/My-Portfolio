"use client";

import { DATA } from "@/data/resume";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { ProjectCard } from "@/components/project-card";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

export function Projects() {
    return (
        <section id="projects" className="py-20 px-4 perspective-1000">
            <div className="max-w-6xl mx-auto space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center space-y-4"
                >
                    <h2 className="text-3xl font-bold md:text-4xl">Featured Projects</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        A selection of projects I've worked on, from mobile apps to web platforms.
                        <br />
                        <span className="text-sm text-primary/80">(Hover over cards for 3D effect)</span>
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {DATA.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                        >
                            <ProjectCard className="h-full">
                                <Card className="h-full flex flex-col overflow-hidden border transition-all hover:shadow-xl hover:border-primary/50 bg-card group">
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <CardTitle className="text-xl font-bold line-clamp-1 group-hover:text-primary transition-colors">{project.title}</CardTitle>
                                        </div>
                                        <div className="text-sm text-muted-foreground">{project.dates}</div>
                                    </CardHeader>
                                    <CardContent className="flex-grow space-y-4">
                                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                                            {project.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies.map((tech) => (
                                                <Badge key={tech} variant="secondary" className="font-normal text-xs">
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </ProjectCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
