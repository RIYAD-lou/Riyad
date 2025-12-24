const Footer = () => {
    return (
        <footer style={{
            padding: '3rem 0',
            borderTop: '1px solid var(--color-border)',
            textAlign: 'center'
        }}>
            <div className="container">
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                    {/* Social Links would go here */}
                    <a href="#" style={{ color: 'var(--color-text-dim)' }}>GitHub</a>
                    <a href="#" style={{ color: 'var(--color-text-dim)' }}>LinkedIn</a>
                    <a href="#" style={{ color: 'var(--color-text-dim)' }}>Twitter</a>
                </div>

                <p style={{ color: 'var(--color-text-dim)', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Riyad Abdela. Built with <span style={{ color: 'var(--color-primary)' }}>React</span> & <span style={{ color: 'var(--color-primary)' }}>Discipline</span>.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
