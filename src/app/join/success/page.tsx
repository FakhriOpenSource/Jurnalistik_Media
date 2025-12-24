"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Confetti from "react-confetti";
import { useEffect, useState } from "react";
import { CheckCircle, MessageCircle } from "lucide-react";

export default function SuccessPage() {
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        setDimensions({
            width: window.innerWidth,
            height: window.innerHeight,
        });
    }, []);

    return (
        <main className="min-h-screen bg-green-50 flex items-center justify-center px-4 relative overflow-hidden">
            {dimensions.width > 0 && <Confetti width={dimensions.width} height={dimensions.height} recycle={false} numberOfPieces={500} />}

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="bg-white p-12 rounded-[2rem] shadow-2xl text-center max-w-lg w-full relative z-10 border border-green-100"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600"
                >
                    <CheckCircle size={48} />
                </motion.div>

                <h1 className="text-4xl font-bold text-gray-900 mb-4">Pendaftaran Berhasil! 🎉</h1>
                <p className="text-gray-600 text-lg mb-8">
                    Selamat! Data pendaftaranmu telah kami terima. Silakan bergabung ke grup WhatsApp berikut.
                </p>

                <motion.a
                    href="https://chat.whatsapp.com/EESyAr3kKLKGgk4I66sS9c"
                    target="_blank"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-green-500/30 hover:shadow-xl transition-all flex items-center justify-center gap-2 mb-4"
                >
                    <MessageCircle size={24} /> Gabung Grup WhatsApp
                </motion.a>

                <Link href="/" className="text-gray-400 hover:text-gray-600 font-medium text-sm">
                    Kembali ke Beranda
                </Link>
            </motion.div>
        </main>
    );
}
