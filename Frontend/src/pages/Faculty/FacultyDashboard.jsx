import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, CheckCircle, XCircle, Filter, Search, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const TOTAL_CLASSES = 40;

export default function FacultyDashboard() {
    const { theme } = useAuth();
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDept, setSelectedDept] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20;

    useEffect(() => {
        setLoading(true);
        axios.get("http://localhost:8000/students")
            .then(res => {
                setStudents(res.data);
                setError(null);
            })
            .catch(err => {
                console.error("Failed to fetch students:", err);
                setError("Failed to fetch student records from server.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    // Derived stats
    const totalStudents = students.length;
    const activeStudents = students.filter(s => {
        const absences = s.absences_math || 0;
        return ((TOTAL_CLASSES - absences) / TOTAL_CLASSES) * 100 >= 75;
    }).length;
    const belowThreshold = totalStudents - activeStudents;

    // Department list from actual data
    const departments = ['All', ...new Set(students.map(s => s.program).filter(Boolean))];

    // Filter
    const filteredStudents = students.filter(s => {
        const matchesSearch =
            (s.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (s.id || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (s.reg_no || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = selectedDept === 'All' || s.program === selectedDept;
        return matchesSearch && matchesDept;
    });

    // Pagination
    const totalPages = Math.ceil(filteredStudents.length / pageSize);
    const paginatedStudents = filteredStudents.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    // Reset page when filters change
    useEffect(() => { setCurrentPage(1); }, [searchTerm, selectedDept]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                        Faculty Portal
                    </h1>
                    <p className="text-slate-500 text-sm mt-1 font-medium">
                        Welcome, Professor. Real-time student roster synced from institutional backend.
                    </p>
                </div>
            </div>

            {/* Error Banner */}
            {error && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-center gap-3">
                    <AlertCircle size={18} />
                    <p className="font-bold text-sm uppercase tracking-widest">{error}</p>
                </div>
            )}

            {/* Stats Grid — Dynamic from backend */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Total Students</div>
                        <Users size={18} className="text-blue-500" />
                    </div>
                    <div className="text-3xl font-black text-blue-500">
                        {loading ? <Loader2 size={22} className="animate-spin text-blue-400" /> : totalStudents}
                    </div>
                </div>
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">≥ 75% Attendance</div>
                        <CheckCircle size={18} className="text-emerald-500" />
                    </div>
                    <div className="text-3xl font-black text-emerald-500">
                        {loading ? <Loader2 size={22} className="animate-spin text-emerald-400" /> : activeStudents}
                    </div>
                </div>
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Below Threshold</div>
                        <XCircle size={18} className="text-amber-500" />
                    </div>
                    <div className="text-3xl font-black text-amber-500">
                        {loading ? <Loader2 size={22} className="animate-spin text-amber-400" /> : belowThreshold}
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className={`p-6 rounded-2xl border flex flex-col md:flex-row gap-4 items-center ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name, ID, or registration number..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-transparent outline-none text-sm border-none focus:ring-0"
                    />
                </div>
                <div className="w-[1px] h-6 bg-slate-200 dark:bg-white/10 hidden md:block" />
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <Filter className="text-slate-500" size={16} />
                    <select
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        className="bg-transparent text-sm font-bold outline-none cursor-pointer border-none focus:ring-0"
                    >
                        {departments.map(d => <option key={d} value={d} className="dark:bg-slate-900">{d === 'All' ? 'All Programs' : d}</option>)}
                    </select>
                </div>
            </div>

            {/* Student Table */}
            <div className={`rounded-2xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                {loading ? (
                    <div className="py-20 flex flex-col items-center justify-center">
                        <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-4" />
                        <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Loading Live Records...</span>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className={`border-b ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Student ID</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Full Name</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Program</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Age</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Sex</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">G1</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">G2</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">G3</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Absences</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Attend %</th>
                                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-inherit">
                                {paginatedStudents.map((s, idx) => {
                                    const absences = s.absences_math || 0;
                                    const present = TOTAL_CLASSES - absences;
                                    const percentage = ((present / TOTAL_CLASSES) * 100).toFixed(1);
                                    const isEligible = percentage >= 75;

                                    return (
                                        <tr key={s.id} className={`hover:bg-blue-500/5 transition-colors group ${idx % 2 === 1 ? (theme === 'dark' ? 'bg-white/[0.02]' : 'bg-slate-50/50') : ''}`}>
                                            <td className="px-5 py-3.5">
                                                <span className="text-xs font-black text-blue-500 font-mono">{s.id}</span>
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 font-black text-xs uppercase group-hover:scale-110 transition-transform">
                                                        {(s.name || '?').charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-sm tracking-tight">{s.name}</div>
                                                        <div className="text-[10px] text-slate-500 font-medium">{s.reg_no}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 py-3.5 text-xs font-medium max-w-[140px] truncate">{s.program}</td>
                                            <td className="px-5 py-3.5 text-xs font-bold text-slate-500 text-center">{s.age}</td>
                                            <td className="px-5 py-3.5 text-xs font-bold text-slate-500 text-center">{s.sex}</td>
                                            <td className="px-5 py-3.5 text-xs font-bold text-slate-600 dark:text-slate-300 text-center">{s.g1_math}</td>
                                            <td className="px-5 py-3.5 text-xs font-bold text-slate-600 dark:text-slate-300 text-center">{s.g2_math}</td>
                                            <td className="px-5 py-3.5 text-xs font-bold text-slate-600 dark:text-slate-300 text-center">{s.g3_math}</td>
                                            <td className="px-5 py-3.5 text-center">
                                                <span className={`inline-flex items-center justify-center min-w-[2.5rem] px-2 py-0.5 rounded text-xs font-black ${absences > 10 ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'}`}>
                                                    {absences}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5 text-center">
                                                <div className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-black ${isEligible ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                                                    {percentage}%
                                                </div>
                                            </td>
                                            <td className="px-5 py-3.5 text-center">
                                                <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${isEligible ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                                    {isEligible ? <CheckCircle size={10} /> : <XCircle size={10} />}
                                                    {isEligible ? 'Eligible' : 'At Risk'}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {!loading && paginatedStudents.length === 0 && (
                                    <tr>
                                        <td colSpan="11" className="text-center py-16 text-sm font-bold text-slate-500 uppercase tracking-widest">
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
