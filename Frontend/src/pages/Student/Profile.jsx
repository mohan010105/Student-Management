import React, { useState } from 'react';
import { updateProfile } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Building2,
    Briefcase,
    GraduationCap,
    ShieldCheck,
    Edit3,
    Camera,
    Save,
    Calendar,
    Award,
    BookOpen,
    Lock,
    TrendingUp,
    Activity
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function StudentProfile() {
    const { user, role, department, theme } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    // Mock data for extended profile details
    const [profileData, setProfileData] = useState({
        name: user?.displayName || 'Ishwarya Bhat',
        email: user?.email || 'ishwaryabhat@academx.edu',
        phone: '+91 98765 43210',
        reg_no: 'AX202610042',
        department: department || 'Computer Science Engineering',
        semester: '6th Semester',
        gpa: '9.2 / 10.0',
        batch: '2023 - 2027',
        blood_group: 'O+',
        dob: 'May 14, 2005',
        address: 'Academic Hostel, Block B, Room 402, AcademX Campus',
        mentor: 'Dr. Alice Morgan',
        achievements: [
            'Dean\'s List - Semester 4 & 5',
            '1st Place - Tech Innovators Hackathon',
            'Certified Cloud Practitioner (AWS)'
        ]
    });

    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        try {
            // 1. Update Firebase Auth displayName
            if (auth.currentUser) {
                await updateProfile(auth.currentUser, { displayName: profileData.name });
            }
            // 2. Update Firestore users document
            if (user?.uid) {
                const userRef = doc(db, 'users', user.uid);
                await updateDoc(userRef, {
                    name: profileData.name,
                    phone: profileData.phone,
                    address: profileData.address,
                });
            }
            setIsEditing(false);
            alert("Profile updated successfully!");
        } catch (error) {
            console.error('Error updating profile:', error);
            alert("Failed to update profile. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">

            {/* Header / Cover Section */}
            <div className="relative group mb-6 md:mb-8">
                <div className={`h-64 md:h-72 w-full rounded-[2.5rem] overflow-hidden relative ${theme === 'dark' ? 'bg-slate-900 border border-white/5' : 'bg-slate-100 border border-slate-200 z-0'}`}>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20" />
                    <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px]" />
                </div>

                {/* Profile Header Wrapper */}
                <div className="absolute bottom-6 md:bottom-10 left-8 md:left-12 flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-8 z-10 w-full md:w-auto pr-8 md:pr-0">
                    {/* Avatar */}
                    <div className="relative shrink-0">
                        <div className={`w-32 h-32 md:w-36 md:h-36 rounded-[2rem] border-8 flex items-center justify-center overflow-hidden transition-all group/avatar shadow-2xl ${theme === 'dark' ? 'bg-slate-950 border-slate-950 shadow-black/50' : 'bg-white border-white shadow-slate-200'}`}>
                            {user?.photoURL ? (
                                <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-16 h-16 text-slate-300 dark:text-slate-600" />
                            )}
                            <button className="absolute inset-0 bg-black/40 text-white opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center transition-opacity backdrop-blur-sm">
                                <Camera size={24} />
                            </button>
                        </div>
                        {/* Status Indicator */}
                        <div className={`absolute bottom-2 right-2 md:bottom-3 md:right-3 w-5 h-5 md:w-6 md:h-6 bg-emerald-500 border-4 rounded-full shadow-lg ${theme === 'dark' ? 'border-slate-950' : 'border-white'}`} title="Academic Status: Active" />
                    </div>

                    {/* Personal Details */}
                    <div className="pb-2 md:pb-4 text-center md:text-left space-y-2">
                        <h1 className="text-3xl md:text-[2.5rem] font-black tracking-tight text-slate-900 dark:text-white uppercase leading-none">
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="name"
                                    value={profileData.name}
                                    onChange={handleChange}
                                    className="bg-transparent border-b-2 border-blue-500 outline-none w-full max-w-sm sm:max-w-md pb-1"
                                    autoFocus
                                />
                            ) : (
                                profileData.name
                            )}
                        </h1>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                            <span className="px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-black rounded-full border border-blue-500/20 tracking-[0.2em] uppercase">
                                {profileData.reg_no}
                            </span>
                            <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                            <span className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">
                                {profileData.department}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="absolute top-6 md:top-8 right-6 md:right-8 flex gap-3 z-10">
                    {isEditing ? (
                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 transition-all active:scale-95 disabled:opacity-50"
                        >
                            <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    ) : (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest border border-white/20 transition-all active:scale-95"
                        >
                            <Edit3 size={16} /> Edit Identity
                        </button>
                    )}
                </div>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* Left Column: Core Stats */}
                <div className="lg:col-span-1 space-y-8">

                    {/* Academic Performance Card */}
                    <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-2xl shadow-black/20' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex items-center gap-3 mb-8">
                            <GraduationCap className="text-blue-500" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Academic Standing</h3>
                        </div>

                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Current GPA</p>
                                    <p className="text-4xl font-black text-blue-500">{profileData.gpa.split(' / ')[0]}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Semester</p>
                                    <p className="text-xl font-black">{profileData.semester.split(' ')[0]}</p>
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit">
                                <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-2">Mentor Assignment</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                                        <Briefcase size={14} />
                                    </div>
                                    <p className="text-sm font-bold uppercase tracking-tight">{profileData.mentor}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Achievements List */}
                    <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <Award className="text-amber-500" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Recognition Vault</h3>
                        </div>
                        <div className="space-y-4">
                            {profileData.achievements.map((item, i) => (
                                <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0 group-hover:scale-150 transition-transform" />
                                    <p className="text-xs font-bold leading-relaxed">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Detailed Info Sections */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Identity & Registry Details */}
                    <div className={`p-10 rounded-[2.5rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-2xl' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex justify-between items-center mb-10 pb-6 border-b border-inherit">
                            <h3 className="text-lg font-black uppercase tracking-widest flex items-center gap-3">
                                <ShieldCheck size={24} className="text-blue-500" />
                                Registry Information
                            </h3>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Section 1.0 Identity</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-6">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Official Email Address</label>
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit transition-all focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                                        <Mail size={18} className="text-slate-400 shrink-0" />
                                        {isEditing ? (
                                            <input type="email" name="email" value={profileData.email} onChange={handleChange} className="bg-transparent outline-none w-full text-sm font-bold tracking-tight text-slate-900 dark:text-white" />
                                        ) : (
                                            <p className="text-sm font-bold tracking-tight overflow-hidden text-ellipsis">{profileData.email}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Secured Contact Vector</label>
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit transition-all focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                                        <Phone size={18} className="text-slate-400 shrink-0" />
                                        {isEditing ? (
                                            <input type="text" name="phone" value={profileData.phone} onChange={handleChange} className="bg-transparent outline-none w-full text-sm font-bold tracking-tight text-slate-900 dark:text-white" />
                                        ) : (
                                            <p className="text-sm font-bold tracking-tight">{profileData.phone}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Academic Batch Alignment</label>
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit">
                                        <Calendar size={18} className="text-slate-400" />
                                        <p className="text-sm font-bold tracking-tight">{profileData.batch}</p>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Physiological Data (Blood Group)</label>
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit transition-all focus-within:border-rose-500 focus-within:ring-1 focus-within:ring-rose-500">
                                        <Activity size={18} className="text-rose-400 shrink-0" />
                                        {isEditing ? (
                                            <input type="text" name="blood_group" value={profileData.blood_group} onChange={handleChange} className="bg-transparent outline-none w-full text-sm font-bold tracking-tight text-rose-500" />
                                        ) : (
                                            <p className="text-sm font-bold tracking-tight text-rose-500">{profileData.blood_group}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Residential Registry Entry</label>
                            <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit transition-all focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                                <MapPin size={18} className="text-slate-400 mt-0.5 shrink-0" />
                                {isEditing ? (
                                    <textarea name="address" value={profileData.address} onChange={handleChange} rows="2" className="bg-transparent outline-none w-full text-sm font-bold tracking-tight leading-relaxed text-slate-900 dark:text-white resize-none" />
                                ) : (
                                    <p className="text-sm font-bold tracking-tight leading-relaxed">{profileData.address}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick Settings & Security */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div
                            onClick={() => alert("Initiating Secure Access Protocol. Redirecting to Credential Management...")}
                            className={`p-8 rounded-[2rem] border flex items-center justify-between group cursor-pointer transition-all hover:border-blue-500/50 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl group-hover:scale-110 transition-transform">
                                    <Lock size={20} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-black uppercase tracking-widest">Access Credentials</h4>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Update Security Phase</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                                <Edit3 size={14} />
                            </div>
                        </div>

                        <div
                            onClick={() => alert("Fetching historical session logs and geographic access records...")}
                            className={`p-8 rounded-[2rem] border flex items-center justify-between group cursor-pointer transition-all hover:border-emerald-500/50 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl group-hover:scale-110 transition-transform">
                                    <BookOpen size={20} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-black uppercase tracking-widest">System Logs</h4>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">View Active Session Data</p>
                                </div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-emerald-500 transition-colors">
                                <ShieldCheck size={14} />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Footer Disclaimer */}
            <div className="text-center pt-10 border-t border-white/5">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] opacity-40">
                    Officially Verified • AcademX Platform Governance © 2026
                </p>
            </div>
        </div>
    );
}
