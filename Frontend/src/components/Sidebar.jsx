import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Calendar,
    X,
    Users,
    ClipboardCheck,
    FileBarChart,
    Settings,
    Users2,
    BookOpen,
    Map,
    Stethoscope,
    ChevronRight,
    Brain,
    Bell,
    Ticket,
    UserCircle,
    CreditCard,
    Megaphone,
    Library,
    LogOut,
    User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ isOpen, onClose }) {
    const { user, role, theme, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Role-based navigation items
    const navItems = [
        // Common per role
        ...(role === 'student' ? [
            { path: '/student/profile', label: 'My Profile', icon: UserCircle },
            { path: '/student/announcements', label: 'Announcements', icon: Megaphone },
            { path: '/student', label: 'Dashboard', icon: LayoutDashboard },
            { path: '/module/calendar', label: 'Calendar', icon: Calendar },
            { path: '/student/attendance', label: 'Attendance', icon: ClipboardCheck },
            { path: '/module/hall-ticket', label: 'Hall Ticket', icon: Ticket },
            { path: '/student/fees', label: 'Fee Details', icon: CreditCard },
            { path: '/student/study-materials', label: 'Study Material', icon: BookOpen },
            { path: '/student/library', label: 'Library', icon: Library },
            { path: '/module/clubs', label: 'Clubs', icon: Users2 },
        ] : []),

        ...(role === 'faculty' ? [
            { path: '/faculty/profile', label: 'My Profile', icon: UserCircle },
            { path: '/faculty/announcements', label: 'Announcements', icon: Megaphone },
            { path: '/faculty-dashboard', label: 'Faculty Portal', icon: LayoutDashboard },
            { path: '/module/calendar', label: 'Calendar', icon: Calendar },
            { path: '/faculty/attendance', label: 'Attendance', icon: ClipboardCheck },
            { path: '/faculty/study-materials', label: 'Study Material', icon: BookOpen },
            { path: '/faculty/reports', label: 'Reports', icon: FileBarChart },
        ] : []),

        ...(role === 'admin' ? [
            { path: '/admin/profile', label: 'My Profile', icon: UserCircle },
            { path: '/admin-dashboard', label: 'Students', icon: Users },
            { path: '/admin/faculty', label: 'Faculty', icon: Users2 },
            { path: '/admin/events', label: 'Events', icon: Calendar },
            { path: '/admin/notifications', label: 'Requests', icon: Bell },
            { path: '/admin/settings', label: 'Settings', icon: Settings },
        ] : []),

        // Fallback for demo/managers
        ...(role === 'seating_manager' ? [
            { path: '/module/seating', label: 'Seating', icon: Map },
        ] : []),

        ...(role === 'club_coordinator' ? [
            { path: '/module/clubs', label: 'Clubs', icon: Users2 },
        ] : []),
    ];

    return (
        <aside className={`
            fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out
            ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}
            border-r flex flex-col
        `}>
            {/* Logo Section */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-inherit">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                    <Brain className="text-blue-500" size={24} strokeWidth={2.5} />
                    <span className={`text-lg font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        AcademX
                    </span>
                </div>
                <button onClick={onClose} className="lg:hidden p-1 text-slate-500 hover:text-slate-700">
                    <X size={20} />
                </button>
            </div>

            {/* Nav Section */}
            <div className="flex-1 overflow-y-auto py-10 px-4">
                <div className="space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => window.innerWidth < 1024 && onClose()}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors
                                ${isActive
                                    ? (theme === 'dark' ? 'bg-white/5 text-white border-l-2 border-blue-500' : 'bg-slate-100 text-blue-600 border-l-2 border-blue-600')
                                    : (theme === 'dark' ? 'text-slate-400 hover:bg-white/5 hover:text-white' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900')
                                }
                            `}
                        >
                            <item.icon size={18} />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </div>
            </div>

            {/* User Info Section at Bottom */}
            {user && (
                <div className={`border-t px-4 py-4 ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'}`}>
                    <div className="flex items-center gap-3">
                        {/* Avatar */}
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-black text-sm uppercase ${role === 'admin' ? 'bg-emerald-500/15 text-emerald-500' :
                            role === 'faculty' ? 'bg-violet-500/15 text-violet-500' :
                                'bg-blue-500/15 text-blue-500'
                            }`}>
                            {user.photoURL ? (
                                <img src={user.photoURL} alt="" className="w-full h-full rounded-full object-cover" />
                            ) : (
                                (user.displayName || user.email || '?').charAt(0)
                            )}
                        </div>

                        {/* Name + Role */}
                        <div className="flex-1 min-w-0">
                            <p className={`text-sm font-bold truncate ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                                {user.displayName || 'User'}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${role === 'admin'
                                    ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/25'
                                    : role === 'faculty'
                                        ? 'bg-violet-500/15 text-violet-500 border border-violet-500/25'
                                        : 'bg-blue-500/15 text-blue-500 border border-blue-500/25'
                                    }`}>
                                    {role || 'student'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </aside>
    );
}
