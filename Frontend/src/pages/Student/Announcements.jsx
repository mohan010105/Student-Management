import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Megaphone, BookOpen, GraduationCap, Calendar, AlertTriangle,
    Loader2, AlertCircle, Clock, User, Search, Filter
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const API = 'http://localhost:8000';

const CATEGORY_CONFIG = {
    general: { label: 'General', color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', icon: BookOpen },
    exam: { label: 'Examination', color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20', icon: GraduationCap },
    event: { label: 'Event', color: 'text-violet-500', bg: 'bg-violet-500/10', border: 'border-violet-500/20', icon: Calendar },
    urgent: { label: 'Urgent', color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: AlertTriangle },
};

export default function StudentAnnouncements() {
    const { theme } = useAuth();
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    useEffect(() => {
        setLoading(true);
        axios.get(`${API}/announcements`)
            .then(res => { setAnnouncements(res.data); setError(''); })
            .catch(() => setError('Failed to load announcements.'))
            .finally(() => setLoading(false));
    }, []);

    const filtered = announcements.filter(a => {
        const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.message.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCat = filterCategory === 'all' || a.category === filterCategory;
        return matchesSearch && matchesCat;
    });

    const formatDate = (iso) => {
        try {
            return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        } catch { return iso; }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-3">
                        <Megaphone className="text-blue-500 hidden sm:block" size={32} />
                        Announcements
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">
                        Stay updated with the latest notices from faculty and administration.
                    </p>
                </div>
                <div className={`px-5 py-3 rounded-2xl border flex items-center gap-3 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <Megaphone size={18} className="text-blue-500" />
                    <span className="text-sm font-black">{announcements.length} Total Updates</span>
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-center gap-3">
                    <AlertCircle size={18} />
                    <p className="font-bold text-sm uppercase tracking-widest">{error}</p>
                </div>
            )}

            {/* Filters */}
            <div className={`p-6 rounded-2xl border flex flex-col md:flex-row gap-4 items-center ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search announcements..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-transparent outline-none text-sm border-none focus:ring-0"
                    />
                </div>
                <div className="w-[1px] h-6 bg-slate-200 dark:bg-white/10 hidden md:block" />
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <Filter className="text-slate-500" size={16} />
                    <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="bg-transparent text-sm font-bold outline-none cursor-pointer border-none focus:ring-0"
                    >
                        <option value="all" className="dark:bg-slate-900">All Categories</option>
                        <option value="general" className="dark:bg-slate-900">General</option>
                        <option value="exam" className="dark:bg-slate-900">Examination</option>
                        <option value="event" className="dark:bg-slate-900">Event</option>
                        <option value="urgent" className="dark:bg-slate-900">Urgent</option>
                    </select>
                </div>
            </div>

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
                    {filtered.map((a) => {
                        const cat = CATEGORY_CONFIG[a.category] || CATEGORY_CONFIG.general;
                        const CatIcon = cat.icon;
                        return (
                            <div key={a.id} className={`p-8 rounded-[2rem] border transition-all hover:scale-[1.005] ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:border-blue-500/20' : 'bg-white border-slate-200 shadow-sm hover:border-blue-500/20'}`}>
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
                                        <div className="flex flex-wrap items-center gap-4 mt-5 pt-5 border-t border-slate-100 dark:border-white/5">
                                            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                                <User size={14} />
                                                <span>{a.posted_by}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                                <Clock size={14} />
                                                <span>{formatDate(a.created_at)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    {filtered.length === 0 && !error && (
                        <div className={`p-16 rounded-[2rem] border text-center ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
                            <Megaphone className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={48} />
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">No announcements found.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
