"use client";

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading time or wait for assets
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500); // 2.5 seconds splash

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center text-center px-4">
                    {/* Background Fade Layer */}
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2.0, ease: "easeInOut" }} // Slower, softer fade for background
                        className="absolute inset-0 bg-black z-[-1]"
                    />

                    {/* Replicating Hero Layout Structure exactly */}

                    {/* Logo Container - This is what we animate */}
                    <motion.div
                        className="mb-8 relative z-10"
                        initial={{ scale: 1.2, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ opacity: 1 }} // Stays visible until unmount
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="w-48 md:w-64 h-auto relative">
                            <Image
                                src="/assets/LOGO/ImagotipoMassimoWTE.png"
                                alt="Loading..."
                                width={300}
                                height={100}
                                className="w-full h-auto object-contain"
                                priority
                            />
                        </div>
                    </motion.div>

                    {/* Phantom Elements to match Hero spacing */}
                    {/* They are invisible (opacity 0) but take up same space */}
                    <div className="opacity-0 pointer-events-none" aria-hidden="true">
                        <p className="text-xl md:text-3xl font-light tracking-wide mb-12 font-serif italic">
                            PHANTOM TEXT PLACEHOLDER
                        </p>
                        <button className="px-8 py-3 bg-white/10 border border-white/30 rounded-full text-sm uppercase tracking-widest">
                            PHANTOM CTA
                        </button>
                    </div>
                </div>
            )}
        </AnimatePresence>
    );
}
