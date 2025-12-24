"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { fadeInUp } from "@/utils/animations";
import { OFFICIAL_DIVISIONS } from "@/constants/divisions";

type WorkType = "article" | "poster" | "paper" | "video";

export default function UploadPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        type: "article" as WorkType,
        content: "",
        fileUrl: "",
        videoUrl: "",
        division: "",
    });
    const [thumbnail, setThumbnail] = useState<File | null>(null);
    const [preview, setPreview] = useState<string>("");

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                setError("Ukuran file maksimal 2MB");
                return;
            }
            if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
                setError("Hanya file JPG, JPEG, atau PNG yang diperbolehkan");
                return;
            }
            setThumbnail(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            setError("");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const data = new FormData();
        data.append("title", formData.title);
        data.append("type", formData.type);
        data.append("content", formData.content);
        data.append("fileUrl", formData.fileUrl);
        data.append("videoUrl", formData.videoUrl);
        data.append("division", formData.division);
        if (thumbnail) {
            data.append("thumbnail", thumbnail);
        }

        try {
            const res = await fetch("/api/works", {
                method: "POST",
                body: data, // Browser automatically sets content-type to multipart/form-data
            });

            const result = await res.json();

            if (!res.ok) {
                throw new Error(result.error || "Upload gagal");
            }

            setSuccess(true);
            setTimeout(() => {
                router.push("/dashboard/works");
            }, 2000);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <motion.div variants={fadeInUp} initial="hidden" animate="visible">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Karya Baru</h1>
                <p className="text-gray-600 mb-8">Bagikan karya jurnalistik Anda</p>
            </motion.div>

            {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                    ✓ Karya berhasil diupload! Menunggu persetujuan admin...
                </div>
            )}

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                    {error}
                </div>
            )}

            <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Judul Karya *
                        </label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Contoh: Dampak Teknologi pada Pendidikan"
                        />
                    </div>

                    {/* Type */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Jenis Karya *
                        </label>
                        <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value as WorkType })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                            <option value="article">📰 Artikel</option>
                            <option value="poster">🎨 Poster</option>
                            <option value="paper">📄 Paper/Essay</option>
                            <option value="video">🎥 Video</option>
                        </select>
                    </div>

                    {/* Thumbnail Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Thumbnail Gambar *
                        </label>
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                                <label className="relative flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-all overflow-hidden group">
                                    {preview ? (
                                        <div className="relative w-full h-full">
                                            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <p className="text-white text-xs font-bold">Ganti Gambar</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <div className="bg-primary/10 p-3 rounded-full mb-3 text-primary">
                                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                            </div>
                                            <p className="mb-2 text-sm text-gray-700 font-bold">Klik untuk upload thumbnail</p>
                                            <p className="text-xs text-gray-500">JPG, JPEG, atau PNG (Maks. 2MB)</p>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept="image/jpeg,image/png,image/jpg"
                                        onChange={handleFileChange}
                                        required={!preview}
                                    />
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Division */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Divisi *
                        </label>
                        <select
                            value={formData.division}
                            onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                            <option value="">Pilih Divisi</option>
                            {OFFICIAL_DIVISIONS.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>
                    </div>

                    {/* Dynamic Content Field */}
                    {formData.type === "article" && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Konten Artikel (Markdown) *
                            </label>
                            <textarea
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                required
                                rows={10}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-mono text-sm"
                                placeholder="# Judul Artikel&#10;&#10;Tulis konten artikel Anda di sini menggunakan Markdown..."
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Gunakan Markdown untuk formatting (# untuk heading, ** untuk bold, dll)
                            </p>
                        </div>
                    )}

                    {(formData.type === "poster" || formData.type === "paper") && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                File URL *
                            </label>
                            <input
                                type="url"
                                value={formData.fileUrl}
                                onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                placeholder="https://example.com/file.pdf"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Upload file ke Google Drive atau Dropbox, lalu paste link-nya di sini
                            </p>
                        </div>
                    )}

                    {formData.type === "video" && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                YouTube URL *
                            </label>
                            <input
                                type="url"
                                value={formData.videoUrl}
                                onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                placeholder="https://www.youtube.com/watch?v=..."
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Paste URL video YouTube Anda
                            </p>
                        </div>
                    )}

                    {/* Submit Button */}
                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-primary text-white py-3 rounded-lg font-bold hover:bg-secondary transition-colors disabled:opacity-50"
                        >
                            {loading ? "Mengupload..." : "Upload Karya"}
                        </button>
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Batal
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
