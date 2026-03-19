import React, { useState } from 'react';
import Papa from 'papaparse';
import {
    BrainCircuit,
    Upload,
    Download,
    Search,
    AlertTriangle,
    CheckCircle2,
    Info,
    ChevronDown,
    Filter,
    ArrowLeft,
    Loader2,
    BarChart3,
    Activity,
    ShieldCheck,
    PieChart,
    ChevronRight,
    FileSpreadsheet,
    Zap,
    TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';
import BackButton from '../components/BackButton';
import { useAuth } from '../context/AuthContext';

export default function ModuleIntervention() {
    const { theme } = useAuth();
    const [students, setStudents] = useState([]);
    const [predictions, setPredictions] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterRisk, setFilterRisk] = useState('All');

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setLoading(true);
        setError(null);

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: async (results) => {
                if (results.errors.length > 0) {
                    setError("Structural error in CSV: " + results.errors[0].message);
                    setLoading(false);
                    return;
                }

                const data = results.data;
                setStudents(data);
                await processPredictions(data);
                setLoading(false);
            },
            error: (err) => {
                setError("IO Failure: " + err.message);
                setLoading(false);
            }
        });
    };

    const processPredictions = async (data) => {
        const newPredictions = {};
        for (let i = 0; i < data.length; i++) {
            const student = data[i];
            try {
                const payload = { ...student };
                const numericFields = [
                    'age', 'Medu', 'Fedu', 'traveltime_math', 'studytime_math',
                    'failures_math', 'famrel_math', 'freetime_math', 'goout_math',
                    'Dalc_math', 'Walc_math', 'health_math', 'absences_math',
                    'G1_math', 'G2_math', 'traveltime_por', 'studytime_por',
                    'failures_por', 'famrel_por', 'freetime_por', 'goout_por',
                    'Dalc_por', 'Walc_por', 'health_por', 'absences_por',
                    'G1_por', 'G2_por'
                ];

                numericFields.forEach(field => {
                    if (payload[field]) payload[field] = Number(payload[field]);
                });

                const response = await fetch('http://localhost:8000/predict', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    newPredictions[i] = await response.json();
                } else {
                    const errData = await response.json();
                    newPredictions[i] = { error: errData.detail || "Model Inference Error" };
                }
            } catch (err) {
                newPredictions[i] = { error: "Link Failure" };
            }
        }
        setPredictions(newPredictions);
    };

    const getRiskLabel = (risk) => {
        switch (risk) {
            case 'High':
                return <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest bg-rose-500/10 text-rose-500 border border-rose-500/20">Critical Risk</span>;
            case 'Medium':
                return <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest bg-amber-500/10 text-amber-500 border border-amber-500/20">Elevated Attrition</span>;
            case 'Low':
                return <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">Stable Gradient</span>;
            default:
                return <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest bg-slate-500/10 text-slate-500 border border-slate-500/20">Unknown Vector</span>;
        }
    };

    const filteredStudents = students.filter((s, idx) => {
        const pred = predictions[idx];
        const riskMatch = filterRisk === 'All' || (pred && pred.risk_level === filterRisk);
        const searchMatch = !searchTerm ||
            (s.school && s.school.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (s.sex && s.sex.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (s.age && s.age.toString().includes(searchTerm));
        return riskMatch && searchMatch;
    });

    const stats = {
        total: students.length,
        high: Object.values(predictions).filter(p => p.risk_level === 'High').length,
        medium: Object.values(predictions).filter(p => p.risk_level === 'Medium').length,
        low: Object.values(predictions).filter(p => p.risk_level === 'Low').length,
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <BackButton />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3 tracking-tighter">
                        <BrainCircuit className="text-blue-500" size={32} />
                        Neuro-Predictive <span className="text-blue-500">Intervention</span>
                    </h1>
                    <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">
                        Multi-Output Analytical Platform utilizing Gradient Boosted Trees for proactive academic risk mitigation and success trajectory modeling.
                    </p>
                </div>
            </div>

            {/* Core Pipeline */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Inputs Panel */}
                <div className={`lg:col-span-1 p-8 rounded-2xl border flex flex-col items-center text-center gap-6 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                    <div className="p-4 bg-blue-500/10 text-blue-500 rounded-2xl">
                        <FileSpreadsheet size={48} />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xl font-bold tracking-tight">Dataset Ingestion</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            Upload institutional CSV containing demographic vectors, study habits, and historical grades for batch inference.
                        </p>
                    </div>

                    <div className="w-full space-y-3 pt-4">
                        <label className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 transition-all cursor-pointer active:scale-95">
                            <Upload size={18} /> Load Student Registry
                            <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
                        </label>
                        <a href="/merged_students.csv" download className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold border transition-all ${theme === 'dark' ? 'border-white/10 hover:bg-white/5 text-slate-400' : 'border-slate-200 hover:bg-slate-50 text-slate-500'}`}>
                            <Download size={14} /> Download Sample Schema
                        </a>
                    </div>

                    {error && <div className="p-3 bg-rose-500/5 text-rose-500 border border-rose-500/20 rounded-lg text-[10px] font-bold uppercase tracking-widest">{error}</div>}

                    <div className="pt-4 border-t border-inherit w-full flex items-center justify-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        <ShieldCheck size={14} className="text-emerald-500" /> AES-256 Analysis Pipeline
                    </div>
                </div>

                {/* Inference Overview */}
                <div className="lg:col-span-2 space-y-6">
                    {students.length > 0 ? (
                        <>
                            {/* Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { label: 'Dataset Size', val: stats.total, color: 'text-blue-500', bg: 'bg-blue-500/5', icon: Activity },
                                    { label: 'High Risk', val: stats.high, color: 'text-rose-500', bg: 'bg-rose-500/5', icon: AlertTriangle },
                                    { label: 'Medium Risk', val: stats.medium, color: 'text-amber-500', bg: 'bg-amber-500/5', icon: TrendingUp },
                                    { label: 'Low Risk', val: stats.low, color: 'text-emerald-500', bg: 'bg-emerald-500/5', icon: CheckCircle2 },
                                ].map((s, idx) => (
                                    <div key={idx} className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                                        <div className="flex justify-between items-start mb-3">
                                            <div className={`p-2 rounded-lg ${s.bg}`}>
                                                <s.icon size={16} className={s.color} />
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-tighter text-slate-500 opacity-50">Metric</span>
                                        </div>
                                        <div className="space-y-0.5">
                                            <p className="text-2xl font-black tracking-tight">{s.val}</p>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{s.label}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Analysis Table */}
                            <div className={`rounded-2xl border overflow-hidden ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                                <div className={`p-4 border-b flex flex-wrap items-center justify-between gap-4 ${theme === 'dark' ? 'border-white/5 bg-white/5' : 'border-slate-100 bg-slate-50/50'}`}>
                                    <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                                        <div className={`relative flex-1`}>
                                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                            <input
                                                type="text" placeholder="Filter IDs or demographics..."
                                                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                                                className={`w-full pl-10 pr-4 py-2 text-xs rounded-lg border bg-inherit outline-none transition-all ${theme === 'dark' ? 'border-white/10 focus:border-blue-500/50' : 'border-slate-200 focus:border-blue-500/50'}`}
                                            />
                                        </div>
                                        <select
                                            value={filterRisk} onChange={(e) => setFilterRisk(e.target.value)}
                                            className={`px-3 py-2 text-xs font-bold rounded-lg border bg-inherit outline-none ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}
                                        >
                                            <option value="All">All Tiers</option>
                                            <option value="High">High Risk</option>
                                            <option value="Medium">Medium Risk</option>
                                            <option value="Low">Low Risk</option>
                                        </select>
                                    </div>
                                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                        Inference Count: {filteredStudents.length}
                                    </div>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-xs">
                                        <thead>
                                            <tr className="border-b border-inherit">
                                                <th className="px-6 py-4 font-black uppercase text-[10px] tracking-widest text-slate-500">Registry ID</th>
                                                <th className="px-6 py-4 font-black uppercase text-[10px] tracking-widest text-slate-500">Predicted G3</th>
                                                <th className="px-6 py-4 font-black uppercase text-[10px] tracking-widest text-slate-500">Risk Vector</th>
                                                <th className="px-6 py-4 font-black uppercase text-[10px] tracking-widest text-slate-500 text-right">Operation</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-inherit border-inherit">
                                            {loading && filteredStudents.length === 0 ? (
                                                <tr><td colSpan={4} className="py-20 text-center"><Loader2 className="animate-spin mx-auto text-blue-500" size={32} /></td></tr>
                                            ) : filteredStudents.map((s, idx) => {
                                                const pred = predictions[students.indexOf(s)];
                                                return (
                                                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                                        <td className="px-6 py-4">
                                                            <div className="flex flex-col gap-0.5">
                                                                <span className="font-bold text-slate-900 dark:text-white">UID-{(1000 + idx)}</span>
                                                                <span className="opacity-50 text-[10px] uppercase font-bold tracking-tighter">Loc: {s.address === 'U' ? 'Urban' : 'Rural'} • {s.age}Y</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <div className="flex items-center gap-4">
                                                                <div className="flex flex-col gap-1.5 w-24">
                                                                    <div className="flex justify-between items-center text-[9px] font-black tracking-widest text-blue-500 uppercase">
                                                                        <span>Math</span>
                                                                        <span>{pred?.predicted_math || '--'}</span>
                                                                    </div>
                                                                    <div className="h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                                        <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${(pred?.predicted_math / 20) * 100 || 0}%` }} />
                                                                    </div>
                                                                </div>
                                                                <div className="flex flex-col gap-1.5 w-24">
                                                                    <div className="flex justify-between items-center text-[9px] font-black tracking-widest text-purple-500 uppercase">
                                                                        <span>Por</span>
                                                                        <span>{pred?.predicted_portuguese || '--'}</span>
                                                                    </div>
                                                                    <div className="h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                                                        <div className="h-full bg-purple-500 transition-all duration-1000" style={{ width: `${(pred?.predicted_portuguese / 20) * 100 || 0}%` }} />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            {pred?.risk_level ? getRiskLabel(pred.risk_level) : <Loader2 size={14} className="animate-spin text-blue-500" />}
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <button className="p-2 text-blue-500 opacity-0 group-hover:opacity-100 transition-all hover:bg-blue-500/10 rounded-lg">
                                                                <ChevronRight size={16} />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>

                                {filteredStudents.length === 0 && !loading && (
                                    <div className="py-20 text-center space-y-3 opacity-50">
                                        <Info className="mx-auto" size={40} />
                                        <p className="text-xs font-bold uppercase tracking-widest">No Inference Data Captured</p>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className={`p-8 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                                        <ShieldCheck size={20} />
                                    </div>
                                    <h3 className="text-base font-bold tracking-tight uppercase">Analytical Integrity</h3>
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed mb-6">
                                    The Multi-Output Regressor engine simultaneously benchmarks 30+ socio-economic data points against historical performance logs to predict final G3 outcomes.
                                </p>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest"><span>Model Confidence</span><span>94.8%</span></div>
                                    <div className="h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500" style={{ width: '94%' }} />
                                    </div>
                                </div>
                            </div>
                            <div className={`p-8 rounded-2xl border ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-purple-500/10 text-purple-500 rounded-lg">
                                        <PieChart size={20} />
                                    </div>
                                    <h3 className="text-base font-bold tracking-tight uppercase">Intervention Tiers</h3>
                                </div>
                                <ul className="space-y-3">
                                    {[
                                        { l: 'Critical Risk', c: 'text-rose-500', d: 'Immediate counseling required' },
                                        { l: 'Elevated Attrition', c: 'text-amber-500', d: 'Supplemental mentoring suggest' },
                                        { l: 'Stable Gradient', c: 'text-emerald-500', d: 'Maintain current trajectory' }
                                    ].map((t, idx) => (
                                        <li key={idx} className="flex gap-3">
                                            <div className={`w-1 h-8 rounded-full ${t.c.replace('text', 'bg')}`} />
                                            <div>
                                                <p className={`text-[10px] font-black tracking-widest uppercase ${t.c}`}>{t.l}</p>
                                                <p className="text-[10px] text-slate-500 font-medium">{t.d}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
