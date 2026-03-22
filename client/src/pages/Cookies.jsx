
const Cookies = () => {
    return (
        <div style={{ color: 'white', padding: '10rem 8% 5rem', minHeight: '100vh', background: 'var(--grad-cosmic)' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <h1 style={title}>DIGITAL <span className="text-gradient">FOOTPRINT</span></h1>
                <p style={sub}>The use of trackers to personalize your journey.</p>

                <div className="glass-effect" style={contentBox}>
                    <section style={section}>
                        <h3 style={head}>1. Necessary Cookies</h3>
                        <p style={para}>Required for basic functionality like logging in, accessing secure areas, and managing your cart.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>2. Performance</h3>
                        <p style={para}>We use Google Analytics to understand traffic flow and page load times, optimizing for speed.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>3. Preference</h3>
                        <p style={para}>These remember your choices, such as currency, language, and recently viewed products.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>4. Marketing</h3>
                        <p style={para}>Used to deliver relevant advertisements and measure campaign effectiveness. We do not share this data with third-party ad networks without consent.</p>
                    </section>

                    <section style={section}>
                        <h3 style={head}>5. Managing Consent</h3>
                        <p style={para}>You can adjust your cookie settings in your browser or click "Cookie Preferences" in the footer at any time.</p>
                    </section>
                </div>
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

export default Cookies;
