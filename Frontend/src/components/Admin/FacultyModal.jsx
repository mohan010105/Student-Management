import React, { useState, useEffect } from 'react';
import { X, Save, UserPlus } from 'lucide-react';

export default function FacultyModal({ isOpen, onClose, onSave, faculty, theme }) {
    const [formData, setFormData] = useState({
        id: '',
        name: '',
        email: '',
        department: '',
        designation: '',
        status: 'Active'
    });

    useEffect(() => {
        if (faculty) {
            setFormData(faculty);
        } else {
            setFormData({
                id: '',
                name: '',
                email: '',
                department: '',
                designation: '',
                status: 'Active'
            });
        }
    }, [faculty, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className={`w-full max-w-md rounded-2xl border shadow-2xl animate-in zoom-in duration-200 ${theme === 'dark' ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'}`}>
                <div className="flex items-center justify-between p-6 border-b border-inherit">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                        {faculty ? <Save size={20} className="text-blue-500" /> : <UserPlus size={20} className="text-blue-500" />}
                        {faculty ? 'Edit Faculty' : 'Add New Faculty'}
                    </h3>
                    <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Faculty ID</label>
                        <input
                            type="text"
                            required
                            placeholder="FAC001"
                            value={formData.id}
                            disabled={!!faculty}
                            onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Full Name</label>
                        <input
                            type="text"
                            required
                            placeholder="Dr. Alice Morgan"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Email Address</label>
                        <input
                            type="email"
                            required
                            placeholder="alice@academx.edu"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Department</label>
                            <select
                                value={formData.department}
                                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10 bg-slate-800' : 'border-slate-200 bg-slate-50'}`}
                            >
                                <option value="">Select Dept</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Mechanical">Mechanical</option>
                                <option value="Bio-Tech">Bio-Tech</option>
                            </select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Designation</label>
                            <input
                                type="text"
                                required
                                placeholder="Professor"
                                value={formData.designation}
                                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                                className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Status</label>
                        <select
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10 bg-slate-800' : 'border-slate-200 bg-slate-50'}`}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-bold transition-all ${theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}`}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-95"
                        >
                            {faculty ? 'Update Faculty' : 'Add Faculty'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
