import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    BookOpen, Download, FileText, Presentation, FileSpreadsheet,
    Video, Link2, Loader2, AlertCircle, User, Clock, HardDrive,
    Search, Filter, Eye, ExternalLink
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const API = 'http://localhost:8000';

const FILE_TYPE_CONFIG = {
    PDF: { icon: FileText, color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20', dlColor: 'bg-rose-500 hover:bg-rose-400 shadow-rose-500/20' },
    PPT: { icon: Presentation, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20', dlColor: 'bg-amber-500 hover:bg-amber-400 shadow-amber-500/20' },
    DOC: { icon: FileSpreadsheet, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', dlColor: 'bg-blue-500 hover:bg-blue-400 shadow-blue-500/20' },
    VIDEO: { icon: Video, color: 'text-violet-500', bg: 'bg-violet-500/10', border: 'border-violet-500/20', dlColor: 'bg-violet-500 hover:bg-violet-400 shadow-violet-500/20' },
    LINK: { icon: Link2, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', dlColor: 'bg-emerald-500 hover:bg-emerald-400 shadow-emerald-500/20' },
};

export default function StudentStudyMaterial() {
    const { theme } = useAuth();
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [expandedId, setExpandedId] = useState(null);

    useEffect(() => {
        setLoading(true);
        axios.get(`${API}/study-materials`)
            .then(res => { setMaterials(res.data); setError(''); })
            .catch(() => setError('Failed to load study materials.'))
            .finally(() => setLoading(false));
    }, []);

    const filtered = materials.filter(m => {
        const matchesSearch = m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            m.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (m.description || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'all' || m.file_type === filterType;
        return matchesSearch && matchesType;
    });

    const formatDate = (iso) => {
        try { return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
        catch { return iso; }
    };

    const handleDownload = (material) => {
        // Create a text file with the content preview as downloadable content
        const content = `${material.title}\n${'='.repeat(material.title.length)}\n\nSubject: ${material.subject}\nDepartment: ${material.department}\nUploaded by: ${material.uploaded_by}\nFile Type: ${material.file_type}\n\n--- Content ---\n\n${material.content_preview || material.description || 'No preview available.'}\n\n--- End of Document ---\n`;

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${material.title.replace(/[^a-zA-Z0-9 ]/g, '').replace(/\s+/g, '_')}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-3">
                        <BookOpen className="text-blue-500 hidden sm:block" size={32} />
                        Study <span className="text-blue-500">Materials</span>
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">
                        Access notes, slides, lab manuals, and resources uploaded by faculty.
                    </p>
                </div>
                <div className={`px-5 py-3 rounded-2xl border flex items-center gap-3 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <HardDrive size={18} className="text-blue-500" />
                    <span className="text-sm font-black">{materials.length} Resources Available</span>
                </div>
            </div>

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
                    <input type="text" placeholder="Search by title, subject, or description..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-transparent outline-none text-sm border-none focus:ring-0" />
                </div>
                <div className="w-[1px] h-6 bg-slate-200 dark:bg-white/10 hidden md:block" />
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <Filter className="text-slate-500" size={16} />
                    <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
                        className="bg-transparent text-sm font-bold outline-none cursor-pointer border-none focus:ring-0">
                        <option value="all" className="dark:bg-slate-900">All Types</option>
                        <option value="PDF" className="dark:bg-slate-900">PDF</option>
                        <option value="PPT" className="dark:bg-slate-900">PowerPoint</option>
                        <option value="DOC" className="dark:bg-slate-900">Document</option>
                        <option value="VIDEO" className="dark:bg-slate-900">Video</option>
                        <option value="LINK" className="dark:bg-slate-900">Link</option>
                    </select>
                </div>
            </div>

            {/* Loading */}
            {loading && (
                <div className="py-20 flex flex-col items-center justify-center">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-4" />
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Loading Materials...</span>
                </div>
            )}

            {/* Materials */}
            {!loading && (
                <div className="space-y-6">
                    {filtered.map((m) => {
                        const ft = FILE_TYPE_CONFIG[m.file_type] || FILE_TYPE_CONFIG.PDF;
                        const FtIcon = ft.icon;
                        const isExpanded = expandedId === m.id;

                        return (
                            <div key={m.id} className={`rounded-[2rem] border overflow-hidden transition-all ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:border-blue-500/20' : 'bg-white border-slate-200 shadow-sm hover:border-blue-500/20'}`}>
                                <div className="p-6 md:p-8">
                                    <div className="flex flex-col md:flex-row md:items-start gap-5">
                                        <div className={`p-5 rounded-2xl ${ft.bg} shrink-0 self-start`}>
                                            <FtIcon size={28} className={ft.color} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${ft.bg} ${ft.color} border ${ft.border}`}>{m.file_type}</span>
                                                {m.department !== 'All' && (
                                                    <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-100 dark:bg-white/5 text-slate-500 border border-slate-200 dark:border-white/10">{m.department}</span>
                                                )}
                                                {m.file_size && (
                                                    <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                                                        <HardDrive size={10} />{m.file_size}
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="text-lg font-black tracking-tight mb-1 uppercase">{m.title}</h3>
                                            <p className="text-xs font-bold text-blue-500 mb-2">{m.subject}</p>
                                            {m.description && <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{m.description}</p>}

                                            <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-white/5">
                                                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                                    <User size={14} /><span>{m.uploaded_by}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                                    <Clock size={14} /><span>{formatDate(m.created_at)}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex flex-row md:flex-col gap-3 shrink-0 self-start">
                                            <button
                                                onClick={() => handleDownload(m)}
                                                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white shadow-lg transition-all hover:scale-105 active:scale-95 ${ft.dlColor}`}
                                            >
                                                <Download size={14} />
                                                Download
                                            </button>
                                            {m.content_preview && (
                                                <button
                                                    onClick={() => setExpandedId(isExpanded ? null : m.id)}
                                                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all hover:scale-105 ${isExpanded ? 'bg-blue-500 text-white border-blue-500' : 'text-slate-500 border-slate-200 dark:border-white/10 hover:border-blue-500/30 hover:text-blue-500'}`}
                                                >
                                                    <Eye size={14} />
                                                    {isExpanded ? 'Hide' : 'Preview'}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Expanded Content Preview */}
                                {isExpanded && m.content_preview && (
                                    <div className={`px-8 py-6 border-t ${theme === 'dark' ? 'bg-white/[0.02] border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">📋 Table of Contents / Preview</p>
                                        <pre className="text-sm text-slate-600 dark:text-slate-300 font-mono leading-relaxed whitespace-pre-wrap">{m.content_preview}</pre>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                    {filtered.length === 0 && !error && (
                        <div className={`p-16 rounded-[2rem] border text-center ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
                            <BookOpen className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={48} />
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">No study materials available yet.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
