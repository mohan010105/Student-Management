import { useState, useEffect } from 'react';
import { Shield, Search, Plus, Edit3, Trash2, X, Save, Users, ChevronLeft, ChevronRight, UserCircle, MoreVertical } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8000';

export default function AdminManagement() {
    const { role, theme } = useAuth();
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);
    const [page, setPage] = useState(0);
    const [toast, setToast] = useState(null);
    const perPage = 15;

    const [form, setForm] = useState({
        name: '', reg_no: '', age: 18, sex: 'M',
        program: 'B.Tech Computer Science', school: 'GP',
        g1_math: 0, g2_math: 0, g3_math: 0,
        g1_por: 0, g2_por: 0, g3_por: 0,
        hall: 'Block A, Desk 1'
    });

    const programs = [
        "B.Tech Computer Science", "B.Tech Electronics", "B.Tech Mechanical",
        "B.Tech Civil", "B.Tech IT", "B.Sc Mathematics", "B.Sc Physics",
        "BBA", "B.Com", "B.Tech AI & ML"
    ];

    const fetchStudents = async () => {
        setLoading(true);
        try {
            const url = search
                ? `${API_BASE}/admin/students?search=${encodeURIComponent(search)}`
                : `${API_BASE}/admin/students`;
            const res = await fetch(url);
            if (res.ok) {
                const data = await res.json();
                setStudents(data);
            }
        } catch (err) {
            console.error('Failed to fetch students:', err);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(0);
        fetchStudents();
    };

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const openAddModal = () => {
        setEditingStudent(null);
        setForm({
            name: '', reg_no: '', age: 18, sex: 'M',
            program: 'B.Tech Computer Science', school: 'GP',
            g1_math: 0, g2_math: 0, g3_math: 0,
            g1_por: 0, g2_por: 0, g3_por: 0,
            hall: 'Block A, Desk 1'
        });
        setShowModal(true);
    };

    const openEditModal = (student) => {
        setEditingStudent(student);
        setForm({
            name: student.name,
            reg_no: student.reg_no,
            age: student.age,
            sex: student.sex,
            program: student.program,
            school: student.school,
            g1_math: student.g1_math || 0,
            g2_math: student.g2_math || 0,
            g3_math: student.g3_math || 0,
            g1_por: student.g1_por || 0,
            g2_por: student.g2_por || 0,
            g3_por: student.g3_por || 0,
            hall: student.hall || 'Block A, Desk 1'
        });
        setShowModal(true);
    };

    const handleSave = async () => {
        try {
            if (editingStudent) {
                const res = await fetch(`${API_BASE}/admin/students/${editingStudent.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(form),
                });
                if (res.ok) {
                    showToast('Student updated successfully');
                }
            } else {
                const res = await fetch(`${API_BASE}/admin/students`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(form),
                });
                if (res.ok) {
                    showToast('Student added successfully');
                }
            }
            setShowModal(false);
            fetchStudents();
        } catch (err) {
            console.error('Save failed:', err);
            showToast('Operation failed', 'error');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this student?')) return;
        try {
            const res = await fetch(`${API_BASE}/admin/students/${id}`, { method: 'DELETE' });
            if (res.ok) {
                showToast('Student deleted');
                fetchStudents();
            }
        } catch (err) {
            console.error('Delete failed:', err);
        }
    };

    if (role !== 'admin') {
        return (
            <div className="flex flex-col items-center justify-center p-20 text-center">
                <Shield size={48} className="text-rose-500 mb-4" />
                <h2 className="text-2xl font-semibold mb-2">Access Denied</h2>
                <p className="text-slate-500">Administrator privileges required to access this resource.</p>
            </div>
        );
    }

    const paginatedStudents = students.slice(page * perPage, (page + 1) * perPage);
    const totalPages = Math.ceil(students.length / perPage);

    return (
        <div className="space-y-6">

            {/* Toast Container */}
            {toast && (
                <div className={`
                    fixed top-20 right-8 z-[100] px-6 py-3 rounded-xl border shadow-xl flex items-center gap-3 animate-in slide-in-from-right-10 duration-500
                    ${toast.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500'
                        : 'bg-rose-500/10 border-rose-500/50 text-rose-500'
                    }
                `}>
                    <Shield size={18} />
                    <span className="text-sm font-semibold tracking-wide">{toast.message}</span>
                </div>
            )}

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
                        Student Management
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Complete institutional dataset control • {students.length} records active
                    </p>
                </div>
                <button
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-95"
                    onClick={openAddModal}
                >
                    <Plus size={18} /> Add New Student
                </button>
            </div>

            {/* Search & Stats Bar */}
            <div className={`p-4 rounded-xl border flex flex-col md:flex-row gap-4 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                <form onSubmit={handleSearch} className="flex-1 relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, reg no, ID, or program..."
                        className={`
                            w-full pl-10 pr-4 py-2 text-sm rounded-lg border transition-all
                            ${theme === 'dark' ? 'bg-slate-800 border-white/5 text-white focus:bg-slate-700' : 'bg-slate-50 border-slate-200 focus:bg-white'}
                            focus:ring-2 focus:ring-blue-500/20 outline-none
                        `}
                    />
                </form>
                <div className="flex gap-2">
                    <button type="submit" onClick={handleSearch} className="px-4 py-2 text-sm font-medium bg-slate-100 dark:bg-white/5 hover:bg-blue-500 hover:text-white rounded-lg transition-all">Search</button>
                    <div className={`px-4 py-2 text-sm font-semibold rounded-lg border flex items-center gap-2 ${theme === 'dark' ? 'bg-slate-800/30 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                        <Users size={16} className="text-blue-500" />
                        <span className="text-slate-500">Active</span>
                        <span className="text-blue-500 font-bold">{students.length}</span>
                    </div>
                </div>
            </div>

            {/* Main Table Container */}
            <div className={`overflow-hidden rounded-xl border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className={`border-b ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                            <tr>
                                <th className="px-6 py-4 font-semibold text-slate-500">Registry ID</th>
                                <th className="px-6 py-4 font-semibold text-slate-500">Student Name</th>
                                <th className="px-6 py-4 font-semibold text-slate-500">Program</th>
                                <th className="px-6 py-4 font-semibold text-slate-500 text-center">G3 Math</th>
                                <th className="px-6 py-4 font-semibold text-slate-500 text-center">G3 Por</th>
                                <th className="px-6 py-4 font-semibold text-slate-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-inherit border-inherit">
                            {loading ? (
                                <tr><td colSpan={6} className="px-6 py-20 text-center text-slate-500 animate-pulse font-medium underline underline-offset-4 decoration-blue-500/50">Refreshing student dataset...</td></tr>
                            ) : paginatedStudents.length === 0 ? (
                                <tr><td colSpan={6} className="px-6 py-20 text-center text-slate-500">No student records found matching the query.</td></tr>
                            ) : paginatedStudents.map((s) => (
                                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center font-bold text-blue-500 text-xs">
                                                ID
                                            </div>
                                            <span className="font-mono font-bold text-blue-500">{s.id}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-slate-900 dark:text-white capitalize">{s.name}</span>
                                            <span className="text-xs text-slate-500 font-mono tracking-tight">{s.reg_no}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-slate-500 dark:text-slate-400 font-medium">{s.program}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold ring-1 transition-all
                                            ${(s.g3_math || 0) >= 15 ? 'bg-emerald-500/10 ring-emerald-500/20 text-emerald-500' :
                                                (s.g3_math || 0) >= 10 ? 'bg-amber-500/10 ring-amber-500/20 text-amber-500' :
                                                    'bg-rose-500/10 ring-rose-500/20 text-rose-500'}
                                        `}>
                                            {s.g3_math || 0}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold ring-1 transition-all
                                            ${(s.g3_por || 0) >= 15 ? 'bg-emerald-500/10 ring-emerald-500/20 text-emerald-500' :
                                                (s.g3_por || 0) >= 10 ? 'bg-amber-500/10 ring-amber-500/20 text-amber-500' :
                                                    'bg-rose-500/10 ring-rose-500/20 text-rose-500'}
                                        `}>
                                            {s.g3_por || 0}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => openEditModal(s)}
                                                className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-lg transition-colors"
                                                title="Edit Record"
                                            >
                                                <Edit3 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(s.id)}
                                                className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                                                title="Delete Record"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className={`px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 border-t ${theme === 'dark' ? 'border-white/5' : 'border-slate-100 bg-slate-50/50'}`}>
                        <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">
                            Page <span className="text-blue-500 font-bold">{page + 1}</span> of <span className="text-slate-700 dark:text-slate-300 font-bold">{totalPages}</span>
                            <span className="mx-2 opacity-30">|</span>
                            Viewing {paginatedStudents.length} of {students.length}
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-inherit text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/5 transition-all active:scale-95"
                                disabled={page === 0}
                                onClick={() => setPage(p => p - 1)}
                            >
                                <ChevronLeft size={14} /> Previous
                            </button>
                            <button
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-inherit text-xs font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/5 transition-all active:scale-95"
                                disabled={page >= totalPages - 1}
                                onClick={() => setPage(p => p + 1)}
                            >
                                Next <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Clean Enterprise Modal */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
                        onClick={() => setShowModal(false)}
                    />
                    <div className={`
                        relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl flex flex-col
                        ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'}
                    `}>
                        <div className="p-6 border-b border-inherit flex items-center justify-between sticky top-0 bg-inherit z-10">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                                    {editingStudent ? <Edit3 size={20} /> : <Plus size={20} />}
                                </div>
                                <h3 className="text-lg font-bold">{editingStudent ? 'Edit Student Record' : 'Enroll New Student'}</h3>
                            </div>
                            <button onClick={() => setShowModal(false)} className="text-slate-500 hover:text-slate-700 transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-8 space-y-8 flex-1">
                            {/* Primary Details */}
                            <div className="space-y-4">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Primary Identification</p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2 space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-500 px-1">Full Legal Name</label>
                                        <input
                                            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                                            placeholder="Enter student's full name"
                                            className={`w-full px-4 py-2 text-sm rounded-lg border bg-inherit focus:ring-2 focus:ring-blue-500/20 outline-none transition-all ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-500 px-1">Registry Number</label>
                                        <input
                                            value={form.reg_no} onChange={(e) => setForm({ ...form, reg_no: e.target.value })}
                                            placeholder="AX20260000"
                                            className={`w-full px-4 py-2 text-sm rounded-lg border bg-inherit focus:ring-2 focus:ring-blue-500/20 outline-none transition-all font-mono ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold text-slate-500 px-1">Age</label>
                                            <input
                                                type="number" value={form.age} onChange={(e) => setForm({ ...form, age: parseInt(e.target.value) })}
                                                className={`w-full px-4 py-2 text-sm rounded-lg border bg-inherit outline-none ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold text-slate-500 px-1">Sex</label>
                                            <select
                                                value={form.sex} onChange={(e) => setForm({ ...form, sex: e.target.value })}
                                                className={`w-full px-4 py-2 text-sm rounded-lg border bg-inherit outline-none ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                                            >
                                                <option value="M">M</option>
                                                <option value="F">F</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Academic Alignment */}
                            <div className="space-y-4 border-t border-inherit pt-8">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Academic Alignment</p>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500 px-1">Program of Study</label>
                                    <select
                                        value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })}
                                        className={`w-full px-4 py-2 text-sm rounded-lg border bg-inherit outline-none ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                                    >
                                        {programs.map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                </div>
                            </div>

                            {/* Scoring (ML Integration) */}
                            <div className="space-y-4 border-t border-inherit pt-8">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Global Scorecard (0-20)</p>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-500 px-1 text-center block">Math G1</label>
                                        <input type="number" min="0" max="20" value={form.g1_math} onChange={(e) => setForm({ ...form, g1_math: parseInt(e.target.value) || 0 })}
                                            className={`w-full text-center px-4 py-2 text-sm rounded-lg border bg-inherit outline-none ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-500 px-1 text-center block">Math G2</label>
                                        <input type="number" min="0" max="20" value={form.g2_math} onChange={(e) => setForm({ ...form, g2_math: parseInt(e.target.value) || 0 })}
                                            className={`w-full text-center px-4 py-2 text-sm rounded-lg border bg-inherit outline-none ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-500 px-1 text-center block font-bold text-blue-500">Final G3</label>
                                        <input type="number" min="0" max="20" value={form.g3_math} onChange={(e) => setForm({ ...form, g3_math: parseInt(e.target.value) || 0 })}
                                            className={`w-full text-center px-4 py-2 text-sm rounded-lg border-2 border-blue-500/50 bg-blue-500/5 outline-none font-bold`} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-inherit bg-inherit flex gap-3 sticky bottom-0 z-10">
                            <button
                                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all"
                                onClick={handleSave}
                            >
                                <Save size={18} /> {editingStudent ? 'Synchronize Record' : 'Complete Enrollment'}
                            </button>
                            <button
                                className={`px-5 py-2.5 rounded-lg text-sm font-semibold border transition-all ${theme === 'dark' ? 'border-white/10 text-slate-400 hover:bg-white/5' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                                onClick={() => setShowModal(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
