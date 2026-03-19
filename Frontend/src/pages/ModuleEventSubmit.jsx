import { useState } from 'react';
import { ClipboardEdit, FileText, Calendar as CalendarIcon, MapPin, Send, CheckCircle, Clock } from 'lucide-react';
import BackButton from '../components/BackButton';

export default function ModuleEventSubmit() {
    const [step, setStep] = useState(0); // 0=Form, 1=Submitting, 2=Success
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        location: 'Auditorium Block A',
        description: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep(1);

        // Simulate Admin Submission API Route
        setTimeout(() => {
            setStep(2);
        }, 1500);
    };

    return (
        <div>
            <BackButton />
            <div className="module-page-header">
                <div className="module-header-icon">
                    <ClipboardEdit size={32} />
                </div>
                <div>
                    <h1 className="dashboard-title">Submit Club <span className="text-gradient">Event Proposal</span></h1>
                    <p className="dashboard-subtitle">Draft a new activity proposal to be reviewed by the Administrative panel.</p>
                </div>
            </div>

            <div className="flex flex-col items-center mt-8">
                {step === 0 && (
                    <div className="glass-card w-full max-w-3xl" style={{ padding: '3rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }} className="text-gradient text-center">Event Details Form</h3>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="input-label flex items-center gap-2" style={{ fontSize: '1rem', color: 'white' }}>
                                    <FileText size={18} color="var(--accent-primary)" /> Event Title
                                </label>
                                <input
                                    className="input-field mt-2"
                                    placeholder="e.g. AI Ethics Symposium"
                                    required
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="input-group" style={{ marginBottom: 0 }}>
                                    <label className="input-label flex items-center gap-2" style={{ fontSize: '1rem', color: 'white' }}>
                                        <CalendarIcon size={18} color="var(--accent-primary)" /> Target Date
                                    </label>
                                    <input
                                        type="date"
                                        className="input-field mt-2"
                                        required
                                        value={formData.date}
                                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                                    />
                                </div>

                                <div className="input-group" style={{ marginBottom: 0 }}>
                                    <label className="input-label flex items-center gap-2" style={{ fontSize: '1rem', color: 'white' }}>
                                        <MapPin size={18} color="var(--accent-primary)" /> Location Query
                                    </label>
                                    <select
                                        className="input-field mt-2"
                                        value={formData.location}
                                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                                    >
                                        <option>Auditorium Block A</option>
                                        <option>Seminar Hall B</option>
                                        <option>Computer Lab 3</option>
                                        <option>Outdoor Quadrangle</option>
                                    </select>
                                </div>
                            </div>

                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label className="input-label flex items-center gap-2" style={{ fontSize: '1rem', color: 'white' }}>
                                    <ClipboardEdit size={18} color="var(--accent-primary)" /> Event Description & Purpose
                                </label>
                                <textarea
                                    className="input-field mt-2"
                                    placeholder="Detail the agenda, expected student count, and resources needed."
                                    rows={4}
                                    required
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>

                            <button className="btn btn-primary w-full mt-4" style={{ padding: '1rem', fontSize: '1.1rem' }}>
                                <Send size={20} /> Submit Proposal for Admin Review
                            </button>
                        </form>
                    </div>
                )}

                {step === 1 && (
                    <div className="glass-card flex flex-col items-center justify-center p-10 text-center w-full max-w-2xl gap-6">
                        <div style={{
                            width: '60px',
                            height: '60px',
                            border: '4px solid var(--glass-border)',
                            borderTopColor: 'var(--accent-primary)',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                        }}></div>
                        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
                        <h3 style={{ fontSize: '1.5rem' }}>Transmitting Proposal...</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Securing payload and adding to the Administrative Review Queue.</p>
                    </div>
                )}

                {step === 2 && (
                    <div className="glass-card flex flex-col items-center justify-center p-10 text-center w-full max-w-2xl gap-6 animation-fadeIn border-t-4" style={{ borderColor: 'var(--accent-success)' }}>
                        <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '2rem', borderRadius: '50%' }}>
                            <CheckCircle size={64} color="var(--accent-success)" />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem', fontWeight: 800 }}>Proposal Submitted</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                                Your request has been successfully routed to the Admin portal for consideration.
                            </p>
                        </div>

                        <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1.5rem', width: '100%', textAlign: 'left', border: '1px solid var(--glass-border)' }}>
                            <div className="flex justify-between items-center mb-4">
                                <span style={{ fontWeight: 600 }}>Tracking ID:</span>
                                <span style={{ fontFamily: 'monospace', color: 'var(--accent-primary)' }}>RQ-2026-X8F4K</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span style={{ fontWeight: 600 }}>Current Status:</span>
                                <span className="badge badge-warning flex items-center gap-1"><Clock size={14} /> Pending Review</span>
                            </div>
                        </div>

                        <button className="btn btn-secondary mt-4" onClick={() => { setStep(0); setFormData({ title: '', date: '', location: 'Auditorium Block A', description: '' }) }}>
                            Submit Another Event
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
