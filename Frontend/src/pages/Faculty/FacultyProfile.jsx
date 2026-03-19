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
    Activity,
    Users,
    ClipboardCheck,
    FileBarChart,
    Star
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function FacultyProfile() {
    const { user, role, department, theme } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    const [profileData, setProfileData] = useState({
        name: user?.displayName || 'Dr. Rajesh Kumar',
        email: user?.email || 'rajesh.kumar@academx.edu',
        phone: '+91 94567 12345',
        employee_id: 'FAC20260042',
        department: department || 'Computer Science & Engineering',
        designation: 'Associate Professor',
        specialization: 'Machine Learning & Data Science',
        qualification: 'Ph.D. Computer Science (IIT Madras)',
        experience: '12 Years',
        joined: 'August 15, 2014',
        office: 'Room 312, CS Block, 3rd Floor',
        office_hours: 'Mon–Fri, 10:00 AM – 4:00 PM',
        courses_taught: [
            'CS401 — Data Structures & Algorithms',
            'CS502 — Machine Learning',
            'CS605 — Deep Learning & Neural Networks'
        ],
        research_interests: [
            'Natural Language Processing',
            'Computer Vision',
            'Reinforcement Learning',
            'Edge AI & IoT'
        ],
        publications: 24,
        students_mentored: 86,
        conferences_attended: 15,
        achievements: [
            'Best Faculty Award — AcademX 2025',
            'IEEE Research Excellence — 2024',
            'National Innovation Grant — DST India',
            'Published in Nature Machine Intelligence'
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
                    department: profileData.department,
                    designation: profileData.designation,
                    specialization: profileData.specialization,
                    office: profileData.office,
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

    const InfoRow = ({ icon: Icon, label, field, value, iconColor = 'text-blue-500' }) => (
        <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
            <div className={`p-2.5 rounded-xl bg-opacity-10 ${iconColor} shrink-0`}
                style={{ backgroundColor: `${iconColor === 'text-blue-500' ? 'rgba(59,130,246,0.1)' : iconColor === 'text-emerald-500' ? 'rgba(16,185,129,0.1)' : iconColor === 'text-amber-500' ? 'rgba(245,158,11,0.1)' : 'rgba(139,92,246,0.1)'}` }}>
                <Icon size={16} className={iconColor} />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{label}</p>
                {isEditing && field ? (
                    <input
                        type="text"
                        name={field}
                        value={value}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-blue-500 outline-none text-sm font-bold pb-1"
                    />
                ) : (
                    <p className="text-sm font-bold tracking-tight group-hover:text-blue-500 transition-colors">{value}</p>
                )}
            </div>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">

            {/* Header / Cover Section */}
            <div className="relative group mb-6 md:mb-8">
                <div className={`h-64 md:h-72 w-full rounded-[2.5rem] overflow-hidden relative ${theme === 'dark' ? 'bg-slate-900 border border-white/5' : 'bg-slate-100 border border-slate-200 z-0'}`}>
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 via-blue-600/20 to-indigo-600/20" />
                    <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px]" />
                    {/* Decorative elements */}
                    <div className="absolute top-8 right-12 w-20 h-20 rounded-full bg-violet-500/10 blur-2xl" />
                    <div className="absolute bottom-12 right-32 w-16 h-16 rounded-full bg-blue-500/10 blur-2xl" />
                </div>

                {/* Profile Header */}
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
                        {/* Status */}
                        <div className={`absolute bottom-2 right-2 md:bottom-3 md:right-3 w-5 h-5 md:w-6 md:h-6 bg-emerald-500 border-4 rounded-full shadow-lg ${theme === 'dark' ? 'border-slate-950' : 'border-white'}`} title="Status: Active" />
                    </div>

                    {/* Name & Designation */}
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
                            <span className="px-3 py-1 bg-violet-500/10 text-violet-600 dark:text-violet-400 text-[10px] font-black rounded-full border border-violet-500/20 tracking-[0.2em] uppercase">
                                {profileData.employee_id}
                            </span>
                            <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                            <span className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">
                                {profileData.designation}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Edit Button */}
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
                            <Edit3 size={16} /> Edit Profile
                        </button>
                    )}
                </div>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* Left Column: Stats & Achievements */}
                <div className="lg:col-span-1 space-y-8">

                    {/* Quick Stats */}
                    <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-2xl shadow-black/20' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex items-center gap-3 mb-8">
                            <TrendingUp className="text-blue-500" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Faculty Overview</h3>
                        </div>
                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Publications</p>
                                    <p className="text-4xl font-black text-blue-500">{profileData.publications}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Experience</p>
                                    <p className="text-xl font-black">{profileData.experience}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
                                    <Users className="mx-auto text-emerald-500 mb-2" size={20} />
                                    <p className="text-2xl font-black text-emerald-500">{profileData.students_mentored}</p>
                                    <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">Students Mentored</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-center">
                                    <FileBarChart className="mx-auto text-violet-500 mb-2" size={20} />
                                    <p className="text-2xl font-black text-violet-500">{profileData.conferences_attended}</p>
                                    <p className="text-[9px] font-black text-violet-600 uppercase tracking-widest">Conferences</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Achievements */}
                    <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <Award className="text-amber-500" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Awards & Recognition</h3>
                        </div>
                        <div className="space-y-4">
                            {profileData.achievements.map((item, i) => (
                                <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0 group-hover:scale-150 transition-transform" />
                                    <p className="text-sm font-bold tracking-tight">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Courses Taught */}
                    <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <BookOpen className="text-blue-500" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Courses Assigned</h3>
                        </div>
                        <div className="space-y-3">
                            {profileData.courses_taught.map((course, i) => (
                                <div key={i} className={`p-4 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'} hover:border-blue-500/30 transition-colors`}>
                                    <p className="text-sm font-bold tracking-tight">{course}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Personal & Professional Info */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Contact Information */}
                    <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-2xl shadow-black/20' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <Mail className="text-blue-500" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Contact Details</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <InfoRow icon={Mail} label="Email Address" field="email" value={profileData.email} />
                            <InfoRow icon={Phone} label="Phone" field="phone" value={profileData.phone} />
                            <InfoRow icon={MapPin} label="Office Location" field="office" value={profileData.office} />
                            <InfoRow icon={Calendar} label="Office Hours" field="office_hours" value={profileData.office_hours} />
                        </div>
                    </div>

                    {/* Professional Details */}
                    <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <Briefcase className="text-violet-500" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Professional Details</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <InfoRow icon={Building2} label="Department" field="department" value={profileData.department} iconColor="text-violet-500" />
                            <InfoRow icon={Briefcase} label="Designation" field="designation" value={profileData.designation} iconColor="text-violet-500" />
                            <InfoRow icon={GraduationCap} label="Qualification" field="qualification" value={profileData.qualification} iconColor="text-emerald-500" />
                            <InfoRow icon={Star} label="Specialization" field="specialization" value={profileData.specialization} iconColor="text-amber-500" />
                            <InfoRow icon={Calendar} label="Date of Joining" field="joined" value={profileData.joined} iconColor="text-blue-500" />
                            <InfoRow icon={Activity} label="Experience" field="experience" value={profileData.experience} iconColor="text-emerald-500" />
                        </div>
                    </div>

                    {/* Research Interests */}
                    <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <TrendingUp className="text-blue-500" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Research Interests</h3>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {profileData.research_interests.map((interest, i) => (
                                <span key={i} className="px-4 py-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-widest border border-blue-500/20 hover:bg-blue-500/20 transition-colors cursor-default">
                                    {interest}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Security & Access */}
                    <div className={`p-8 rounded-[2rem] border border-dashed ${theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'}`}>
                        <div className="flex items-center gap-3 mb-6">
                            <Lock className="text-slate-500" size={20} />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Access & Security</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <InfoRow icon={ShieldCheck} label="Role" value={role?.toUpperCase() || 'FACULTY'} iconColor="text-emerald-500" />
                            <InfoRow icon={Lock} label="Auth Provider" value="Firebase / Institutional SSO" iconColor="text-violet-500" />
                            <InfoRow icon={ShieldCheck} label="Portal Access" value="Faculty Dashboard, Attendance, Reports" iconColor="text-blue-500" />
                            <InfoRow icon={Activity} label="Last Active" value={new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })} iconColor="text-amber-500" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
