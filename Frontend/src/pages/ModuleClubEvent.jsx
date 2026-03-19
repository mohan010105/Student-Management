import { useState, useEffect } from 'react';
import { Users, CheckCircle, XCircle, Calendar as CalendarIcon, MapPin, Send, Bell, Clock } from 'lucide-react';
import BackButton from '../components/BackButton';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://localhost:8000';

export default function ModuleClubEvent() {
    const { role } = useAuth();
    const isAdmin = role === 'admin';

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);

    const fetchApplications = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/admin/clubs`);
            if (res.ok) {
                const data = await res.json();
                setApplications(data);
            }
        } catch (err) {
            console.error('Failed to fetch club applications:', err);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleDecision = async (id, decision) => {
        try {
            const endpoint = decision === 'approve'
                ? `${API_BASE}/admin/clubs/${id}/approve`
                : `${API_BASE}/admin/clubs/${id}/reject`;

            const res = await fetch(endpoint, { method: 'PUT' });

            if (res.ok) {
                if (decision === 'approve') {
                    setToast({ type: 'success', message: 'Club application approved! Student can now access this club.' });
                } else {
                    setToast({ type: 'warning', message: 'Club application rejected. Notification sent to student.' });
                }
                fetchApplications();
            }
        } catch (err) {
            console.error('Decision failed:', err);
        }

        setTimeout(() => setToast(null), 4000);
    };

    const pendingApps = applications.filter(a => a.status === 'pending');
    const processedApps = applications.filter(a => a.status !== 'pending');

    return (
        <div>
            <BackButton />
            <div className="module-page-header">
                <div className="module-header-icon">
                    <Users size={32} />
                </div>
                <div>
                    <h1 className="dashboard-title">Club <span className="text-gradient">Approvals</span></h1>
                    <p className="dashboard-subtitle">Review and manage student club membership applications.</p>
                </div>
            </div>

            {toast && (
                <div style={{
                    position: 'fixed', top: '20px', right: '20px',
                    background: 'rgba(15, 23, 42, 0.95)',
                    border: `1px solid ${toast.type === 'success' ? 'var(--accent-success)' : 'var(--accent-warning)'}`,
                    padding: '1rem 1.5rem', borderRadius: '12px',
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.5)', zIndex: 100,
                    animation: 'fadeIn 0.3s ease-out'
                }}>
                    {toast.type === 'success' ? <CheckCircle color="var(--accent-success)" /> : <Send color="var(--accent-warning)" />}
                    <div>
                        <p style={{ fontWeight: 600, color: toast.type === 'success' ? 'var(--accent-success)' : 'var(--accent-warning)' }}>Action Recorded</p>
                        <p style={{ fontSize: '0.875rem' }}>{toast.message}</p>
                    </div>
                </div>
            )}

            {loading ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                    Loading club applications...
                </div>
            ) : applications.length === 0 ? (
                <div className="glass-card" style={{ textAlign: 'center', padding: '3rem', marginTop: '2rem' }}>
                    <Users size={48} color="var(--text-secondary)" style={{ margin: '0 auto 1rem' }} />
                    <h3>No Club Applications Yet</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>When students apply for clubs, their applications will appear here for review.</p>
                </div>
            ) : (
                <>
                    {/* Pending Applications */}
                    {pendingApps.length > 0 && (
                        <>
                            <div className="flex justify-between items-center mb-6 mt-8">
                                <h3 className="flex items-center gap-2" style={{ fontSize: '1.25rem' }}>
                                    <Bell size={20} color="var(--accent-warning)" /> Pending Review ({pendingApps.length})
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                {pendingApps.map((app) => (
                                    <div className="glass-card" key={app.id} style={{ borderLeft: '4px solid var(--accent-warning)' }}>
                                        <div className="flex justify-between items-start mb-3">
                                            <span className="badge badge-warning">Pending</span>
                                            <Clock size={18} color="var(--accent-warning)" />
                                        </div>
                                        <h4 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>{app.club_name}</h4>
                                        <p style={{ color: 'var(--accent-secondary)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem' }}>
                                            Applicant: {app.student_name} ({app.student_id})
                                        </p>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                                            Applied: {new Date(app.applied_at).toLocaleDateString()}
                                        </p>

                                        {isAdmin && (
                                            <div className="flex gap-4">
                                                <button
                                                    className="btn btn-primary flex-1"
                                                    onClick={() => handleDecision(app.id, 'approve')}
                                                    style={{ background: 'var(--accent-success)', boxShadow: 'none' }}
                                                >
                                                    <CheckCircle size={18} /> Approve
                                                </button>
                                                <button
                                                    className="btn btn-danger flex-1"
                                                    onClick={() => handleDecision(app.id, 'reject')}
                                                >
                                                    <XCircle size={18} /> Reject
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {/* Processed Applications */}
                    {processedApps.length > 0 && (
                        <>
                            <h3 className="flex items-center gap-2" style={{ fontSize: '1.15rem', marginTop: '2rem', marginBottom: '1rem' }}>
                                <CheckCircle size={18} color="var(--text-secondary)" /> Processed ({processedApps.length})
                            </h3>

                            <div className="grid grid-cols-2 gap-6">
                                {processedApps.map((app) => (
                                    <div className="glass-card" key={app.id} style={{
                                        opacity: app.status === 'rejected' ? 0.6 : 1,
                                        borderLeft: `4px solid ${app.status === 'approved' ? 'var(--accent-success)' : 'var(--accent-danger)'}`
                                    }}>
                                        <div className="flex justify-between items-start mb-3">
                                            <span className={`badge ${app.status === 'approved' ? 'badge-success' : 'badge-danger'}`}>
                                                {app.status === 'approved' ? 'Approved' : 'Rejected'}
                                            </span>
                                            {app.status === 'approved' ? <CheckCircle size={18} color="var(--accent-success)" /> : <XCircle size={18} color="var(--accent-danger)" />}
                                        </div>
                                        <h4 style={{ fontSize: '1.1rem' }}>{app.club_name}</h4>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                            {app.student_name} ({app.student_id})
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </>
            )}
        </div>
    );
}
