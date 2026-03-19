import React from 'react';
import {
    Menu,
    Sun,
    Moon,
    Bell,
    Search,
    UserCircle,
    ChevronDown,
    LogIn
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar({ onMenuToggle }) {
    const { theme, toggleTheme, user, role, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Only show search bar on the admin management dashboard
    const showSearch = location.pathname === '/admin-dashboard';

    const handleSignIn = () => {
        navigate('/login');
    };

    const handleSignOut = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <header className={`
            sticky top-0 z-40 h-20 w-full flex items-center justify-between px-8 sm:px-12 border-b
            ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}
        `}>
            {/* LEFT: Mobile Menu Toggle */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuToggle}
                    className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-700 transition-colors"
                >
                    <Menu size={20} />
                </button>
            </div>

            {/* RIGHT: Actions */}
            <div className="flex items-center gap-4 sm:gap-6">

                {/* Search - Only on Admin Dashboard */}
                {showSearch && (
                    <div className={`hidden md:flex items-center gap-2 h-9 px-3 rounded-lg border transition-all ${theme === 'dark' ? 'bg-slate-800 border-white/10' : 'bg-slate-50 border-slate-200'} focus-within:ring-2 focus-within:ring-blue-500/20`}>
                        <Search size={16} className="text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search records..."
                            className="bg-transparent border-none outline-none text-sm w-40 placeholder:text-slate-500"
                        />
                    </div>
                )}

                {/* Notifications */}
                <button
                    onClick={() => role === 'admin' && navigate('/admin/notifications')}
                    className={`p-2 rounded-full transition-all relative ${theme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-white/10' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
                >
                    <Bell size={18} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full border-2 border-inherit" />
                </button>

                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className={`p-2 rounded-full transition-all border ${theme === 'dark' ? 'text-slate-400 border-white/10 hover:bg-white/10 hover:text-white' : 'text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'}`}
                    title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
                >
                    {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                <div className={`w-[1px] h-6 mx-1 ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`} />

                {/* Auth: Sign In or Profile */}
                {user ? (
                    <div className="relative group cursor-pointer flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-white/5 transition-colors">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${theme === 'dark' ? 'bg-slate-800 border-white/10' : 'bg-slate-100 border-slate-200'}`}>
                            <UserCircle size={20} className="text-slate-500" />
                        </div>
                        <ChevronDown size={14} className="text-slate-500" />

                        {/* Simple Dropdown on hover */}
                        <div className={`
                            absolute top-full right-0 mt-2 w-48 py-2 rounded-lg border shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-[-10px] group-hover:translate-y-0
                            ${theme === 'dark' ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-700'}
                        `}>
                            <div className="px-4 py-2 border-b border-inherit mb-1">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-0.5">{role}</p>
                                <p className="text-xs font-medium truncate opacity-70">{user.email}</p>
                            </div>
                            {role === 'student' && (
                                <button
                                    onClick={() => navigate('/student/profile')}
                                    className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-100 dark:hover:bg-white/5 transition-colors`}
                                >
                                    View Profile
                                </button>
                            )}
                            <button
                                onClick={handleSignOut}
                                className={`w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-white/5 hover:text-red-300 transition-colors`}
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                ) : (
                    <button
                        onClick={handleSignIn}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm hover:scale-[1.02] active:scale-95"
                    >
                        <LogIn size={16} />
                        <span>Sign In</span>
                    </button>
                )}
            </div>
        </header>
    );
}
