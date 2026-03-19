import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

export default function DashboardLayout() {
    const { theme } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Close sidebar on window resize if it was open on mobile
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setSidebarOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className={`
            flex min-h-screen transition-colors duration-300
            ${theme === 'dark' ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}
        `}>
            {/* Sidebar */}
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            {/* Main Content wrapper */}
            <div className="flex-1 flex flex-col lg:pl-64">

                {/* Top Navbar */}
                <Navbar
                    onMenuToggle={() => setSidebarOpen(true)}
                />

                {/* Content Area */}
                <main className="flex-1 p-8 sm:p-12 overflow-y-auto mt-4">
                    <div className="max-w-screen-2xl mx-auto space-y-10">
                        {/* Page Transition Container (Simple fade) */}
                        <div className="animate-in fade-in duration-700">
                            <Outlet />
                        </div>
                    </div>
                </main>

                <footer className={`py-4 px-6 text-center text-xs font-medium border-t tracking-widest uppercase transition-colors ${theme === 'dark' ? 'border-white/5 text-slate-500' : 'border-slate-100 text-slate-400'}`}>
                    AcademX Enterprise • Real-Time Academic Management
                </footer>
            </div>

            {/* Mobile Backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden transition-opacity duration-300"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}
