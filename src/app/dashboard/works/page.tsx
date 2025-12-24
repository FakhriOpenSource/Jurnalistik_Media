"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/utils/animations";
import { Edit, Trash2, CheckCircle, Clock } from "lucide-react";

interface Work {
    _id: string;
    title: string;
    type: string;
    status: string;
    authorName: string;
    createdAt: string;
}

export default function WorksPage() {
    const [works, setWorks] = useState<Work[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<"all" | "draft" | "published">("all");

    useEffect(() => {
        fetchWorks();
    }, []);

    const fetchWorks = async () => {
        try {
            const res = await fetch("/api/works");
            if (res.ok) {
                const data = await res.json();
                setWorks(data.works || []);
            }
        } catch (error) {
            console.error("Failed to fetch works:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Yakin ingin menghapus karya ini?")) return;

        try {
            const res = await fetch(`/api/works/${id}`, { method: "DELETE" });
            if (res.ok) {
                setWorks(works.filter((w) => w._id !== id));
            }
        } catch (error) {
            console.error("Delete failed:", error);
        }
    };

    const handlePublish = async (id: string) => {
        try {
            const res = await fetch(`/api/works/${id}/publish`, { method: "PATCH" });
            if (res.ok) {
                fetchWorks(); // Refresh list
            }
        } catch (error) {
            console.error("Publish failed:", error);
        }
    };

    const filteredWorks = works.filter((w) => {
        if (filter === "all") return true;
        return w.status === filter;
    });

    const getTypeEmoji = (type: string) => {
        const emojis: Record<string, string> = {
            article: "📰",
            poster: "🎨",
            paper: "📄",
            video: "🎥",
        };
        return emojis[type] || "📄";
    };

    return (
        <div>
            <motion.div variants={fadeInUp} initial="hidden" animate="visible">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Kelola Karya</h1>
                <p className="text-gray-600 mb-8">Edit atau hapus karya Anda</p>
            </motion.div>

            {/* Filter */}
            <div className="flex gap-2 mb-6">
                {(["all", "draft", "published"] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === f
                                ? "bg-primary text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                    >
                        {f === "all" ? "Semua" : f === "draft" ? "Draft" : "Dipublikasi"}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                </div>
            ) : filteredWorks.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
                    <p className="text-gray-500">Belum ada karya</p>
                </div>
            ) : (
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="space-y-4"
                >
                    {filteredWorks.map((work) => (
                        <motion.div
                            key={work._id}
                            variants={staggerItem}
                            className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-2xl">{getTypeEmoji(work.type)}</span>
                                        <h3 className="text-lg font-bold text-gray-900">{work.title}</h3>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-gray-600">
                                        <span>Oleh: {work.authorName}</span>
                                        <span>•</span>
                                        <span>{new Date(work.createdAt).toLocaleDateString("id-ID")}</span>
                                        <span>•</span>
                                        <span className={`flex items-center gap-1 ${work.status === "published" ? "text-green-600" : "text-yellow-600"
                                            }`}>
                                            {work.status === "published" ? (
                                                <>
                                                    <CheckCircle size={16} /> Dipublikasi
                                                </>
                                            ) : (
                                                <>
                                                    <Clock size={16} /> Draft
                                                </>
                                            )}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    {work.status === "draft" && (
                                        <button
                                            onClick={() => handlePublish(work._id)}
                                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                            title="Publish"
                                        >
                                            <CheckCircle size={20} />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDelete(work._id)}
                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Hapus"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    );
}
