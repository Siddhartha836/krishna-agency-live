
const Terms = () => {
    return (
        <div style={{ color: 'white', padding: '10rem 8% 5rem', minHeight: '100vh', background: 'var(--grad-cosmic)' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <h1 style={title}>TERMS OF <span className="text-gradient">ACQUISITION</span></h1>
                <p style={sub}>The covenant between patron and provider.</p>

                <div className="glass-effect" style={contentBox}>
                    <section style={section}>
                        <h3 style={head}>1. Acceptance of Terms</h3>
                        <p style={para}>By accessing the Krishna Agency ecosystem, you agree to these Terms and Conditions. These terms govern your use of our site and purchase of products.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>2. Product Authentication</h3>
                        <p style={para}>All items displayed are guaranteed authentic. Slight variations in wood grain for furniture are natural and not defects.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>3. Pricing & Payments</h3>
                        <p style={para}>Prices are inclusive of all taxes unless stated otherwise. We reserve the right to correct pricing errors before processing an order.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>4. Shipping & Delivery</h3>
                        <p style={para}>Delivery estimates are good-faith projections. Force majeure events (cyclones, strikes) may cause delays beyond our control.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>5. Force Majeure</h3>
                        <p style={para}>Neither party shall be liable for failure to perform obligations due to events beyond reasonable control.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>6. Governing Law</h3>
                        <p style={para}>Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts in Balasore, Odisha.</p>
                    </section>
                </div>

                <p style={{ textAlign: 'center', marginTop: '3rem', opacity: 0.5, fontSize: '0.9rem' }}>Last Updated: January 24, 2026</p>
            </div>
        </div>
    );
};

const title = { fontSize: '4rem', fontWeight: 950, marginBottom: '2rem', lineHeight: 1 };
const sub = { fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', marginBottom: '4rem' };

const contentBox = { padding: '4rem', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.05)' };
const section = { marginBottom: '3rem' };
const head = { fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--primary)' };
const para = { lineHeight: 1.8, fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)' };

export default Terms;
