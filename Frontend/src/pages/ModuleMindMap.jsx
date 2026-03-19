import { useState } from 'react';
import { BrainCircuit, UploadCloud, FileText, ChevronRight, Activity, Cpu, Box, CornerDownRight, Component, Network, Loader2, Share2, Sparkles, MapPin, Database } from 'lucide-react';
import BackButton from '../components/BackButton';
import { useAuth } from '../context/AuthContext';

export default function ModuleMindMap() {
    const { theme } = useAuth();
    const [step, setStep] = useState(0); // 0=upload, 1=extract, 2=identify, 3=generate, 4=render
    const [file, setFile] = useState(null);

    const handleUploadClick = () => {
        document.getElementById('file-upload').click();
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0].name);
            setStep(1);

            // Simulate Pipeline
            setTimeout(() => {
                setStep(2);
                setTimeout(() => {
                    setStep(3);
                    setTimeout(() => {
                        setStep(4);
                    }, 1200);
                }, 1200);
            }, 1000);
        }
    };

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <BackButton />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900 dark:text-white flex items-center gap-2 tracking-tight">
                        <BrainCircuit className="text-blue-500" size={28} />
                        Syllabus MindMap <span className="text-blue-500">AI</span>
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Neural extraction engine transforms complex curriculum into interactive visual nodes.
                    </p>
                </div>
            </div>

            <div className="flex flex-col items-center">

                {/* Step 0: Upload Syllabus */}
                {step === 0 && (
                    <div
                        className={`w-full max-w-2xl p-12 rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center text-center gap-6 ${theme === 'dark' ? 'bg-slate-900 border-white/5 hover:border-blue-500/50' : 'bg-white border-slate-200 hover:border-blue-500/50 shadow-sm'}`}
                        onClick={handleUploadClick}
                    >
                        <input type="file" id="file-upload" className="hidden" accept=".pdf,.docx,.txt" onChange={handleFileChange} />

                        <div className="p-5 bg-blue-500/10 text-blue-500 rounded-2xl">
                            <UploadCloud size={48} />
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-xl font-bold tracking-tight">Institutional Syllabus Input</h3>
                            <p className="text-sm text-slate-500 max-w-[400px] leading-relaxed mx-auto">
                                Provide a PDF or DOCX syllabus. The generative engine will decompose the document into structured learning trajectories.
                            </p>
                        </div>

                        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/10 transition-all uppercase tracking-widest">
                            Browse Local Storage
                        </button>
                    </div>
                )}

                {/* Processing Steps (Unified Layout) */}
                {step > 0 && step < 4 && (
                    <div className={`w-full max-w-2xl p-10 rounded-xl border shadow-xl flex flex-col gap-10 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
                        <div className="space-y-2 text-center">
                            <h3 className="text-xl font-bold tracking-tight flex items-center justify-center gap-2">
                                <Sparkles className="text-blue-500" size={20} />
                                Cognitive Processing Engine
                            </h3>
                            <p className="text-sm text-slate-400 font-mono tracking-tighter">Analysis Active: "{file}"</p>
                        </div>

                        <div className="space-y-6">
                            {[
                                { id: 1, label: 'OCR Extraction & Semantic Parsing', icon: FileText, color: 'text-purple-500' },
                                { id: 2, label: 'Latent Topic Association Modeling', icon: Box, color: 'text-blue-500' },
                                { id: 3, label: 'Synchronizing Relational Knowledge Graph', icon: Component, color: 'text-emerald-500' }
                            ].map((p, idx) => (
                                <div key={idx} className={`flex items-center gap-5 transition-all duration-500 ${step >= p.id ? 'opacity-100' : 'opacity-10'}`}>
                                    <div className="relative">
                                        {step > p.id ? (
                                            <div className="p-2 bg-emerald-500 rounded-full text-white">
                                                <CheckCircle size={20} />
                                            </div>
                                        ) : step === p.id ? (
                                            <div className="p-2 bg-blue-600 rounded-full text-white animate-pulse">
                                                <p.icon size={20} />
                                            </div>
                                        ) : (
                                            <div className="p-2 bg-slate-200 dark:bg-white/5 rounded-full text-slate-400">
                                                <p.icon size={20} />
                                            </div>
                                        )}
                                        {idx < 2 && (
                                            <div className={`absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-6 ${step > p.id ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-white/5'}`} />
                                        )}
                                    </div>
                                    <span className={`text-base font-bold ${step === p.id ? p.color : 'text-slate-500 dark:text-slate-400'}`}>
                                        {p.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Final Render */}
                {step === 4 && (
                    <div className="w-full space-y-6 animate-in fade-in zoom-in duration-500">
                        <div className={`p-6 rounded-xl border flex flex-col md:flex-row items-center justify-between gap-4 ${theme === 'dark' ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200 shadow-sm'}`}>
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-500/10 text-blue-500 rounded-full">
                                    <Network size={28} />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-lg font-bold">Interactive Learning Graph</h3>
                                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Nodes synthesized from {file}</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-white dark:bg-white/5 border border-inherit rounded-lg hover:bg-slate-50 transition-all">
                                    <Share2 size={14} /> Share Map
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/10">
                                    <Download size={14} /> Export Nodes
                                </button>
                            </div>
                        </div>

                        {/* Visual Mockup */}
                        <div className={`relative min-h-[500px] p-12 rounded-2xl border flex flex-col items-center justify-center overflow-hidden transition-all ${theme === 'dark' ? 'bg-slate-900 border-white/5 shadow-inner' : 'bg-white border-slate-100 shadow-sm'}`}>

                            {/* Neural Background Pattern */}
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

                            {/* Root */}
                            <div className="relative group p-6 rounded-2xl border-2 border-blue-500 bg-blue-500/5 shadow-xl shadow-blue-500/20 text-center z-10 animate-in zoom-in duration-1000">
                                <span className="text-xs font-black uppercase text-blue-500 tracking-[0.3em] block mb-2">Subject Core</span>
                                <h4 className="text-xl font-black tracking-tight">Advanced Systems Design</h4>
                                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg">
                                    <Activity size={14} />
                                </div>
                            </div>

                            {/* Connector Lines (SVG preferred but CSS mockup for consistency) */}
                            <div className="w-px h-16 bg-gradient-to-b from-blue-500 to-slate-500/20" />

                            {/* Level 1 Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl pt-8">
                                {[
                                    { title: 'Information Security', color: 'border-rose-500/30 text-rose-500 bg-rose-500/5', icon: ShieldCheck, topics: ['Encryption', 'Hashing', 'Auth'] },
                                    { title: 'Architecture Logic', color: 'border-blue-500/30 text-blue-500 bg-blue-500/5', icon: Cpu, topics: ['Bus Systems', 'ALU Design', 'Caches'] },
                                    { title: 'Network Stack', color: 'border-emerald-500/30 text-emerald-500 bg-emerald-500/5', icon: Network, topics: ['TCP/UDP', 'Routing', 'OSI Layer'] }
                                ].map((node, i) => (
                                    <div key={i} className="flex flex-col items-center space-y-4 animate-in slide-in-from-bottom-8 duration-700" style={{ transitionDelay: `${i * 150}ms` }}>
                                        <div className={`p-4 rounded-xl border-2 ${node.color} text-center w-full shadow-sm`}>
                                            <node.icon className="mx-auto mb-2 opacity-50" size={20} />
                                            <span className="text-sm font-black uppercase tracking-tight">{node.title}</span>
                                        </div>
                                        <div className="space-y-2">
                                            {node.topics.map(t => (
                                                <div key={t} className="px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest bg-slate-100 dark:bg-white/5 border border-inherit text-slate-500 dark:text-slate-400 flex items-center gap-2 hover:bg-blue-500/10 hover:border-blue-500/20 hover:text-blue-500 transition-all cursor-crosshair">
                                                    <CornerDownRight size={10} /> {t}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            className={`w-full py-4 rounded-xl border flex items-center justify-center gap-3 text-sm font-bold transition-all ${theme === 'dark' ? 'border-white/10 hover:bg-white/5 text-slate-500' : 'hover:bg-slate-50 border-slate-200 text-slate-500'}`}
                            onClick={() => setStep(0)}
                        >
                            <BrainCircuit size={18} /> Process New Curiculum Dataset
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
