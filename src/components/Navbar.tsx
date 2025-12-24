"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showAuthMenu, setShowAuthMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#hero', label: 'Beranda' },
        { href: '#divisions', label: 'Divisi' },
        { href: '#works', label: 'Karya' },
        { href: '#team', label: 'Tim' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white'
            }`}>
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold text-primary">
                        Jurnalistik
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-gray-700 hover:text-primary transition-colors font-medium"
                            >
                                {link.label}
                            </a>
                        ))}

                        {/* Auth Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setShowAuthMenu(!showAuthMenu)}
                                className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white hover:bg-secondary transition-colors font-bold shadow-md hover:shadow-lg"
                            >
                                Gabung / Login
                                <ChevronDown size={16} className={`transition-transform duration-200 ${showAuthMenu ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {showAuthMenu && (
                                    <>
                                        {/* Backdrop */}
                                        <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setShowAuthMenu(false)}
                                        />

                                        {/* Dropdown Menu */}
                                        <motion.div
                                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50"
                                        >
                                            <Link
                                                href="/join"
                                                className="block px-5 py-4 hover:bg-primary/5 transition-colors border-b border-gray-100"
                                                onClick={() => setShowAuthMenu(false)}
                                            >
                                                <div className="font-bold text-primary text-lg">Gabung</div>
                                                <div className="text-xs text-gray-600 mt-1">Daftar sebagai anggota baru</div>
                                            </Link>

                                            <Link
                                                href="/dashboard/login"
                                                className="block px-5 py-4 hover:bg-gray-50 transition-colors"
                                                onClick={() => setShowAuthMenu(false)}
                                            >
                                                <div className="font-bold text-gray-800 text-lg">Login</div>
                                                <div className="text-xs text-gray-600 mt-1">Masuk ke dashboard</div>
                                            </Link>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-gray-700 hover:text-primary transition-colors"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4"
                        >
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="block py-3 text-gray-700 hover:text-primary transition-colors font-medium"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}

                            {/* Mobile Auth Options */}
                            <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                                <Link
                                    href="/join"
                                    className="block py-3 px-4 bg-primary text-white rounded-lg font-bold text-center hover:bg-secondary transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Gabung
                                </Link>
                                <Link
                                    href="/dashboard/login"
                                    className="block py-3 px-4 border-2 border-primary text-primary rounded-lg font-bold text-center hover:bg-primary/5 transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Login
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
}
