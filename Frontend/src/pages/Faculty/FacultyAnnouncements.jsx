import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
    Megaphone, BookOpen, GraduationCap, Calendar, AlertTriangle,
    Loader2, AlertCircle, Clock, User, Send, Trash2, Plus, X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const API = 'http://localhost:8000';

const CATEGORY_CONFIG = {
    general: { label: 'General', color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: BookOpen },
    exam: { label: 'Examination', color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20', icon: GraduationCap },
    event: { label: 'Event', color: 'text-violet-500', bg: 'bg-violet-500/10', border: 'border-violet-500/20', icon: Calendar },
    urgent: { label: 'Urgent', color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: AlertTriangle },
};

export default function FacultyAnnouncements() {
    const { user, role, theme } = useAuth();
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [posting, setPosting] = useState(false);
    const [toast, setToast] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        message: '',
        category: 'general',
        department: 'All',
    });

    const fetchAnnouncements = useCallback(() => {
        setLoading(true);
        axios.get(`${API}/announcements`)
            .then(res => { setAnnouncements(res.data); setError(''); })
            .catch(() => setError('Failed to load announcements.'))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => { fetchAnnouncements(); }, [fetchAnnouncements]);

    const showToast = (type, message) => {
        setToast({ type, message });
        setTimeout(() => setToast(null), 3000);
    };

    const handlePost = async (e) => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.message.trim()) {
            showToast('error', 'Title and message are required.');
            return;
        }
        setPosting(true);
        try {
            const res = await axios.post(`${API}/announcements`, formData, {
                headers: { role: role || 'faculty' }
            });
            // Update local state
            setAnnouncements(prev => [res.data, ...prev]);
            setFormData({ title: '', message: '', category: 'general', department: 'All' });
            setShowForm(false);
            showToast('success', '✅ Announcement published successfully!');
        } catch (err) {
            showToast('error', 'Failed to post announcement.');
        }
        setPosting(false);
    };

    const handleDelete = async (id) => {
        setDeletingId(id);
        try {
            await axios.delete(`${API}/announcements/${id}`, {
                headers: { role: role || 'faculty' }
            });
            setAnnouncements(prev => prev.filter(a => a.id !== id));
            showToast('success', 'Announcement deleted.');
        } catch {
            showToast('error', 'Failed to delete announcement.');
        }
        setDeletingId(null);
    };

    const formatDate = (iso) => {
        try {
            return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        } catch { return iso; }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Toast */}
            {toast && (
                <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl border text-sm font-black uppercase tracking-widest animate-in slide-in-from-right-5 duration-300 ${toast.type === 'success'
                        ? 'bg-emerald-500 text-white border-emerald-600'
                        : 'bg-rose-500 text-white border-rose-600'
                    }`}>
                    {toast.message}
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-3">
                        <Megaphone className="text-blue-500 hidden sm:block" size={32} />
                        Announcements
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">
                        Post updates for students — all announcements are broadcast instantly.
                    </p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg transition-all hover:scale-[1.02] active:scale-95 ${showForm
                            ? 'bg-slate-600 hover:bg-slate-500 text-white shadow-slate-500/20'
                            : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20'
                        }`}
                >
                    {showForm ? <X size={16} /> : <Plus size={16} />}
                    {showForm ? 'Cancel' : 'New Announcement'}
                </button>
            </div>

            {/* Error */}
            {error && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-center gap-3">
                    <AlertCircle size={18} />
                    <p className="font-bold text-sm uppercase tracking-widest">{error}</p>
                </div>
            )}

            {/* Post Form */}
            {showForm && (
                <form onSubmit={handlePost} className={`p-8 rounded-[2rem] border space-y-6 animate-in slide-in-from-top-4 duration-300 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center gap-3 mb-2">
                        <Send className="text-blue-500" size={20} />
                        <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Compose Announcement</h3>
                    </div>

                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Title</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                            placeholder="Enter announcement title..."
                            className={`w-full px-4 py-3 rounded-xl border text-sm font-bold outline-none transition-colors ${theme === 'dark' ? 'bg-white/5 border-white/10 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-500'}`}
                        />
                    </div>

                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Message</label>
                        <textarea
                            value={formData.message}
                            onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                            placeholder="Write your announcement here..."
                            rows={4}
                            className={`w-full px-4 py-3 rounded-xl border text-sm font-medium outline-none resize-none transition-colors ${theme === 'dark' ? 'bg-white/5 border-white/10 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-500'}`}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                                className={`w-full px-4 py-3 rounded-xl border text-sm font-bold outline-none cursor-pointer ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}
                            >
                                <option value="general">General</option>
                                <option value="exam">Examination</option>
                                <option value="event">Event</option>
                                <option value="urgent">Urgent</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Department</label>
                            <select
                                value={formData.department}
                                onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                                className={`w-full px-4 py-3 rounded-xl border text-sm font-bold outline-none cursor-pointer ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}
                            >
                                <option value="All">All Departments</option>
                                <option value="B.Tech Computer Science">B.Tech Computer Science</option>
                                <option value="B.Tech Electronics">B.Tech Electronics</option>
                                <option value="B.Tech Mechanical">B.Tech Mechanical</option>
                                <option value="B.Tech IT">B.Tech IT</option>
                                <option value="B.Tech AI & ML">B.Tech AI & ML</option>
                                <option value="B.Sc Mathematics">B.Sc Mathematics</option>
                                <option value="B.Sc Physics">B.Sc Physics</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={posting}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                        >
                            {posting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                            {posting ? 'Publishing...' : 'Publish Announcement'}
                        </button>
                    </div>
                </form>
            )}

            {/* Loading */}
            {loading && (
                <div className="py-20 flex flex-col items-center justify-center">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-4" />
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Loading Announcements...</span>
                </div>
            )}

            {/* Announcements List */}
            {!loading && (
                <div className="space-y-6">
                    {announcements.map((a) => {
                        const cat = CATEGORY_CONFIG[a.category] || CATEGORY_CONFIG.general;
                        const CatIcon = cat.icon;
                        const isDeleting = deletingId === a.id;

                        return (
                            <div key={a.id} className={`p-8 rounded-[2rem] border transition-all hover:scale-[1.003] group ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:border-blue-500/20' : 'bg-white border-slate-200 shadow-sm hover:border-blue-500/20'}`}>
                                <div className="flex flex-col md:flex-row md:items-start gap-6">
                                    <div className={`p-4 rounded-2xl ${cat.bg} shrink-0`}>
                                        <CatIcon size={24} className={cat.color} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-3 mb-3">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${cat.bg} ${cat.color} border ${cat.border}`}>
                                                {cat.label}
                                            </span>
                                            {a.department !== 'All' && (
                                                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-100 dark:bg-white/5 text-slate-500 border border-slate-200 dark:border-white/10">
                                                    {a.department}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-black tracking-tight mb-3 uppercase">{a.title}</h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{a.message}</p>
                                        <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-5 border-t border-slate-100 dark:border-white/5">
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                                    <User size={14} />
                                                    <span>{a.posted_by}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                                    <Clock size={14} />
                                                    <span>{formatDate(a.created_at)}</span>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleDelete(a.id)}
                                                disabled={isDeleting}
                                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100 disabled:opacity-50"
                                            >
                                                {isDeleting ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    {announcements.length === 0 && !error && (
                        <div className={`p-16 rounded-[2rem] border text-center ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
                            <Megaphone className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={48} />
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">No announcements yet. Click "New Announcement" to post one.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
