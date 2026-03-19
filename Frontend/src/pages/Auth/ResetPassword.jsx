import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../../firebase';
import { sendPasswordResetEmail } from 'firebase/auth';
import {
    ShieldCheck,
    Mail,
    Loader2,
    ChevronRight,
    ArrowLeft
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ResetPassword() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const { theme } = useAuth();
    const navigate = useNavigate();

    const handleReset = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            await sendPasswordResetEmail(auth, email);
            setSuccess("Recovery link dispatched! Please check your academic inbox.");
        } catch (err) {
            setError(err.message || "Credential recovery failed. Please verify your email.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`min-h-screen flex items-center justify-center p-8 sm:p-12 ${theme === 'dark' ? 'bg-black text-white' : 'bg-slate-50 text-slate-900'}`}>
            <div className="w-full max-w-[480px] space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">

                {/* Branding */}
                <div className="text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-black uppercase tracking-[0.2em]">
                        <ShieldCheck size={14} /> Security Protocol
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-5xl font-semibold tracking-tight">Recover <span className="text-blue-500">Access</span></h1>
                        <p className="text-sm text-slate-500 font-medium tracking-wide">Enter your registry email to receive a recovery link.</p>
                    </div>
                </div>

                {/* Reset Card */}
                <div className={`p-10 sm:p-12 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-2xl' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <form onSubmit={handleReset} className="space-y-10">
                        {/* Email Field */}
                        <div className="space-y-2.5 transition-all">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Registry Email</label>
                            <div className="relative group">
                                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-blue-500" />
                                <input
                                    type="email" required
                                    placeholder="name@university.edu"
                                    value={email} onChange={(e) => setEmail(e.target.value)}
                                    className={`w-full pl-12 pr-4 py-4 text-sm rounded-2xl border bg-inherit outline-none transition-all ${theme === 'dark' ? 'border-white/10 focus:border-blue-500/50 focus:bg-white/5' : 'border-slate-200 focus:border-blue-500/50 focus:bg-slate-50'}`}
                                />
                            </div>
                        </div>

                        {/* Status Messages */}
                        {error && <div className="p-3 text-[11px] font-bold text-rose-500 bg-rose-500/5 border border-rose-500/20 rounded-lg animate-in fade-in slide-in-from-top-1">{error}</div>}
                        {success && <div className="p-3 text-[11px] font-bold text-emerald-500 bg-emerald-500/5 border border-emerald-500/20 rounded-lg animate-in fade-in slide-in-from-top-1">{success}</div>}

                        {/* Action Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl text-sm font-black shadow-xl shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-50 tracking-widest uppercase"
                        >
                            {loading ? <Loader2 size={20} className="animate-spin" /> : <><ShieldCheck size={20} /> Request Recovery Link <ChevronRight size={18} /></>}
                        </button>
                    </form>

                    {/* Footer Nav */}
                    <div className="mt-12 pt-8 border-t border-inherit text-center">
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                            Suddenly Remembered?{" "}
                            <Link to="/login" className="text-blue-500 hover:text-blue-400 decoration-blue-500 transition-colors ml-1">Return to Login</Link>
                        </p>
                    </div>
                </div>

                <div className="text-center pt-8">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] opacity-40">© 2026 AcademX Platform Governance</p>
                </div>
            </div>
        </div>
    );
}
