"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/utils/animations";
import {
    Users, FileCheck, BarChart3, ShieldAlert, Trash2, CheckCircle, XCircle,
    LayoutDashboard, KeyRound, UserCog, Loader2, ClipboardList, Search,
    Filter, ChevronLeft, ChevronRight, Eye, Ban, CheckCircle2, AlertCircle, Edit3
} from "lucide-react";
import { signOut } from "next-auth/react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { OFFICIAL_DIVISIONS } from "@/constants/divisions";

type Tab = 'overview' | 'users' | 'works' | 'moderation' | 'logs' | 'settings';

export default function AdminDashboard() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<Tab>('overview');
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalWorks: 0,
        pendingWorks: 0,
    });
    const [users, setUsers] = useState([]);
    const [pendingWorks, setPendingWorks] = useState([]);
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    // Pagination states
    const [userPagination, setUserPagination] = useState({ page: 1, pages: 1 });
    const [workPagination, setWorkPagination] = useState({ page: 1, pages: 1 });
    const [logPagination, setLogPagination] = useState({ page: 1, pages: 1 });

    const [userFilter, setUserFilter] = useState({ role: '', division: '' });
    const [workFilter, setWorkFilter] = useState({ status: '' });

    // Change Password State
    const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
    const [passLoading, setPassLoading] = useState(false);

    // Lifecycle Management State
    const [approvalModal, setApprovalModal] = useState<{ isOpen: boolean, workId: string | null, title: string, contentUrl: string }>({ isOpen: false, workId: null, title: '', contentUrl: '' });
    const [lifecycleDates, setLifecycleDates] = useState({
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0]
    });

    useEffect(() => {
        loadTabData();
    }, [activeTab]);

    const loadTabData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'overview') {
                const [uRes, wRes] = await Promise.all([
                    fetch("/api/admin/users?limit=3"),
                    fetch("/api/admin/works?status=moderation&limit=3")
                ]);
                const uData = await uRes.json();
                const wData = await wRes.json();
                setUsers(uData.users || []);
                setPendingWorks(wData.works || []);
                setStats({
                    totalUsers: uData.pagination?.total || 0,
                    totalWorks: 0, // Placeholder
                    pendingWorks: wData.pagination?.total || 0
                });
            } else if (activeTab === 'users') {
                const query = new URLSearchParams({
                    page: userPagination.page.toString(),
                    ...(userFilter.role && { role: userFilter.role }),
                    ...(userFilter.division && { division: userFilter.division })
                });
                const res = await fetch(`/api/admin/users?${query}`);
                const data = await res.json();
                setUsers(data.users || []);
                setUserPagination(data.pagination || { page: 1, pages: 1 });
            } else if (activeTab === 'moderation') {
                const res = await fetch(`/api/admin/works?status=moderation&page=${workPagination.page}`);
                const data = await res.json();
                setPendingWorks(data.works || []);
                setWorkPagination(data.pagination || { page: 1, pages: 1 });
            } else if (activeTab === 'logs') {
                const res = await fetch(`/api/admin/logs?page=${logPagination.page}`);
                const data = await res.json();
                setLogs(data.logs || []);
                setLogPagination(data.pagination || { page: 1, pages: 1 });
            } else if (activeTab === 'works') {
                const query = new URLSearchParams({
                    page: workPagination.page.toString(),
                    ...(workFilter.status && { status: workFilter.status })
                });
                const res = await fetch(`/api/admin/works?${query}`);
                const data = await res.json();
                setPendingWorks(data.works || []); // Reusing pendingWorks state for directory
                setWorkPagination(data.pagination || { page: 1, pages: 1 });
            }
        } catch (error) {
            toast.error("Gagal memuat data");
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (endpoint: string, method: string, body: any = null) => {
        try {
            const res = await fetch(endpoint + (method === 'DELETE' ? `?id=${body.workId}` : ''), {
                method,
                headers: { "Content-Type": "application/json" },
                ...(method !== 'DELETE' && { body: JSON.stringify(body) }),
            });
            const data = await res.json();
            if (res.ok) {
                toast.success(data.message || "Berhasil");
                loadTabData();
            } else {
                toast.error(data.error || "Gagal");
            }
        } catch (error) {
            toast.error("Terjadi kesalahan sistem");
        }
    };

    const handleDeleteWork = async (workId: string, title: string) => {
        if (confirm(`Apakah Anda yakin ingin menghapus karya "${title}" secara permanen? Tindakan ini tidak dapat dibatalkan.`)) {
            await handleAction('/api/admin/works', 'DELETE', { workId });
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            toast.error("Konfirmasi password tidak cocok");
            return;
        }
        setPassLoading(true);
        try {
            const res = await fetch('/api/admin/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    currentPassword: passwords.current,
                    newPassword: passwords.new
                })
            });
            const data = await res.json();
            if (res.ok) {
                toast.success("Password diperbarui. Silakan login kembali.");
                setTimeout(() => signOut({ callbackUrl: '/dashboard/login' }), 2000);
            } else {
                toast.error(data.error);
            }
        } catch (error) {
            toast.error("Gagal ganti password");
        } finally {
            setPassLoading(false);
        }
    };

    const handleApproveWithDates = async () => {
        if (!approvalModal.workId) return;
        if (!approvalModal.contentUrl) {
            toast.error("URL Konten wajib diisi sebelum menyetujui kerya!");
            return;
        }

        await handleAction('/api/admin/works', 'PATCH', {
            workId: approvalModal.workId,
            status: 'approved',
            startDate: lifecycleDates.startDate,
            endDate: lifecycleDates.endDate,
            contentUrl: approvalModal.contentUrl
        });

        setApprovalModal({ isOpen: false, workId: null, title: '', contentUrl: '' });
    };

    const tabs = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'users', label: 'Users', icon: UserCog },
        { id: 'works', label: 'Karya', icon: ClipboardList },
        { id: 'moderation', label: 'Moderasi', icon: FileCheck },
        { id: 'logs', label: 'Activity Logs', icon: Search },
        { id: 'settings', label: 'Security', icon: ShieldAlert },
    ];

    return (
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mb-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-2xl">
                            <ShieldAlert className="text-primary" size={32} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Admin Central</h1>
                            <p className="text-gray-500 font-medium">Control panel for school journalism ecosystem</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Navigation Tabs */}
            <div className="flex overflow-x-auto gap-1 mb-8 bg-gray-100 p-1 rounded-2xl scrollbar-hide">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as Tab)}
                            className={`flex items-center gap-2 px-6 py-3 text-sm font-bold rounded-xl transition-all whitespace-nowrap ${isActive
                                ? "bg-white text-primary shadow-sm"
                                : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
                                }`}
                        >
                            <Icon size={18} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Content Area */}
            <div className="min-h-[500px]">
                <AnimatePresence mode="wait">
                    {loading ? (
                        <motion.div
                            key="loader"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-32"
                        >
                            <Loader2 className="animate-spin text-primary mb-4" size={48} />
                            <p className="text-gray-400 font-bold tracking-widest text-xs uppercase">Syncing with system...</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-6"
                        >
                            {activeTab === 'overview' && (
                                <div className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <StatCard label="Total Members" value={stats.totalUsers} icon={Users} color="indigo" />
                                        <StatCard label="Pending Moderation" value={stats.pendingWorks} icon={FileCheck} color="orange" />
                                        <StatCard label="Live Content" value="ACTIVE" icon={BarChart3} color="teal" />
                                    </div>
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        <PreviewSection
                                            title="Recently Submitted"
                                            items={pendingWorks}
                                            emptyMsg="All caught up!"
                                            onViewAll={() => setActiveTab('moderation')}
                                        />
                                        <PreviewSection
                                            title="Newest Members"
                                            items={users.map(u => ({ title: (u as any).username, type: (u as any).division || (u as any).role }))}
                                            emptyMsg="No members yet"
                                            onViewAll={() => setActiveTab('users')}
                                        />
                                    </div>
                                </div>
                            )}

                            {activeTab === 'users' && (
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center bg-gray-50/50 gap-4">
                                        <h2 className="font-black text-gray-900 uppercase tracking-tighter shrink-0">Directory: Users</h2>
                                        <div className="flex flex-wrap gap-2">
                                            <select
                                                value={userFilter.division}
                                                onChange={(e) => {
                                                    setUserFilter({ ...userFilter, division: e.target.value });
                                                    setUserPagination({ ...userPagination, page: 1 });
                                                }}
                                                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-primary transition-all cursor-pointer"
                                            >
                                                <option value="">All Divisions</option>
                                                {OFFICIAL_DIVISIONS.map(d => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                            <select
                                                value={userFilter.role}
                                                onChange={(e) => {
                                                    setUserFilter({ ...userFilter, role: e.target.value });
                                                    setUserPagination({ ...userPagination, page: 1 });
                                                }}
                                                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-primary transition-all cursor-pointer"
                                            >
                                                <option value="">All Roles</option>
                                                <option value="admin">Admin Only</option>
                                                <option value="member">Member Only</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-black tracking-[0.2em]">
                                                <tr>
                                                    <th className="px-8 py-5">User Identity</th>
                                                    <th className="px-8 py-5">Division</th>
                                                    <th className="px-8 py-5">Role & Status</th>
                                                    <th className="px-8 py-5 text-right">Administrative Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-50">
                                                {users.map((user: any) => (
                                                    <tr key={user._id} className="group hover:bg-gray-50/30 transition-all">
                                                        <td className="px-8 py-6">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-10 h-10 rounded-2xl bg-primary/5 flex items-center justify-center text-primary font-black">
                                                                    {user.username.charAt(0).toUpperCase()}
                                                                </div>
                                                                <div>
                                                                    <div className="font-black text-gray-900">{user.username}</div>
                                                                    <div className="text-xs text-gray-400 font-medium">{user.email}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            <span className="text-[10px] font-black text-gray-900 bg-gray-100 px-3 py-1.5 rounded-lg uppercase tracking-widest whitespace-nowrap">
                                                                {user.division || "—"}
                                                            </span>
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            <div className="flex flex-col gap-1">
                                                                <span className={`inline-flex w-fit px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${user.role === 'admin' ? 'bg-red-50 text-red-500 border-red-100' : 'bg-blue-50 text-blue-500 border-blue-100'
                                                                    }`}>
                                                                    {user.role}
                                                                </span>
                                                                <span className={`text-[9px] font-bold uppercase ${user.isActive ? 'text-green-500' : 'text-red-400'}`}>
                                                                    {user.isActive ? '● Account Active' : '○ Account Disabled'}
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            <div className="flex justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                                                                <ActionButton
                                                                    icon={user.isActive ? Ban : CheckCircle2}
                                                                    color={user.isActive ? "red" : "green"}
                                                                    onClick={() => handleAction('/api/admin/users', 'PATCH', { userId: user._id, action: 'toggleStatus', isActive: !user.isActive })}
                                                                />
                                                                <ActionButton
                                                                    icon={UserCog}
                                                                    color="indigo"
                                                                    onClick={() => handleAction('/api/admin/users', 'PATCH', { userId: user._id, action: 'updateRole', role: user.role === 'admin' ? 'member' : 'admin' })}
                                                                />
                                                                <ActionButton
                                                                    icon={KeyRound}
                                                                    color="orange"
                                                                    onClick={() => {
                                                                        const pw = prompt("Enter new password (min 6 chars):");
                                                                        if (pw && pw.length >= 6) handleAction('/api/admin/users', 'PATCH', { userId: user._id, action: 'resetPassword', newPassword: pw });
                                                                    }}
                                                                />
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <Pagination state={userPagination} onPageChange={(p: number) => setUserPagination({ ...userPagination, page: p })} />
                                </div>
                            )}

                            {activeTab === 'works' && (
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                                        <h2 className="font-black text-gray-900 uppercase tracking-tighter">Directory: Works</h2>
                                        <div className="flex gap-2">
                                            <select
                                                value={workFilter.status}
                                                onChange={(e) => {
                                                    setWorkFilter({ ...workFilter, status: e.target.value });
                                                    setWorkPagination({ ...workPagination, page: 1 });
                                                }}
                                                className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-primary transition-all cursor-pointer"
                                            >
                                                <option value="">All Status</option>
                                                <option value="approved">Approved</option>
                                                <option value="reviewed">Reviewed</option>
                                                <option value="pending">Pending</option>
                                                <option value="rejected">Rejected</option>
                                                <option value="expired">Expired</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead className="bg-gray-50/50 text-gray-400 text-[10px] uppercase font-black tracking-[0.2em]">
                                                <tr>
                                                    <th className="px-8 py-5">Work Details</th>
                                                    <th className="px-8 py-5">Status</th>
                                                    <th className="px-8 py-5">Dates/URL</th>
                                                    <th className="px-8 py-5 text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-50">
                                                {pendingWorks.map((work: any) => (
                                                    <tr key={work._id} className="group hover:bg-gray-50/30 transition-all">
                                                        <td className="px-8 py-6">
                                                            <div>
                                                                <div className="font-black text-gray-900 truncate max-w-xs">{work.title}</div>
                                                                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{work.type} • by {work.author?.username || 'Member'}</div>
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${work.status === 'approved' ? 'bg-green-50 text-green-500' :
                                                                work.status === 'reviewed' ? 'bg-blue-50 text-blue-600' :
                                                                    work.status === 'rejected' ? 'bg-red-50 text-red-500' : 'bg-orange-50 text-orange-500'
                                                                }`}>
                                                                {work.status}
                                                            </span>
                                                            {work.adminEdited && (
                                                                <span className="ml-2 px-2 py-0.5 bg-indigo-50 text-indigo-500 text-[8px] font-black uppercase tracking-widest rounded-md border border-indigo-100">Edited</span>
                                                            )}
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            {work.contentUrl && (
                                                                <div className="text-[10px] text-blue-500 font-bold truncate max-w-[150px]">{work.contentUrl}</div>
                                                            )}
                                                            <div className="text-[9px] text-gray-400 mt-1">
                                                                {work.startDate ? new Date(work.startDate).toLocaleDateString() : 'No start'} - {work.endDate ? new Date(work.endDate).toLocaleDateString() : 'No end'}
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            <div className="flex justify-end gap-2">
                                                                <ActionButton
                                                                    icon={Eye}
                                                                    color="indigo"
                                                                    onClick={() => work.contentUrl && window.open(work.contentUrl, '_blank')}
                                                                />
                                                                <ActionButton
                                                                    icon={Edit3}
                                                                    color="orange"
                                                                    onClick={() => router.push(`/dashboard/admin/works/${work._id}/review`)}
                                                                />
                                                                <ActionButton
                                                                    icon={Trash2}
                                                                    color="red"
                                                                    onClick={() => handleDeleteWork(work._id, work.title)}
                                                                />
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <Pagination state={workPagination} onPageChange={(p: number) => setWorkPagination({ ...workPagination, page: p })} />
                                </div>
                            )}

                            {activeTab === 'moderation' && (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {pendingWorks.map((work: any) => {
                                            const isExpired = work.endDate && new Date(work.endDate) < new Date();
                                            return (
                                                <div key={work._id} className="bg-white rounded-[32px] p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all flex flex-col justify-between">
                                                    <div>
                                                        <div className="flex justify-between items-start mb-4">
                                                            <div className="flex flex-wrap gap-2">
                                                                <span className="bg-gray-100 text-gray-500 text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{work.type}</span>
                                                                {work.status === 'reviewed' && <span className="bg-blue-500 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-blue-100 italic">Reviewed</span>}
                                                                {work.adminEdited && <span className="bg-indigo-50 text-indigo-500 text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-indigo-100">Edited</span>}
                                                                {isExpired && <span className="bg-black text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Expired</span>}
                                                            </div>
                                                            <span className="text-gray-300 text-[10px] font-bold tracking-tighter">#{work._id.slice(-6)}</span>
                                                        </div>
                                                        <h3 className="text-xl font-black text-gray-900 leading-tight mb-2">{work.title}</h3>
                                                        <p className="text-xs text-gray-400 font-bold mb-6">Oleh: <span className="text-gray-900 font-black">{work.author?.username}</span></p>
                                                    </div>
                                                    <div className="space-y-2 mt-4">
                                                        <button
                                                            onClick={() => router.push(`/dashboard/admin/works/${work._id}/review`)}
                                                            className="w-full py-3 px-4 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.1em] hover:bg-black transition-all shadow-xl shadow-gray-200 flex items-center justify-center gap-2"
                                                        >
                                                            <Edit3 size={14} /> Review & Fix Content
                                                        </button>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            <button
                                                                onClick={() => setApprovalModal({
                                                                    isOpen: true,
                                                                    workId: work._id,
                                                                    title: work.title,
                                                                    contentUrl: work.contentUrl || ''
                                                                })}
                                                                className="py-3 px-4 bg-green-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-green-600 transition-all shadow-lg shadow-green-100"
                                                            >
                                                                Quick Approve
                                                            </button>
                                                            <button
                                                                onClick={() => {
                                                                    const note = prompt("Reason for rejection:");
                                                                    if (note) handleAction('/api/admin/works', 'PATCH', { workId: work._id, status: 'rejected', adminNote: note });
                                                                }}
                                                                className="py-3 px-4 bg-red-400 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-500 transition-all shadow-lg shadow-red-100"
                                                            >
                                                                Reject
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                        {pendingWorks.length === 0 && (
                                            <div className="col-span-full py-20 text-center bg-gray-50 rounded-[40px] border-4 border-dashed border-gray-100">
                                                <CheckCircle size={64} className="mx-auto mb-4 text-green-200" />
                                                <h3 className="text-2xl font-black text-gray-900">Queue is empty</h3>
                                                <p className="text-gray-400 font-medium">No pending works to review right now.</p>
                                            </div>
                                        )}
                                    </div>
                                    <Pagination state={workPagination} onPageChange={(p: number) => setWorkPagination({ ...workPagination, page: p })} />
                                </div>
                            )}

                            {activeTab === 'logs' && (
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="p-8 border-b border-gray-50 bg-gray-50/50">
                                        <h2 className="font-black text-gray-900 uppercase tracking-tighter flex items-center gap-3">
                                            <ClipboardList size={20} className="text-primary" />
                                            System Audit Logs
                                        </h2>
                                    </div>
                                    <div className="p-8 space-y-4">
                                        {logs.map((log: any) => (
                                            <div key={log._id} className="flex gap-6 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50/50 transition-all">
                                                <div className="text-xs font-black text-gray-300 w-32 shrink-0">
                                                    {new Date(log.createdAt).toLocaleString('id-ID', { hour12: false })}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-1">
                                                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${log.action.includes('APPROVE') ? 'bg-green-100 text-green-600' :
                                                            log.action.includes('REJECT') ? 'bg-red-100 text-red-600' : 'bg-gray-200 text-gray-600'
                                                            }`}>
                                                            {log.action}
                                                        </span>
                                                        <span className="text-xs font-black text-gray-900">oleh {log.adminId?.username}</span>
                                                    </div>
                                                    <p className="text-sm text-gray-500 font-medium">{log.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <Pagination state={logPagination} onPageChange={(p: number) => setLogPagination({ ...logPagination, page: p })} />
                                </div>
                            )}

                            {activeTab === 'settings' && (
                                <div className="max-w-2xl mx-auto py-12">
                                    <div className="bg-white rounded-[48px] p-12 border border-gray-100 shadow-2xl shadow-gray-200">
                                        <div className="text-center mb-10">
                                            <div className="w-20 h-20 bg-primary/10 text-primary rounded-[32px] flex items-center justify-center mx-auto mb-6">
                                                <KeyRound size={40} />
                                            </div>
                                            <h2 className="text-3xl font-black text-gray-900 italic tracking-tighter">Security Vault</h2>
                                            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-2">Personal authentication management</p>
                                        </div>
                                        <form onSubmit={handleChangePassword} className="space-y-6">
                                            <InputField
                                                label="Current Password"
                                                value={passwords.current}
                                                onChange={(v: string) => setPasswords({ ...passwords, current: v })}
                                            />
                                            <div className="grid grid-cols-2 gap-4">
                                                <InputField
                                                    label="New Password"
                                                    value={passwords.new}
                                                    onChange={(v: string) => setPasswords({ ...passwords, new: v })}
                                                />
                                                <InputField
                                                    label="Confirm New"
                                                    value={passwords.confirm}
                                                    onChange={(v: string) => setPasswords({ ...passwords, confirm: v })}
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={passLoading}
                                                className="w-full bg-gray-900 text-white py-6 rounded-[24px] font-black uppercase tracking-[0.2em] text-xs hover:bg-gray-800 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                                            >
                                                {passLoading ? <Loader2 className="animate-spin" size={20} /> : "Authorize Change"}
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Approval Lifecycle Modal */}
            <AnimatePresence>
                {approvalModal.isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-white rounded-[40px] p-8 md:p-12 w-full max-w-lg shadow-2xl border border-white/20"
                        >
                            <div className="text-center mb-8">
                                <div className="w-16 h-16 bg-green-50 text-green-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                    <FileCheck size={32} />
                                </div>
                                <h2 className="text-2xl font-black text-gray-900 leading-tight">Schedule Publication</h2>
                                <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-2">{approvalModal.title}</p>
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Visible From (Start Date)</label>
                                        <input
                                            type="date"
                                            value={lifecycleDates.startDate}
                                            onChange={(e) => setLifecycleDates({ ...lifecycleDates, startDate: e.target.value })}
                                            className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-green-100 rounded-2xl outline-none font-bold text-gray-900 transition-all text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Display Until (End Date)</label>
                                        <input
                                            type="date"
                                            value={lifecycleDates.endDate}
                                            onChange={(e) => setLifecycleDates({ ...lifecycleDates, endDate: e.target.value })}
                                            className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-green-100 rounded-2xl outline-none font-bold text-gray-900 transition-all text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-2">Destination Content URL</label>
                                        <input
                                            type="text"
                                            value={approvalModal.contentUrl}
                                            onChange={(e) => setApprovalModal({ ...approvalModal, contentUrl: e.target.value })}
                                            className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-green-100 rounded-2xl outline-none font-bold text-gray-900 transition-all text-sm"
                                            placeholder="/works/... or https://..."
                                        />
                                        {approvalModal.contentUrl && (
                                            <p className="mt-2 ml-2 text-[9px] font-bold text-blue-500 uppercase tracking-widest">
                                                Preview: <a href={approvalModal.contentUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">{approvalModal.contentUrl}</a>
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setApprovalModal({ isOpen: false, workId: null, title: '', contentUrl: '' })}
                                        className="flex-1 py-4 bg-gray-100 text-gray-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all font-inter"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleApproveWithDates}
                                        className="flex-[2] py-4 bg-green-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-600 transition-all shadow-lg shadow-green-200 font-inter"
                                    >
                                        Approve & Start Lifecycle
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );

}

// Helper Components
function StatCard({ label, value, icon: Icon, color }: any) {
    const colors: any = {
        indigo: "bg-indigo-50 text-indigo-500 shadow-indigo-100",
        orange: "bg-orange-50 text-orange-500 shadow-orange-100",
        teal: "bg-teal-50 text-teal-500 shadow-teal-100"
    };
    return (
        <div className="bg-white p-8 rounded-[36px] border border-gray-50 flex items-center gap-6 group hover:border-primary/20 transition-all">
            <div className={`${colors[color]} p-5 rounded-3xl transition-transform group-hover:scale-110`}>
                <Icon size={32} />
            </div>
            <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{label}</p>
                <p className="text-4xl font-black text-gray-900 tracking-tighter italic">{value}</p>
            </div>
        </div>
    );
}

function PreviewSection({ title, items, emptyMsg, onViewAll }: any) {
    return (
        <div className="bg-white rounded-[40px] p-8 border border-gray-50 shadow-sm overflow-hidden h-fit">
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-lg font-black text-gray-900 uppercase tracking-tighter">{title}</h3>
                <button onClick={onViewAll} className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest">Review All →</button>
            </div>
            <div className="space-y-3">
                {items.length === 0 ? <p className="text-center py-12 text-gray-300 font-bold italic">{emptyMsg}</p> :
                    items.slice(0, 3).map((item: any, i: number) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl hover:bg-gray-50 transition-all">
                            <span className="font-black text-gray-800 text-sm truncate max-w-[200px]">{item.title}</span>
                            <span className="text-[9px] font-black uppercase text-gray-400 bg-white px-3 py-1 rounded-full">{item.type}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

function Pagination({ state, onPageChange }: any) {
    if (state.pages <= 1) return null;
    return (
        <div className="p-6 bg-gray-50/50 border-t border-gray-50 flex justify-center items-center gap-4">
            <button
                disabled={state.page <= 1}
                onClick={() => onPageChange(state.page - 1)}
                className="p-2 bg-white rounded-xl border border-gray-100 disabled:opacity-30 hover:shadow-sm"
            >
                <ChevronLeft size={20} />
            </button>
            <span className="text-xs font-black text-gray-500">Page {state.page} / {state.pages}</span>
            <button
                disabled={state.page >= state.pages}
                onClick={() => onPageChange(state.page + 1)}
                className="p-2 bg-white rounded-xl border border-gray-100 disabled:opacity-30 hover:shadow-sm"
            >
                <ChevronRight size={20} />
            </button>
        </div>
    );
}

function ActionButton({ icon: Icon, color, onClick }: any) {
    const colors: any = {
        red: "text-red-400 hover:bg-red-50 hover:text-red-500",
        green: "text-green-500 hover:bg-green-50",
        indigo: "text-indigo-400 hover:bg-indigo-50 hover:text-indigo-500",
        orange: "text-orange-400 hover:bg-orange-50 hover:text-orange-500"
    };
    return (
        <button onClick={onClick} className={`p-2.5 rounded-xl transition-all ${colors[color]}`}>
            <Icon size={18} />
        </button>
    );
}

function InputField({ label, value, onChange }: any) {
    return (
        <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-2">{label}</label>
            <input
                type="password"
                required
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-6 py-5 bg-gray-50 border-4 border-transparent focus:border-primary/10 rounded-3xl outline-none transition-all text-gray-900 font-black text-sm"
                placeholder="••••••••"
            />
        </div>
    );
}
