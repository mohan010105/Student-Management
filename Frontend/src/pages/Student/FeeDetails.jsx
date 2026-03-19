import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    CreditCard,
    CheckCircle2,
    XCircle,
    Clock,
    IndianRupee,
    Calendar,
    Download,
    AlertCircle,
    Loader2,
    Building2,
    Receipt,
    TrendingUp,
    ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// Department-wise fee structure (annual)
const FEE_STRUCTURE = {
    'B.Tech Computer Science': { tuition: 125000, lab: 15000, library: 5000, exam: 8000, sports: 3000, hostel: 60000, total: 216000 },
    'B.Tech Electronics': { tuition: 120000, lab: 18000, library: 5000, exam: 8000, sports: 3000, hostel: 60000, total: 214000 },
    'B.Tech Mechanical': { tuition: 115000, lab: 20000, library: 5000, exam: 8000, sports: 3000, hostel: 60000, total: 211000 },
    'B.Tech Civil': { tuition: 110000, lab: 16000, library: 5000, exam: 8000, sports: 3000, hostel: 60000, total: 202000 },
    'B.Tech IT': { tuition: 122000, lab: 15000, library: 5000, exam: 8000, sports: 3000, hostel: 60000, total: 213000 },
    'B.Tech AI & ML': { tuition: 135000, lab: 20000, library: 5000, exam: 8000, sports: 3000, hostel: 60000, total: 231000 },
    'B.Sc Mathematics': { tuition: 45000, lab: 5000, library: 5000, exam: 5000, sports: 3000, hostel: 50000, total: 113000 },
    'B.Sc Physics': { tuition: 48000, lab: 8000, library: 5000, exam: 5000, sports: 3000, hostel: 50000, total: 119000 },
    'BBA': { tuition: 80000, lab: 5000, library: 5000, exam: 6000, sports: 3000, hostel: 55000, total: 154000 },
    'B.Com': { tuition: 55000, lab: 3000, library: 5000, exam: 5000, sports: 3000, hostel: 50000, total: 121000 },
};

const DEFAULT_FEE = { tuition: 100000, lab: 10000, library: 5000, exam: 7000, sports: 3000, hostel: 55000, total: 180000 };

// Simulated payment records (per semester)
const generatePaymentHistory = (program) => {
    const fees = FEE_STRUCTURE[program] || DEFAULT_FEE;
    const semesterFee = Math.round(fees.total / 2);
    return [
        { id: 'TXN20260001', semester: 'Semester 1', amount: semesterFee, paid: semesterFee, due: 0, status: 'paid', date: 'Aug 10, 2023', method: 'Net Banking' },
        { id: 'TXN20260002', semester: 'Semester 2', amount: semesterFee, paid: semesterFee, due: 0, status: 'paid', date: 'Jan 15, 2024', method: 'UPI' },
        { id: 'TXN20260003', semester: 'Semester 3', amount: semesterFee, paid: semesterFee, due: 0, status: 'paid', date: 'Aug 12, 2024', method: 'Net Banking' },
        { id: 'TXN20260004', semester: 'Semester 4', amount: semesterFee, paid: semesterFee, due: 0, status: 'paid', date: 'Jan 18, 2025', method: 'Credit Card' },
        { id: 'TXN20260005', semester: 'Semester 5', amount: semesterFee, paid: semesterFee, due: 0, status: 'paid', date: 'Aug 08, 2025', method: 'UPI' },
        { id: 'TXN20260006', semester: 'Semester 6 (Current)', amount: semesterFee, paid: 0, due: semesterFee, status: 'pending', date: '—', method: '—', deadline: 'Mar 31, 2026' },
    ];
};

