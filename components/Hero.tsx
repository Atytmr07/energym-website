"use client";

import { config } from "@/data/config";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
            {/* Background Video/Image */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none">
                <div className="absolute inset-0 bg-neutral-900/50 z-10" /> {/* Dark overlay */}

                {/* Video Background */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-70"
                    poster={config.images.heroBg}
                    suppressHydrationWarning={true}
                >
                    <source src={config.hero.video} type="video/mp4" />
                    {/* Fallback if video missing */}
                </video>

                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-neutral-900/60 z-20" />
            </div>

            {/* Kinetic Typography Marquee - Background Layer */}
            <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 -z-0 opacity-10 pointer-events-none overflow-hidden select-none">
                <div className="whitespace-nowrap font-black text-[20vw] leading-none text-transparent stroke-text animate-marquee">
                    FITNESS CARDIO POWER STRENGTH GYM CROSSFIT HARDCORE
                </div>
            </div>

            <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <span className="w-12 h-[2px] bg-[var(--color-neon)]"></span>
                        <span className="text-[var(--color-neon)] text-sm font-bold tracking-[0.3em] uppercase">
                            Est. 2021 • Kepez
                        </span>
                        <span className="w-12 h-[2px] bg-[var(--color-neon)]"></span>
                    </div>

                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 tracking-tighter uppercase leading-[0.9]">
                        {/* Split headline for impact */}
                        <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500">
                            ENERJİNİ
                        </span>
                        <span className="block text-[var(--color-neon)] text-shadow-neon">
                            YÜKSELT
                        </span>
                    </h1>

                    <p className="text-base md:text-xl text-neutral-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed border-l-2 border-[var(--color-neon)] pl-4 text-left">
                        {config.hero.headline}<br />
                        <span className="text-neutral-500 text-sm md:text-lg mt-2 block italic">
                            "Profesyonel ekipmanlar, şampiyonların tercihi."
                        </span>
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                        <Link
                            href={config.business.whatsappLink}
                            className="w-full sm:w-auto bg-[var(--color-neon)] text-neutral-900 hover:bg-white px-8 py-4 font-black text-lg uppercase tracking-wide transition-all transform hover:-translate-y-1 rounded-none flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(132,204,22,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]"
                        >
                            Fiyat Bilgisi Al
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <Link
                            href="#location"
                            className="w-full sm:w-auto px-8 py-4 font-bold text-lg uppercase tracking-wide text-white border border-neutral-600 hover:border-[var(--color-neon)] hover:text-[var(--color-neon)] transition-all rounded-none flex items-center justify-center gap-2 backdrop-blur-sm bg-neutral-900/30"
                        >
                            <MapPin className="w-5 h-5" />
                            Konum
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-neutral-900 to-transparent z-20" />

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex flex-col items-center gap-2 opacity-70"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-neon)] font-bold">Kaydır</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-[var(--color-neon)] to-transparent" />
            </motion.div>
        </section>
    );
}
