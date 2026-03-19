import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Ticket, ArrowRight, Activity, ShieldAlert, BrainCircuit, BarChart3, Clock } from 'lucide-react';

export default function AdminDashboard() {
    const modules = [
        {
            title: 'Academic Calendar',
            desc: 'Plan and finalize academic sessions, exams, and institutional holidays.',
            icon: Calendar,
            link: '/module/calendar',
            badge: 'Global System',
            color: 'text-amber-500',
            bg: 'bg-amber-500/10'
        },
        {
            title: 'Review Club Events',
            desc: 'Approve or reject student club activities. Approvals map directly to the Calendar.',
            icon: Users,
            link: '/module/club-event',
            badge: '4 Pending Reviews',
            color: 'text-purple-500',
            bg: 'bg-purple-500/10'
        },
        {
            title: 'Exams & Seating',
            desc: 'Oversee automatic hall ticket generation and examination constraints.',
            icon: Ticket,
            link: '/module/hall-ticket',
            badge: 'System Active',
            color: 'text-emerald-500',
            bg: 'bg-emerald-500/10'
        },
        {
            title: 'Student Intervention',
            desc: 'Analyze ML datasets to identify at-risk students and predict academic outcomes.',
            icon: BrainCircuit,
            link: '/module/intervention',
            badge: 'AI Powered',
            color: 'text-blue-500',
            bg: 'bg-blue-500/10'
        }
    ];

    const stats = [
        { label: 'API Services', val: 'Operational', icon: Activity, color: 'text-emerald-500' },
        { label: 'Algorithm Warnings', val: '2 Active in Block B', icon: ShieldAlert, color: 'text-rose-500' },
        { label: 'Tickets Today', val: '14,502 Processed', icon: Ticket, color: 'text-blue-500' }
    ];

    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
                    Admin Control <span className="text-blue-500">Center</span>
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                    Monitor institutional operations and approve student requests.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {modules.map((mod, idx) => (
                    <Link
                        to={mod.link}
                        key={idx}
                        className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl p-8 hover:border-blue-500/50 hover:shadow-lg transition-all"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={`p-4 rounded-xl ${mod.bg} ${mod.color}`}>
                                <mod.icon size={28} />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-100 dark:bg-white/5 px-2.5 py-1 rounded">
                                {mod.badge}
                            </span>
                        </div>

                        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3 group-hover:text-blue-500 transition-colors">
                            {mod.title}
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8 line-clamp-2 leading-relaxed">
                            {mod.desc}
                        </p>

                        <div className="flex items-center gap-2 text-xs font-bold text-blue-500 group-hover:gap-3 transition-all tracking-wider uppercase">
                            Access Module <ArrowRight size={16} />
                        </div>
                    </Link>
                ))}
            </div>

            <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                    <BarChart3 size={20} className="text-slate-400" /> System Integrity
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className={`p-2 rounded-lg bg-slate-100 dark:bg-white/5`}>
                                    <stat.icon size={18} className={stat.color} />
                                </div>
                                <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                                    {stat.label}
                                </span>
                            </div>
                            <p className="text-lg font-bold text-slate-900 dark:text-white">
                                {stat.val}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
