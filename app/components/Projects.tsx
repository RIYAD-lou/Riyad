const Projects = () => {
    const projects = [
        {
            title: "E-Commerce Dashboard",
            description: "A high-performance analytics dashboard for e-commerce stores processing real-time sales data.",
            tech: ["React", "D3.js", "Node.js", "MongoDB"],
            link: "#"
        },
        {
            title: "Fitness Tracker API",
            description: "RESTful API designed for a mobile fitness application handling user workouts, nutrition, and progress tracking.",
            tech: ["Express", "PostgreSQL", "Redis", "Docker"],
            link: "#"
        },
        {
            title: "Portfolio v1",
            description: "The first iteration of my personal brand website, focusing on minimal design and fast load times.",
            tech: ["HTML/CSS", "Vanilla JS", "Vercel"],
            link: "#"
        }
    ];

    return (
        <section id="projects" className="section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
            <div className="container">
                <h2 style={{
                    color: 'var(--color-primary)',
                    marginBottom: '3rem',
                    fontSize: '2rem',
                    textTransform: 'uppercase'
                }}>
                    Featured Projects
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                    {projects.map((project, index) => (
                        <div key={index} className="project-card" style={{
                            background: 'var(--color-bg)',
                            border: '1px solid var(--color-border)',
                            padding: '2rem',
                            borderRadius: '8px',
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'all 0.3s ease'

                        }}>
                            <h3 style={{ marginBottom: '1rem', color: 'white' }}>{project.title}</h3>
                            <p style={{ color: 'var(--color-text-dim)', marginBottom: '1.5rem' }}>{project.description}</p>

                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                                {project.tech.map((t) => (
                                    <span key={t} style={{
                                        fontSize: '0.8rem',
                                        color: 'var(--color-primary)',
                                        background: 'rgba(255, 215, 0, 0.1)',
                                        padding: '0.2rem 0.6rem',
                                        borderRadius: '4px'
                                    }}>
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <a href={project.link} style={{
                                color: 'white',
                                fontWeight: 600,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}>
                                View Project <span>→</span>
                            </a>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .project-card:hover {
          transform: translateY(-5px);
          border-color: var(--color-primary);
          box-shadow: 0 10px 30px -10px rgba(255, 215, 0, 0.1);
        }
      `}</style>
        </section>
    );
};

export default Projects;
