"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Mail, Phone, Lock, FileText, Loader2, Eye, EyeOff } from "lucide-react";
import { OFFICIAL_DIVISIONS } from "@/constants/divisions";

export default function JoinPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password: "",
        phone: "",
        reason: "",
        division: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const validate = () => {
        if (!formData.email || !formData.email.includes("@")) return "Email tidak valid";

        // Personal Email Validation
        const forbiddenDomains = [".sch.id", ".ac.id", ".edu", ".gov", ".org"];
        const isForbidden = forbiddenDomains.some(domain => formData.email.toLowerCase().endsWith(domain));

        if (isForbidden) {
            return "Gunakan email pribadi (contoh: gmail.com). Email sekolah/institusi tidak diperbolehkan.";
        }

        if (!formData.username || formData.username.length < 3) return "Username minimal 3 karakter";
        if (formData.username.length > 20) return "Username maksimal 20 karakter";
        if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) return "Username hanya boleh huruf, angka, dan underscore";

        if (formData.password.length < 6) return "Password minimal 6 karakter";
        if (formData.phone.length < 10) return "Nomor telepon tidak valid";
        if (!formData.division) return "Pilih divisi Anda";
        if (formData.reason.length < 10) return "Alasan harus lebih detail";
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const validationError = validate();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            // Check if response is JSON
            const contentType = res.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                throw new Error("Respon server tidak valid (bukan JSON)");
            }

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Gagal mendaftar");
            }

            // Success
            router.push("/join/success");
        } catch (err: any) {
            setError(err.message || "Terjadi kesalahan koneksi");
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen pt-24 pb-12 bg-gray-50 flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-lg border border-gray-100"
            >
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Daftar Anggota</h1>
                    <p className="text-gray-500">Bergabunglah dengan JURNALISTIK MEDIA</p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm flex items-center"
                    >
                        ⚠️ {error}
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Email Pribadi</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                placeholder="dika32@gmail.com"
                                required
                            />
                        </div>
                    </div>

                    {/* Username */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Username</label>
                        <div className="relative">
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                className="w-full pl-4 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                placeholder="johndoe123"
                                required
                                minLength={3}
                                maxLength={20}
                                pattern="[a-zA-Z0-9_]+"
                                title="Username hanya boleh huruf, angka, dan underscore"
                            />
                        </div>
                        <p className="text-xs text-gray-500">3-20 karakter, hanya huruf, angka, dan underscore</p>
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                placeholder="*******"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Nomor WhatsApp</label>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                placeholder="0812..."
                                required
                            />
                        </div>
                    </div>

                    {/* Division Selection (Radio Cards) */}
                    <div className="space-y-3">
                        <label className="text-sm font-bold text-gray-700 block ml-1">Pilih Divisi</label>
                        <div className="grid grid-cols-2 gap-3">
                            {OFFICIAL_DIVISIONS.map((div) => (
                                <label
                                    key={div}
                                    className={`relative cursor-pointer group`}
                                >
                                    <input
                                        type="radio"
                                        name="division"
                                        value={div}
                                        onChange={(e) => setFormData(prev => ({ ...prev, division: e.target.value }))}
                                        className="sr-only peer"
                                        required
                                    />
                                    <div className="p-4 rounded-2xl border-2 border-gray-100 bg-white transition-all peer-checked:border-primary peer-checked:bg-primary/5 hover:border-gray-200">
                                        <div className="text-xs font-black uppercase text-gray-400 peer-checked:text-primary mb-1">Divisi</div>
                                        <div className="text-sm font-bold text-gray-900">{div}</div>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Reason */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Alasan Bergabung</label>
                        <div className="relative">
                            <FileText className="absolute left-4 top-4 text-gray-400" size={20} />
                            <textarea
                                name="reason"
                                value={formData.reason}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all min-h-[100px]"
                                placeholder="Saya ingin belajar..."
                                required
                            />
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={loading || !!validate()}
                        className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:bg-green-700 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                    >
                        {loading ? <Loader2 className="animate-spin mr-2" /> : "Daftar Sekarang"}
                    </motion.button>
                </form>

                <p className="text-center mt-6 text-sm text-gray-500">
                    Sudah punya akun? <a href="#" className="text-primary font-bold hover:underline">Masuk</a>
                </p>
            </motion.div>
        </main>
    );
}
