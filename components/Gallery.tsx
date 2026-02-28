"use client";

import { useState } from "react";
import Image from "next/image";
import { config } from "@/data/config";
import "react-photo-album/masonry.css";
import { motion } from "framer-motion";
import FsLightbox from "fslightbox-react";
import PhotoAlbum from "react-photo-album";

// Helper feature to generate width/height for masonry layout
// In a real app with dynamic images, these would ideally come from the backend or image metadata
const photos = config.images.gallery.map((src, index) => {
    // Generate some pseudo-random but consistent heights for a nice masonry look
    const heights = [600, 800, 500, 700, 900];
    return {
        src,
        width: 800, // base width
        height: heights[index % heights.length],
        alt: `EnerGyM Antalya Galeri ${index + 1}`
    };
});

export default function Gallery() {
    const [toggler, setToggler] = useState(false);
    const [slide, setSlide] = useState(1);

    const openLightboxOnSlide = (index: number) => {
        setSlide(index + 1);
        setToggler(!toggler);
    };

    return (
        <section id="galeri" className="py-24 bg-neutral-900 border-y border-neutral-800 relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-neon)] opacity-[0.02] blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 flex justify-between items-end relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-2">
                        Salonumuz
                    </h2>
                    <div className="w-24 h-1 bg-[var(--color-neon)]" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="hidden md:block text-[var(--color-neon)] text-sm font-bold uppercase tracking-widest"
                >
                    İncelemek için tıkla
                </motion.div>
            </div>

            <div className="max-w-[1400px] mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Desktop Masonry Layout */}
                    <div className="hidden md:block px-4">
                        <PhotoAlbum
                            layout="masonry"
                            photos={photos}
                            spacing={16}
                            columns={(containerWidth) => {
                                if (containerWidth < 1024) return 2;
                                return 3;
                            }}
                            render={{
                                wrapper: ({ style, children, ...rest }) => {
                                    const inheritedClassName = (rest as any).className || '';
                                    return (
                                        <div
                                            {...rest}
                                            style={{
                                                ...style,
                                                position: "relative",
                                                borderRadius: "0.75rem",
                                                overflow: "hidden"
                                            }}
                                            className={`${inheritedClassName} group cursor-pointer border border-neutral-800/50 hover:border-[var(--color-neon)]/50 shadow-lg hover:shadow-[var(--color-neon)]/10 transition-all duration-500`}
                                        >
                                            {children}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-10">
                                                <span className="text-white backdrop-blur-md bg-black/30 px-6 py-2 rounded-full font-bold uppercase tracking-widest text-xs border border-[var(--color-neon)]/30 scale-90 group-hover:scale-100 transition-transform duration-300">
                                                    Büyüt
                                                </span>
                                            </div>
                                        </div>
                                    );
                                },
                                image: ({ alt, title, sizes, className, onClick, style: imageStyle }, { photo, index }) => (
                                    <div style={{ ...imageStyle }} className="transition-transform duration-700 ease-out group-hover:scale-110 relative w-full h-full" onClick={onClick}>
                                        <Image
                                            src={photo.src}
                                            alt={alt || ""}
                                            title={title}
                                            width={photo.width}
                                            height={photo.height}
                                            sizes={sizes}
                                            className={`${className || ''} w-full h-auto object-cover`}
                                            onClick={() => openLightboxOnSlide(index)}
                                        />
                                    </div>
                                )
                            }}
                        />
                    </div>

                    {/* Mobile Horizontal Scroll Layout */}
                    <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 px-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        {photos.map((photo, index) => (
                            <div
                                key={index}
                                className="flex-none w-[75vw] sm:w-[50vw] snap-center group cursor-pointer relative rounded-xl border border-neutral-800/50 overflow-hidden shadow-lg"
                                onClick={() => openLightboxOnSlide(index)}
                            >
                                <div className="aspect-[3/4] relative w-full h-full">
                                    <div className="transition-transform duration-700 ease-out group-hover:scale-110 w-full h-full relative">
                                        <Image
                                            src={photo.src}
                                            alt={photo.alt}
                                            fill
                                            sizes="(max-width: 768px) 80vw, 100vw"
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 active:opacity-100 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-10">
                                    <span className="text-white backdrop-blur-md bg-black/30 px-6 py-2 rounded-full font-bold uppercase tracking-widest text-xs border border-[var(--color-neon)]/30 scale-90 group-hover:scale-100 transition-transform duration-300">
                                        Büyüt
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <FsLightbox
                toggler={toggler}
                sources={config.images.gallery}
                slide={slide}
            />
        </section >
    );
}
