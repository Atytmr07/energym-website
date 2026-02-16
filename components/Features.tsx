"use client";

import { config } from "@/data/config";
import { MapPin, Dumbbell, Zap } from "lucide-react";

export default function Features() {
    const icons = {
        MapPin: MapPin,
        Dumbbell: Dumbbell,
        Zap: Zap,
    };

    return (
        <section id="hakkımızda" className="py-24 bg-neutral-900 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {config.features.map((feature, index) => {
                        const Icon = icons[feature.icon as keyof typeof icons] || Zap;

                        return (
                            <div
                                key={index}
                                className="group p-8 border border-neutral-800 hover:border-[var(--color-neon)] transition-colors duration-300 bg-neutral-900/50"
                            >
                                <div className="w-14 h-14 bg-neutral-800 rounded-none flex items-center justify-center mb-6 group-hover:bg-[var(--color-neon)] transition-colors duration-300 text-[var(--color-neon)] group-hover:text-neutral-900">
                                    <Icon size={28} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-tight">
                                    {feature.title}
                                </h3>
                                <p className="text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
