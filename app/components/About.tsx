const About = () => {
    return (
        <section id="about" className="section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
            <div className="container">
                <h2 style={{
                    color: 'var(--color-primary)',
                    marginBottom: '2rem',
                    fontSize: '2rem',
                    textTransform: 'uppercase'
                }}>
                    About Me
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div style={{ fontSize: '1.1rem', color: 'var(--color-text-dim)' }}>
                        <p style={{ marginBottom: '1.5rem' }}>
                            I am a Software Engineer with over <strong style={{ color: 'white' }}>3 years of experience</strong> building complex web applications.
                            My approach to code is identical to my approach in the gym: <strong style={{ color: 'var(--color-primary)' }}>Consistency, Discipline, and Progression.</strong>
                        </p>
                        <p style={{ marginBottom: '1.5rem' }}>
                            As a dedicated Arsenal supporter, I understand the value of loyalty and the passionate pursuit of excellence.
                            I don't just write code; I solve problems with engineered precision and efficient architecture.
                        </p>
                        <p>
                            Whether it's optimizing a backend query or pushing through a final rep, I believe in doing the hard work that yields results.
                        </p>
                    </div>

                    <div style={{
                        border: '2px solid var(--color-border)',
                        padding: '2rem',
                        borderRadius: '8px',
                        background: 'var(--color-bg-tertiary)'
                    }}>
                        <h3 style={{ marginBottom: '1rem', color: 'white' }}>The Mindset</h3>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>✓</span>
                                <span>Problem-First Approach</span>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>✓</span>
                                <span>Scalable Architecture</span>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>✓</span>
                                <span>Performance Obsessed</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
