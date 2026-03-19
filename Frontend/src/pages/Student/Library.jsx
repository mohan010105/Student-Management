import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    BookOpen, Clock, AlertTriangle, Download, Eye, X,
    Loader2, AlertCircle, IndianRupee, CheckCircle2,
    Library as LibraryIcon, Smartphone, History, Search,
    BookMarked, Timer, ArrowUpRight, XCircle, Undo2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const API = 'http://localhost:8000';

export default function Library() {
    const { theme } = useAuth();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('borrowed');
    const [expandedDigital, setExpandedDigital] = useState(null);
    const [toast, setToast] = useState(null);
    const [returningId, setReturningId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchLibrary = () => {
        setLoading(true);
        axios.get(`${API}/library`)
            .then(res => { setData(res.data); setError(''); })
            .catch(() => setError('Failed to load library data.'))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchLibrary(); }, []);

    const showToast = (type, msg) => {
        setToast({ type, message: msg });
        setTimeout(() => setToast(null), 4000);
    };

    const handleReturn = async (bookId) => {
        setReturningId(bookId);
        try {
            const res = await axios.put(`${API}/library/return/${bookId}`);
            showToast('success', res.data.message);
            fetchLibrary();
        } catch {
            showToast('error', 'Failed to return book.');
        }
        setReturningId(null);
    };

    const handleDigitalDownload = (book) => {
        const content = `${book.title}\nby ${book.author}\n${'='.repeat(40)}\n\nCategory: ${book.category}\nFormat: ${book.format}\nPages: ${book.pages}\nPurchased: ${book.purchased_date}\n\n--- Table of Contents ---\n\n${book.content_preview || 'No preview available.'}\n\n--- End of Preview ---\n`;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${book.title.replace(/[^a-zA-Z0-9 ]/g, '').replace(/\s+/g, '_')}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-32">
                <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-4" />
                <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Loading Library...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-center gap-3">
                <AlertCircle size={18} />
                <p className="font-bold text-sm uppercase tracking-widest">{error}</p>
            </div>
        );
    }

    const { borrowed, digital, history, summary } = data;

    const filteredBorrowed = borrowed.filter(b => b.title.toLowerCase().includes(searchTerm.toLowerCase()) || b.author.toLowerCase().includes(searchTerm.toLowerCase()));
    const filteredDigital = digital.filter(d => d.title.toLowerCase().includes(searchTerm.toLowerCase()) || d.author.toLowerCase().includes(searchTerm.toLowerCase()));
    const filteredHistory = history.filter(h => h.title.toLowerCase().includes(searchTerm.toLowerCase()));

    const tabs = [
        { id: 'borrowed', label: 'Currently Borrowed', icon: BookMarked, count: borrowed.length },
        { id: 'digital', label: 'Digital Library', icon: Smartphone, count: digital.length },
        { id: 'history', label: 'Return History', icon: History, count: history.length },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Toast */}
            {toast && (
                <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl border text-sm font-black uppercase tracking-widest animate-in slide-in-from-right-5 duration-300 ${toast.type === 'success' ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-rose-500 text-white border-rose-600'}`}>
                    {toast.message}
                </div>
            )}

            {/* Header */}
            <div className="space-y-1">
                <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-3">
                    <BookOpen className="text-blue-500 hidden sm:block" size={32} />
                    Library <span className="text-blue-500">Portal</span>
                </h1>
                <p className="text-slate-500 text-sm font-medium">
                    Manage borrowed books, access digital copies, track dues and fines.
                </p>
            </div>

            {/* Stats Dashboard */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className={`p-5 rounded-2xl border text-center ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <BookMarked className="mx-auto mb-2 text-blue-500" size={22} />
                    <p className="text-2xl font-black text-blue-500">{summary.total_borrowed}</p>
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mt-1">Borrowed</p>
                </div>
                <div className={`p-5 rounded-2xl border text-center ${theme === 'dark' ? 'bg-slate-900 border-rose-500/10' : 'bg-rose-50 border-rose-100 shadow-sm'}`}>
                    <AlertTriangle className="mx-auto mb-2 text-rose-500" size={22} />
                    <p className="text-2xl font-black text-rose-500">{summary.overdue_count}</p>
                    <p className="text-[9px] font-black uppercase tracking-widest text-rose-600 mt-1">Overdue</p>
                </div>
                <div className={`p-5 rounded-2xl border text-center ${theme === 'dark' ? 'bg-slate-900 border-violet-500/10' : 'bg-violet-50 border-violet-100 shadow-sm'}`}>
                    <Smartphone className="mx-auto mb-2 text-violet-500" size={22} />
                    <p className="text-2xl font-black text-violet-500">{summary.digital_count}</p>
                    <p className="text-[9px] font-black uppercase tracking-widest text-violet-600 mt-1">Digital Books</p>
                </div>
                <div className={`p-5 rounded-2xl border text-center ${theme === 'dark' ? 'bg-slate-900 border-amber-500/10' : 'bg-amber-50 border-amber-100 shadow-sm'}`}>
                    <IndianRupee className="mx-auto mb-2 text-amber-500" size={22} />
                    <p className="text-2xl font-black text-amber-500">{formatCurrency(summary.current_fine)}</p>
                    <p className="text-[9px] font-black uppercase tracking-widest text-amber-600 mt-1">Current Fine</p>
                </div>
                <div className={`p-5 rounded-2xl border text-center ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <History className="mx-auto mb-2 text-slate-500" size={22} />
                    <p className="text-2xl font-black">{formatCurrency(summary.history_fine)}</p>
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mt-1">Past Fines</p>
                </div>
                <div className={`p-5 rounded-2xl border text-center ${summary.total_fine > 0 ? (theme === 'dark' ? 'bg-rose-500/10 border-rose-500/20' : 'bg-rose-50 border-rose-200') : (theme === 'dark' ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-emerald-50 border-emerald-100')}`}>
                    {summary.total_fine > 0 ? <XCircle className="mx-auto mb-2 text-rose-500" size={22} /> : <CheckCircle2 className="mx-auto mb-2 text-emerald-500" size={22} />}
                    <p className={`text-2xl font-black ${summary.total_fine > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>{formatCurrency(summary.total_fine)}</p>
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mt-1">Total Dues</p>
                </div>
            </div>

            {/* Overdue Warning */}
            {summary.overdue_count > 0 && (
                <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center gap-4 ${theme === 'dark' ? 'bg-rose-500/5 border-rose-500/20' : 'bg-rose-50 border-rose-200'}`}>
                    <div className="p-3 bg-rose-500 text-white rounded-xl shadow-lg shadow-rose-500/20 shrink-0">
                        <AlertTriangle size={24} />
                    </div>
                    <div>
                        <h3 className="text-sm font-black text-rose-600 uppercase tracking-tight">
                            {summary.overdue_count} Book{summary.overdue_count > 1 ? 's' : ''} Overdue — Fine Accumulating!
                        </h3>
                        <p className="text-xs text-rose-500/70 font-medium mt-1">
                            Current fine: <strong>{formatCurrency(summary.current_fine)}</strong> (₹10/day per book). Return immediately to stop additional charges.
                        </p>
                    </div>
                </div>
            )}

            {/* Search + Tabs */}
            <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input type="text" placeholder="Search books..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-transparent outline-none text-sm border-none focus:ring-0" />
                    </div>
                    <div className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/5 w-full md:w-auto">
                        {tabs.map(tab => (
                            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                                <tab.icon size={14} />
                                <span className="hidden sm:inline">{tab.label}</span>
                                <span className={`px-1.5 py-0.5 rounded text-[9px] ${activeTab === tab.id ? 'bg-white/20' : 'bg-slate-200 dark:bg-white/10'}`}>{tab.count}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'borrowed' && (
                <div className="space-y-6">
                    {filteredBorrowed.length === 0 ? (
                        <div className={`p-16 rounded-[2rem] border text-center ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
                            <BookOpen className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={48} />
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">No borrowed books.</p>
                        </div>
                    ) : filteredBorrowed.map(book => {
                        const isOverdue = book.status === 'overdue';
                        return (
                            <div key={book.id} className={`rounded-[2rem] border overflow-hidden transition-all ${isOverdue
                                ? (theme === 'dark' ? 'bg-rose-500/5 border-rose-500/20' : 'bg-white border-rose-200 shadow-sm')
                                : (theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm')
                                }`}>
                                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                                    {/* Book Cover */}
                                    <div className="w-24 h-32 md:w-28 md:h-36 rounded-2xl bg-slate-100 dark:bg-white/5 overflow-hidden shrink-0 shadow-lg self-start">
                                        <img src={book.cover} alt={book.title} className="w-full h-full object-cover"
                                            onError={(e) => { e.target.style.display = 'none'; }} />
                                    </div>

                                    {/* Book Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${isOverdue ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'}`}>
                                                {isOverdue ? `⚠ Overdue ${book.overdue_days} days` : `✓ ${book.days_remaining} days left`}
                                            </span>
                                            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-500 border border-blue-500/20">
                                                {book.category}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-black tracking-tight uppercase">{book.title}</h3>
                                        <p className="text-xs font-bold text-slate-500 mb-3">{book.author} · ISBN: {book.isbn}</p>

                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Borrowed</p>
                                                <p className="text-sm font-bold">{book.borrowed_date}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Due Date</p>
                                                <p className={`text-sm font-black ${isOverdue ? 'text-rose-500' : ''}`}>{book.due_date}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Book Cost</p>
                                                <p className="text-sm font-bold">{formatCurrency(book.cost)}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Fine</p>
                                                <p className={`text-sm font-black ${book.fine > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                                                    {book.fine > 0 ? formatCurrency(book.fine) : '₹0'}
                                                </p>
                                            </div>
                                        </div>

                                        {isOverdue && (
                                            <div className={`mt-4 p-3 rounded-xl text-xs font-medium ${theme === 'dark' ? 'bg-rose-500/10 text-rose-400' : 'bg-rose-50 text-rose-600'}`}>
                                                ⚠ Fine accumulating at <strong>₹{book.fine_per_day}/day</strong>. Current fine: <strong>{formatCurrency(book.fine)}</strong>. Return immediately!
                                            </div>
                                        )}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex md:flex-col gap-3 shrink-0 self-start">
                                        <button onClick={() => handleReturn(book.id)} disabled={returningId === book.id}
                                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 transition-all hover:scale-105 active:scale-95 disabled:opacity-50">
                                            {returningId === book.id ? <Loader2 size={14} className="animate-spin" /> : <Undo2 size={14} />}
                                            Return Book
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {activeTab === 'digital' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredDigital.length === 0 ? (
                        <div className={`col-span-full p-16 rounded-[2rem] border text-center ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
                            <Smartphone className="mx-auto text-slate-300 dark:text-slate-600 mb-4" size={48} />
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">No digital books found.</p>
                        </div>
                    ) : filteredDigital.map(book => (
                        <div key={book.id} className={`rounded-[2rem] border overflow-hidden transition-all hover:scale-[1.005] ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:border-violet-500/20' : 'bg-white border-slate-200 shadow-sm hover:border-violet-500/20'}`}>
                            <div className="p-6 flex gap-5">
                                <div className="w-20 h-28 rounded-xl bg-slate-100 dark:bg-white/5 overflow-hidden shrink-0 shadow-md">
                                    <img src={book.cover} alt={book.title} className="w-full h-full object-cover"
                                        onError={(e) => { e.target.style.display = 'none'; }} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 mb-2">
                                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-violet-500/10 text-violet-500 border border-violet-500/20">{book.format}</span>
                                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-100 dark:bg-white/5 text-slate-500">{book.category}</span>
                                        <span className="text-[10px] font-bold text-slate-400">{book.pages} pages</span>
                                    </div>
                                    <h3 className="text-base font-black tracking-tight mb-1">{book.title}</h3>
                                    <p className="text-xs font-bold text-slate-500">{book.author}</p>
                                    <p className="text-[10px] text-slate-400 mt-1">Purchased: {book.purchased_date}</p>
                                </div>
                            </div>
                            <div className={`p-4 border-t flex gap-3 justify-end ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
                                {book.content_preview && (
                                    <button onClick={() => setExpandedDigital(expandedDigital === book.id ? null : book.id)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${expandedDigital === book.id ? 'bg-violet-500 text-white border-violet-500' : 'text-slate-500 border-slate-200 dark:border-white/10 hover:text-violet-500 hover:border-violet-500/30'}`}>
                                        {expandedDigital === book.id ? <X size={12} /> : <Eye size={12} />}
                                        {expandedDigital === book.id ? 'Close' : 'Preview'}
                                    </button>
                                )}
                                <button onClick={() => handleDigitalDownload(book)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/20 transition-all hover:scale-105 active:scale-95">
                                    <Download size={12} /> Read / Download
                                </button>
                            </div>
                            {expandedDigital === book.id && book.content_preview && (
                                <div className={`px-6 py-5 border-t ${theme === 'dark' ? 'bg-white/[0.02] border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">📋 Table of Contents</p>
                                    <pre className="text-xs text-slate-600 dark:text-slate-300 font-mono leading-relaxed whitespace-pre-wrap">{book.content_preview}</pre>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'history' && (
                <div className={`rounded-2xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className={`border-b ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Book Title</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Author</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Borrowed</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Returned</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Fine</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-inherit">
                                {filteredHistory.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-16 text-center text-sm text-slate-500 font-bold">No return history found.</td>
                                    </tr>
                                ) : filteredHistory.map((h, i) => (
                                    <tr key={i} className={`hover:bg-blue-500/5 transition-colors ${i % 2 === 1 ? (theme === 'dark' ? 'bg-white/[0.02]' : 'bg-slate-50/50') : ''}`}>
                                        <td className="px-6 py-4 text-sm font-bold">{h.title}</td>
                                        <td className="px-6 py-4 text-xs text-slate-500 font-medium">{h.author}</td>
                                        <td className="px-6 py-4 text-xs text-slate-500 text-center">{h.borrowed}</td>
                                        <td className="px-6 py-4 text-xs text-slate-500 text-center">{h.returned}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`text-sm font-black ${h.fine > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                                                {h.fine > 0 ? formatCurrency(h.fine) : '₹0'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${h.status === 'returned'
                                                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                                                : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                                                }`}>
                                                {h.status === 'returned' ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                                                {h.status === 'returned' ? 'On Time' : 'Late Return'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Total Fine Footer */}
                    <div className={`px-6 py-4 border-t flex justify-between items-center ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Total Accumulated Fines</span>
                        <span className={`text-lg font-black ${summary.history_fine > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                            {formatCurrency(summary.history_fine)}
                        </span>
                    </div>
                </div>
            )}

            {/* Library Rules */}
            <div className={`p-8 rounded-[2rem] border border-dashed ${theme === 'dark' ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-slate-50/50'}`}>
                <div className="flex items-center gap-3 mb-6">
                    <BookOpen className="text-slate-500" size={20} />
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Library Rules & Policies</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { title: 'Borrowing Limit', desc: 'Maximum 4 books at a time. Borrow period is 21 days.', icon: '📚' },
                        { title: 'Fine Policy', desc: '₹10/day per book after due date. Max fine capped at ₹500/book.', icon: '💰' },
                        { title: 'Renewal', desc: 'Books can be renewed once for 14 additional days if not reserved.', icon: '🔄' },
                        { title: 'Digital Access', desc: 'Purchased e-books are available permanently for offline reading.', icon: '📱' },
                        { title: 'Lost Books', desc: 'Lost books must be reported. Replacement cost + ₹200 processing fee.', icon: '🔍' },
                        { title: 'Library Hours', desc: 'Mon-Sat: 8:00 AM - 9:00 PM. Sunday: 10:00 AM - 5:00 PM.', icon: '🕐' },
                    ].map((rule, i) => (
                        <div key={i} className="flex gap-3 items-start">
                            <span className="text-xl">{rule.icon}</span>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest mb-1">{rule.title}</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{rule.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
