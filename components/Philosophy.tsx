"use client";

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Philosophy() {
    const t = useTranslations('Philosophy');

    return (
        <section id="philosophy" className="py-32 bg-zinc-950 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-zinc-900 to-transparent opacity-20" />

            <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="max-w-3xl"
                >
                    <h2 className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-6">
                        {t('title')}
                    </h2>
                    <p className="text-2xl md:text-4xl font-serif leading-relaxed text-gray-200">
                        "{t('description')}"
                    </p>
                    <div className="mt-12 mx-auto w-24 h-[1px] bg-white/20" />
                </motion.div>
            </div>
        </section>
    );
}
