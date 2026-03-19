import { useState, useEffect } from 'react';
import { Users, CheckCircle, Clock, XCircle, Send, Plus, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import BackButton from '../components/BackButton';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8000';

const CLUB_OPTIONS = [
    { name: 'DataScience Society', description: 'Explore machine learning, AI, and big data analytics through hands-on projects.' },
    { name: 'Robotics Club (RoboX)', description: 'Design, build, and program autonomous robots for national competitions.' },
    { name: 'Coding League', description: 'Advanced competitive programming, algorithms research, and quarterly hackathons.' },
    { name: 'Sports Council', description: 'Coordinating inter-college physical tournaments and campus fitness initiatives.' },
    { name: 'Arts & Culture', description: 'Promoting creative expression through music, drama, and institutional festivals.' },
    { name: 'CryptoClub', description: 'DeFi research, blockchain implementation, and Web3 ecosystem analysis.' },
    { name: 'Photography Guild', description: 'Advanced visual storytelling, campus journalism, and digital media production.' },
    { name: 'Debate Society', description: 'Public speaking, Model United Nations (MUN), and logic-based competitions.' },
];

export default function ModuleClubs() {
    const { user, theme } = useAuth();
    const [myClubs, setMyClubs] = useState([]);
    const [applying, setApplying] = useState(null);
    const [toast, setToast] = useState(null);
    const studentId = 'STU0001'; // Demo student ID
    const studentName = user?.displayName || user?.email?.split('@')[0] || 'Student';

    const fetchMyClubs = async () => {
        try {
            const res = await fetch(`${API_BASE}/clubs/${studentId}`);
            if (res.ok) {
                const data = await res.json();
                setMyClubs(data);
            }
        } catch (err) {
            console.error('Failed to fetch clubs:', err);
        }
    };

    useEffect(() => {
        fetchMyClubs();
    }, []);

    const handleApply = async (clubName) => {
        setApplying(clubName);
        try {
            const res = await fetch(`${API_BASE}/clubs/apply`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    student_id: studentId,
                    student_name: studentName,
                    club_name: clubName,
                }),
            });

            if (res.ok) {
                showToast(`Application sent to ${clubName}`, 'success');
                fetchMyClubs();
            } else {
                const data = await res.json();
                showToast(data.detail || 'Already applied', 'warning');
            }
        } catch (err) {
            console.error('Apply failed:', err);
            showToast('Submission failure', 'error');
        }
        setApplying(null);
    };

    const showToast = (message, type) => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const getClubStatus = (clubName) => {
        const app = myClubs.find(c => c.club_name === clubName);
        return app ? app.status : null;
    };

    return (
        <div className="space-y-10 max-w-6xl mx-auto">
            <BackButton />

            {/* Clean Enterprise Toast */}
            {toast && (
                <div className={`
                    fixed top-20 right-8 z-[100] px-6 py-3 rounded-xl border shadow-xl flex items-center gap-3 animate-in slide-in-from-right-10 duration-500
                    ${toast.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500'
                        : 'bg-rose-500/10 border-rose-500/50 text-rose-500'
                    }
                `}>
                    <ShieldCheck size={18} />
                    <span className="text-sm font-semibold tracking-wide">{toast.message}</span>
                </div>
            )}

            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
                        <Users className="text-emerald-500" size={32} />
                        Campus Organizations
                    </h1>
                    <p className="text-sm text-slate-500 mt-1 max-w-xl leading-relaxed">
                        Engage with specialized student communities. Memberships provide exclusive networking, project access, and institutional recognition.
                    </p>
                </div>
            </div>

            {/* ACTIVE MEMBERSHIPS */}
            {myClubs.filter(c => c.status === 'approved').length > 0 && (
                <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase text-slate-500 tracking-[0.2em] flex items-center gap-2">
                        <CheckCircle size={16} className="text-emerald-500" /> Active Verified Memberships
                    </h3>
                    <div className="flex flex-wrap gap-3">
                        {myClubs.filter(c => c.status === 'approved').map(c => (
                            <div
                                key={c.id}
                                className={`px-4 py-2 rounded-xl border flex items-center gap-2 shadow-sm transition-all hover:scale-[1.02] ${theme === 'dark' ? 'bg-slate-900 border-emerald-500/20 text-emerald-500' : 'bg-white border-emerald-100 text-emerald-600'}`}
                            >
                                <CheckCircle size={14} />
                                <span className="text-sm font-bold tracking-tight">{c.club_name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* EXPLORE DIRECTORY */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase text-slate-500 tracking-[0.2em]">Explore Community Directory</h3>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                        <Info size={12} /> Membership requires institutional approval
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {CLUB_OPTIONS.map((club) => {
                        const status = getClubStatus(club.name);
                        const isPending = status === 'pending';
                        const isApproved = status === 'approved';
                        const isRejected = status === 'rejected';

                        return (
                            <div
                                key={club.name}
                                className={`
                                    group flex flex-col p-6 rounded-2xl border transition-all duration-300
                                    ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:border-emerald-500/30' : 'bg-white border-slate-200 hover:border-emerald-500/30 shadow-sm hover:shadow-md'}
                                    ${isApproved ? 'ring-1 ring-emerald-500/20' : ''}
                                `}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="space-y-1">
                                        <h4 className="text-lg font-bold group-hover:text-emerald-500 transition-colors tracking-tight">{club.name}</h4>
                                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                                            {club.description}
                                        </p>
                                    </div>

                                    {status && (
                                        <div className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border
                                            ${isApproved ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' :
                                                isPending ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' :
                                                    'bg-rose-500/10 border-rose-500/20 text-rose-500'}
                                        `}>
                                            {status}
                                        </div>
                                    )}
                                </div>

                                <div className="mt-auto pt-6 flex items-center justify-between">
                                    {!status && (
                                        <button
                                            className="w-full flex items-center justify-center gap-2 bg-slate-100 dark:bg-white/5 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white py-2 rounded-lg text-xs font-bold transition-all group-hover:shadow-lg group-hover:shadow-emerald-500/10"
                                            onClick={() => handleApply(club.name)}
                                            disabled={applying === club.name}
                                        >
                                            {applying === club.name ? (
                                                <div className="flex items-center gap-2"><Clock size={14} className="animate-spin" /> Submitting...</div>
                                            ) : (
                                                <><Send size={14} /> Join Organization</>
                                            )}
                                        </button>
                                    )}

                                    {isPending && (
                                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-amber-500">
                                            <Clock size={14} /> Application in Queue
                                        </div>
                                    )}

                                    {isApproved && (
                                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-500 px-3 py-1 bg-emerald-500/5 rounded-full ring-1 ring-emerald-500/10">
                                            <ShieldCheck size={14} /> Verified Member
                                        </div>
                                    )}

                                    {isRejected && (
                                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-rose-500">
                                            <XCircle size={14} /> Selection Declined
                                        </div>
                                    )}

                                    {!status && <ArrowRight size={14} className="text-slate-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
