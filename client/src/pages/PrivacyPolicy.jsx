
const PrivacyPolicy = () => {
    return (
        <div style={{ color: 'white', padding: '10rem 8% 5rem', minHeight: '100vh', background: 'var(--grad-cosmic)' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <h1 style={title}>DATA GOVERNANCE <span className="text-gradient">PROTOCOL</span></h1>
                <p style={sub}>Transparency in how we steward your digital footprint.</p>

                <div className="glass-effect" style={contentBox}>
                    <section style={section}>
                        <h3 style={head}>1. Collection of Data</h3>
                        <p style={para}>We collect minimal personal data necessary for transactional integrity: Name, Contact Information, and Billing/Shipping Addresses.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>2. Usage of Information</h3>
                        <p style={para}>Your data is used strictly for order fulfillment, warranty registration, and (with consent) periodic updates on our ecosystem.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>3. Third-Party Sharing</h3>
                        <p style={para}>We do not sell your data. We share only with verified partners: Logistics Providers (BlueDart, Delhivery) and Payment Gateways (Razorpay).</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>4. Security Measures</h3>
                        <p style={para}>All transactions are encrypted with 256-bit SSL. Our databases are firewalled and monitored 24/7 by cybersecurity specialists.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>5. Digital Cookies</h3>
                        <p style={para}>We use cookies to enhance your browsing experience, remembering your preferences and cart contents across sessions.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>6. Your Rights</h3>
                        <p style={para}>You may request a full export or deletion of your data at any time by contacting our Data Protection Officer at privacy@ka.luxury.</p>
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

export default PrivacyPolicy;
