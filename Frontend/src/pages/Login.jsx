import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail
} from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import {
    BrainCircuit,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    User,
    Briefcase,
    Building2,
    Loader2,
    ShieldCheck,
    ChevronRight
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const navigate = useNavigate();
    const { role: authRole, theme } = useAuth();

    // FORM STATE
    const [loginRole, setLoginRole] = useState("student"); // "student" or "faculty"
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [department, setDepartment] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // UI STATE
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [resetLoading, setResetLoading] = useState(false);
    const [message, setMessage] = useState("");

    const departments = [
        "Computer Science",
        "Information Technology",
        "Electrical Engineering",
        "Mechanical Engineering",
        "Business Administration",
        "Biotechnology"
    ];

    // Handle Auth Redirects
    useEffect(() => {
        if (authRole) {
            if (authRole === "admin") navigate("/admin-dashboard");
            else if (authRole === "faculty") navigate("/faculty-dashboard");
            else navigate("/student");
        }
    }, [authRole, navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (loginRole === "faculty" && !department) {
            setError("Please select your department");
            return;
        }

        setLoading(true);
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data();
                if (data.role !== loginRole && data.role !== "admin") {
                    throw new Error(`Invalid role. This account is registered as a ${data.role}.`);
                }
            } else if (email.toLowerCase() !== 'mohanrajit05@gmail.com') {
                // Fallback: Allow access during development/demo even if Firestore profile is missing
                console.warn("No Firestore profile found, proceeding with selected login role.");
            }
        } catch (err) {
            console.error("Login Error:", err);
            setError(err.message || "Failed to log in");
            setLoading(false);
        }
    };

    const handleForgotPassword = async () => {
        if (!email) {
            setError("Enter your email to reset password");
            return;
        }
        setResetLoading(true);
        try {
            await sendPasswordResetEmail(auth, email);
            setMessage("Password reset link sent to your email");
        } catch (err) {
            setError(err.message);
        }
        setResetLoading(false);
    };

    return (
        <div className={`min-h-screen flex items-center justify-center p-8 sm:p-12 ${theme === 'dark' ? 'bg-black text-white' : 'bg-slate-50 text-slate-900'}`}>
            <div className="w-full max-w-[480px] space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">

                {/* Branding */}
                <div className="text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-[10px] font-black uppercase tracking-[0.2em]">
                        <ShieldCheck size={14} /> Secure Access Gateway
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-5xl font-semibold tracking-tight">AcademX <span className="text-blue-500">Portal</span></h1>
                        <p className="text-sm text-slate-500 font-medium tracking-wide">Professional Governance & Management System</p>
                    </div>
                </div>

                {/* Role Toggle */}
                <div className={`p-1.5 rounded-2xl flex border transition-colors ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <button
                        onClick={() => setLoginRole("student")}
                        className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl text-xs font-bold transition-all ${loginRole === 'student' ? (theme === 'dark' ? 'bg-white/10 text-white border border-white/10 shadow-lg' : 'bg-slate-100 text-slate-900 border border-slate-200 shadow-sm') : 'text-slate-500 hover:text-slate-400 hover:bg-slate-50/50 dark:hover:bg-white/5'}`}
                    >
                        <User size={18} /> Student Entry
                    </button>
                    <button
                        onClick={() => setLoginRole("faculty")}
                        className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl text-xs font-bold transition-all ${loginRole === 'faculty' ? (theme === 'dark' ? 'bg-white/10 text-white border border-white/10 shadow-lg' : 'bg-slate-100 text-slate-900 border border-slate-200 shadow-sm') : 'text-slate-500 hover:text-slate-400 hover:bg-slate-50/50 dark:hover:bg-white/5'}`}
                    >
                        <Briefcase size={18} /> Faculty Entry
                    </button>
                </div>

                {/* Login Card */}
                <div className={`p-10 sm:p-12 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-2xl' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <form onSubmit={handleLogin} className="space-y-10">

                        {/* Email Field */}
                        <div className="space-y-2.5 transition-all">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Academic Email</label>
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

                        {/* Faculty Department */}
                        <div className={`space-y-2.5 overflow-hidden transition-all duration-500 ${loginRole === 'faculty' ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0 pointer-events-none -mt-8'}`}>
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Department Alignment</label>
                            <div className="relative group">
                                <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-blue-500" />
                                <select
                                    required={loginRole === 'faculty'}
                                    value={department} onChange={(e) => setDepartment(e.target.value)}
                                    className={`w-full pl-12 pr-4 py-4 text-sm rounded-2xl border bg-inherit outline-none transition-all ${theme === 'dark' ? 'border-white/10 focus:border-blue-500/50 focus:bg-white/5' : 'border-slate-200 focus:border-blue-500/50 focus:bg-slate-50'}`}
                                >
                                    <option value="" disabled className={theme === 'dark' ? 'bg-black' : 'bg-white'}>Select Department</option>
                                    {departments.map(dept => <option key={dept} value={dept} className={theme === 'dark' ? 'bg-black' : 'bg-white'}>{dept}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-2.5">
                            <div className="flex justify-between px-1">
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Password</label>
                                <Link to="/ResetPassword" className="text-[10px] font-bold text-blue-500 hover:text-blue-400 tracking-wide">Recover Password</Link>
                            </div>
                            <div className="relative group">
                                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors group-focus-within:text-blue-500" />
                                <input
                                    type={showPassword ? "text" : "password"} required
                                    placeholder="••••••••"
                                    value={password} onChange={(e) => setPassword(e.target.value)}
                                    className={`w-full pl-12 pr-12 py-4 text-sm rounded-2xl border bg-inherit outline-none transition-all ${theme === 'dark' ? 'border-white/10 focus:border-blue-500/50 focus:bg-white/5' : 'border-slate-200 focus:border-blue-500/50 focus:bg-slate-50'}`}
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-500">
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Status Messages */}
                        {error && <div className="p-3 text-[11px] font-bold text-rose-500 bg-rose-500/5 border border-rose-500/20 rounded-lg animate-in fade-in slide-in-from-top-1">{error}</div>}
                        {message && <div className="p-3 text-[11px] font-bold text-emerald-500 bg-emerald-500/5 border border-emerald-500/20 rounded-lg animate-in fade-in slide-in-from-top-1">{message}</div>}

                        {/* Action Submit */}
                        <button
                            type="submit"
                            disabled={loading || resetLoading}
                            className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl text-sm font-black shadow-xl shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-50 tracking-widest uppercase"
                        >
                            {loading || resetLoading ? <Loader2 size={20} className="animate-spin" /> : <><ShieldCheck size={20} /> Login <ChevronRight size={18} /></>}
                        </button>
                    </form>

                    {/* Footer Nav */}
                    <div className="mt-12 pt-8 border-t border-inherit text-center">
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                            Not have an account?{" "}
                            <Link to="/register" className="text-blue-500 hover:text-blue-400 decoration-blue-500 transition-colors ml-1">Register</Link>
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
