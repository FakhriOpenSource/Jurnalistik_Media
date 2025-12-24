"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Upload, FileText, LogOut, Menu, X } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const { data: session, status } = useSession();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const user = session?.user;

    const handleLogout = async () => {
        await signOut({ callbackUrl: "/dashboard/login" });
    };

    const memberNav = [
        { href: "/dashboard/member", icon: Home, label: "Dashboard" },
        { href: "/dashboard/upload", icon: Upload, label: "Upload Karya" },
        { href: "/dashboard/works", icon: FileText, label: "Kelola Karya" },
    ];

    const adminNav = [
        { href: "/dashboard/admin", icon: Home, label: "Admin Panel" },
        { href: "/dashboard/works", icon: FileText, label: "Semua Karya" },
    ];

    const navItems = user?.role === "admin" ? adminNav : memberNav;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile Menu Button */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-lg shadow-lg"
            >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-40 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    } lg:translate-x-0`}
            >
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-primary">Journalism</h2>
                    <p className="text-sm text-gray-600 mt-1 truncate">{user?.name || user?.email || 'User'}</p>
                    <span className={`inline-block mt-2 px-3 py-1 text-xs font-bold rounded-full ${user?.role === "admin" ? "bg-red-100 text-red-600" : "bg-primary/10 text-primary"
                        }`}>
                        {user?.role === "admin" ? "ADMIN" : "MEMBER"}
                    </span>
                </div>

                <nav className="p-4">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${isActive
                                    ? "bg-primary text-white"
                                    : "text-gray-700 hover:bg-gray-100"
                                    }`}
                                onClick={() => setSidebarOpen(false)}
                            >
                                <Icon size={20} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-gray-600 hover:bg-gray-50 transition-colors mb-2"
                    >
                        <Home size={20} />
                        <span className="font-medium">Kembali ke Web</span>
                    </Link>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-red-600 hover:bg-red-50 transition-colors"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="lg:ml-64 min-h-screen">
                <div className="p-6 lg:p-8">
                    {children}
                </div>
            </main>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}
