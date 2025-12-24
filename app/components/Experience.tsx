const Experience = () => {
    const experiences = [
        {
            role: "Software Engineer",
            company: "Tech Solutions Inc.",
            period: "2023 - Present",
            description: "Leading frontend development for enterprise clients. optimized application performance by 40%."
        },
        {
            role: "Junior Developer",
            company: "Creative Web Agency",
            period: "2021 - 2023",
            description: "Collaborated with design teams to implement responsive user interfaces using React and modern CSS."
        },
        {
            role: "Freelance Developer",
            company: "Self-Employed",
            period: "2020 - 2021",
            description: "Delivered custom web solutions for small businesses, managing the full development lifecycle."
        }
    ];

    return (
        <section id="experience" className="section">
            <div className="container">
                <h2 style={{
                    color: 'var(--color-primary)',
                    marginBottom: '3rem',
                    fontSize: '2rem',
                    textTransform: 'uppercase'
                }}>
                    Experience
                </h2>

                <div style={{ maxWidth: '800px' }}>
                    {experiences.map((exp, index) => (
                        <div key={index} style={{
                            borderLeft: '2px solid var(--color-border)',
                            paddingLeft: '2rem',
                            marginBottom: '3rem',
                            position: 'relative'
                        }}>
                            {/* Timeline Dot */}
                            <div style={{
                                position: 'absolute',
                                left: '-6px',
                                top: '0',
                                width: '10px',
                                height: '10px',
                                background: 'var(--color-primary)',
                                borderRadius: '50%'
                            }}></div>

                            <span style={{
                                display: 'block',
                                color: 'var(--color-primary)',
                                marginBottom: '0.5rem',
                                fontSize: '0.9rem',
                                fontWeight: 600
                            }}>
                                {exp.period}
                            </span>

                            <h3 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>{exp.role}</h3>
                            <h4 style={{ color: 'var(--color-text-dim)', marginBottom: '1rem', fontWeight: 400 }}>{exp.company}</h4>
                            <p style={{ color: 'var(--color-text-dim)' }}>
                                {exp.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
