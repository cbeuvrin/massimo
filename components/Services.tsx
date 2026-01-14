"use client";

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Car, Clock, Wine } from 'lucide-react';

const icons = {
    transfers: Car,
    hourly: Clock,
    events: Wine
};

export default function Services() {
    const t = useTranslations('Services');

    const services = [
        { key: 'transfers', icon: icons.transfers },
        { key: 'hourly', icon: icons.hourly },
        { key: 'events', icon: icons.events }
    ];

    return (
        <section id="services" className="py-24 bg-black text-white">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-serif text-center mb-16"
                >
                    {t('title')}
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-12">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.key}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="group p-8 border border-white/10 hover:border-white/30 transition-all duration-500 rounded-sm bg-zinc-900/50 hover:bg-zinc-900"
                            >
                                <div className="mb-6 text-white/70 group-hover:text-white transition-colors">
                                    <Icon size={40} strokeWidth={1} />
                                </div>
                                <h3 className="text-xl font-light mb-4 tracking-wide group-hover:tracking-wider transition-all">
                                    {t(service.key)}
                                </h3>
                                <div className="w-12 h-[1px] bg-white/30 group-hover:w-full transition-all duration-500" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
