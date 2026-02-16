"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { config } from "@/data/config";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-neutral-900/90 backdrop-blur-md border-b border-neutral-800" : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="text-2xl font-black italic tracking-tighter text-white">
                                ENER<span className="text-[var(--color-neon)]">GYM</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {["Hakkımızda", "Hizmetler", "Galeri", "İletişim"].map((item) => (
                                <Link
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    className="text-neutral-300 hover:text-[var(--color-neon)] transition-colors px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider"
                                >
                                    {item}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <Link
                            href={config.business.whatsappLink}
                            target="_blank"
                            className="bg-[var(--color-neon)] text-neutral-900 hover:bg-lime-400 px-5 py-2.5 rounded-none font-bold uppercase tracking-wide transition-transform hover:scale-105 flex items-center gap-2"
                        >
                            <Phone size={18} />
                            <span>Bize Ulaşın</span>
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-neutral-300 hover:text-white focus:outline-none"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-neutral-900 border-b border-neutral-800"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {["Hakkımızda", "Hizmetler", "Galeri", "İletişim"].map((item) => (
                                <Link
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    onClick={() => setIsOpen(false)}
                                    className="text-neutral-300 hover:text-[var(--color-neon)] block px-3 py-2 rounded-md text-base font-medium uppercase"
                                >
                                    {item}
                                </Link>
                            ))}
                            <Link
                                href={config.business.whatsappLink}
                                target="_blank"
                                className="w-full text-center mt-4 bg-[var(--color-neon)] text-neutral-900 block px-3 py-3 rounded-none font-bold uppercase"
                            >
                                Bize Ulaşın
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
