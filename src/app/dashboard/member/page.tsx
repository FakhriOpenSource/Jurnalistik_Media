"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/utils/animations";
import { FileText, Image, FileDown, Video, LayoutDashboard } from "lucide-react";

export default function MemberDashboard() {
    const [stats, setStats] = useState({
        total: 0,
        published: 0,
        draft: 0,
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await fetch("/api/works");
            if (res.ok) {
                const data = await res.json();
                const works = data.works || [];

                setStats({
                    total: works.length,
                    published: works.filter((w: any) => w.status === "published").length,
                    draft: works.filter((w: any) => w.status === "draft").length,
                });
            }
        } catch (error) {
            console.error("Failed to fetch stats:", error);
        }
    };

    const statCards = [
        { label: "Total Karya", value: stats.total, icon: FileText, color: "bg-blue-500" },
        { label: "Dipublikasi", value: stats.published, icon: Image, color: "bg-green-500" },
        { label: "Draft", value: stats.draft, icon: FileDown, color: "bg-yellow-500" },
    ];

    return (
        <div className="p-8">
            <motion.div variants={fadeInUp} initial="hidden" animate="visible">
                <div className="flex items-center gap-4 mb-2">
                    <LayoutDashboard className="text-primary" size={32} />
                    <h1 className="text-3xl font-bold text-gray-900">Member Dashboard</h1>
                </div>
                <p className="text-gray-600 mb-8 ml-12">Selamat datang di tempat berkreativitas jurnalis</p>
            </motion.div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
            >
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            variants={staggerItem}
                            className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                </div>
                                <div className={`${stat.color} p-3 rounded-lg text-white`}>
                                    <Icon size={24} />
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>

            <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
            >
                <h2 className="text-xl font-bold text-gray-900 mb-4">Mulai Sekarang</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a
                        href="/dashboard/upload"
                        className="flex items-center gap-4 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-all group"
                    >
                        <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                            <FileText size={24} className="text-primary group-hover:text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Upload Karya Baru</h3>
                            <p className="text-sm text-gray-600">Artikel, poster, paper, atau video</p>
                        </div>
                    </a>

                    <a
                        href="/dashboard/works"
                        className="flex items-center gap-4 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-all group"
                    >
                        <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                            <FileDown size={24} className="text-primary group-hover:text-white" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Kelola Karya</h3>
                            <p className="text-sm text-gray-600">Edit atau hapus karya Anda</p>
                        </div>
                    </a>
                </div>
            </motion.div>
        </div>
    );
}
