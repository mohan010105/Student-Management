import React, { useState, useEffect } from 'react';
import {
    Calendar,
    Plus,
    Edit2,
    Trash2,
    Filter,
    CalendarDays,
    Globe,
    Zap,
    BookOpen,
    Clock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as eventService from '../../services/eventService';
import EventModal from '../../components/Admin/EventModal';

const sampleEvents = [
    { id: 1, title: "Semester Final Exams", date: "2026-04-15", type: "Exam", created_by: "Admin" },
    { id: 2, title: "Global Innovation Summit", date: "2026-05-10", type: "Global", created_by: "Admin" },
    { id: 3, title: "Annual Sports Meet", date: "2026-06-22", type: "Global", created_by: "Admin" },
    { id: 4, title: "Tech Club Hackathon", date: "2026-05-15", type: "Club", created_by: "Admin" }
];

export default function EventManagement() {
    const { theme } = useAuth();
    const [events, setEvents] = useState(sampleEvents);
    const [filterType, setFilterType] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const data = await eventService.getEvents();
            if (data && data.length > 0) {
                setEvents(data);
            }
        } catch (error) {
            console.error("Failed to fetch events, using sample data.");
        }
    };

    const handleSaveEvent = async (formData) => {
        try {
            if (editingEvent) {
                await eventService.updateEvent(formData.id, formData);
            } else {
                await eventService.addEvent(formData);
            }
            fetchEvents();
            setIsModalOpen(false);
        } catch (error) {
            console.error("API failed, using local update for demo.");
            if (editingEvent) {
                setEvents(events.map(e => e.id === formData.id ? formData : e));
            } else {
                setEvents([...events, { ...formData, id: Date.now(), created_by: 'Admin' }]);
            }
            setIsModalOpen(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Delete this event?")) return;
        try {
            await eventService.deleteEvent(id);
            fetchEvents();
        } catch (error) {
            setEvents(events.filter(e => e.id !== id));
        }
    };

    const filteredEvents = events.filter(e => filterType === 'All' || e.type === filterType);

    const getTypeStyles = (type) => {
        switch (type) {
            case 'Exam': return 'bg-red-500/10 text-red-500 border-red-500/20';
            case 'Global': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
            case 'Club': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
            default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
        }
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'Exam': return <BookOpen size={16} />;
            case 'Global': return <Globe size={16} />;
            case 'Club': return <Zap size={16} />;
            default: return <Calendar size={16} />;
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                        Institutional Events
                    </h1>
                    <p className="text-slate-500 text-sm mt-1 font-medium">
                        Schedule and orchestrate examinations, club activities, and global events.
                    </p>
                </div>
                <button
                    onClick={() => { setEditingEvent(null); setIsModalOpen(true); }}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-95 text-sm"
                >
                    <Plus size={18} />
                    Schedule Event
                </button>
            </div>

            {/* Toolbar */}
            <div className={`p-4 rounded-2xl border flex items-center justify-between ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center gap-4 px-2">
                    <Filter size={18} className="text-slate-500" />
                    <div className="flex gap-2">
                        {['All', 'Exam', 'Global', 'Club'].map(type => (
                            <button
                                key={type}
                                onClick={() => setFilterType(type)}
                                className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${filterType === type
                                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                        : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5'
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => {
                    const eventDate = new Date(event.date);
                    const day = eventDate.getDate();
                    const month = eventDate.toLocaleString('default', { month: 'short' });

                    return (
                        <div key={event.id} className={`group relative p-6 rounded-2xl border transition-all hover:scale-[1.02] hover:shadow-xl ${theme === 'dark' ? 'bg-slate-900 border-white/10 hover:border-blue-500/30' : 'bg-white border-slate-200 hover:border-blue-500/30 shadow-sm'}`}>
                            <div className="flex items-start justify-between gap-4 mb-6">
                                <div className="flex gap-4 items-center">
                                    <div className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/30">
                                        <span className="text-lg font-black leading-none">{day}</span>
                                        <span className="text-[10px] uppercase font-bold tracking-[0.2em]">{month}</span>
                                    </div>
                                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-black uppercase tracking-wider ${getTypeStyles(event.type)}`}>
                                        {getTypeIcon(event.type)}
                                        {event.type}
                                    </div>
                                </div>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => { setEditingEvent(event); setIsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-500/10 text-blue-500 transition-colors"><Edit2 size={14} /></button>
                                    <button onClick={() => handleDelete(event.id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors"><Trash2 size={14} /></button>
                                </div>
                            </div>

                            <h3 className="text-lg font-black tracking-tight mb-2 group-hover:text-blue-500 transition-colors">{event.title}</h3>
                            <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-widest">
                                <Clock size={12} />
                                Full-Day Event
                            </div>

                            <div className="mt-6 pt-6 border-t border-inherit flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Created by {event.created_by}</span>
                                <button className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 hover:underline">View Details</button>
                            </div>
                        </div>
                    );
                })}
            </div>

            <EventModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveEvent}
                event={editingEvent}
                theme={theme}
            />
        </div>
    );
}
