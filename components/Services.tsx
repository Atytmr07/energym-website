"use client";

import { config } from "@/data/config";
import { ArrowUpRight, Dumbbell, Timer, Users, Scale } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// Lucide ikonlarını map'lemek için helper obje
const iconMap: { [key: string]: any } = {
    "Dumbbell": Dumbbell,
    "Timer": Timer,
    "Users": Users,
    "Scale": Scale
};

export default function Services() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section id="hizmetler" className="py-24 bg-neutral-900 relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-neon)] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--color-neon)] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="max-w-2xl"
                    >
                        <span className="text-[var(--color-neon)] font-bold tracking-widest uppercase text-sm mb-2 block">
                            Potansiyelini Keşfet
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-[0.9]">
                            Sınırlarını <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon)] to-emerald-600">Zorla.</span>
                        </h2>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="text-neutral-400 max-w-md text-sm md:text-base leading-relaxed border-l border-neutral-800 pl-6"
                    >
                        EnerGyM olarak, her seviyeden sporcuya hitap eden geniş hizmet yelpazemizle, hedeflerinize ulaşmanız için yanınızdayız.
                    </motion.p>
                </div>

                {/* Flex container for smooth accordion effect */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[600px]"
                >
                    {config.services.map((service, index) => {
                        const Icon = iconMap[service.icon] || Dumbbell;
                        const isHovered = hoveredIndex === index;
                        // Diğer kartlar hoverlandığında shrink olacak
                        const isShrink = hoveredIndex !== null && hoveredIndex !== index;

                        return (
                            <div
                                key={index}
                                className={`group relative overflow-hidden border border-neutral-800 bg-neutral-900 transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] cursor-pointer min-h-[300px] lg:min-h-0 ${isHovered ? "lg:flex-[3] bg-neutral-800 border-[var(--color-neon)]" : "lg:flex-1"
                                    } ${isShrink ? "opacity-50 grayscale" : "opacity-100"}`}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                {/* Background Image with Next.js Image for SEO */}
                                <div className={`absolute inset-0 transition-transform duration-700 ${isHovered ? "scale-110" : "scale-100"}`}>
                                    <Image
                                        src={service.image}
                                        alt={`Antalya ${service.title} - EnerGyM Hizmetleri`}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-neutral-900/90" />
                                </div>

                                {/* Glowing Overlay on Hover */}
                                <div className="absolute inset-0 bg-[var(--color-neon)] opacity-0 group-hover:opacity-5 transition-opacity duration-500" />

                                {/* Content Container */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
                                    {/* Top Icon */}
                                    <div className={`absolute top-6 left-6 w-12 h-12 rounded-full border border-neutral-700 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-colors duration-300 ${isHovered ? "border-[var(--color-neon)] text-[var(--color-neon)]" : "text-neutral-500"}`}>
                                        <Icon size={20} />
                                    </div>

                                    <div className="transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                                        <span className="text-[100px] font-black leading-none text-white/5 absolute -top-24 left-0 select-none pointer-events-none transition-all duration-500 group-hover:text-[var(--color-neon)]/10 group-hover:-top-28">
                                            0{index + 1}
                                        </span>

                                        <h3 className={`text-2xl font-black uppercase mb-2 leading-none transition-colors duration-300 whitespace-nowrap ${isHovered ? "text-white" : "text-neutral-300"}`}>
                                            {service.title}
                                        </h3>

                                        <div className={`overflow-hidden transition-all duration-500 ${isHovered ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0"}`}>
                                            <p className="text-neutral-400 text-sm leading-relaxed min-w-[200px]">
                                                {service.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Initial State Gradient Overlay for clean text readability */}
                                <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-80"}`} />
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
