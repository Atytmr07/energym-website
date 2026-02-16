"use client";

import { useRef, useEffect, useState } from "react";
import { config } from "@/data/config";
import { motion } from "framer-motion";
import FsLightbox from "fslightbox-react";

export default function Gallery() {
    const carouselRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);
    const [toggler, setToggler] = useState(false);
    const [slide, setSlide] = useState(1);

    useEffect(() => {
        if (carouselRef.current) {
            setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
        }
    }, [config.images.gallery]);

    const openLightboxOnSlide = (index: number) => {
        setSlide(index + 1);
        setToggler(!toggler);
    };

    return (
        <section id="galeri" className="py-24 bg-neutral-900 border-y border-neutral-800 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex justify-between items-end">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-2">
                        Salonumuz
                    </h2>
                    <div className="w-24 h-1 bg-[var(--color-neon)]" />
                </div>
                <div className="hidden md:block text-[var(--color-neon)] text-sm font-bold uppercase tracking-widest">
                    ← Sürükle & Tıkla →
                </div>
            </div>

            <motion.div ref={carouselRef} className="cursor-grab active:cursor-grabbing overflow-hidden pl-4 md:pl-[max(1rem,calc((100vw-80rem)/2))]">
                <motion.div
                    drag="x"
                    dragConstraints={{ right: 0, left: -width }}
                    className="flex gap-6"
                >
                    {config.images.gallery.map((src, index) => (
                        <motion.div
                            key={index}
                            onClick={() => openLightboxOnSlide(index)}
                            className="min-w-[300px] md:min-w-[500px] h-[300px] md:h-[400px] bg-neutral-800 relative overflow-hidden group border border-neutral-800 hover:border-[var(--color-neon)] transition-all cursor-pointer"
                        >
                            {/* Background Image */}
                            <motion.div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${src})` }}
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.6 }}
                            />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-white font-bold uppercase tracking-widest text-sm border-b border-[var(--color-neon)] pb-1">Büyüt</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            <FsLightbox
                toggler={toggler}
                sources={config.images.gallery}
                slide={slide}
            />
        </section>
    );
}
