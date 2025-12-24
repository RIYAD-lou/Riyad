const Skills = () => {
    const skillCategories = [
        {
            title: "Backend",
            skills: ["Node.js", "Express", "Python", "SQL / NoSQL", "API Design", "Microservices"]
        },
        {
            title: "Frontend",
            skills: ["React.js", "TypeScript", "Next.js", "Tailwind CSS", "Redux", "Vite"]
        },
        {
            title: "Tools & DevOps",
            skills: ["Git", "Docker", "AWS", "CI/CD", "Jest", "Linux"]
        }
    ];

    return (
        <section id="skills" className="section">
            <div className="container">
                <h2 style={{
                    color: 'var(--color-primary)',
                    marginBottom: '3rem',
                    fontSize: '2rem',
                    textTransform: 'uppercase'
                }}>
                    Technical Arsenal
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {skillCategories.map((category) => (
                        <div key={category.title} style={{
                            background: 'var(--color-bg-secondary)',
                            padding: '2rem',
                            borderRadius: '8px',
                            borderTop: '3px solid var(--color-primary)',
                            transition: 'transform 0.3s ease'

                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>{category.title}</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                                {category.skills.map((skill) => (
                                    <span key={skill} style={{
                                        padding: '0.5rem 1rem',
                                        background: 'var(--color-bg-tertiary)',
                                        borderRadius: '4px',
                                        fontSize: '0.9rem',
                                        color: 'var(--color-text-dim)',
                                        border: '1px solid var(--color-border)'
                                    }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
