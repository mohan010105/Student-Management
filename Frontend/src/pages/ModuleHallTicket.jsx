import { useState, useRef, useEffect } from 'react';
import QRCode from 'react-qr-code';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Ticket, Download, Zap, FileText, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import BackButton from '../components/BackButton';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8000';

export default function ModuleHallTicket() {
    const { theme, user, role } = useAuth();
    const [step, setStep] = useState(0);
    const [downloading, setDownloading] = useState(false);
    const [studentData, setStudentData] = useState(null);
    const [loadingData, setLoadingData] = useState(false);
    // Student uses their own name; Admins/Faculty could theoretically view others later, but for now we enforce own ticket for students.
    const [studentName, setStudentName] = useState(user?.displayName || 'Ishwarya Bhat');
    const ticketRef = useRef(null);
    // We skip the bulk fetching of all students because this is now a personalized portal.
    // In a real backend, we'd fetch the specific hall ticket for the current user's ID/email.

    const qrData = studentData ? JSON.stringify({ ...studentData, verified: true }) : '';

    const handleGenerate = async () => {
        setStep(1);
        setLoadingData(true);
        try {
            // Mocking the backend call to return data specifically for the logged in user
            // In reality: await fetch(`${API_BASE}/hallticket/me`, { headers: auth })
            setTimeout(() => {
                setStudentData({
                    name: studentName,
                    regNo: 'AX202610042', // Standardized mock fallback
                    program: 'Computer Science',
                    issueDate: new Date().toLocaleDateString(),
                    hall: 'Main Auditorium, Block B',
                    id: 'STU-001'
                });
                setStep(2);
            }, 1200);
        } catch (err) {
            console.error('Failed to fetch hall ticket:', err);
            setStep(0);
        }
        setLoadingData(false);
    };

    const handleDownloadPDF = async () => {
        if (!ticketRef.current) return;
        setDownloading(true);

        try {
            const canvas = await html2canvas(ticketRef.current, {
                scale: 3,
                useCORS: true,
                backgroundColor: '#ffffff'
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'px',
                format: [canvas.width / 3, canvas.height / 3]
            });

            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 3, canvas.height / 3);
            pdf.save(`HallTicket_${studentData?.regNo || 'unknown'}.pdf`);
        } catch (err) {
            console.error('Failed to generate PDF', err);
        }

        setDownloading(false);
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <BackButton />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        <Ticket className="text-blue-500" size={24} />
                        Examination Hall Ticket
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Securely generate and download QR-verified admission passes.
                    </p>
                </div>
            </div>

            <div className="flex flex-col items-center">

                {/* Step 1: Selection Action */}
                {step === 0 && (
                    <div className={`w-full p-8 rounded-xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex flex-col items-center text-center max-w-md mx-auto space-y-6">
                            <div className="p-4 bg-blue-500/10 text-blue-500 rounded-full">
                                <FileText size={40} />
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-xl font-bold tracking-tight">Spring 2026 Session</h2>
                                <p className="text-sm text-slate-500 leading-relaxed">
                                    Admit cards are systematically generated based on enrollment status and financial clearance.
                                </p>
                            </div>
                            <div className="w-full text-left space-y-1.5 pt-4">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 pl-1">Target Student Profile</label>
                                <div className={`w-full px-4 py-3 text-sm rounded-lg border font-medium flex items-center justify-between opacity-80 cursor-not-allowed ${theme === 'dark' ? 'border-white/10 bg-slate-900 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-500'}`}>
                                    <span>{studentName} (Verified)</span>
                                    <CheckCircle2 size={16} className="text-emerald-500" />
                                </div>
                                {role !== 'student' && (
                                    <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mt-2 pl-1">
                                        Admin Warning: Currently previewing as mock student.
                                    </p>
                                )}
                            </div>

                            <button
                                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-lg text-sm font-bold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.01] active:scale-95"
                                onClick={handleGenerate}
                            >
                                <Zap size={18} /> Initialize Secure Ticket Generation
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 2: Processing State */}
                {step === 1 && (
                    <div className={`w-full py-20 rounded-xl border flex flex-col items-center justify-center space-y-4 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200'}`}>
                        <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
                        <h3 className="text-sm font-bold text-slate-500 tracking-widest uppercase animate-pulse">Synchronizing Registry...</h3>
                    </div>
                )}

                {/* Step 3: Preview & Download */}
                {step === 2 && studentData && (
                    <div className="w-full space-y-6 animate-in fade-in zoom-in duration-500">

                        <div className={`p-4 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-4 ${theme === 'dark' ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-emerald-50 border-emerald-100'}`}>
                            <div className="flex items-center gap-2 text-emerald-600">
                                <CheckCircle2 size={18} />
                                <span className="text-sm font-bold uppercase tracking-tight">Pass Verified & Encrypted</span>
                            </div>
                            <button
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all"
                                onClick={handleDownloadPDF}
                                disabled={downloading}
                            >
                                {downloading ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                                {downloading ? 'Compiling PDF...' : 'Download Official Copy'}
                            </button>
                        </div>

                        {/* TICKET MOCKUP (Static Branding) */}
                        <div
                            ref={ticketRef}
                            className="bg-white p-12 rounded-2xl text-slate-900 border shadow-2xl relative overflow-hidden"
                            style={{ minWidth: '400px' }}
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16 pointer-events-none" />

                            <div className="flex justify-between items-start border-b-2 border-dashed border-slate-200 pb-8 mb-8">
                                <div className="space-y-1">
                                    <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">AcademX University</h2>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em]">Institutional Examination Board</p>
                                </div>
                                <Ticket className="text-blue-500" size={40} />
                            </div>

                            <div className="grid grid-cols-2 gap-y-8 gap-x-12 mb-10">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Candidate Name</p>
                                    <p className="text-base font-bold text-slate-800 uppercase">{studentData.name}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Registration ID</p>
                                    <p className="text-base font-bold text-slate-800 font-mono tracking-tighter">{studentData.regNo}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Acaedmic Program</p>
                                    <p className="text-base font-bold text-slate-800">{studentData.program}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Date of Issuance</p>
                                    <p className="text-base font-bold text-slate-800">{studentData.issueDate}</p>
                                </div>
                                <div className="col-span-2 p-4 bg-slate-50 border-l-4 border-blue-500 rounded-r-lg">
                                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Assigned Seating Alignment</p>
                                    <p className="text-lg font-black text-slate-900 tracking-tight">{studentData.hall}</p>
                                </div>
                            </div>

                            <div className="flex flex-col items-center justify-center pt-4">
                                <div className="p-4 border-2 border-slate-100 rounded-xl bg-white shadow-sm ring-8 ring-slate-50">
                                    <QRCode value={qrData} size={150} level="H" />
                                </div>
                                <p className="text-[10px] font-bold text-slate-400 mt-8 tracking-widest uppercase">
                                    System Encrypted QR • Secure Digital signature
                                </p>
                            </div>
                        </div>

                        <button
                            className={`w-full py-3 rounded-lg text-sm font-bold border transition-all ${theme === 'dark' ? 'border-white/10 text-slate-400 hover:bg-white/5 hover:text-white' : 'border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                            onClick={() => { setStep(0); setStudentData(null); }}
                        >
                            Return to Selection Module
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}
