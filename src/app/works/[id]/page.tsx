"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Calendar, User, Tag, Clock, Share2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import toast from 'react-hot-toast';

interface Work {
    _id: string;
    title: string;
    type: string;
    content: string;
    thumbnail: string;
    authorName: string;
    createdAt: string;
    division?: string;
}

export default function WorkDetailPage({ params }: { params: { id: string } }) {
    const [work, setWork] = useState<Work | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchWork();
    }, [params.id]);

    const fetchWork = async () => {
        try {
            const res = await fetch(`/api/works/${params.id}`);
            if (res.ok) {
                const data = await res.json();
                setWork(data.work);
            } else {
                toast.error("Gagal memuat karya");
                router.push('/#works');
            }
        } catch (error) {
            console.error("Error fetching work:", error);
            toast.error("Kesalahan jaringan");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!work) return null;

    return (
        <div className="min-h-screen bg-white">
            {/* Simple Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-primary z-[100] origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5 }}
            />

            {/* Navigation Header */}
            <nav className="sticky top-0 z-[90] bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
                <div className="container mx-auto flex items-center justify-between">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors font-black text-xs uppercase tracking-widest"
                    >
                        <ChevronLeft size={18} /> Kembali
                    </button>
                    <div className="flex gap-4">
                        <button
                            onClick={() => {
                                navigator.clipboard.writeText(window.location.href);
                                toast.success("Link disalin!");
                            }}
                            className="p-2 text-gray-400 hover:text-primary transition-colors"
                        >
                            <Share2 size={20} />
                        </button>
                    </div>
                </div>
            </nav>

            <article className="container mx-auto max-w-4xl px-6 py-12 md:py-20">
                {/* Meta Information */}
                <header className="mb-12">
                    <div className="flex flex-wrap gap-3 mb-6">
                        <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                            {work.type}
                        </span>
                        {work.division && (
                            <span className="bg-gray-100 text-gray-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                {work.division}
                            </span>
                        )}
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tighter italic mb-8">
                        {work.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-6 text-gray-400 border-y border-gray-100 py-6">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-xs font-black text-gray-900">
                                {work.authorName?.charAt(0)}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-900 uppercase tracking-tighter">Penulis</span>
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{work.authorName}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Calendar size={18} />
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-900 uppercase tracking-tighter">Diterbitkan</span>
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                                    {new Date(work.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Clock size={18} />
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-900 uppercase tracking-tighter">Bacaan</span>
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">~5 Menit</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Hero Thumbnail */}
                <div className="relative aspect-video rounded-[40px] overflow-hidden mb-16 shadow-2xl">
                    <img
                        src={work.thumbnail}
                        alt={work.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content */}
                <div className="prose prose-lg prose-primary max-w-none">
                    <ReactMarkdown className="markdown-content">
                        {work.content}
                    </ReactMarkdown>
                </div>

                {/* Footer */}
                <footer className="mt-20 pt-12 border-t border-gray-100 text-center">
                    <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-4">Bagikan ke Teman</p>
                    <div className="flex justify-center gap-4">
                        {/* Social share icons would go here */}
                    </div>
                </footer>
            </article>

            {/* Global Style for Markdown */}
            <style jsx global>{`
                .markdown-content h1 { font-weight: 900; margin-bottom: 1.5rem; letter-spacing: -0.05em; font-style: italic; }
                .markdown-content h2 { font-weight: 900; margin-top: 2.5rem; margin-bottom: 1rem; color: #111; letter-spacing: -0.02em; }
                .markdown-content p { color: #444; line-height: 1.8; margin-bottom: 1.5rem; font-size: 1.125rem; }
                .markdown-content blockquote { border-left: 4px solid #000; padding-left: 1.5rem; font-style: italic; color: #222; }
                .markdown-content img { border-radius: 24px; margin: 2rem 0; }
            `}</style>
        </div>
    );
}
