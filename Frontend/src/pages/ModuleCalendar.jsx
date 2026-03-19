import { useState, useEffect } from "react";
import {
    Calendar as CalendarIcon,
    ChevronLeft,
    ChevronRight,
    Search,
    Plus,
    X,
    CheckCircle,
    Info,
    CalendarDays
} from "lucide-react";
import BackButton from "../components/BackButton";
import { useAuth } from "../context/AuthContext";

const API_BASE = "http://localhost:8000";

export default function ModuleCalendar() {
    const { role, theme } = useAuth();
    const isAdmin = role === "admin";

    // CORE STATE
    const [currentDate, setCurrentDate] = useState(new Date());
    const [calendarEvents, setCalendarEvents] = useState([]);
    const [selectedDate, setSelectedDate] = useState(null);
    const [isEventModalOpen, setIsEventModalOpen] = useState(false);

    // ADMIN STATE
    const [newEvent, setNewEvent] = useState({
        date: "",
        type: "event",
        title: "",
    });
    const [isAdding, setIsAdding] = useState(false);
    const [successToast, setSuccessToast] = useState(false);

    // DERIVED VALUES
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
    const firstDayRaw = new Date(currentYear, currentMonth - 1, 1).getDay();
    const firstDayOffset = firstDayRaw === 0 ? 6 : firstDayRaw - 1;
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const today = new Date();
    const isCurrentMonth = today.getMonth() + 1 === currentMonth && today.getFullYear() === currentYear;

    // FETCH EVENTS
    const fetchEvents = async () => {
        try {
            const res = await fetch(
                `${API_BASE}/events?month=${currentMonth}&year=${currentYear}`
            );
            if (res.ok) {
                const data = await res.json();
                setCalendarEvents(data);
            }
        } catch (err) {
            console.error("Failed to fetch events:", err);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, [currentMonth, currentYear]);

    // NAVIGATION
    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentYear, currentMonth - 2, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentYear, currentMonth, 1));
    };

    // EVENT HANDLERS
    const handleAddEvent = async (e) => {
        e.preventDefault();
        if (!newEvent.date || !newEvent.title) return;

        setIsAdding(true);
        try {
            const res = await fetch(`${API_BASE}/events`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "role": "admin",
                },
                body: JSON.stringify({
                    title: newEvent.title,
                    date: parseInt(newEvent.date),
                    month: currentMonth,
                    year: currentYear,
                    type: newEvent.type,
                }),
            });

            if (res.ok) {
                setNewEvent({ date: "", type: "event", title: "" });
                setSuccessToast(true);
                setTimeout(() => setSuccessToast(false), 2000);
                fetchEvents();
            }
        } catch (err) {
            console.error("Failed to add event:", err);
        }
        setIsAdding(false);
    };

    const handleDateClick = (day) => {
        setSelectedDate(day);
        const dayEvents = calendarEvents.filter(ev => ev.date === day);
        if (dayEvents.length > 0) {
            setIsEventModalOpen(true);
        }
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <BackButton />

            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        <CalendarIcon className="text-blue-500" size={24} />
                        Academic Calendar
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Schedules, milestones, and examination markers for {monthNames[currentMonth - 1]} {currentYear}
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handlePrevMonth}
                        className={`p-2 rounded-lg border transition-colors ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:bg-white/5' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <div className={`px-4 py-2 rounded-lg border font-semibold text-sm min-w-[140px] text-center ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
                        {monthNames[currentMonth - 1]} {currentYear}
                    </div>
                    <button
                        onClick={handleNextMonth}
                        className={`p-2 rounded-lg border transition-colors ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:bg-white/5' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* CALENDAR GRID */}
                <div className={`lg:col-span-3 rounded-xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className={`grid grid-cols-7 border-b ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                        {days.map(d => (
                            <div key={d} className="px-2 py-3 text-center text-[10px] font-black uppercase tracking-widest text-slate-500">
                                {d}
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 divide-x divide-y divide-inherit border-inherit">
                        {Array.from({ length: firstDayOffset }).map((_, i) => (
                            <div key={`empty-${i}`} className={`aspect-square opacity-20 ${theme === 'dark' ? 'bg-slate-800/10' : 'bg-slate-50/10'}`} />
                        ))}

                        {dates.map((d) => {
                            const dayEvents = calendarEvents.filter(ev => ev.date === d);
                            const isToday = isCurrentMonth && d === today.getDate();
                            const isSelected = selectedDate === d;

                            return (
                                <div
                                    key={d}
                                    onClick={() => handleDateClick(d)}
                                    className={`
                                        aspect-square p-2 sm:p-3 cursor-pointer transition-colors relative group
                                        ${isToday ? 'bg-blue-500/5' : 'hover:bg-slate-50 dark:hover:bg-white/5'}
                                        ${isSelected ? 'bg-blue-600/10' : ''}
                                    `}
                                >
                                    <span className={`text-sm sm:text-base font-bold ${isToday ? 'text-blue-500 underline underline-offset-4' : 'text-slate-600 dark:text-slate-400'}`}>
                                        {d}
                                    </span>

                                    <div className="flex flex-col gap-1 mt-1">
                                        {dayEvents.slice(0, 2).map((ev) => (
                                            <div
                                                key={ev.id}
                                                className={`text-[9px] px-1.5 py-0.5 rounded border transition-colors ${ev.type === "exam"
                                                    ? "bg-rose-500/10 border-rose-500/20 text-rose-500"
                                                    : "bg-blue-500/10 border-blue-500/20 text-blue-500"
                                                    }`}
                                            >
                                                {ev.title}
                                            </div>
                                        ))}
                                        {dayEvents.length > 2 && (
                                            <div className="text-[9px] text-slate-400 font-medium px-1">
                                                +{dayEvents.length - 2} more
                                            </div>
                                        )}
                                    </div>

                                    {/* Subtle active indicator */}
                                    {isSelected && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-blue-500" />}
                                </div>
                            );
                        })}

                        {/* Fill remainders to keep grid perfect */}
                        {Array.from({ length: 42 - (firstDayOffset + daysInMonth) }).map((_, i) => (
                            <div key={`fill-${i}`} className={`aspect-square opacity-20 ${theme === 'dark' ? 'bg-slate-800/10' : 'bg-slate-50/10'}`} />
                        ))}
                    </div>
                </div>

                {/* SIDEBAR / ADMIN PANEL */}
                <div className="space-y-6">
                    {/* INFO BOX */}
                    <div className={`p-5 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-blue-50/50 border-blue-100 text-slate-700'}`}>
                        <div className="flex items-center gap-2 mb-3 text-blue-500">
                            <Info size={18} />
                            <h3 className="font-bold text-sm uppercase tracking-wider">Instructions</h3>
                        </div>
                        <p className="text-xs leading-relaxed opacity-80">
                            Click on any date with events to view details. Administrators can schedule new exams or club events directly.
                        </p>
                    </div>

                    {/* ADMIN FORM */}
                    {isAdmin && (
                        <div className={`p-6 rounded-xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-blue-600 rounded-lg text-white">
                                    <Plus size={18} />
                                </div>
                                <h3 className="font-bold text-sm">Schedule Event</h3>
                            </div>

                            <form onSubmit={handleAddEvent} className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Event Name</label>
                                    <input
                                        type="text" required
                                        placeholder="e.g. Finals Week"
                                        className={`w-full px-4 py-2 text-sm rounded-lg border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                                        value={newEvent.title}
                                        onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Day</label>
                                        <input
                                            type="number" required min="1" max={daysInMonth}
                                            className={`w-full px-4 py-2 text-sm rounded-lg border bg-inherit outline-none ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                                            value={newEvent.date}
                                            onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Type</label>
                                        <select
                                            className={`w-full px-4 py-2 text-sm rounded-lg border bg-inherit outline-none font-medium ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                                            value={newEvent.type}
                                            onChange={e => setNewEvent({ ...newEvent, type: e.target.value })}
                                        >
                                            <option value="event">General</option>
                                            <option value="exam">Exam</option>
                                        </select>
                                    </div>
                                </div>

                                <button
                                    type="submit" disabled={isAdding}
                                    className={`w-full py-2.5 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 active:scale-95 ${successToast ? 'bg-emerald-500 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'}`}
                                >
                                    {isAdding ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : successToast ? <CheckCircle size={18} /> : <Save size={18} />}
                                    {successToast ? 'Recorded' : 'Record Event'}
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>

            {/* EVENT MODAL */}
            {isEventModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setIsEventModalOpen(false)} />

                    <div className={`relative w-full max-w-md rounded-2xl border shadow-2xl flex flex-col p-6 h-fit ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'}`}>
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-blue-500/10 text-blue-500 rounded-lg font-black text-lg">
                                    {selectedDate}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">Daily Milestone</h3>
                                    <p className="text-xs text-slate-500">{monthNames[currentMonth - 1]} {currentYear}</p>
                                </div>
                            </div>
                            <button onClick={() => setIsEventModalOpen(false)} className="text-slate-500 hover:text-slate-700">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                            {calendarEvents.filter(ev => ev.date === selectedDate).map(ev => (
                                <div key={ev.id} className={`p-4 rounded-xl border flex items-center gap-3 ${ev.type === 'exam' ? 'bg-rose-500/5 border-rose-500/10' : 'bg-blue-500/5 border-blue-500/10'}`}>
                                    <CalendarDays size={18} className={ev.type === 'exam' ? 'text-rose-500' : 'text-blue-500'} />
                                    <div className="flex-1">
                                        <div className="flex justify-between">
                                            <span className="text-[9px] font-black uppercase tracking-widest opacity-60">{ev.type}</span>
                                        </div>
                                        <h4 className="font-bold text-sm tracking-wide">{ev.title}</h4>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => setIsEventModalOpen(false)}
                            className="w-full mt-6 py-2.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 font-bold text-sm transition-all"
                        >
                            Back to Calendar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
