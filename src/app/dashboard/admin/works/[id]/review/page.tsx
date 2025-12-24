"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
    ChevronLeft, Loader2, Save, CheckCircle, XCircle,
    Eye, Edit3, Image as ImageIcon, Link as LinkIcon,
    Calendar, FileText, Layout
} from "lucide-react";
import toast from "react-hot-toast";
import ReactMarkdown from 'react-markdown';

export default function WorkReviewPage() {
    const params = useParams();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [work, setWork] = useState<any>(null);
    const [formData, setFormData] = useState<any>({});
    const [activePreview, setActivePreview] = useState<'visual' | 'markdown'>('visual');

    useEffect(() => {
        fetchWork();
    }, [params.id]);

    const fetchWork = async () => {
        try {
            const res = await fetch(`/api/admin/works/${params.id}`);
            const data = await res.json();
            if (res.ok) {
                setWork(data.work);
                setFormData({
                    title: data.work.title,
                    type: data.work.type,
                    thumbnail: data.work.thumbnail,
                    content: data.work.content || '',
                    fileUrl: data.work.fileUrl || '',
                    videoUrl: data.work.videoUrl || '',
                    contentUrl: data.work.contentUrl || '',
                    startDate: data.work.startDate ? new Date(data.work.startDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                    endDate: data.work.endDate ? new Date(data.work.endDate).toISOString().split('T')[0] : new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
                    adminNote: data.work.adminNote || ''
                });
            } else {
                toast.error(data.error);
                router.push('/dashboard/admin?tab=works');
            }
        } catch (error) {
            toast.error("Gagal memuat data");
        } finally {
            setLoading(false);
        }
    };

    const validate = (status?: string) => {
        if (status === 'approved') {
            if (!formData.title || !formData.thumbnail || !formData.contentUrl) {
                toast.error("Judul, Thumbnail, dan URL Konten wajib diisi!");
                return false;
            }
        }
        if (status === 'rejected' && (!formData.adminNote)) {
            toast.error("Alasan penolakan wajib diisi!");
            return false;
        }
        return true;
    };

    const handleAction = async (status?: string) => {
        if (!validate(status)) return;

        if (status === 'approved' && !confirm("Apakah Anda yakin ingin menyetujui dan mempublikasi karya ini?")) return;
        if (status === 'rejected' && !confirm("Apakah Anda yakin ingin menolak karya ini?")) return;

        setSaving(true);
        try {
            const res = await fetch(`/api/admin/works/${params.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    ...(status && { status })
                })
            });
            const data = await res.json();
            if (res.ok) {
                toast.success(data.message);
                if (status === 'approved' || status === 'rejected' || status === 'reviewed') {
                    router.push('/dashboard/admin?tab=works');
                } else {
                    fetchWork();
                }
            } else {
                toast.error(data.error);
            }
        } catch (error) {
            toast.error("Terjadi kesalahan sistem");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader2 className="animate-spin text-primary mx-auto mb-4" size={48} />
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Loading Work Data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Sticky Header */}
            <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => router.back()}
                            className="p-2 hover:bg-gray-100 rounded-xl transition-all"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <div>
                            <h1 className="text-xl font-black text-gray-900 leading-tight">Review & Edit</h1>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                                {work.type} • Submitted by {work.author?.username}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handleAction('reviewed')}
                            disabled={saving}
                            className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-100 transition-all flex items-center gap-2"
                        >
                            {saving ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />}
                            Save as Reviewed
                        </button>
                        <button
                            onClick={() => handleAction('approved')}
                            disabled={saving}
                            className="px-4 py-2 bg-green-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-green-600 transition-all flex items-center gap-2 shadow-lg shadow-green-100"
                        >
                            {saving ? <Loader2 className="animate-spin" size={14} /> : <CheckCircle size={14} />}
                            Approve & Publish
                        </button>
                        <button
                            onClick={() => {
                                const reason = prompt("Reason for rejection:");
                                if (reason) {
                                    setFormData({ ...formData, adminNote: reason });
                                    handleAction('rejected');
                                }
                            }}
                            disabled={saving}
                            className="px-4 py-2 bg-red-50 text-red-500 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-100 transition-all flex items-center gap-2"
                        >
                            <XCircle size={14} />
                            Reject
                        </button>
                    </div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-7xl mx-auto px-6 pt-8 grid lg:grid-cols-2 gap-8"
            >
                {/* Left: Editor Form */}
                <div className="space-y-6">
                    <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <Edit3 className="text-primary" size={20} />
                            <h2 className="font-black text-gray-900 uppercase tracking-tighter">Editorial Controls</h2>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Work Title</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className={`w-full px-5 py-4 bg-gray-50 border-2 rounded-2xl outline-none font-bold text-gray-900 transition-all ${!formData.title ? 'border-red-200' : 'border-transparent focus:border-primary/20'}`}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Type</label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-primary/20 rounded-2xl outline-none font-bold text-gray-900 transition-all cursor-pointer"
                                    >
                                        <option value="article">Article</option>
                                        <option value="poster">Poster</option>
                                        <option value="paper">Paper</option>
                                        <option value="video">Video</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Status</label>
                                    <div className="px-5 py-4 bg-gray-100 rounded-2xl font-black text-xs uppercase tracking-widest text-gray-500">
                                        Current: {work.status}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Thumbnail URL</label>
                                <div className="relative">
                                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                    <input
                                        type="text"
                                        value={formData.thumbnail}
                                        onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                                        className={`w-full pl-12 pr-5 py-4 bg-gray-50 border-2 rounded-2xl outline-none font-bold text-gray-900 transition-all ${!formData.thumbnail ? 'border-red-200' : 'border-transparent focus:border-primary/20'}`}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Content URL / Destination</label>
                                <div className="relative">
                                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                    <input
                                        type="text"
                                        value={formData.contentUrl}
                                        onChange={(e) => setFormData({ ...formData, contentUrl: e.target.value })}
                                        className={`w-full pl-12 pr-5 py-4 bg-gray-50 border-2 rounded-2xl outline-none font-bold text-gray-900 transition-all ${!formData.contentUrl ? 'border-red-200' : 'border-transparent focus:border-primary/20'}`}
                                        placeholder="/works/... or external https://"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Start Display</label>
                                    <input
                                        type="date"
                                        value={formData.startDate}
                                        onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                        className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-primary/20 rounded-2xl outline-none font-bold text-gray-900 transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">End Display</label>
                                    <input
                                        type="date"
                                        value={formData.endDate}
                                        onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                        className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-primary/20 rounded-2xl outline-none font-bold text-gray-900 transition-all"
                                    />
                                </div>
                            </div>

                            {formData.type === 'article' && (
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Article Body (Markdown)</label>
                                    <textarea
                                        value={formData.content}
                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                        rows={12}
                                        className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-primary/20 rounded-2xl outline-none font-bold text-gray-900 transition-all font-mono text-sm scrollbar-thin"
                                    />
                                </div>
                            )}

                            {(formData.type === 'video' || formData.type === 'poster' || formData.type === 'paper') && (
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">
                                        {formData.type === 'video' ? 'Video URL' : 'File URL'}
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.type === 'video' ? formData.videoUrl : formData.fileUrl}
                                        onChange={(e) => setFormData({
                                            ...formData,
                                            ...(formData.type === 'video' ? { videoUrl: e.target.value } : { fileUrl: e.target.value })
                                        })}
                                        className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent focus:border-primary/20 rounded-2xl outline-none font-bold text-gray-900 transition-all"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Admin Note / Feedback</label>
                                <textarea
                                    value={formData.adminNote}
                                    onChange={(e) => setFormData({ ...formData, adminNote: e.target.value })}
                                    rows={3}
                                    className="w-full px-5 py-4 bg-orange-50/50 border-2 border-transparent focus:border-orange-200 rounded-2xl outline-none font-bold text-gray-900 transition-all"
                                    placeholder="Add notes for yourself or for the author if rejected..."
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Preview Panel */}
                <div className="space-y-6 lg:sticky lg:top-24 h-fit">
                    <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-120px)]">
                        <div className="px-8 py-5 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                            <div className="flex items-center gap-3">
                                <Eye className="text-primary" size={20} />
                                <h2 className="font-black text-gray-900 uppercase tracking-tighter">Live Preview</h2>
                            </div>
                            <div className="flex bg-white p-1 rounded-xl border border-gray-100">
                                <button
                                    onClick={() => setActivePreview('visual')}
                                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${activePreview === 'visual' ? 'bg-primary text-white shadow-md' : 'text-gray-400'}`}
                                >
                                    Visual
                                </button>
                                <button
                                    onClick={() => setActivePreview('markdown')}
                                    className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${activePreview === 'markdown' ? 'bg-primary text-white shadow-md' : 'text-gray-400'}`}
                                >
                                    Markdown
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
                            {activePreview === 'visual' ? (
                                <div className="space-y-8">
                                    {/* Thumbnail Preview */}
                                    <div className="space-y-3">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Thumbnail Preview</p>
                                        <div className="aspect-video rounded-[24px] overflow-hidden bg-gray-100 border border-gray-100">
                                            {formData.thumbnail ? (
                                                <img src={formData.thumbnail} className="w-full h-full object-cover" alt="Preview" />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center text-gray-300 gap-2">
                                                    <ImageIcon size={48} strokeWidth={1} />
                                                    <span className="text-[10px] font-black uppercase">No Image URL</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Content Preview */}
                                    <div className="space-y-6">
                                        <h1 className="text-3xl font-black text-gray-900 italic leading-tight">{formData.title || 'Untitled Work'}</h1>

                                        {formData.type === 'article' ? (
                                            <article className="prose prose-sm prose-slate max-w-none">
                                                <ReactMarkdown>{formData.content}</ReactMarkdown>
                                            </article>
                                        ) : formData.type === 'video' ? (
                                            <div className="aspect-video bg-gray-900 rounded-[24px] flex items-center justify-center text-white/20 text-xs font-black uppercase tracking-[0.2em] border-4 border-gray-100 text-center px-6">
                                                YouTube / Video Player Preview Not Available in Editor
                                            </div>
                                        ) : (
                                            <div className="p-8 bg-gray-50 rounded-[24px] border border-gray-100 flex flex-col items-center justify-center text-center gap-4">
                                                <FileText size={48} className="text-gray-300" />
                                                <div>
                                                    <p className="font-black text-gray-900 uppercase tracking-widest text-xs">File Resource</p>
                                                    <p className="text-[10px] text-gray-400 mt-1 font-bold truncate max-w-[200px]">{formData.fileUrl || 'No file link provided'}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Metadata Preview */}
                                    <div className="p-6 bg-gray-50 rounded-[28px] border border-gray-100 grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                                <Calendar size={18} className="text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Start Date</p>
                                                <p className="text-xs font-black text-gray-900 italic">{formData.startDate}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                                                <Layout size={18} className="text-orange-400" />
                                            </div>
                                            <div>
                                                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Type</p>
                                                <p className="text-xs font-black text-gray-900 italic">{formData.type}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-gray-900 rounded-[24px] p-6 text-green-400 font-mono text-xs whitespace-pre-wrap overflow-x-auto">
                                    {JSON.stringify({
                                        title: formData.title,
                                        type: formData.type,
                                        thumbnail: formData.thumbnail,
                                        content: formData.content?.substring(0, 500) + '...',
                                        status: work.status
                                    }, null, 2)}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Author Context */}
                    <div className="bg-primary/5 rounded-[32px] p-6 border border-primary/10 flex items-center gap-5">
                        <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center text-2xl font-black text-primary border-4 border-white">
                            {work.author?.username?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div>
                            <p className="text-[9px] font-black text-primary uppercase tracking-widest mb-1 italic">Submission Metadata</p>
                            <h4 className="font-black text-gray-900 text-lg">{work.author?.username}</h4>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Division: {work.author?.division || 'Member'}</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
