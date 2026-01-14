"use client";

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export default function Contact() {
    const t = useTranslations('Contact');

    return (
        <section id="contact" className="py-24 bg-black text-white border-t border-white/10">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-serif mb-12 text-center"
                >
                    {t('title')}
                </motion.h2>

                <form className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex flex-col space-y-2"
                        >
                            <label className="text-sm uppercase tracking-widest text-gray-500">{t('name')}</label>
                            <input type="text" className="bg-transparent border-b border-gray-700 py-2 focus:border-white outline-none transition-colors" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="flex flex-col space-y-2"
                        >
                            <label className="text-sm uppercase tracking-widest text-gray-500">{t('email')}</label>
                            <input type="email" className="bg-transparent border-b border-gray-700 py-2 focus:border-white outline-none transition-colors" />
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col space-y-2"
                    >
                        <label className="text-sm uppercase tracking-widest text-gray-500">{t('message')}</label>
                        <textarea rows={4} className="bg-transparent border-b border-gray-700 py-2 focus:border-white outline-none transition-colors resize-none" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-center pt-8"
                    >
                        <button className="px-10 py-4 bg-white text-black font-semibold rounded-none uppercase tracking-widest hover:bg-gray-200 transition-colors">
                            {t('send')}
                        </button>
                    </motion.div>
                </form>
            </div>
        </section>
    );
}
