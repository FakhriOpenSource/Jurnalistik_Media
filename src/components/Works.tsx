"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ExternalLink, Eye } from 'lucide-react';

interface Work {
    _id: string;
    title: string;
    type: string;
    thumbnail: string;
    authorName: string;
    contentUrl?: string; // Unified destination link
    createdAt: string;
    endDate?: string;
}

export default function Works() {
    const [works, setWorks] = useState<Work[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');
    const router = useRouter();

    const handleWorkClick = (work: Work) => {
        if (!work.contentUrl) {
            toast.error("Karya ini belum memiliki link tujuan yang valid.");
            return;
        }

        const url = work.contentUrl;
        const isExternal = url.includes('://') || url.startsWith('www.') || url.endsWith('.pdf');

        if (isExternal) {
            const finalUrl = url.startsWith('www.') ? `https://${url}` : url;
            window.open(finalUrl, '_blank', 'noopener,noreferrer');
        } else {
            router.push(url);
        }
    };

    const categories = ['All', 'article', 'poster', 'paper', 'video'];
    const categoryLabels: Record<string, string> = {
        'All': 'Semua',
        'article': 'Artikel',
        'poster': 'Poster',
        'paper': 'Paper',
        'video': 'Video'
    };

    useEffect(() => {
        fetchWorks();
    }, []);

    const fetchWorks = async () => {
        try {
            // Fetch only approved works for public view
            const res = await fetch('/api/works?status=approved');
            if (res.ok) {
                const data = await res.json();
                setWorks(data.works || []);
            }
        } catch (error) {
            console.error('Failed to fetch works:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredWorks = filter === 'All'
        ? works
        : works.filter(work => work.type === filter);

    const getTypeEmoji = (type: string) => {
        const emojis: Record<string, string> = {
            article: '📰',
            poster: '🎨',
            paper: '📄',
            video: '🎥',
        };
        return emojis[type] || '📄';
    };

    return (
        <section id="works" className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Karya Terbaru</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">Hasil kreativitas anggota dalam berbagai media.</p>
                </div>

                {/* Filters */}
                <div className="flex justify-center flex-wrap gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === cat
                                ? 'bg-primary text-white shadow-lg transform -translate-y-1'
                                : 'bg-white text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {categoryLabels[cat] || cat}
                        </button>
                    ))}
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-gray-600">Memuat karya...</p>
                    </div>
                ) : filteredWorks.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-xl">
                        <p className="text-gray-500">Belum ada karya yang dipublikasi</p>
                    </div>
                ) : (
                    /* Grid */
                    <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence>
                            {filteredWorks.map((work) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    whileHover={{ y: -8 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    key={work._id}
                                    onClick={() => handleWorkClick(work)}
                                    className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/20 transition-all group cursor-pointer border border-gray-100"
                                >
                                    <div className="h-64 relative overflow-hidden bg-gray-100">
                                        <img
                                            src={work.thumbnail}
                                            alt={work.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />

                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
                                            <div className="bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-primary text-white p-2 rounded-xl">
                                                        {work.contentUrl?.startsWith('http') ? <ExternalLink size={20} /> : <Eye size={20} />}
                                                    </div>
                                                    <span className="font-black text-gray-900 text-xs uppercase tracking-widest">Lihat Karya</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                                            <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-sm">
                                                {getTypeEmoji(work.type)} {categoryLabels[work.type] || work.type}
                                            </div>
                                            {work.endDate && new Date(work.endDate).getTime() - new Date().getTime() > 0 && new Date(work.endDate).getTime() - new Date().getTime() < 3 * 24 * 60 * 60 * 1000 && (
                                                <div className="bg-orange-500 text-white px-3 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-orange-200 animate-pulse">
                                                    ⏰ Segera Berakhir
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="p-8">
                                        <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-primary transition-colors leading-tight italic">
                                            {work.title}
                                        </h3>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-black text-gray-400">
                                                    {work.authorName?.charAt(0)}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-black text-gray-900 uppercase tracking-tighter">{work.authorName}</span>
                                                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{new Date(work.createdAt).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</span>
                                                </div>
                                            </div>
                                            {work.contentUrl?.startsWith('http') && <ExternalLink size={14} className="text-gray-300" />}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
