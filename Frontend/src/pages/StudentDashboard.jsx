import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, Ticket, Map, Calendar, ArrowRight, Users } from 'lucide-react';

export default function StudentDashboard() {
    const modules = [
        {
            title: 'Academic Calendar',
            desc: 'View academic schedules, exams, and crucial events.',
            icon: Calendar,
            link: '/module/calendar',
            color: 'text-amber-500',
            bg: 'bg-amber-500/10'
        },
        {
            title: 'Hall Ticket',
            desc: 'Generate QR-enabled exam passes and download as PDF.',
            icon: Ticket,
            link: '/module/hall-ticket',
            color: 'text-purple-500',
            bg: 'bg-purple-500/10'
        },
        {
            title: 'Seating Allocation',
            desc: 'View your designated seat and exam hall location in real-time.',
            icon: Map,
            link: '/module/seating',
            color: 'text-emerald-500',
            bg: 'bg-emerald-500/10'
        },
        {
            title: 'Syllabus Mind Map',
            desc: 'Transform your syllabus into interactive visual study nodes.',
            icon: BrainCircuit,
            link: '/module/mind-map',
            color: 'text-blue-500',
            bg: 'bg-blue-500/10'
        },
        {
            title: 'Club Activities',
            desc: 'Join campus clubs, apply for memberships, and track status.',
            icon: Users,
            link: '/module/clubs',
            color: 'text-emerald-500',
            bg: 'bg-emerald-500/10'
        }
    ];

    return (
        <div className="space-y-12 py-4">
            <div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
                    Institutional <span className="text-blue-500">Workspace</span>
                </h1>
                <p className="text-sm text-slate-500 mt-2 font-medium tracking-wide">
                    Orchestrate your academic lifecycle, from real-time schedules to secure examination access.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                {modules.map((mod, idx) => (
                    <Link
                        to={mod.link}
                        key={idx}
                        className={`group relative border transition-all shadow-sm hover:shadow-xl hover:scale-[1.02] active:scale-95 p-8 rounded-3xl ${idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''} ${'bg-white dark:bg-slate-900 border-slate-200 dark:border-white/5'}`}
                    >
                        <div className="flex justify-between items-start mb-10">
                            <div className={`p-4 rounded-2xl ${mod.bg} ${mod.color} shadow-lg shadow-inherit/20`}>
                                <mod.icon size={28} />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 bg-slate-100 dark:bg-white/5 px-3 py-1.5 rounded-full">
                                Terminal
                            </span>
                        </div>

                        <div className="space-y-3 mb-10">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors tracking-tight">
                                {mod.title}
                            </h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                {mod.desc}
                            </p>
                        </div>

                        <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-blue-500 group-hover:gap-5 transition-all">
                            Access Module <ArrowRight size={16} />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
