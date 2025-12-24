"use client";

import { motion } from 'framer-motion';

interface TeamCardProps {
    name: string;
    role: string;
    imageUrl: string;
    description?: string;
    delay?: number;
}

export default function TeamCard({ name, role, imageUrl, description, delay = 0 }: TeamCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -10 }}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col items-center p-6 w-full max-w-sm mx-auto"
        >
            <div className="relative w-40 h-40 mb-5">
                <div className="absolute inset-0 rounded-full border-4 border-primary/10 group-hover:border-primary/30 transition-colors"></div>
                <img
                    src={imageUrl}
                    alt={name}
                    className="w-full h-full object-cover rounded-full shadow-md group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors mb-1">{name}</h3>
                <p className="text-primary font-medium text-sm tracking-wide uppercase mb-3">{role}</p>
                {description && (
                    <p className="text-gray-500 text-sm leading-relaxed max-w-[250px] mx-auto italic">
                        "{description}"
                    </p>
                )}
            </div>
        </motion.div>
    );
}
