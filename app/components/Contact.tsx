const Contact = () => {
    return (
        <section id="contact" className="section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h2 style={{
                    color: 'var(--color-primary)',
                    marginBottom: '2rem',
                    fontSize: '2rem',
                    textTransform: 'uppercase'
                }}>
                    Let's Work Together
                </h2>

                <p style={{
                    color: 'var(--color-text-dim)',
                    maxWidth: '600px',
                    margin: '0 auto 3rem auto',
                    fontSize: '1.1rem'
                }}>
                    I'm currently available for freelance projects and open to new opportunities.
                    If you have a project that needs a disciplined engineering approach, get in touch.
                </p>

                <a href="mailto:hello@riyadabdela.com" className="btn" style={{ fontSize: '1.1rem', padding: '1rem 3rem' }}>
                    Say Hello
                </a>
            </div>
        </section>
    );
};

export default Contact;
