import React, { useState, useEffect } from 'react';
import {
    Bell,
    Check,
    X,
    User,
    Users2,
    Clock,
    ChevronRight,
    CircleDashed,
    CheckCircle2,
    XCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as notificationService from '../../services/notificationService';

const sampleNotifications = [
    {
        id: "NTF001",
        type: "club_request",
        student_name: "Ishwarya Bhat",
        club_name: "Tech Innovators Club",
        status: "pending",
        timestamp: "10 mins ago"
    },
    {
        id: "NTF002",
        type: "club_request",
        student_name: "Arjun Mishra",
        club_name: "Sports Excellence",
        status: "pending",
        timestamp: "1 hour ago"
    },
    {
        id: "NTF003",
        type: "club_request",
        student_name: "Ananya Kumar",
        club_name: "Art & Culture Royale",
        status: "approved",
        timestamp: "Yesterday"
    }
];

export default function Notifications() {
    const { theme } = useAuth();
    const [notifications, setNotifications] = useState(sampleNotifications);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        try {
            const data = await notificationService.getNotifications();
            if (data && data.length > 0) setNotifications(data);
        } catch (error) {
            console.error("Using sample notifications.");
        }
    };

    const handleAction = async (id, action) => {
        try {
            if (action === 'approve') {
                await notificationService.approveNotification(id);
            } else {
                await notificationService.rejectNotification(id);
            }
            fetchNotifications();
        } catch (error) {
            // Local fallback for demo
            setNotifications(notifications.map(n =>
                n.id === id ? { ...n, status: action === 'approve' ? 'approved' : 'rejected' } : n
            ));
        }
    };

    const pendingCount = notifications.filter(n => n.status === 'pending').length;

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between border-b border-white/5 pb-8">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-3">
                        Requests Center
                        {pendingCount > 0 && (
                            <span className="px-3 py-1 bg-blue-600 text-white text-xs font-black rounded-full shadow-lg shadow-blue-500/20">
                                {pendingCount} PENDING
                            </span>
                        )}
                    </h1>
                    <p className="text-slate-500 text-sm mt-1 font-medium">
                        Authorize club enrollments, student registrations, and system access requests.
                    </p>
                </div>
                <button className={`p-3 rounded-xl border ${theme === 'dark' ? 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5' : 'border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50'} transition-all`}>
                    <Bell size={24} />
                </button>
            </div>

            <div className="space-y-4">
                {notifications.map((notif) => (
                    <div
                        key={notif.id}
                        className={`group p-6 rounded-3xl border transition-all hover:scale-[1.01] ${theme === 'dark'
                                ? 'bg-slate-900 border-white/10 hover:border-blue-500/30'
                                : 'bg-white border-slate-200 shadow-sm hover:border-blue-500/30'
                            }`}
                    >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex gap-4">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${notif.status === 'pending' ? 'bg-blue-500/10 text-blue-500' :
                                        notif.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500' :
                                            'bg-red-500/10 text-red-500'
                                    }`}>
                                    {notif.status === 'pending' ? <CircleDashed className="animate-spin" size={24} /> :
                                        notif.status === 'approved' ? <CheckCircle2 size={24} /> :
                                            <XCircle size={24} />}
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500">Club Enrollment Request</span>
                                        <div className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                                        <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1"><Clock size={10} /> {notif.timestamp}</span>
                                    </div>
                                    <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                                        {notif.student_name}
                                        <ChevronRight size={16} className="text-slate-400" />
                                        <span className="text-slate-500 font-medium">{notif.club_name}</span>
                                    </h3>
                                    <p className="text-xs text-slate-500 font-medium tracking-wide">
                                        Systems are awaiting authorization to finalize the membership for the academic period 2026.
                                    </p>
                                </div>
                            </div>

                            {notif.status === 'pending' ? (
                                <div className="flex gap-3 shrink-0">
                                    <button
                                        onClick={() => handleAction(notif.id, 'reject')}
                                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${theme === 'dark' ? 'border-red-500/20 text-red-500 hover:bg-red-500/10' : 'border-red-200 text-red-500 hover:bg-red-50'
                                            }`}
                                    >
                                        <X size={16} /> Reject
                                    </button>
                                    <button
                                        onClick={() => handleAction(notif.id, 'approve')}
                                        className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/20 hover:scale-[1.05] active:scale-95"
                                    >
                                        <Check size={16} /> Authorize Access
                                    </button>
                                </div>
                            ) : (
                                <div className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-[0.2em] ${notif.status === 'approved' ? 'text-emerald-500' : 'text-red-500'
                                    }`}>
                                    Operation: {notif.status}
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {notifications.length === 0 && (
                    <div className="py-20 text-center space-y-4">
                        <div className="w-16 h-16 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto text-slate-400">
                            <Bell size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-500">No active notifications</h3>
                    </div>
                )}
            </div>
        </div>
    );
}
