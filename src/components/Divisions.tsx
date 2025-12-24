"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { divisions } from "@/data/divisions";
import * as Icons from "lucide-react";
import { fadeInUp, staggerContainer, staggerItem, viewportConfig } from "@/utils/animations";

export default function Divisions() {
    return (
        <section id="divisions" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                {/* Section Header with Animation */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Divisi Kami
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Wadah pengembangan minat dan bakat dalam dunia jurnalistik.
                    </p>
                </motion.div>

                {/* Division Cards with Stagger Effect */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {divisions.map((division) => {
                        const IconComponent = (Icons as any)[division.icon] || Icons.Code;

                        return (
                            <motion.div
                                key={division.slug}
                                variants={staggerItem}
                                whileHover={{ y: -8, scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl transition-shadow duration-300 overflow-hidden group cursor-pointer"
                            >
                                <Link href={`/divisions/${division.slug}`}>
                                    <div className="h-48 relative overflow-hidden">
                                        <Image
                                            src={division.image}
                                            alt={division.name}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                                            <motion.div
                                                whileHover={{ scale: 1.1, rotate: 5 }}
                                                className="bg-white/10 backdrop-blur-md p-4 rounded-full text-white border border-white/20"
                                            >
                                                <IconComponent size={32} />
                                            </motion.div>
                                        </div>
                                    </div>

                                    <div className="p-8">
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                                            {division.name}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            {division.description}
                                        </p>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
