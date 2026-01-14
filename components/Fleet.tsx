"use client";

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Fleet() {
    const t = useTranslations('Services'); // Reusing services or adding Fleet keys if I had them. 

    const vehicles = [
        { name: "Mercedes-Benz S-Class", type: "First Class", image: "/assets/FLEET/s-class.png" },
        { name: "Mercedes-Benz V-Class", type: "Business Van", image: "/assets/FLEET/v-class.png" },
        { name: "Range Rover Autobiography", type: "SUV", image: "/assets/FLEET/range-rover.png" }
    ];

    return (
        <section className="py-24 bg-zinc-950 text-white">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl font-serif mb-16 text-center"
                >
                    THE FLEET
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {vehicles.map((v, i) => (
                        <motion.div
                            key={v.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.2 }}
                            className="relative aspect-[4/3] bg-zinc-900 border border-white/5 group overflow-hidden flex flex-col justify-end"
                        >
                            {/* Image Background */}
                            <Image
                                src={v.image}
                                alt={v.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                            <div className="relative z-10 p-8">
                                <h3 className="text-xl font-light text-white group-hover:text-amber-500 transition-colors duration-500">{v.name}</h3>
                                <p className="text-sm text-gray-400 uppercase tracking-widest mt-2">{v.type}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
