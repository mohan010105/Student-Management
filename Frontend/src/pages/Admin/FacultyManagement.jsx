import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Users,
    Search,
    AlertCircle,
    Loader2,
    ChevronLeft,
    ChevronRight,
    Download
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function FacultyManagement() {
    const { theme } = useAuth();
    const [students, setStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDept, setSelectedDept] = useState('All');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        setLoading(true);
        axios.get("http://localhost:8000/students")
            .then(res => {
                // Map the students dataset to compute the requested attendance fields
                const processed = res.data.map(s => {
                    const absent = s.absences_math || 0;
                    const totalClasses = 40;
                    const present = totalClasses - absent;
                    return {
                        id: s.id,
                        name: s.name,
                        department: s.program,
                        total_classes: totalClasses,
                        present: present,
                        absent: absent
                    };
                });
                setStudents(processed);
                setError('');
            })
            .catch(err => {
                console.error("Failed to fetch students backend:", err);
                setError("Failed to fetch data from backend. Using fallback empty list.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const departments = ['All', 'Computer Science', 'Electronics', 'Mechanical', 'Bio-Tech'];

    // For programs ending up matching the short dropdown values, simplify matching mapping.
    const filteredStudents = students.filter(s => {
        const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = selectedDept === 'All' || s.department.includes(selectedDept);
        return matchesSearch && matchesDept;
    });

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                        Faculty Management Roster
                    </h1>
                    <p className="text-slate-500 text-sm mt-1 font-medium">
                        Student academic overview including core attendance and records.
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className={`p-6 rounded-2xl border flex flex-col md:flex-row gap-4 items-center ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or faculty ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-transparent outline-none text-sm border-none focus:ring-0"
                    />
                </div>
                <div className="w-[1px] h-6 bg-slate-200 dark:bg-white/10 hidden md:block" />
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <span className="text-xs font-black uppercase tracking-widest text-slate-500">Dept:</span>
                    <select
                        value={selectedDept}
                        onChange={(e) => setSelectedDept(e.target.value)}
                        className="bg-transparent text-sm font-bold outline-none cursor-pointer border-none focus:ring-0"
                    >
                        {departments.map(d => <option key={d} value={d} className="dark:bg-slate-900">{d}</option>)}
                    </select>
                </div>
            </div>

            {error && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 flex items-center gap-3">
                    <AlertCircle size={18} />
                    <p className="font-bold text-sm tracking-widest uppercase">{error}</p>
                </div>
            )}

            {/* Table */}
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
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Faculty Identity</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Department</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Total Classes</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Attended</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Not Attended  </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-inherit">
                                {filteredStudents.map((s) => (
                                    <tr key={s.id} className="hover:bg-blue-500/5 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                                                    <Users size={20} />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-sm tracking-tight">{s.name}</div>
                                                    <div className="text-[10px] text-slate-500 font-medium">{s.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium">{s.department}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-slate-500 text-center">{s.total_classes}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="inline-flex items-center justify-center min-w-[3rem] px-2 py-1 rounded border border-emerald-500/20 bg-emerald-500/10 text-emerald-500 text-sm font-black tracking-tight">{s.present}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="inline-flex items-center justify-center min-w-[3rem] px-2 py-1 rounded border border-rose-500/20 bg-rose-500/10 text-rose-500 text-sm font-black tracking-tight">{s.absent}</span>
                                        </td>
                                    </tr>
                                ))}
                                {filteredStudents.length === 0 && !loading && !error && (
                                    <tr>
                                        <td colSpan="5" className="text-center py-10 text-sm font-bold text-slate-500">No records found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination Placeholder */}
                <div className={`px-6 py-4 flex items-center justify-between border-t border-inherit ${theme === 'dark' ? 'bg-white/5' : 'bg-slate-50'}`}>
                    <span className="text-xs font-bold text-slate-500">Showing {filteredStudents.length} of {students.length} records</span>
                    <div className="flex gap-2">
                        <button className="p-2 rounded-lg border border-inherit bg-inherit hover:bg-slate-100 dark:hover:bg-white/5 transition-colors disabled:opacity-50">
                            <ChevronLeft size={16} title="Previous" />
                        </button>
                        <button className="p-2 rounded-lg border border-inherit bg-inherit hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                            <ChevronRight size={16} title="Next" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
