import React from 'react';
import {
    ClipboardCheck,
    Calendar,
    AlertCircle,
    CheckCircle2,
    XCircle,
    Info,
    ChevronRight,
    TrendingUp
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const attendanceData = [
    {
        subject: 'Data Structures & Algorithms',
        code: 'CS401',
        attended: 38,
        total: 45,
        leaves: ['2026-02-12', '2026-02-18', '2026-03-01']
    },
    {
        subject: 'Database Management Systems',
        code: 'CS402',
        attended: 42,
        total: 45,
        leaves: ['2026-02-10']
    },
    {
        subject: 'Operating Systems',
        code: 'CS403',
        attended: 32,
        total: 45,
        leaves: ['2026-02-05', '2026-02-15', '2026-02-22', '2026-02-28', '2026-03-02']
    },
    {
        subject: 'Computer Networks',
        code: 'CS404',
        attended: 40,
        total: 45,
        leaves: ['2026-02-20', '2026-03-01']
    },
    {
        subject: 'Software Engineering',
        code: 'CS405',
        attended: 44,
        total: 45,
        leaves: []
    }
];

export default function StudentAttendance() {
    const { theme } = useAuth();

    const calculatePercentage = (attended, total) => {
        return ((attended / total) * 100).toFixed(1);
    };

    const isEligible = (percentage) => percentage >= 75;

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                        Attendance <span className="text-blue-500">Analytics</span>
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">
                        Monitor your academic presence and exam eligibility status.
                    </p>
                </div>

                <div className={`p-4 rounded-2xl border flex items-center gap-4 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Overall Presense</p>
                        <p className="text-xl font-black text-slate-900 dark:text-white">88.4%</p>
                    </div>
                </div>
            </div>

            {/* Eligibility Banner */}
            <div className={`p-6 rounded-3xl border flex items-center gap-6 ${theme === 'dark' ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-emerald-50 border-emerald-100'}`}>
                <div className="p-4 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 size={32} />
                </div>
                <div className="flex-1">
                    <h2 className="text-lg font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-tight">Exam Eligibility: AUTHORED</h2>
                    <p className="text-sm text-emerald-700/70 dark:text-emerald-400/70 font-medium">Your current attendance across all modules exceeds the mandatory 75% threshold fixed by the academic board.</p>
                </div>
                <div className="hidden md:block">
                    <div className="text-[10px] font-black uppercase tracking-widest text-emerald-600/50 mb-1">Criteria</div>
                    <div className="text-sm font-black text-emerald-600 underline underline-offset-4 decoration-2">MIN 75% REQ.</div>
                </div>
            </div>

            {/* Subject-wise Cards */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {attendanceData.map((item, idx) => {
                    const percentage = calculatePercentage(item.attended, item.total);
                    const eligible = isEligible(percentage);

                    return (
                        <div key={idx} className={`group p-8 rounded-3xl border transition-all hover:scale-[1.01] ${theme === 'dark' ? 'bg-slate-900 border-white/10 hover:border-blue-500/30' : 'bg-white border-slate-200 shadow-sm hover:border-blue-500/30'}`}>
                            <div className="flex justify-between items-start mb-8">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-500">{item.code}</span>
                                        <div className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Academic Period 2026</span>
                                    </div>
                                    <h3 className="text-xl font-black tracking-tight group-hover:text-blue-500 transition-colors uppercase">{item.subject}</h3>
                                </div>
                                <div className={`text-2xl font-black ${eligible ? 'text-emerald-500' : 'text-rose-500'}`}>
                                    {percentage}%
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="relative h-2 w-full bg-slate-100 dark:bg-white/5 rounded-full mb-8 overflow-hidden">
                                <div
                                    className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ${eligible ? 'bg-emerald-500' : 'bg-rose-500'}`}
                                    style={{ width: `${percentage}%` }}
                                />
                                <div
                                    className="absolute top-0 h-full border-r-2 border-slate-400/30 z-10"
                                    style={{ left: '75%' }}
                                    title="Eligibility Threshold (75%)"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Session Roster</p>
                                    <div className="flex items-center gap-6">
                                        <div className="text-center">
                                            <div className="text-xl font-black">{item.attended}</div>
                                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Attended</div>
                                        </div>
                                        <div className="w-px h-8 bg-slate-200 dark:bg-white/10" />
                                        <div className="text-center">
                                            <div className="text-xl font-black text-slate-400">{item.total}</div>
                                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Total</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Absence History</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {item.leaves.length > 0 ? item.leaves.map((date, dIdx) => (
                                            <div key={dIdx} className="px-2 py-1 rounded-md bg-rose-500/10 text-rose-500 text-[9px] font-black tracking-tighter border border-rose-500/20">
                                                {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                            </div>
                                        )) : (
                                            <div className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500 text-[9px] font-black tracking-tighter border border-emerald-500/20 whitespace-nowrap">
                                                PERFECT RECORD
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {!eligible && (
                                <div className="mt-8 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3">
                                    <AlertCircle className="text-rose-500 shrink-0" size={18} />
                                    <p className="text-[11px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wide">
                                        Critical: Below 75% criteria. Ineligible for {item.subject} End-Sem examination.
                                    </p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* General Info */}
            <div className={`p-8 rounded-3xl border border-dashed ${theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'}`}>
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl shrink-0">
                        <Info size={20} />
                    </div>
                    <div className="space-y-2">
                        <h4 className="text-sm font-black uppercase tracking-widest">Academic Regulation 4.2</h4>
                        <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                            Minimum attendance of 75% is required in each course to be eligible to appear in the end-semester examinations.
                            Medical leaves must be approved by the department head within 7 days of absence to be reflected in the processed ratio.
                        </p>
                        <button className="flex items-center gap-1 text-[10px] font-black text-blue-500 uppercase tracking-widest hover:gap-2 transition-all">
                            View Detailed Policy <ChevronRight size={12} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
