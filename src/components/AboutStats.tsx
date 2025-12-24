"use client";

import { motion } from 'framer-motion';

interface AboutStatsProps {
    content?: string;
    memberCount?: number;
}

export default function AboutStats({ content, memberCount }: AboutStatsProps) {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="md:w-1/2"
                    >
                        <h2 className="text-4xl font-bold text-gray-900 mb-6">Mengenal Lebih Dekat</h2>
                        <div className="w-20 h-1 bg-primary mb-8"></div>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            {content || "Loading about content..."}
                        </p>
                        <button className="text-primary font-bold hover:text-secondary group flex items-center gap-2">
                            Baca Selengkapnya
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="md:w-1/2 grid grid-cols-2 gap-6"
                    >
                        <div className="bg-blue-50 p-8 rounded-2xl text-center">
                            <span className="block text-5xl font-bold text-primary mb-2">{memberCount || 0}+</span>
                            <span className="text-gray-600 font-medium">Anggota Aktif</span>
                        </div>
                        <div className="bg-orange-50 p-8 rounded-2xl text-center translate-y-8 md:translate-y-12">
                            <span className="block text-5xl font-bold text-accent mb-2">10+</span>
                            <span className="text-gray-600 font-medium">Tahun Berdiri</span>
                        </div>
                        <div className="bg-gray-50 p-8 rounded-2xl text-center">
                            <span className="block text-5xl font-bold text-gray-800 mb-2">0</span>
                            <span className="text-gray-600 font-medium">Penghargaan</span>
                        </div>
                        <div className="bg-green-50 p-8 rounded-2xl text-center translate-y-8 md:translate-y-12">
                            <span className="block text-5xl font-bold text-green-600 mb-2">100%</span>
                            <span className="text-gray-600 font-medium">Dedikasi</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
