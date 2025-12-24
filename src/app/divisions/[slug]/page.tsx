"use client";

import { divisions, Member } from "@/data/divisions";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Props {
    params: {
        slug: string;
    }
}

export default function DivisionDetail({ params }: Props) {
    const division = divisions.find(d => d.slug === params.slug);
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const res = await fetch(`/api/divisions/${params.slug}/members`);
                if (res.ok) {
                    const data = await res.json();
                    setMembers(data.members || []);
                }
            } catch (error) {
                console.error("Failed to fetch division members:", error);
            } finally {
                setLoading(false);
            }
        };

        if (division) {
            fetchMembers();
        }
    }, [params.slug, division]);

    if (!division) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="pt-24 pb-12">
                <div className="container mx-auto px-6">
                    {/* Back Button */}
                    <Link href="/#divisions" className="inline-flex items-center text-gray-500 hover:text-primary transition-colors mb-8 group">
                        <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        Kembali ke Divisi
                    </Link>

                    {/* Header Section */}
                    <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
                        <div className="lg:w-1/2">
                            <span className="inline-block px-4 py-2 bg-primary/10 text-primary font-bold rounded-full mb-4 text-sm uppercase tracking-wider">
                                Divisi {division.name}
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
                                {division.name}
                            </h1>
                            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                                {division.longDescription}
                            </p>
                        </div>

                        {/* Animated Video Section */}
                        <div className="lg:w-1/2 w-full">
                            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl bg-gray-50 border border-gray-100 group">
                                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                                    <Image
                                        src={division.image}
                                        alt={`${division.name} illustration`}
                                        fill
                                        className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                                            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-primary border-b-[10px] border-b-transparent ml-1"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm">
                                    <p className="text-xs font-bold text-gray-500 uppercase mb-1">Animation</p>
                                    <p className="text-sm font-medium text-gray-900">Pengenalan {division.name}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Members Section */}
                    <div className="border-t border-gray-100 pt-16">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-3">Anggota Divisi</h2>
                            <p className="text-gray-500">Para talenta di balik layar Jurnalistik Media.</p>
                        </div>

                        {loading ? (
                            <div className="flex items-center justify-center py-20">
                                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                            </div>
                        ) : members.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                                {members.map((member) => (
                                    <div key={member.id} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 transition-all w-full max-w-sm flex items-center gap-4">
                                        <div className="relative w-20 h-20 flex-shrink-0">
                                            <Image
                                                src={member.image}
                                                alt={member.name}
                                                fill
                                                className="object-cover rounded-full border-2 border-gray-50 shadow-inner group-hover:scale-105 transition-transform"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">{member.name}</h3>
                                            <p className="text-primary text-sm font-medium">{member.role}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                                <p className="text-gray-400 italic">Belum ada anggota yang terdaftar di divisi ini.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