export default function FeeDetails() {
    const { user, theme } = useAuth();
    const [studentData, setStudentData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Try to fetch the logged-in student's data
        axios.get('http://localhost:8000/students')
            .then(res => {
                const students = res.data;
                // Match by email or just get first student for demo
                const match = students.find(s =>
                    s.name?.toLowerCase() === user?.displayName?.toLowerCase()
                ) || students[0];
                setStudentData(match);
            })
            .catch(() => {
                // Fallback mock data
                setStudentData({ program: 'B.Tech Computer Science', name: user?.displayName || 'Student', id: 'STU0001' });
            })
            .finally(() => setLoading(false));
    }, [user]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-32">
                <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-4" />
                <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Loading Fee Records...</span>
            </div>
        );
    }

    const program = studentData?.program || 'B.Tech Computer Science';
    const fees = FEE_STRUCTURE[program] || DEFAULT_FEE;
    const payments = generatePaymentHistory(program);
    const semesterFee = Math.round(fees.total / 2);

    const totalPaid = payments.reduce((sum, p) => sum + p.paid, 0);
    const totalDue = payments.reduce((sum, p) => sum + p.due, 0);
    const totalFees = payments.reduce((sum, p) => sum + p.amount, 0);

    const pendingPayment = payments.find(p => p.status === 'pending');

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white uppercase flex items-center gap-3">
                        <CreditCard className="text-blue-500 hidden sm:block" size={32} />
                        Fee <span className="text-blue-500">Details</span>
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">
                        Complete fee structure and payment history for your academic program.
                    </p>
                </div>
                <div className={`px-5 py-3 rounded-2xl border flex items-center gap-3 ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <Building2 size={18} className="text-violet-500" />
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Department</p>
                        <p className="text-sm font-black tracking-tight">{program}</p>
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Annual Fee</span>
                        <IndianRupee size={18} className="text-blue-500" />
                    </div>
                    <p className="text-2xl font-black text-blue-500">{formatCurrency(fees.total)}</p>
                    <p className="text-[10px] font-bold text-slate-400 mt-1">{formatCurrency(semesterFee)} / semester</p>
                </div>
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-emerald-500/10' : 'bg-emerald-50 border-emerald-100 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Total Paid</span>
                        <CheckCircle2 size={18} className="text-emerald-500" />
                    </div>
                    <p className="text-2xl font-black text-emerald-600">{formatCurrency(totalPaid)}</p>
                    <p className="text-[10px] font-bold text-emerald-500/70 mt-1">5 of 6 semesters cleared</p>
                </div>
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-rose-500/10' : 'bg-rose-50 border-rose-100 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-rose-600">Pending Due</span>
                        <Clock size={18} className="text-rose-500" />
                    </div>
                    <p className="text-2xl font-black text-rose-600">{formatCurrency(totalDue)}</p>
                    <p className="text-[10px] font-bold text-rose-500/70 mt-1">Due by {pendingPayment?.deadline || 'N/A'}</p>
                </div>
                <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Payment Progress</span>
                        <TrendingUp size={18} className="text-blue-500" />
                    </div>
                    <p className="text-2xl font-black">{totalFees > 0 ? Math.round((totalPaid / totalFees) * 100) : 0}%</p>
                    <div className="mt-2 h-2 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full transition-all duration-1000" style={{ width: `${totalFees > 0 ? (totalPaid / totalFees) * 100 : 0}%` }} />
                    </div>
                </div>
            </div>

            {/* Pending Fee Alert */}
            {pendingPayment && (
                <div className={`p-6 rounded-2xl border flex flex-col md:flex-row items-start md:items-center gap-6 ${theme === 'dark' ? 'bg-amber-500/5 border-amber-500/20' : 'bg-amber-50 border-amber-200'}`}>
                    <div className="p-4 bg-amber-500 text-white rounded-2xl shadow-lg shadow-amber-500/20 shrink-0">
                        <AlertCircle size={28} />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-lg font-black text-amber-600 dark:text-amber-400 uppercase tracking-tight">
                            {pendingPayment.semester} — Payment Pending
                        </h3>
                        <p className="text-sm text-amber-700/70 dark:text-amber-400/70 font-medium mt-1">
                            Amount due: <strong>{formatCurrency(pendingPayment.due)}</strong>. Deadline: <strong>{pendingPayment.deadline}</strong>. Late payment will incur a fine of ₹500/day.
                        </p>
                    </div>
                    <button className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-amber-500/20 transition-all hover:scale-105 active:scale-95 shrink-0">
                        <CreditCard size={16} />
                        Pay Now
                    </button>
                </div>
            )}

            {/* Fee Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Annual Fee Structure */}
                <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center gap-3 mb-8">
                        <Receipt className="text-violet-500" size={20} />
                        <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Annual Fee Breakdown — {program}</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { label: 'Tuition Fee', amount: fees.tuition, color: 'bg-blue-500' },
                            { label: 'Laboratory Fee', amount: fees.lab, color: 'bg-violet-500' },
                            { label: 'Library Fee', amount: fees.library, color: 'bg-emerald-500' },
                            { label: 'Examination Fee', amount: fees.exam, color: 'bg-amber-500' },
                            { label: 'Sports & Activities', amount: fees.sports, color: 'bg-rose-500' },
                            { label: 'Hostel & Mess', amount: fees.hostel, color: 'bg-cyan-500' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-white/5 last:border-0">
                                <div className="flex items-center gap-3">
                                    <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                                    <span className="text-sm font-bold">{item.label}</span>
                                </div>
                                <span className="text-sm font-black text-slate-600 dark:text-slate-300">{formatCurrency(item.amount)}</span>
                            </div>
                        ))}
                        <div className="flex items-center justify-between pt-4 mt-2 border-t-2 border-blue-500/20">
                            <span className="text-sm font-black uppercase tracking-widest text-blue-500">Total Annual Fee</span>
                            <span className="text-xl font-black text-blue-500">{formatCurrency(fees.total)}</span>
                        </div>
                    </div>
                </div>

                {/* Payment Instructions */}
                <div className={`p-8 rounded-[2rem] border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="flex items-center gap-3 mb-8">
                        <ShieldCheck className="text-emerald-500" size={20} />
                        <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Payment Information</h3>
                    </div>
                    <div className="space-y-6">
                        <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Accepted Payment Methods</p>
                            <div className="flex flex-wrap gap-2">
                                {['Net Banking', 'UPI', 'Credit Card', 'Debit Card', 'DD/Challan'].map((m, i) => (
                                    <span key={i} className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest border border-blue-500/20">
                                        {m}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Fee Payment Schedule</p>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-slate-500">Odd Semester (Aug)</span>
                                    <span className="font-bold">{formatCurrency(semesterFee)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-slate-500">Even Semester (Jan)</span>
                                    <span className="font-bold">{formatCurrency(semesterFee)}</span>
                                </div>
                            </div>
                        </div>
                        <div className={`p-5 rounded-2xl border border-dashed ${theme === 'dark' ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-slate-50/50'}`}>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Late Fee Policy</p>
                            <p className="text-xs font-medium text-slate-500 leading-relaxed">
                                A late fee of <strong className="text-rose-500">₹500/day</strong> will be charged after the deadline.
                                Maximum late fee capped at <strong className="text-rose-500">₹15,000</strong>.
                                Students with pending fees will not be allowed to appear in End-Semester Examinations.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment History */}
            <div className={`rounded-2xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-white/10' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="px-8 py-6 border-b border-inherit">
                    <div className="flex items-center gap-3">
                        <Calendar className="text-blue-500" size={20} />
                        <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Semester-wise Payment History</h3>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className={`border-b ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Transaction ID</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500">Semester</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Amount</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Paid</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Date</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Method</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Status</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center">Receipt</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-inherit">
                            {payments.map((p, idx) => (
                                <tr key={p.id} className={`hover:bg-blue-500/5 transition-colors ${idx % 2 === 1 ? (theme === 'dark' ? 'bg-white/[0.02]' : 'bg-slate-50/50') : ''}`}>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-black text-blue-500 font-mono">{p.id}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold">{p.semester}</td>
                                    <td className="px-6 py-4 text-sm font-black text-slate-600 dark:text-slate-300 text-center">{formatCurrency(p.amount)}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`text-sm font-black ${p.paid > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                            {p.paid > 0 ? formatCurrency(p.paid) : '—'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-xs font-medium text-slate-500 text-center">{p.date}</td>
                                    <td className="px-6 py-4 text-xs font-medium text-slate-500 text-center">{p.method}</td>
                                    <td className="px-6 py-4 text-center">
                                        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${p.status === 'paid'
                                                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                                                : p.status === 'pending'
                                                    ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                                                    : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                                            }`}>
                                            {p.status === 'paid' ? <CheckCircle2 size={10} /> : p.status === 'pending' ? <Clock size={10} /> : <XCircle size={10} />}
                                            {p.status}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {p.status === 'paid' ? (
                                            <button className="p-2 rounded-lg hover:bg-blue-500/10 text-slate-400 hover:text-blue-500 transition-colors" title="Download Receipt">
                                                <Download size={16} />
                                            </button>
                                        ) : (
                                            <span className="text-slate-300 dark:text-slate-600">—</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
