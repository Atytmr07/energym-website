"use client";

import { config } from "@/data/config";
import { MapPin, Dumbbell, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Features() {
    const icons = {
        MapPin: MapPin,
        Dumbbell: Dumbbell,
        Zap: Zap,
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94] as const
            }
        }
    };

    return (
        <section id="hakkımızda" className="py-24 bg-neutral-900 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {config.features.map((feature, index) => {
                        const Icon = icons[feature.icon as keyof typeof icons] || Zap;

                        return (
                            <motion.div
                                variants={itemVariants}
                                key={index}
                                className="group p-8 border border-neutral-800/50 hover:border-[var(--color-neon)] transition-all duration-300 bg-neutral-800/30 backdrop-blur-md rounded-2xl shadow-lg relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                <div className="w-14 h-14 bg-neutral-800 rounded-none flex items-center justify-center mb-6 group-hover:bg-[var(--color-neon)] transition-colors duration-300 text-[var(--color-neon)] group-hover:text-neutral-900">
                                    <Icon size={28} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-tight">
                                    {feature.title}
                                </h3>
                                <p className="text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors relative z-10">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
