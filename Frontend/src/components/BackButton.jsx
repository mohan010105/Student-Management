import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BackButton() {
    const navigate = useNavigate();

    return (
        <button
            className="back-btn"
            onClick={() => navigate(-1)}
            style={{
                position: 'static',
                marginBottom: '1rem',
                padding: '0.5rem 0.75rem',
                display: 'inline-flex'
            }}
        >
            <ArrowLeft size={18} />
            Back
        </button>
    );
}
