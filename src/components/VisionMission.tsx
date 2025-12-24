"use client";

import { motion } from 'framer-motion';
import type { InfoItem } from '@/types';

export default function VisionMission({ vision, mission }: { vision?: InfoItem, mission?: InfoItem }) {
    return (
        <section className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Visi & Misi</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">Landasan kami dalam berkarya dan berkontribusi untuk almamater.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Vision Card */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 flex flex-col items-center text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-primary mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" x2="22" y1="12" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">{vision?.title || 'Visi'}</h3>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            "{vision?.content || 'Visi kami adalah Mewujudkan ekstrakurikuler jurnalistik sebagai media komunikasi yang informatif, edukatif, dan kreatif dalam menyampaikan informasi serta mempromosikan kegiatan dan prestasi siswa-siswi sekolah.'}"
                        </p>
                    </motion.div>

                    {/* Mission Card */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 flex flex-col items-center text-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-2 bg-accent"></div>
                        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-accent mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">{mission?.title || 'Misi'}</h3>
                        <div className="text-gray-600 leading-relaxed text-lg whitespace-pre-line text-left">
                            {mission?.content || 'Menyediakan media informasi yang akurat, cepat, dan terpercaya bagi seluruh warga sekolah.Mengembangkan minat dan bakat siswa dalam bidang jurnalistik, kepenulisan, fotografi, videografi, dan desain media.Menjadi sarana promosi kegiatan, prestasi, dan program sekolah melalui media cetak maupun digital.Melatih siswa untuk berpikir kritis, kreatif, dan bertanggung jawab dalam menyampaikan informasi.Meningkatkan kemampuan komunikasi siswa melalui karya jurnalistik yang beretika dan profesional.Mendukung terciptanya budaya literasi dan keterbukaan informasi di lingkungan sekolah.'}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
