const Hero = () => {
    return (
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: 'var(--header-height)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Elements */}
            <div style={{
                position: 'absolute',
                top: '20%',
                right: '-5%',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(255, 215, 0, 0.05) 0%, rgba(0,0,0,0) 70%)',
                borderRadius: '50%',
                zIndex: -1
            }}></div>

            <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <p style={{
                    color: 'var(--color-primary)',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    letterSpacing: '2px',
                    marginBottom: '1rem',
                    textTransform: 'uppercase'
                }}>
                    Consistency • Discipline • Code
                </p>

                <h1 style={{
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    marginBottom: '1.5rem',
                    lineHeight: 1.1,
                    textTransform: 'uppercase'
                }}>
                    Riyad <br />
                    <span style={{ color: 'var(--color-text-dim)' }}>Abdela</span>
                </h1>

                <h2 style={{
                    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                    color: 'var(--color-text-dim)',
                    marginBottom: '3rem',
                    fontWeight: 400
                }}>
                    Software Engineer
                </h2>

                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="#projects" className="btn">
                        View Work
                    </a>
                    <a href="#contact" className="btn-outline" style={{
                        display: 'inline-block',
                        padding: '0.8rem 2rem',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        borderRadius: '4px',
                        letterSpacing: '0.5px',
                        textDecoration: 'none'
                    }}>
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
