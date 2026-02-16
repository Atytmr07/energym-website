"use client";

import { config } from "@/data/config";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
    return (
        <motion.a
            href={config.business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] hover:shadow-[0_0_30px_rgba(37,211,102,0.8)] transition-shadow group"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: "spring" }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
        >
            {/* Pulse Effect */}
            <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping" />

            <MessageCircle size={32} className="relative z-10" />

            {/* Tooltip */}
            <span className="absolute right-full mr-4 px-3 py-1 bg-white text-neutral-900 text-sm font-bold rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Bize Yazın!
            </span>
        </motion.a>
    );
}
