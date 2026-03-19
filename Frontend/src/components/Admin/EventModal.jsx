import React, { useState, useEffect } from 'react';
import { X, Save, CalendarDays } from 'lucide-react';

export default function EventModal({ isOpen, onClose, onSave, event, theme }) {
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        type: 'Global',
    });

    useEffect(() => {
        if (event) {
            setFormData(event);
        } else {
            setFormData({
                title: '',
                date: '',
                type: 'Global',
            });
        }
    }, [event, isOpen]);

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
                        {event ? <Save size={20} className="text-blue-500" /> : <CalendarDays size={20} className="text-blue-500" />}
                        {event ? 'Edit Event' : 'Create New Event'}
                    </h3>
                    <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Event Title</label>
                        <input
                            type="text"
                            required
                            placeholder="Annual Tech Symposium"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Target Date</label>
                        <input
                            type="date"
                            required
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Event Type</label>
                        <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10 bg-slate-800' : 'border-slate-200 bg-slate-50'}`}
                        >
                            <option value="Global">Global</option>
                            <option value="Exam">Exam</option>
                            <option value="Club">Club</option>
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
                            {event ? 'Update Event' : 'Create Event'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
