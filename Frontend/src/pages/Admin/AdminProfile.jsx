import React, { useState } from 'react';
import { updateProfile, EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import {
    User,
    Mail,
    Lock,
    Save,
    Camera,
    ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminProfile() {
    const { user, theme } = useAuth();

    // UI State
    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);

    // Profile Data
    const [profileData, setProfileData] = useState({
        name: user?.displayName || 'Administrator',
        email: user?.email || 'admin@academx.edu',
    });

    // Password State
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [passwordSuccess, setPasswordSuccess] = useState('');
    const [changingPassword, setChangingPassword] = useState(false);

    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prev => ({ ...prev, [name]: value }));
    };

    const handleSaveProfile = async () => {
        setSaving(true);
        try {
            if (auth.currentUser) {
                await updateProfile(auth.currentUser, { displayName: profileData.name });
            }
            if (user?.uid) {
                const userRef = doc(db, 'users', user.uid);
                await updateDoc(userRef, {
                    name: profileData.name,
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

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPasswordError('');
        setPasswordSuccess('');

        if (!oldPassword || !newPassword) {
            setPasswordError('Please fill in both password fields.');
            return;
        }

        if (newPassword.length < 6) {
            setPasswordError('New password must be at least 6 characters long.');
            return;
        }

        setChangingPassword(true);
        try {
            const credential = EmailAuthProvider.credential(user.email, oldPassword);
            await reauthenticateWithCredential(auth.currentUser, credential);
            await updatePassword(auth.currentUser, newPassword);

            setPasswordSuccess('Password successfully updated!');
            setOldPassword('');
            setNewPassword('');
        } catch (error) {
            console.error('Password change error:', error);
            if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
                setPasswordError('Incorrect old password.');
            } else {
                setPasswordError('Failed to change password: ' + error.message);
            }
        } finally {
            setChangingPassword(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            {/* Header / Cover Section */}
            <div className="relative group mb-6 md:mb-8">
                <div className={`h-40 md:h-48 w-full rounded-[2.5rem] overflow-hidden relative ${theme === 'dark' ? 'bg-slate-900 border border-white/5' : 'bg-slate-100 border border-slate-200 z-0'}`}>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-teal-600/20" />
                    <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px]" />
                </div>

                {/* Profile Header Wrapper */}
                <div className="absolute bottom-4 left-8 md:left-12 flex flex-col md:flex-row items-center md:items-end gap-6 z-10 w-full md:w-auto pr-8 md:pr-0">
                    <div className="relative shrink-0">
                        <div className={`w-24 h-24 md:w-28 md:h-28 rounded-[2rem] border-8 flex items-center justify-center overflow-hidden transition-all group/avatar shadow-2xl ${theme === 'dark' ? 'bg-slate-950 border-slate-950 shadow-black/50' : 'bg-white border-white shadow-slate-200'}`}>
                            {user?.photoURL ? (
                                <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-12 h-12 text-slate-300 dark:text-slate-600" />
                            )}
                        </div>
                    </div>

                    <div className="pb-2 text-center md:text-left space-y-2">
                        <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase leading-none">
                            {profileData.name}
                        </h1>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black rounded-full border border-emerald-500/20 tracking-[0.2em] uppercase">
                                ADMINISTRATOR
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Identity Information Section */}
                <div className={`p-8 rounded-[2.5rem] border flex flex-col ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-2xl' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex justify-between items-center mb-8 pb-4 border-b border-inherit">
                        <h3 className="text-lg font-black uppercase tracking-widest flex items-center gap-3">
                            <ShieldCheck size={20} className="text-emerald-500" />
                            Identity Info
                        </h3>
                        {/* No edit button by default as per simpler request, but if needed we can toggle */}
                        {isEditing ? (
                            <button
                                onClick={handleSaveProfile}
                                disabled={saving}
                                className="text-xs font-bold text-emerald-500 hover:text-emerald-600 uppercase tracking-widest"
                            >
                                {saving ? 'Saving...' : 'Save'}
                            </button>
                        ) : (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="text-xs font-bold text-slate-400 hover:text-emerald-500 uppercase tracking-widest"
                            >
                                Edit Name
                            </button>
                        )}
                    </div>

                    <div className="space-y-6 flex-1">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Admin Name</label>
                            <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500">
                                <User size={18} className="text-slate-400 shrink-0" />
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="name"
                                        value={profileData.name}
                                        onChange={handleProfileChange}
                                        className="bg-transparent outline-none w-full text-sm font-bold tracking-tight text-slate-900 dark:text-white"
                                    />
                                ) : (
                                    <p className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">{profileData.name}</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Official Email Address</label>
                            <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit">
                                <Mail size={18} className="text-slate-400 shrink-0" />
                                <p className="text-sm font-bold tracking-tight text-slate-900 dark:text-white overflow-hidden text-ellipsis">{profileData.email}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Change Password Section */}
                <div className={`p-8 rounded-[2.5rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-2xl' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex justify-between items-center mb-8 pb-4 border-b border-inherit">
                        <h3 className="text-lg font-black uppercase tracking-widest flex items-center gap-3">
                            <Lock size={20} className="text-emerald-500" />
                            Security Protocol
                        </h3>
                    </div>

                    <form onSubmit={handleChangePassword} className="space-y-6">
                        {passwordError && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold rounded-xl text-center">
                                {passwordError}
                            </div>
                        )}
                        {passwordSuccess && (
                            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold rounded-xl text-center">
                                {passwordSuccess}
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Old Password</label>
                            <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500">
                                <Lock size={18} className="text-slate-400 shrink-0" />
                                <input
                                    type="password"
                                    placeholder="Enter current password"
                                    value={oldPassword}
                                    onChange={(e) => setOldPassword(e.target.value)}
                                    className="bg-transparent outline-none w-full text-sm font-bold tracking-tight text-slate-900 dark:text-white"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">New Password</label>
                            <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-inherit focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500">
                                <Lock size={18} className="text-slate-400 shrink-0" />
                                <input
                                    type="password"
                                    placeholder="Enter new password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="bg-transparent outline-none w-full text-sm font-bold tracking-tight text-slate-900 dark:text-white"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={changingPassword}
                            className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            <Save size={16} />
                            {changingPassword ? 'Updating...' : 'Update Password'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
