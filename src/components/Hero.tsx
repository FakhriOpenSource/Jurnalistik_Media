"use client";

import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, textReveal, scaleIn, floating, staggerContainer, staggerItem, viewportConfig } from '@/utils/animations';

export default function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-green-50 to-white">
            <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.span
                        variants={staggerItem}
                        className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block"
                    >
                        Selamat Datang
                    </motion.span>

                    <motion.h1
                        variants={staggerItem}
                        className="text-5xl md:text-7xl font-sans font-bold text-gray-900 leading-tight mb-6"
                    >
                        JURNALIS <span className="text-primary">MUDA</span>, <br />
                        SUARA<span className="text-accent"> MASA DEPAN</span>
                    </motion.h1>

                    <motion.p
                        variants={staggerItem}
                        className="text-gray-600 text-lg md:text-xl mb-8 leading-relaxed max-w-lg"
                    >
                        Sebagai Media Komunikasi digital yang berfokus pada informasi dan berita terkini di lingkungan siswa-siswi.
                    </motion.p>

                    <motion.div
                        variants={staggerItem}
                        className="flex gap-4"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-secondary transition-colors shadow-lg hover:shadow-xl"
                        >
                            Lihat Karya Kami
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-full font-bold text-lg text-gray-700 border border-gray-300 hover:border-primary hover:text-primary transition-colors bg-white"
                        >
                            Tentang Kami
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* Right Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, x: 50 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="relative"
                >
                    <motion.div
                        initial={{ rotate: 0 }}
                        animate={{ rotate: 3 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="absolute inset-0 bg-primary/10 rounded-[2rem] transform scale-105 z-0"
                    />

                    <motion.img
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Journalism Team"
                        className="rounded-[2rem] shadow-2xl relative z-10 w-full object-cover h-[500px]"
                    />

                    {/* Floating Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="absolute -bottom-8 -left-8 bg-white p-4 rounded-xl shadow-xl z-20 flex items-center gap-3"
                    >
                        <motion.div
                            animate={floating}
                            className="bg-accent/20 p-3 rounded-full text-accent"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 20h9" />
                                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                            </svg>
                        </motion.div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Artikel Terbit</p>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 1 }}
                                className="text-xl font-bold text-gray-900"
                            >
                                120+
                            </motion.p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Decorative Circles with Animation */}
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.5, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="absolute top-20 right-0 w-96 h-96 bg-green-100 rounded-full blur-3xl -z-10 transform translate-x-1/2"
            />
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.5, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.7 }}
                className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-100 rounded-full blur-3xl -z-10 transform -translate-x-1/2"
            />
        </section>
    );
}
