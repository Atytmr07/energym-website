"use client";

import { useState } from "react";
import { config } from "@/data/config";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, ArrowRight, Activity, AlertCircle } from "lucide-react";

export default function BmiCalculator() {
    const [height, setHeight] = useState<string>("");
    const [weight, setWeight] = useState<string>("");
    const [bmi, setBmi] = useState<number | null>(null);
    const [category, setCategory] = useState<string>("");
    const [message, setMessage] = useState<string>("");

    const calculateBmi = (e: React.FormEvent) => {
        e.preventDefault();

        const h = parseFloat(height) / 100; // cm to m
        const w = parseFloat(weight);

        if (h > 0 && w > 0) {
            const bmiValue = w / (h * h);
            setBmi(parseFloat(bmiValue.toFixed(1)));

            // Determine category and message
            if (bmiValue < 18.5) {
                setCategory("Zayıf");
                setMessage("Kilo almak ve kas kütleni artırmak için harika bir başlangıç noktasındasın. Sana özel antrenman programı için hemen iletişime geç!");
            } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
                setCategory("Normal");
                setMessage("Harika! Formunu korumak ve daha fit bir görünüme sahip olmak için antrenmanlara hemen başla.");
            } else if (bmiValue >= 25 && bmiValue < 29.9) {
                setCategory("Fazla Kilolu");
                setMessage("Fazlalıklarından kurtulmak ve daha sağlıklı bir yaşama adım atmak için uzman eğitmenlerimiz sana yardımcı olmaya hazır.");
            } else {
                setCategory("Obez");
                setMessage("Değişime bugün başla! Sağlıklı bir şekilde kilo vermek ve sıkılaşmak için profesyonel desteğimizle yanındayız.");
            }
        }
    };

    const resetCalculator = () => {
        setHeight("");
        setWeight("");
        setBmi(null);
        setCategory("");
        setMessage("");
    };

    return (
        <section id="bmi-calculator" className="py-24 bg-neutral-900 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--color-neon)] opacity-[0.02] blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500 opacity-[0.02] blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="flex items-center gap-2 text-[var(--color-neon)] font-bold tracking-widest uppercase text-sm mb-4">
                            <Activity size={18} /> Durumunu Keşfet
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6 leading-tight">
                            Vücut Kitle <br /> İndeksini <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon)] to-emerald-600">Ölç.</span>
                        </h2>
                        <p className="text-neutral-400 text-lg leading-relaxed mb-8 max-w-lg">
                            İdeal kilonuzda mısınız? Vücut kitle indeksinizi hesaplayarak mevcut durumunuzu öğrenin ve hedeflerinize ulaşmak için ilk adımı atın.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-neutral-800 p-3 rounded-xl text-[var(--color-neon)]">
                                    <AlertCircle size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Size Özel Program</h4>
                                    <p className="text-neutral-400 text-sm">Sonucunuza göre uzman eğitmenlerimiz size en uygun antrenman ve beslenme programını hazırlar.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Calculator Side */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-neutral-800/40 backdrop-blur-xl border border-neutral-700/50 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden"
                    >
                        {/* Glow effect inside card */}
                        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[var(--color-neon)]/10 blur-[50px] rounded-full pointer-events-none" />

                        <div className="flex items-center gap-3 mb-8">
                            <Calculator className="text-[var(--color-neon)]" size={28} />
                            <h3 className="text-2xl font-bold text-white uppercase tracking-wider">VKİ Hesapla</h3>
                        </div>

                        <AnimatePresence mode="wait">
                            {!bmi ? (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    onSubmit={calculateBmi}
                                    className="space-y-6"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="height" className="text-sm font-medium text-neutral-300 ml-1">Boy (cm)</label>
                                            <input
                                                id="height"
                                                type="number"
                                                required
                                                min="100"
                                                max="250"
                                                value={height}
                                                onChange={(e) => setHeight(e.target.value)}
                                                className="w-full bg-neutral-900/50 border border-neutral-700 rounded-xl px-4 py-4 text-white placeholder-neutral-500 focus:outline-none focus:border-[var(--color-neon)] focus:ring-1 focus:ring-[var(--color-neon)] transition-all"
                                                placeholder="Örn: 175"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="weight" className="text-sm font-medium text-neutral-300 ml-1">Kilo (kg)</label>
                                            <input
                                                id="weight"
                                                type="number"
                                                required
                                                min="30"
                                                max="300"
                                                value={weight}
                                                onChange={(e) => setWeight(e.target.value)}
                                                className="w-full bg-neutral-900/50 border border-neutral-700 rounded-xl px-4 py-4 text-white placeholder-neutral-500 focus:outline-none focus:border-[var(--color-neon)] focus:ring-1 focus:ring-[var(--color-neon)] transition-all"
                                                placeholder="Örn: 70"
                                            />
                                        </div>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-[var(--color-neon)] text-neutral-900 hover:bg-lime-400 px-6 py-4 rounded-xl font-bold uppercase tracking-wide transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                                    >
                                        Hesapla <ArrowRight size={20} />
                                    </button>
                                </motion.form>
                            ) : (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="text-center"
                                >
                                    <div className="mb-6">
                                        <span className="text-neutral-400 text-sm uppercase tracking-widest block mb-2">Vücut Kitle İndeksin</span>
                                        <div className="text-6xl font-black text-white mb-2">
                                            {bmi}
                                        </div>
                                        <div className="inline-block px-4 py-1 rounded-full bg-neutral-800 border border-neutral-700 text-[var(--color-neon)] font-bold uppercase tracking-wider text-sm">
                                            {category}
                                        </div>
                                    </div>

                                    <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-6 mb-8">
                                        <p className="text-neutral-300 leading-relaxed text-sm md:text-base">
                                            {message}
                                        </p>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <a
                                            href={config.business.whatsappLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 bg-[var(--color-neon)] text-neutral-900 hover:bg-lime-400 px-6 py-3.5 rounded-xl font-bold uppercase tracking-wide transition-all text-sm flex items-center justify-center"
                                        >
                                            Hemen Ulaş
                                        </a>
                                        <button
                                            onClick={resetCalculator}
                                            className="flex-1 bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-700 px-6 py-3.5 rounded-xl font-bold uppercase tracking-wide transition-all text-sm"
                                        >
                                            Yeniden Hesapla
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
