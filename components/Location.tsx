"use client";

import { config } from "@/data/config";
import { MapPin, Phone } from "lucide-react";

export default function Location() {
    const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3189.0141504347202!2d30.677426500000003!3d36.9378291!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14c38f7695a51d5f%3A0x114ae1ea741af8a8!2sEnerGyM!5e0!3m2!1str!2str!4v1771279202087!5m2!1str!2str";

    return (
        <section id="iletişim" className="py-24 bg-neutral-900 border-t border-neutral-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="text-[var(--color-neon)] font-bold tracking-widest uppercase text-sm mb-2 block">
                            Bize Ulaşın
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6">
                            Masadağı&apos;nın<br />
                            <span className="text-neutral-500">Zirvesindeyiz.</span>
                        </h2>
                        <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                            Barış Manço Bulvarı üzerinde, kolay ulaşılabilir konumda.
                            Antrenman öncesi kahvenizi yudumlayabileceğiniz geniş terasımız ve
                            ferah salonumuzla hizmetinizdeyiz.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-neutral-800 p-3 text-[var(--color-neon)]">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase mb-1">Adres</h4>
                                    <p className="text-neutral-400">{config.business.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-neutral-800 p-3 text-[var(--color-neon)]">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold uppercase mb-1">Telefon</h4>
                                    <p className="text-neutral-400">{config.business.phone}</p>
                                </div>
                            </div>
                        </div>

                        <a
                            href={config.business.googleMapsLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mt-8 text-white border-b border-[var(--color-neon)] pb-1 hover:text-[var(--color-neon)] transition-colors font-bold uppercase tracking-wide"
                        >
                            Yol Tarifi Al <span className="text-[var(--color-neon)]">↗</span>
                        </a>
                    </div>

                    <div className="h-[500px] w-full bg-neutral-800 border border-neutral-700 relative overflow-hidden group">
                        <iframe
                            src={mapSrc}
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 grayscale contrast-125 opacity-70 hover:opacity-100 transition-opacity duration-500"
                        />

                        {/* Neon border effect on hover */}
                        <div className="absolute inset-0 border-2 border-[var(--color-neon)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </div>
                </div>
            </div>
        </section>
    );
}
