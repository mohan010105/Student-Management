import { Link } from 'react-router-dom';
import { LayoutGrid, Download, ListChecks, ArrowRight } from 'lucide-react';

export default function SeatingManagerDashboard() {
    const modules = [
        {
            title: 'Seating Allocation',
            desc: 'Automatic constraint-based seating arrangement',
            icon: <LayoutGrid size={24} />,
            link: '/module/seating',
            badge: 'Execute'
        },
        {
            title: 'Allocation Reports',
            desc: 'Export finalized PDF maps for exam halls',
            icon: <Download size={24} />,
            link: '/module/seating-reports',
            badge: 'Export'
        },
        {
            title: 'Seat Constraints Editor',
            desc: 'Modify rules (e.g., student separation logic)',
            icon: <ListChecks size={24} />,
            link: '/module/seating',
            badge: 'Manage'
        }
    ];

    return (
        <div>
            <div className="dashboard-header">
                <h1 className="dashboard-title">Dashboard <span className="text-gradient">Seating Manager</span></h1>
                <p className="dashboard-subtitle">Control the seating algorithm constraints and generation.</p>
            </div>

            <div className="grid grid-cols-2 mt-8">
                {modules.map((mod, idx) => (
                    <Link to={mod.link} key={idx}>
                        <div className="glass-card">
                            <div className="flex justify-between items-start">
                                <div className={`module-icon`} style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)' }}>
                                    {mod.icon}
                                </div>
                                <div className="badge badge-success">{mod.badge}</div>
                            </div>
                            <h2 style={{ fontSize: '1.25rem', marginTop: '1rem' }}>{mod.title}</h2>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{mod.desc}</p>

                            <div className="flex items-center gap-2" style={{ color: 'var(--accent-success)', fontWeight: 600, fontSize: '0.9rem' }}>
                                Open Module <ArrowRight size={16} />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

