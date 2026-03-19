import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
    createUserWithEmailAndPassword,
    updateProfile
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../firebase";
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
    UserPlus,
    CheckCircle2,
    Check
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
    const navigate = useNavigate();
    const { theme } = useAuth();

    // FORM STATE
    const [regRole, setRegRole] = useState("student"); // "student" or "faculty"
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [department, setDepartment] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // UI STATE
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const [isFormVisible, setIsFormVisible] = useState(false);

    const departments = [
        "Computer Science",
        "Information Technology",
        "Electrical Engineering",
        "Mechanical Engineering",
        "Business Administration",
        "Biotechnology"
    ];

    useEffect(() => {
        setIsFormVisible(true);
    }, []);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (regRole === "faculty" && !department) {
            setError("Please select your department");
            return;
        }

        setLoading(true);
        try {
            // 1. Create user in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // 2. Update Auth Profile
            await updateProfile(user, { displayName: name });

            // 3. Create user document in Firestore
            await setDoc(doc(db, "users", user.uid), {
                name: name,
                email: email,
                role: regRole,
                department: regRole === "faculty" ? department : null,
                createdAt: serverTimestamp()
            });

            setSuccess("Account created successfully!");
            setTimeout(() => {
                if (regRole === "faculty") navigate("/faculty-dashboard");
                else navigate("/student");
            }, 2000);
        } catch (err) {
            console.error("Registration error:", err);
            setError(err.message || "Failed to create account");
            setLoading(false);
        }
    };

    return (
        <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-500 ${theme === 'dark' ? 'bg-black' : 'bg-slate-50'}`}>
            {/* Background Decorative Blobs */}
            <div className={`fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-20 pointer-events-none ${theme === 'dark' ? 'bg-blue-500' : 'bg-blue-300'}`} />
            <div className={`fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-20 pointer-events-none ${theme === 'dark' ? 'bg-purple-500' : 'bg-purple-300'}`} />

            <div className={`w-full max-w-[500px] space-y-8 relative transition-all duration-700 transform ${isFormVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                {/* LOGO AREA */}
                <div className="text-center">
                    <div className="inline-flex p-4 rounded-3xl bg-blue-600/10 border border-blue-500/20 mb-6 group hover:scale-110 transition-transform duration-300 shadow-xl shadow-blue-500/5">
                        <BrainCircuit size={48} className="text-blue-500 group-hover:rotate-12 transition-transform" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tight text-gradient">Join AcademX</h1>
                    <p className={`mt-2 font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>The Future of Academic Excellence</p>
                </div>

                {/* ROLE PICKER */}
                <div className={`p-1 rounded-2xl flex relative ${theme === 'dark' ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'}`}>
                    <div
                        className={`absolute top-1 left-1 bottom-1 w-[calc(50%-4px)] rounded-xl transition-all duration-300 transform shadow-lg ${regRole === "student" ? "translate-x-0 bg-blue-600" : "translate-x-full bg-purple-600"
                            }`}
                    />
                    <button
                        type="button"
                        onClick={() => setRegRole("student")}
                        className={`flex-1 py-3 text-sm font-bold relative z-10 transition-colors duration-300 flex items-center justify-center gap-2 ${regRole === "student" ? "text-white" : theme === 'dark' ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-700"
                            }`}
                    >
                        <User size={18} /> Student Account
                    </button>
                    <button
                        type="button"
                        onClick={() => setRegRole("faculty")}
                        className={`flex-1 py-3 text-sm font-bold relative z-10 transition-colors duration-300 flex items-center justify-center gap-2 ${regRole === "faculty" ? "text-white" : theme === 'dark' ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-700"
                            }`}
                    >
                        <Briefcase size={18} /> Faculty Account
                    </button>
                </div>

                {/* GLASS CARD */}
                <div className={`backdrop-blur-2xl rounded-3xl p-8 sm:p-10 shadow-2xl border transition-all duration-500 ${theme === 'dark'
                    ? 'bg-slate-900/60 border-white/5 shadow-black/50'
                    : 'bg-white border-slate-200 shadow-slate-200/50'
                    }`}>
                    <form onSubmit={handleRegister} className="space-y-6">
                        {/* NAME */}
                        <div className="space-y-2">
                            <label className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Full Name</label>
                            <div className="relative group">
                                <UserPlus size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    className={`w-full pl-12 pr-4 h-14 rounded-2xl text-sm transition-all border outline-none ${theme === 'dark'
                                        ? 'bg-slate-800/50 border-slate-700 text-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5'
                                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5'
                                        }`}
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* EMAIL */}
                        <div className="space-y-2">
                            <label className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Email Address</label>
                            <div className="relative group">
                                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input
                                    type="email"
                                    required
                                    placeholder="name@university.edu"
                                    className={`w-full pl-12 pr-4 h-14 rounded-2xl text-sm transition-all border outline-none ${theme === 'dark'
                                        ? 'bg-slate-800/50 border-slate-700 text-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5'
                                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5'
                                        }`}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* DEPARTMENT (FACULTY ONLY) */}
                        <div className={`space-y-2 overflow-hidden transition-all duration-300 ${regRole === 'faculty' ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                            <label className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Department</label>
                            <div className="relative group">
                                <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-500 transition-colors" />
                                <select
                                    required={regRole === 'faculty'}
                                    className={`w-full pl-12 pr-4 h-14 rounded-2xl text-sm transition-all border outline-none appearance-none ${theme === 'dark'
                                        ? 'bg-slate-800/50 border-slate-700 text-white focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/5'
                                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/5'
                                        }`}
                                    value={department}
                                    onChange={(e) => setDepartment(e.target.value)}
                                >
                                    <option value="" disabled className={theme === 'dark' ? 'bg-black' : 'bg-white'}>Select Department</option>
                                    {departments.map(dept => (
                                        <option key={dept} value={dept} className={theme === 'dark' ? 'bg-black' : 'bg-white'}>{dept}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* PASSWORDS */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Password</label>
                                <div className="relative group">
                                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        placeholder="••••"
                                        className={`w-full pl-12 pr-4 h-14 rounded-2xl text-sm transition-all border outline-none ${theme === 'dark'
                                            ? 'bg-slate-800/50 border-slate-700 text-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5'
                                            : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5'
                                            }`}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className={`text-xs font-bold uppercase tracking-widest ml-1 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Confirm</label>
                                <div className="relative group">
                                    <Check size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        placeholder="••••"
                                        className={`w-full pl-12 pr-4 h-14 rounded-2xl text-sm transition-all border outline-none ${theme === 'dark'
                                            ? 'bg-slate-800/50 border-slate-700 text-white focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5'
                                            : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5'
                                            }`}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* MESSAGES */}
                        {error && (
                            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-medium animate-in fade-in slide-in-from-top-2 duration-300">
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-medium animate-in fade-in slide-in-from-top-2 duration-300 flex items-center gap-2">
                                <CheckCircle2 size={16} /> {success}
                            </div>
                        )}

                        {/* SUBMIT BUTTON */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full h-14 rounded-2xl font-black text-white shadow-xl transition-all flex items-center justify-center gap-3 active:scale-[0.98] ${regRole === "student"
                                ? "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20"
                                : "bg-purple-600 hover:bg-purple-500 shadow-purple-500/20"
                                } ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
                        >
                            {loading ? (
                                <Loader2 size={24} className="animate-spin" />
                            ) : (
                                <>
                                    Create Account <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    {/* FOOTER */}
                    <div className="mt-10 text-center">
                        <p className={`text-sm ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className={`font-bold transition-colors ${regRole === 'student' ? 'text-blue-500 hover:text-blue-400' : 'text-purple-500 hover:text-purple-400'}`}
                            >
                                Log In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
