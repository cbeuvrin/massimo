"use client";

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
    const t = useTranslations('Hero');

    return (
        <section className="relative w-full h-screen overflow-hidden">
            {/* Video Background */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover scale-125"
            >
                <source src="/assets/VIDEOS/Quiero_un_video_1080p_202601132325.mp4" type="video/mp4" />
            </video>

            {/* Overlay */}
            <div className="absolute top-0 left-0 w-full h-full bg-black/40" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
                <div className="mb-8">
                    {/* Placeholder for Logo if needed, or just text for now as logo is huge */}
                    {/* Using one of the white logos */}
                    <Image
                        src="/assets/LOGO/ImagotipoMassimoWTE.png"
                        alt="Massimo Logo"
                        width={300}
                        height={100}
                        className="w-48 md:w-64 h-auto"
                        priority
                    />
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="text-xl md:text-3xl font-light tracking-wide mb-12 font-serif italic"
                >
                    {t('subtitle')}
                </motion.p>

                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
                    className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-white hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest text-sm"
                >
                    {t('cta')}
                </motion.button>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent animate-pulse" />
            </motion.div>
        </section>
    );
}
