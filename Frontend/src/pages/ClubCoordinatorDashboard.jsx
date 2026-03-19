import { Link } from 'react-router-dom';
import { ClipboardEdit, Activity, Clock, PlusCircle } from 'lucide-react';

export default function ClubCoordinatorDashboard() {
    const stats = [
        { label: 'Pending Proposals', count: 2, icon: <Clock size={24} color="var(--accent-warning)" /> },
        { label: 'Approved Events', count: 5, icon: <Activity size={24} color="var(--accent-success)" /> }
    ];

    return (
        <div>
            <div className="dashboard-header">
                <h1 className="dashboard-title">Club Coordinator <span className="text-gradient">Portal</span></h1>
                <p className="dashboard-subtitle">Manage your student organization, submit event proposals, and track approval statuses.</p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-8 mb-10">
                {stats.map((stat, i) => (
                    <div className="glass-card flex items-center gap-4" key={i}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                            {stat.icon}
                        </div>
                        <div>
                            <h3 style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1 }}>{stat.count}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{stat.label}</p>
                        </div>
                    </div>
                ))}

                <Link to="/module/event-submit">
                    <div className="glass-card flex items-center justify-center gap-3" style={{ background: 'var(--accent-primary)', color: 'white', height: '100%', cursor: 'pointer', transition: 'all 0.3s ease' }}>
                        <PlusCircle size={28} />
                        <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>New Proposal</span>
                    </div>
                </Link>
            </div>

            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ClipboardEdit size={20} color="var(--accent-primary)" /> Quick Access
            </h3>

            <div className="grid grid-cols-2">
                <Link to="/module/event-submit">
                    <div className="glass-card">
                        <div className="flex justify-between items-start">
                            <div className={`module-icon`} style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)' }}>
                                <PlusCircle size={24} />
                            </div>
                            <div className="badge badge-primary">Submit</div>
                        </div>
                        <h2 style={{ fontSize: '1.25rem', marginTop: '1rem' }}>Submit Event Proposal</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Fill out the required forms to propose a new club event to the Admin.</p>

                        <div className="flex items-center gap-2" style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.9rem' }}>
                            Open Submission Form &rarr;
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
}

