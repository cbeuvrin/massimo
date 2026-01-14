"use client";

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

export default function Navbar() {
    const t = useTranslations('Services'); // Using services as menu items placeholder
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t('title'), href: '#services' },
        { name: 'Philosophy', href: '#philosophy' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/50 backdrop-blur-md py-4' : 'bg-transparent py-6'
                    }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center text-white">
                    <Link href="/" className="relative h-16 w-16">
                        {/* Logo Image */}
                        <Image
                            src="/assets/LOGO/IsotipoMassimoGLD.png"
                            alt="Massimo Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm uppercase tracking-widest hover:text-gray-300 transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                        <div className="flex gap-2 text-xs ml-4 border-l pl-4 border-gray-600">
                            <Link href="/" locale="es" className="hover:text-gray-300">ES</Link>
                            <Link href="/" locale="en" className="hover:text-gray-300">EN</Link>
                            <Link href="/" locale="pt" className="hover:text-gray-300">PT</Link>
                            <Link href="/" locale="de" className="hover:text-gray-300">DE</Link>
                            <Link href="/" locale="fr" className="hover:text-gray-300">FR</Link>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-8"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-2xl font-light text-white"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <div className="flex gap-4 text-sm text-gray-400 mt-8">
                            <Link href="/" locale="es">ES</Link>
                            <Link href="/" locale="en">EN</Link>
                            <Link href="/" locale="pt">PT</Link>
                            <Link href="/" locale="de">DE</Link>
                            <Link href="/" locale="fr">FR</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
