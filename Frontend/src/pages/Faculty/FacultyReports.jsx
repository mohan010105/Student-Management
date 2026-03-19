import React, { useState } from 'react';
import { FileBarChart, Upload, FileText, Database, ShieldCheck, Download, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function FacultyReports() {
    const { theme } = useAuth();
    const [uploading, setUploading] = useState(false);

    const handleUpload = () => {
        setUploading(true);
        setTimeout(() => {
            setUploading(false);
            alert("Examination statistics processed successfully.");
        }, 2000);
    };

    return (
        <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                    Academic Analytics
                </h1>
                <p className="text-slate-500 text-sm mt-1 font-medium">
                    Upload examination data and generate comprehensive performance analytics.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Upload Section */}
                <div className={`p-8 rounded-3xl border flex flex-col items-center text-center group transition-all hover:border-blue-500/30 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="w-20 h-20 rounded-3xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                        <Upload size={32} />
                    </div>
                    <h2 className="text-xl font-black tracking-tight uppercase mb-4">Bulk Result Processing</h2>
                    <p className="text-slate-500 text-sm font-medium mb-8 max-w-sm">
                        Upload examination datasets in CSV or XLSX format for automated grade distribution and analytics generation.
                    </p>

                    <div className="w-full p-8 rounded-2xl border-2 border-dashed border-blue-500/20 bg-blue-500/5 cursor-pointer hover:bg-blue-500/10 transition-colors" onClick={handleUpload}>
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-xs font-black uppercase tracking-[0.2em] text-blue-500">
                                {uploading ? 'Processing Data...' : 'Drop Datasets Here'}
                            </span>
                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Supports OMR Export & Digital Grading Sheets</span>
                        </div>
                    </div>

                    <button className="mt-8 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-blue-500 transition-colors">
                        <Download size={14} /> Download Template Format
                    </button>
                </div>

                {/* Question Paper Repository */}
                <div className={`p-8 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
                            <ShieldCheck size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-black tracking-tight uppercase">Secure Repository</h2>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Question paper vault & encryption</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {[
                            { name: 'Mid-Term_Spring_2026.pdf', date: '2 days ago', size: '2.4 MB' },
                            { name: 'End-Sem_Theory_CS402.pdf', date: '1 week ago', size: '1.8 MB' },
                            { name: 'Lab_Internal_Schedule.docx', date: 'Yesterday', size: '450 KB' },
                        ].map((file, i) => (
                            <div key={i} className={`p-4 rounded-xl border flex items-center justify-between group transition-colors ${theme === 'dark' ? 'bg-white/5 border-white/5 hover:border-white/10' : 'bg-slate-50 border-slate-100 hover:border-slate-200'}`}>
                                <div className="flex items-center gap-3">
                                    <FileText size={18} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                                    <div>
                                        <div className="text-sm font-bold tracking-tight">{file.name}</div>
                                        <div className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">{file.date} • {file.size}</div>
                                    </div>
                                </div>
                                <Download size={16} className="text-slate-400 cursor-pointer hover:text-blue-500 transition-colors" />
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-6 py-4 bg-slate-900 dark:bg-white/10 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                        <Zap size={14} className="text-amber-500" />
                        Access Secret Vault
                    </button>
                </div>
            </div>

            {/* Global Stats */}
            <div className={`p-8 rounded-3xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center gap-3 mb-10">
                    <Database size={20} className="text-blue-500" />
                    <h3 className="text-sm font-black uppercase tracking-[0.2em]">Institutional Data Stream</h3>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="space-y-1">
                        <div className="text-2xl font-black tracking-tight">84.2%</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Average GPA</div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-2xl font-black tracking-tight">12</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Active Courses</div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-2xl font-black tracking-tight">1.2K</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Evaluated Tasks</div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-2xl font-black tracking-tight text-emerald-500">+14%</div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Performance Index</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
