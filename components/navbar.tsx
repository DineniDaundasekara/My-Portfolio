"use client";

import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";

export const Navbar = () => {
    return (
        <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 inset-x-0 z-50 mx-auto w-full max-w-2xl mt-4 px-4"
        >
            <nav className="flex items-center justify-between p-2 px-4 rounded-full bg-white/10 dark:bg-black/10 backdrop-blur-lg border border-white/20 dark:border-white/10 shadow-lg">
                <ul className="flex items-center gap-1">
                    {DATA.navbar.map((item) => (
                        <li key={item.label}>
                            <Link
                                href={item.href}
                                className={cn(
                                    "relative px-4 py-2 text-sm font-medium transition-colors hover:text-black dark:hover:text-white text-muted-foreground block"
                                )}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="flex items-center gap-2">
                    <ModeToggle />
                    <Button asChild size="sm" variant="ghost" className="rounded-full">
                        <Link href={DATA.contact.social.email.url}>Hire Me</Link>
                    </Button>
                </div>
            </nav>
        </motion.div>
    );
};
