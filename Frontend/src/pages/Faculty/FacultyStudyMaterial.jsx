import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
    BookOpen, Plus, X, Send, Trash2, FileText, Presentation,
    FileSpreadsheet, Video, Link2, Loader2, AlertCircle, User,
    Clock, HardDrive, Search, Filter
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const API = 'http://localhost:8000';

const FILE_TYPE_CONFIG = {
    PDF: { icon: FileText, color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
    PPT: { icon: Presentation, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
    DOC: { icon: FileSpreadsheet, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    VIDEO: { icon: Video, color: 'text-violet-500', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
    LINK: { icon: Link2, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
};

export default function FacultyStudyMaterial() {
    const { role, theme } = useAuth();
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [posting, setPosting] = useState(false);
    const [toast, setToast] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const [formData, setFormData] = useState({
        title: '', subject: '', description: '', department: 'All',
        file_type: 'PDF', file_url: '', content_preview: '',
    });

    const fetchMaterials = useCallback(() => {
        setLoading(true);
        axios.get(`${API}/study-materials`)
            .then(res => { setMaterials(res.data); setError(''); })
            .catch(() => setError('Failed to load study materials.'))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => { fetchMaterials(); }, [fetchMaterials]);

    const showToast = (type, message) => {
        setToast({ type, message });
        setTimeout(() => setToast(null), 3000);
    };

    const handlePost = async (e) => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.subject.trim()) {
            showToast('error', 'Title and Subject are required.');
            return;
        }
        setPosting(true);
        try {
            const res = await axios.post(`${API}/study-materials`, formData, {
                headers: { role: role || 'faculty' }
            });
            setMaterials(prev => [res.data, ...prev]);
            setFormData({ title: '', subject: '', description: '', department: 'All', file_type: 'PDF', file_url: '', content_preview: '' });
            setShowForm(false);
            showToast('success', '✅ Study material uploaded successfully!');
        } catch {
            showToast('error', 'Failed to upload material.');
        }
        setPosting(false);
    };

    const handleDelete = async (id) => {
        setDeletingId(id);
        try {
            await axios.delete(`${API}/study-materials/${id}`, {
                headers: { role: role || 'faculty' }
            });
            setMaterials(prev => prev.filter(m => m.id !== id));
            showToast('success', 'Material deleted.');
        } catch {
            showToast('error', 'Failed to delete material.');
        }
        setDeletingId(null);
    };

    const filtered = materials.filter(m =>
        m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const formatDate = (iso) => {
        try { return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
        catch { return iso; }
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {toast && (
                <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl border text-sm font-black uppercase tracking-widest animate-in slide-in-from-right-5 duration-300 ${toast.type === 'success' ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-rose-500 text-white border-rose-600'}`}>
                    {toast.message}
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-3">
                        <BookOpen className="text-blue-500 hidden sm:block" size={32} />
                        Study Materials
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">
                        Upload study materials, notes, and resources for students.
                    </p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg transition-all hover:scale-[1.02] active:scale-95 ${showForm ? 'bg-slate-600 hover:bg-slate-500 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20'}`}
                >
                    {showForm ? <X size={16} /> : <Plus size={16} />}
                    {showForm ? 'Cancel' : 'Upload Material'}
                </button>
            </div>

            {error && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-center gap-3">
                    <AlertCircle size={18} />
                    <p className="font-bold text-sm uppercase tracking-widest">{error}</p>
                </div>
            )}

            {/* Upload Form */}
            {showForm && (
                <form onSubmit={handlePost} className={`p-8 rounded-[2rem] border space-y-6 animate-in slide-in-from-top-4 duration-300 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center gap-3 mb-2">
                        <Send className="text-blue-500" size={20} />
                        <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Upload New Material</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Title *</label>
                            <input type="text" value={formData.title} onChange={(e) => setFormData(p => ({ ...p, title: e.target.value }))} placeholder="e.g. Data Structures Notes"
                                className={`w-full px-4 py-3 rounded-xl border text-sm font-bold outline-none ${theme === 'dark' ? 'bg-white/5 border-white/10 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-500'}`} />
                        </div>
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Subject *</label>
                            <input type="text" value={formData.subject} onChange={(e) => setFormData(p => ({ ...p, subject: e.target.value }))} placeholder="e.g. Computer Science"
                                className={`w-full px-4 py-3 rounded-xl border text-sm font-bold outline-none ${theme === 'dark' ? 'bg-white/5 border-white/10 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-500'}`} />
                        </div>
                    </div>

                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Description</label>
                        <textarea value={formData.description} onChange={(e) => setFormData(p => ({ ...p, description: e.target.value }))} placeholder="Brief description of the material..." rows={3}
                            className={`w-full px-4 py-3 rounded-xl border text-sm font-medium outline-none resize-none ${theme === 'dark' ? 'bg-white/5 border-white/10 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-500'}`} />
                    </div>

                    <div>
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Content Preview / Table of Contents</label>
                        <textarea value={formData.content_preview} onChange={(e) => setFormData(p => ({ ...p, content_preview: e.target.value }))} placeholder="Chapter 1: Introduction&#10;Chapter 2: Basics&#10;..." rows={4}
                            className={`w-full px-4 py-3 rounded-xl border text-sm font-medium outline-none resize-none font-mono ${theme === 'dark' ? 'bg-white/5 border-white/10 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-500'}`} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">File Type</label>
                            <select value={formData.file_type} onChange={(e) => setFormData(p => ({ ...p, file_type: e.target.value }))}
                                className={`w-full px-4 py-3 rounded-xl border text-sm font-bold outline-none cursor-pointer ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                                <option value="PDF">PDF</option>
                                <option value="PPT">PowerPoint</option>
                                <option value="DOC">Document</option>
                                <option value="VIDEO">Video</option>
                                <option value="LINK">External Link</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Department</label>
                            <select value={formData.department} onChange={(e) => setFormData(p => ({ ...p, department: e.target.value }))}
                                className={`w-full px-4 py-3 rounded-xl border text-sm font-bold outline-none cursor-pointer ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                                <option value="All">All Departments</option>
                                <option value="B.Tech Computer Science">B.Tech Computer Science</option>
                                <option value="B.Tech Electronics">B.Tech Electronics</option>
                                <option value="B.Tech Mechanical">B.Tech Mechanical</option>
                                <option value="B.Tech AI & ML">B.Tech AI & ML</option>
                                <option value="B.Sc Mathematics">B.Sc Mathematics</option>
                                <option value="B.Sc Physics">B.Sc Physics</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">File URL / Link</label>
                            <input type="text" value={formData.file_url} onChange={(e) => setFormData(p => ({ ...p, file_url: e.target.value }))} placeholder="https://..."
                                className={`w-full px-4 py-3 rounded-xl border text-sm font-bold outline-none ${theme === 'dark' ? 'bg-white/5 border-white/10 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-500'}`} />
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button type="submit" disabled={posting}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50">
                            {posting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                            {posting ? 'Uploading...' : 'Upload Material'}
                        </button>
                    </div>
                </form>
            )}

            {/* Search */}
            <div className={`p-6 rounded-2xl border flex items-center gap-4 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                <Search className="text-slate-400" size={18} />
                <input type="text" placeholder="Search materials by title or subject..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-sm border-none focus:ring-0" />
                <span className="text-xs font-black text-blue-500">{filtered.length} Materials</span>
            </div>

            {/* Loading */}
            {loading && (
                <div className="py-20 flex flex-col items-center justify-center">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-4" />
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Loading Materials...</span>
                </div>
            )}

            {/* Materials Grid */}
            {!loading && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filtered.map((m) => {
                        const ft = FILE_TYPE_CONFIG[m.file_type] || FILE_TYPE_CONFIG.PDF;
                        const FtIcon = ft.icon;
                        return (
                            <div key={m.id} className={`p-6 rounded-[2rem] border transition-all hover:scale-[1.005] group ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:border-blue-500/20' : 'bg-white border-slate-200 shadow-sm hover:border-blue-500/20'}`}>
                                <div className="flex items-start gap-5">
                                    <div className={`p-4 rounded-2xl ${ft.bg} shrink-0`}>
                                        <FtIcon size={24} className={ft.color} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${ft.bg} ${ft.color} border ${ft.border}`}>{m.file_type}</span>
                                            {m.department !== 'All' && (
                                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-100 dark:bg-white/5 text-slate-500">{m.department}</span>
                                            )}
                                            {m.file_size && <span className="text-[10px] font-bold text-slate-400">{m.file_size}</span>}
                                        </div>
                                        <h3 className="text-base font-black tracking-tight mb-1">{m.title}</h3>
                                        <p className="text-xs font-bold text-blue-500 mb-2">{m.subject}</p>
                                        {m.description && <p className="text-xs text-slate-500 leading-relaxed mb-3">{m.description}</p>}
                                        <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 mt-3 pt-3 border-t border-slate-100 dark:border-white/5">
                                            <div className="flex items-center gap-1.5"><User size={12} />{m.uploaded_by}</div>
                                            <div className="flex items-center gap-1.5"><Clock size={12} />{formatDate(m.created_at)}</div>
                                        </div>
                                    </div>
                                    <button onClick={() => handleDelete(m.id)} disabled={deletingId === m.id}
                                        className="p-2 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100 shrink-0 disabled:opacity-50">
                                        {deletingId === m.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                    {filtered.length === 0 && !error && (
                        <div className={`col-span-full p-16 rounded-[2rem] border text-center ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
                            <BookOpen className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={48} />
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">No materials found. Click "Upload Material" to add one.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
