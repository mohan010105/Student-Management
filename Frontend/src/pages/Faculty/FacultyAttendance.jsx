import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
    ClipboardCheck, Users, CheckCircle2, XCircle, Search,
    Calendar, Loader2, AlertCircle, RefreshCw
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const API = 'http://localhost:8000';
const TOTAL_CLASSES = 40;

export default function FacultyAttendance() {
    const { theme, role } = useAuth();
    const [students, setStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [updatingId, setUpdatingId] = useState(null);
    const [toast, setToast] = useState(null);
    const [highlightId, setHighlightId] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20;

    // Track today's attendance status per student: true = present, false = absent
    // Default: everyone is present
    const [todayStatus, setTodayStatus] = useState({});

    const canEdit = role === 'faculty' || role === 'admin';

    // Fetch real student data
    const fetchStudents = useCallback(() => {
        setLoading(true);
        axios.get(`${API}/students`)
            .then(res => {
                setStudents(res.data);
                // Initialize everyone as present by default
                const initialStatus = {};
                res.data.forEach(s => { initialStatus[s.id] = true; });
                setTodayStatus(initialStatus);
                setError('');
            })
            .catch(err => {
                console.error("Failed to fetch students:", err);
                setError("Failed to fetch student data from server.");
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => { fetchStudents(); }, [fetchStudents]);

    // Toggle attendance: present → absent, or absent → present
    const toggleAttendance = async (studentId) => {
        if (updatingId) return;
        const currentlyPresent = todayStatus[studentId] !== false; // default true
        const newStatus = currentlyPresent ? 'absent' : 'present';

        setUpdatingId(studentId);
        try {
            await axios.put(`${API}/attendance/${studentId}`, { status: newStatus }, {
                headers: { role: role || 'faculty' }
            });

            // Update local student absences immediately
            setStudents(prev => prev.map(s => {
                if (s.id === studentId) {
                    const newAbsences = newStatus === 'absent'
                        ? (s.absences_math || 0) + 1
                        : Math.max(0, (s.absences_math || 0) - 1);
                    return { ...s, absences_math: newAbsences };
                }
                return s;
            }));

            // Flip the toggle state
            setTodayStatus(prev => ({ ...prev, [studentId]: !currentlyPresent }));

            // Highlight the row
            setHighlightId(studentId);
            setTimeout(() => setHighlightId(null), 1200);

            // Toast
            setToast({
                type: newStatus === 'absent' ? 'error' : 'success',
                message: `${newStatus === 'absent' ? '❌ Marked Absent' : '✅ Marked Present'} — ${studentId}`
            });
            setTimeout(() => setToast(null), 2500);

        } catch (err) {
            console.error("Toggle failed:", err);
            setToast({ type: 'error', message: `Failed to update ${studentId}` });
            setTimeout(() => setToast(null), 3000);
        }
        setUpdatingId(null);
    };

    // Filter
    const filteredStudents = students.filter(s =>
        (s.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.id || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.reg_no || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination
    const totalPages = Math.ceil(filteredStudents.length / pageSize);
    const paginatedStudents = filteredStudents.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    useEffect(() => { setCurrentPage(1); }, [searchTerm]);

    // Dynamic stats
    const totalStudents = students.length;
    const presentToday = Object.values(todayStatus).filter(v => v === true).length;
    const absentToday = Object.values(todayStatus).filter(v => v === false).length;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Toast */}
            {toast && (
                <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl shadow-2xl border text-sm font-black uppercase tracking-widest animate-in slide-in-from-right-5 duration-300 ${toast.type === 'success'
                        ? 'bg-emerald-500 text-white border-emerald-600 shadow-emerald-500/30'
                        : 'bg-rose-500 text-white border-rose-600 shadow-rose-500/30'
                    }`}>
                    {toast.message}
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-3">
                        <ClipboardCheck className="text-blue-500 hidden sm:block" size={32} />
                        Live Attendance Monitoring
                    </h1>
                    <p className="text-slate-500 text-sm mt-1 font-medium">
                        {canEdit
                            ? 'Click a student\'s status to toggle between Present and Absent. Changes sync instantly.'
                            : 'View-only attendance data synced from institutional servers.'}
                    </p>
                </div>
                <button
                    onClick={fetchStudents}
                    disabled={loading}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-95 text-sm disabled:opacity-50"
                >
                    <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                    Refresh
                </button>
            </div>

            {/* Error */}
            {error && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-center gap-3">
                    <AlertCircle size={18} />
                    <p className="font-bold text-sm tracking-widest uppercase">{error}</p>
                </div>
            )}

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-4">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Total Students</div>
                        <Users size={20} className="text-blue-500" />
                    </div>
                    <div className="text-4xl font-black text-slate-900 dark:text-white">
                        {loading ? <Loader2 size={24} className="animate-spin text-slate-400" /> : totalStudents}
                    </div>
                </div>
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-emerald-500/10' : 'bg-emerald-50 border-emerald-100 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-4">
                        <div className="text-[10px] font-black uppercase tracking-widest text-emerald-600">No of Present</div>
                        <CheckCircle2 size={20} className="text-emerald-500" />
                    </div>
                    <div className="text-4xl font-black text-emerald-600">
                        {loading ? <Loader2 size={24} className="animate-spin text-emerald-400" /> : presentToday}
                    </div>
                </div>
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-rose-500/10' : 'bg-rose-50 border-rose-100 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-4">
                        <div className="text-[10px] font-black uppercase tracking-widest text-rose-600">No of Absent</div>
                        <XCircle size={20} className="text-rose-500" />
                    </div>
                    <div className="text-4xl font-black text-rose-600">
                        {loading ? <Loader2 size={24} className="animate-spin text-rose-400" /> : absentToday}
                    </div>
                </div>
            </div>

            {/* Search & Date */}
            <div className={`p-6 rounded-2xl border flex flex-col md:flex-row gap-6 items-center ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center gap-3 bg-blue-500/10 text-blue-500 px-4 py-2 rounded-xl">
                    <Calendar size={18} />
                    <span className="text-xs font-black uppercase tracking-widest">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                    </span>
                </div>
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search student by name, ID, or registration number..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-transparent outline-none text-sm border-none focus:ring-0"
                    />
                </div>
            </div>

            {/* Attendance Table */}
            <div className={`rounded-2xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                {loading ? (
                    <div className="py-20 flex flex-col items-center justify-center">
                        <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-4" />
                        <span className="text-sm font-bold text-slate-500 tracking-widest uppercase">Loading Live Records...</span>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className={`border-b ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Student Identity</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Department</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Total Absences</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Attend %</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Today's Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-inherit">
                                {paginatedStudents.map((s, idx) => {
                                    const absences = s.absences_math || 0;
                                    const present = TOTAL_CLASSES - absences;
                                    const percentage = ((present / TOTAL_CLASSES) * 100).toFixed(1);
                                    const isPresent = todayStatus[s.id] !== false;
                                    const isUpdating = updatingId === s.id;
                                    const isHighlighted = highlightId === s.id;

                                    return (
                                        <tr
                                            key={s.id}
                                            className={`transition-all duration-500 group ${isHighlighted
                                                    ? (isPresent ? 'bg-emerald-500/10' : 'bg-rose-500/10')
                                                    : idx % 2 === 1
                                                        ? (theme === 'dark' ? 'bg-white/[0.02]' : 'bg-slate-50/50')
                                                        : ''
                                                } hover:bg-blue-500/5`}
                                        >
                                            <td className="px-5 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 font-black text-xs group-hover:scale-110 transition-transform">
                                                        {s.id.replace('STU', '')}
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-sm tracking-tight">{s.name}</div>
                                                        <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{s.id}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 py-3.5 text-xs font-medium max-w-[160px] truncate">{s.program}</td>
                                            <td className="px-5 py-3.5 text-center">
                                                <span className={`inline-flex items-center justify-center min-w-[2.5rem] px-2 py-1 rounded text-sm font-black ${absences > 10 ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>
                                                    {absences}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5 text-center">
                                                <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-black ${percentage >= 75 ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                                                    {percentage}%
                                                </div>
                                            </td>
                                            <td className="px-5 py-3.5 text-center">
                                                {canEdit ? (
                                                    <button
                                                        onClick={() => toggleAttendance(s.id)}
                                                        disabled={isUpdating}
                                                        className={`inline-flex items-center gap-2 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:pointer-events-none shadow-lg ${isPresent
                                                                ? 'bg-emerald-500 text-white shadow-emerald-500/20 hover:bg-emerald-400'
                                                                : 'bg-rose-500 text-white shadow-rose-500/20 hover:bg-rose-400'
                                                            }`}
                                                    >
                                                        {isUpdating ? (
                                                            <Loader2 size={14} className="animate-spin" />
                                                        ) : isPresent ? (
                                                            <CheckCircle2 size={14} />
                                                        ) : (
                                                            <XCircle size={14} />
                                                        )}
                                                        {isPresent ? 'Present' : 'Absent'}
                                                    </button>
                                                ) : (
                                                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${isPresent ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                                                        {isPresent ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                                                        {isPresent ? 'Present' : 'Absent'}
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                                {paginatedStudents.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="text-center py-16 text-sm font-bold text-slate-500 uppercase tracking-widest">
                                            No records found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!loading && filteredStudents.length > 0 && (
                    <div className={`px-6 py-4 flex items-center justify-between border-t ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                        <span className="text-xs font-bold text-slate-500">
                            Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredStudents.length)} of {filteredStudents.length} records
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => p - 1)}
                                className="px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors disabled:opacity-40 hover:bg-blue-500/10 hover:text-blue-500 border-inherit bg-inherit"
                            >
                                Previous
                            </button>
                            <span className="text-xs font-black text-blue-500 px-2">{currentPage} / {totalPages}</span>
                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors disabled:opacity-40 hover:bg-blue-500/10 hover:text-blue-500 border-inherit bg-inherit"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
