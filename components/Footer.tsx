import { config } from "@/data/config";
import Link from "next/link";
import { Instagram, Phone } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-black border-t border-neutral-900 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="inline-block mb-6">
                            <span className="text-3xl font-black italic tracking-tighter text-white">
                                ENER<span className="text-[var(--color-neon)]">GYM</span>
                            </span>
                        </Link>
                        <p className="text-neutral-500 max-w-md text-lg">
                            {config.business.slogan}
                        </p>
                        <div className="mt-8 flex gap-4">
                            <a
                                href={config.business.instagramLink}
                                target="_blank"
                                className="w-10 h-10 bg-neutral-900 flex items-center justify-center text-neutral-400 hover:bg-[var(--color-neon)] hover:text-neutral-900 transition-colors"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href={config.business.whatsappLink}
                                target="_blank"
                                className="w-10 h-10 bg-neutral-900 flex items-center justify-center text-neutral-400 hover:bg-[var(--color-neon)] hover:text-neutral-900 transition-colors"
                            >
                                <Phone size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">Hızlı Linkler</h4>
                        <ul className="space-y-4">
                            {["Hakkımızda", "Hizmetler", "Galeri", "İletişim"].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={`#${item.toLowerCase()}`}
                                        className="text-neutral-500 hover:text-[var(--color-neon)] transition-colors"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">İletişim</h4>
                        <p className="text-neutral-500 mb-4">
                            {config.business.address}
                        </p>
                        <a
                            href={config.business.googleMapsLink}
                            target="_blank"
                            className="text-white hover:text-[var(--color-neon)] transition-colors text-sm font-bold uppercase border-b border-neutral-800 pb-1"
                        >
                            Haritada Göster ↗
                        </a>
                        <div className="mt-6">
                            <span className="block text-neutral-600 text-xs uppercase tracking-widest mb-1">Telefon</span>
                            <a href={`tel:${config.business.phone.replace(/\s/g, "")}`} className="text-white font-bold text-lg hover:text-[var(--color-neon)] transition-colors">
                                {config.business.phone}
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-neutral-600 text-sm">
                        &copy; {currentYear} {config.business.name}. Tüm hakları saklıdır.
                    </p>
                    <p className="text-neutral-600 text-sm italic">
                        &quot;Antalya&apos;nın kalbinde, her zaman bekleriz.&quot;
                    </p>
                </div>
            </div>
        </footer>
    );
}
