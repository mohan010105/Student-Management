import { useState } from 'react';
import { LayoutGrid, Upload, CheckCircle, Shuffle, Users, Download, FileText, FileSpreadsheet, Loader2, ChevronRight, CheckCircle2, ShieldCheck, Database } from 'lucide-react';
import BackButton from '../components/BackButton';
import { useAuth } from '../context/AuthContext';

export default function ModuleSeating() {
    const { theme } = useAuth();
    const [step, setStep] = useState(0); // 0=Upload, 1=Processing, 2=Generated
    const [studentFile, setStudentFile] = useState(null);
    const [roomFile, setRoomFile] = useState(null);
    const [processState, setProcessState] = useState(0); // 0=Validating, 1=Fisher-Yates, 2=Assigning

    const handleStudentUpload = (e) => {
        if (e.target.files[0]) setStudentFile(e.target.files[0].name);
    };

    const handleRoomUpload = (e) => {
        if (e.target.files[0]) setRoomFile(e.target.files[0].name);
    };

    const startAlgorithm = () => {
        if (!studentFile || !roomFile) return;

        setStep(1);

        // Simulate Validate Inputs
        setTimeout(() => {
            setProcessState(1);

            // Simulate Fisher-Yates Shuffle
            setTimeout(() => {
                setProcessState(2);

                // Simulate Assigning Seats
                setTimeout(() => {
                    setStep(2);
                }, 1500);
            }, 1200);
        }, 1000);
    };

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <BackButton />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        <LayoutGrid className="text-blue-500" size={24} />
                        Seat Allocation Engine
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Automated examination mapping with randomization and constraint validation.
                    </p>
                </div>
            </div>

            <div className="flex flex-col items-center">

                {/* Step 0: Upload Datasets */}
                {step === 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">

                        <div
                            className={`flex flex-col items-center p-10 gap-6 rounded-xl border-2 border-dashed transition-all cursor-pointer ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:border-blue-500/50' : 'bg-white border-slate-200 hover:border-blue-500/50 shadow-sm'}`}
                            onClick={() => document.getElementById('student-upload').click()}
                        >
                            <input type="file" id="student-upload" className="hidden" accept=".csv" onChange={handleStudentUpload} />
                            <div className="p-4 bg-blue-500/10 text-blue-500 rounded-2xl">
                                <Users size={48} />
                            </div>
                            <div className="text-center space-y-2">
                                <h3 className="text-lg font-bold">Student Registry (CSV)</h3>
                                <p className="text-xs text-slate-500 leading-relaxed max-w-[240px]">Upload list containing enrollment numbers, program codes, and active status.</p>
                            </div>
                            {studentFile ? (
                                <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-lg text-sm font-bold">
                                    <CheckCircle size={16} /> Attached: {studentFile}
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 text-sm font-bold text-blue-500 group-hover:gap-3 transition-all uppercase tracking-widest">
                                    Select Dataset <ChevronRight size={16} />
                                </div>
                            )}
                        </div>

                        <div
                            className={`flex flex-col items-center p-10 gap-6 rounded-xl border-2 border-dashed transition-all cursor-pointer ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:border-blue-500/50' : 'bg-white border-slate-200 hover:border-blue-500/50 shadow-sm'}`}
                            onClick={() => document.getElementById('room-upload').click()}
                        >
                            <input type="file" id="room-upload" className="hidden" accept=".csv" onChange={handleRoomUpload} />
                            <div className="p-4 bg-purple-500/10 text-purple-500 rounded-2xl">
                                <LayoutGrid size={48} />
                            </div>
                            <div className="text-center space-y-2">
                                <h3 className="text-lg font-bold">Hall Matrix Data (CSV)</h3>
                                <p className="text-xs text-slate-500 leading-relaxed max-w-[240px]">Upload CSV defining hall capacities, bench dimensions, and available coordinates.</p>
                            </div>
                            {roomFile ? (
                                <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-lg text-sm font-bold">
                                    <CheckCircle size={16} /> Attached: {roomFile}
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 text-sm font-bold text-purple-500 group-hover:gap-3 transition-all uppercase tracking-widest">
                                    Select Layout <ChevronRight size={16} />
                                </div>
                            )}
                        </div>

                        <div className="md:col-span-2 flex flex-col items-center gap-4 mt-4">
                            <button
                                className={`w-full max-w-sm flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl text-base font-black shadow-lg shadow-blue-500/20 transition-all active:scale-95 ${(!studentFile || !roomFile) ? 'opacity-30 cursor-not-allowed grayscale' : ''}`}
                                onClick={startAlgorithm}
                                disabled={!studentFile || !roomFile}
                            >
                                <Database size={20} /> Initialize Allocation Algorithm
                            </button>
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <ShieldCheck size={12} className="text-emerald-500" /> Secure Processing Pipeline
                            </p>
                        </div>
                    </div>
                )}

                {/* Step 1: Processing Animation */}
                {step === 1 && (
                    <div className={`w-full max-w-2xl p-10 rounded-xl border shadow-xl flex flex-col gap-8 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
                        <div className="space-y-2 text-center">
                            <h3 className="text-xl font-bold tracking-tight">Allocation Processor Active</h3>
                            <p className="text-sm text-slate-500">Mapping students to matrices with constraint satisfaction.</p>
                        </div>

                        <div className="space-y-6">
                            {[
                                { id: 0, label: 'Validating Structural CSV Integrity', icon: FileSpreadsheet },
                                { id: 1, label: 'Applying Entropy (Fisher-Yates Randomization)', icon: Shuffle },
                                { id: 2, label: 'Optimizing Seating Matrix Distribution', icon: LayoutGrid }
                            ].map((p, idx) => (
                                <div key={idx} className={`flex items-center gap-5 transition-all duration-500 ${processState >= p.id ? 'opacity-100' : 'opacity-20'}`}>
                                    <div className="relative">
                                        {processState > p.id ? (
                                            <div className="p-2 bg-emerald-500 rounded-full text-white">
                                                <CheckCircle size={20} />
                                            </div>
                                        ) : processState === p.id ? (
                                            <div className="p-2 bg-blue-600 rounded-full text-white animate-pulse">
                                                <p.icon size={20} />
                                            </div>
                                        ) : (
                                            <div className="p-2 bg-slate-200 dark:bg-white/5 rounded-full text-slate-400">
                                                <p.icon size={20} />
                                            </div>
                                        )}
                                        {idx < 2 && (
                                            <div className={`absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-6 ${processState > p.id ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-white/5'}`} />
                                        )}
                                    </div>
                                    <span className={`text-base font-bold ${processState === p.id ? 'text-blue-500' : 'text-slate-500 dark:text-slate-400'}`}>
                                        {p.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 2: Results Display */}
                {step === 2 && (
                    <div className="w-full space-y-6 animate-in fade-in zoom-in duration-500">
                        {/* Summary Header */}
                        <div className={`p-6 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-4 ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-xl' : 'bg-white border-slate-200 shadow-sm'}`}>
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-full">
                                    <CheckCircle2 size={32} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold">Allocation Finalized</h3>
                                    <p className="text-xs text-slate-500 font-medium">450 students mapped • 12 blocks occupied • 0 violations</p>
                                </div>
                            </div>
                            <div className="flex gap-2 w-full md:w-auto">
                                <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold border border-inherit rounded-lg hover:bg-white/5 transition-all">
                                    <FileSpreadsheet size={14} className="text-emerald-500" /> Export Matrix
                                </button>
                                <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold border border-inherit rounded-lg hover:bg-white/5 transition-all">
                                    <FileText size={14} className="text-rose-500" /> Export PDF
                                </button>
                            </div>
                        </div>

                        {/* Results Table (Static View) */}
                        <div className={`rounded-xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className={`border-b ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                                        <tr>
                                            <th className="px-6 py-4 font-black uppercase text-[10px] tracking-widest text-slate-500">Bench ID</th>
                                            <th className="px-6 py-4 font-black uppercase text-[10px] tracking-widest text-slate-500">Position</th>
                                            <th className="px-6 py-4 font-black uppercase text-[10px] tracking-widest text-slate-500">Candidate ID</th>
                                            <th className="px-6 py-4 font-black uppercase text-[10px] tracking-widest text-slate-500">Department</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-inherit border-inherit">
                                        {[
                                            { b: 'R1-B1', p: 'Left', s: 'AX20260401', c: 'Computer Science' },
                                            { b: 'R1-B1', p: 'Right', s: 'AX20261109', c: 'Mechanical Eng' },
                                            { b: 'R1-B2', p: 'Left', s: 'AX20260742', c: 'Electrical Eng' },
                                            { b: 'R1-B2', p: 'Right', s: 'AX20268812', c: 'Computer Science' },
                                            { b: 'R2-B1', p: 'Left', s: 'AX20263391', c: 'Civil Eng' },
                                            { b: 'R2-B1', p: 'Right', s: 'AX20260192', c: 'Electrical Eng' }
                                        ].map((row, i) => (
                                            <tr key={i} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{row.b}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest ${row.p === 'Left' ? 'bg-blue-500/10 text-blue-500 ring-1 ring-blue-500/20' : 'bg-purple-500/10 text-purple-500 ring-1 ring-purple-500/20'}`}>
                                                        {row.p}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 font-mono font-bold text-slate-700 dark:text-slate-300 tracking-tighter">{row.s}</td>
                                                <td className="px-6 py-4 text-slate-500 group-hover:text-blue-500 transition-colors font-medium">{row.c}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className={`p-4 text-center border-t text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 ${theme === 'dark' ? 'border-white/5 bg-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                Showing 6 of 450 generated constraint-compliant records
                            </div>
                        </div>

                        <button
                            className={`w-full py-4 rounded-xl border flex items-center justify-center gap-3 text-sm font-bold transition-all ${theme === 'dark' ? 'border-white/10 hover:bg-white/5 text-slate-500' : 'hover:bg-slate-50 border-slate-200 text-slate-500'}`}
                            onClick={() => setStep(0)}
                        >
                            <Upload size={18} /> Initialize New Dataset Allocation
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}
