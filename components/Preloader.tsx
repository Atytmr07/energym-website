"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time or wait for window load
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000); // 2 seconds minimum loading time for the vibe

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
                    className="fixed inset-0 z-[99999] bg-black flex flex-col items-center justify-center"
                >
                    <div className="relative">
                        {/* Text Animation */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-8 text-center"
                        >
                            MOTİVASYON <span className="text-[var(--color-neon)]">YÜKLENİYOR</span>
                        </motion.h1>

                        {/* Loading Bar */}
                        <div className="w-64 h-1 bg-neutral-800 rounded-full overflow-hidden relative">
                            <motion.div
                                initial={{ x: "-100%" }}
                                animate={{ x: "0%" }}
                                transition={{ duration: 1.5, ease: "anticipate" }}
                                className="absolute inset-0 bg-[var(--color-neon)] shadow-[0_0_20px_var(--color-neon)]"
                            />
                        </div>

                        {/* Percentage or quote (optional) */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-neutral-500 text-sm font-bold tracking-[0.3em] uppercase mt-4 text-center"
                        >
                            EnerGyM
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
