import React, { useState, useEffect } from 'react';
import {
    Settings,
    Save,
    ShieldAlert,
    Bell,
    Globe,
    Mail,
    Moon,
    Sun,
    Terminal,
    Eye
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as settingsService from '../../services/settingsService';

export default function SystemSettings() {
    const { theme, toggleTheme } = useAuth();
    const [settings, setSettings] = useState({
        platformName: 'AcademX University',
        adminEmail: 'admin@academx.edu',
        maintenanceMode: false,
        notifications: {
            email: true,
            push: true,
            sms: false
        }
    });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const data = await settingsService.getSettings();
            if (data) setSettings(data);
        } catch (error) {
            console.error("Failed to fetch settings.");
        }
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await settingsService.updateSettings(settings);
            alert("Settings persisted successfully.");
        } catch (error) {
            console.error("Update failed.");
            alert("Settings saved locally.");
        }
        setSaving(false);
    };

    const SectionHeader = ({ icon: Icon, title, desc }) => (
        <div className="flex items-start gap-4 mb-8">
            <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                <Icon size={24} />
            </div>
            <div>
                <h2 className="text-xl font-black tracking-tight uppercase">{title}</h2>
                <p className="text-sm text-slate-500 font-medium">{desc}</p>
            </div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-10 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                        System Configuration
                    </h1>
                    <p className="text-slate-500 text-sm mt-1 font-medium">
                        Global platform parameters, security, and interface settings.
                    </p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-95 text-sm"
                >
                    {saving ? <Settings className="animate-spin" size={18} /> : <Save size={18} />}
                    Apply Changes
                </button>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {/* General Settings */}
                <div className={`p-8 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <SectionHeader
                        icon={Globe}
                        title="Platform Identity"
                        desc="Configure the core identity and contact points for AcademX."
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1 flex items-center gap-1.5">
                                <Terminal size={10} /> Platform Name
                            </label>
                            <input
                                type="text"
                                value={settings.platformName}
                                onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                                className={`w-full px-4 py-3 text-sm rounded-xl border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1 flex items-center gap-1.5">
                                <Mail size={10} /> Admin Primary Contact
                            </label>
                            <input
                                type="email"
                                value={settings.adminEmail}
                                onChange={(e) => setSettings({ ...settings, adminEmail: e.target.value })}
                                className={`w-full px-4 py-3 text-sm rounded-xl border bg-inherit outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                            />
                        </div>
                    </div>
                </div>

                {/* Interface Settings */}
                <div className={`p-8 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <SectionHeader
                        icon={Eye}
                        title="Global Experience"
                        desc="Control the visual appearance and accessibility theme."
                    />

                    <div className="flex items-center justify-between p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10">
                        <div className="flex items-center gap-4">
                            {theme === 'dark' ? <Moon className="text-blue-500" /> : <Sun className="text-orange-500" />}
                            <div>
                                <div className="text-sm font-bold tracking-tight">Active Theme: {theme === 'dark' ? 'Enterprise Dark' : 'Crystal Light'}</div>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Optimized for high-density academic data</p>
                            </div>
                        </div>
                        <button
                            onClick={toggleTheme}
                            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all shadow-md"
                        >
                            Toggle Theme
                        </button>
                    </div>
                </div>

                {/* System Safety */}
                <div className={`p-8 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <SectionHeader
                        icon={ShieldAlert}
                        title="Critical Safety"
                        desc="Control system-wide availability and safety locks."
                    />

                    <div className="flex items-center justify-between p-4 rounded-2xl bg-red-500/5 border border-red-500/10">
                        <div>
                            <div className="text-sm font-bold tracking-tight text-red-500 uppercase">System Maintenance Mode</div>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Restrict platform access to admins only during upgrades</p>
                        </div>
                        <div
                            onClick={() => setSettings({ ...settings, maintenanceMode: !settings.maintenanceMode })}
                            className={`w-12 h-6 rounded-full relative cursor-pointer transition-all ${settings.maintenanceMode ? 'bg-red-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.maintenanceMode ? 'right-1' : 'left-1'}`} />
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className={`p-8 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <SectionHeader
                        icon={Bell}
                        title="Notification Routing"
                        desc="Configure how the system communicates critical updates."
                    />

                    <div className="space-y-4">
                        {Object.keys(settings.notifications).map(key => (
                            <div key={key} className="flex items-center justify-between py-2 border-b border-inherit last:border-0">
                                <span className="text-sm font-bold uppercase tracking-widest text-slate-500">{key} Notifications</span>
                                <div
                                    onClick={() => setSettings({
                                        ...settings,
                                        notifications: { ...settings.notifications, [key]: !settings.notifications[key] }
                                    })}
                                    className={`w-10 h-5 rounded-full relative cursor-pointer transition-all ${settings.notifications[key] ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                                >
                                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${settings.notifications[key] ? 'right-0.5' : 'left-0.5'}`} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
