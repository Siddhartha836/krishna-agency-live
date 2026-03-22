import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI.
        return { hasError: true, errorInfo: error.message };
    }

    componentDidCatch(error, errorInfo) {
        // You can also log the error to an error reporting service
        console.error("Uncaught error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            // You can render any custom fallback UI
            return (
                <div style={{
                    height: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#050505',
                    color: 'white',
                    textAlign: 'center',
                    padding: '2rem'
                }}>
                    <h1 style={{ fontSize: '4rem', fontWeight: 950 }}>EXQUISITE ERROR</h1>
                    <p style={{ fontSize: '1.2rem', opacity: 0.5, marginTop: '1rem' }}>
                        Our divine curation encountered a technical anomaly.
                    </p>
                    <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '12px', fontSize: '0.8rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                        DIAGNOSTIC HINT: {this.state.errorInfo || 'Unknown Interruption'}
                    </div>
                    <button
                        onClick={() => {
                            localStorage.removeItem('ka_user');
                            window.location.href = '/login';
                        }}
                        style={{
                            marginTop: '3rem',
                            padding: '1rem 2.5rem',
                            background: 'var(--grad-main)',
                            border: 'none',
                            borderRadius: '12px',
                            color: 'white',
                            fontWeight: 800,
                            cursor: 'pointer'
                        }}
                    >
                        RE-AUTHENTICATE SESSION
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
