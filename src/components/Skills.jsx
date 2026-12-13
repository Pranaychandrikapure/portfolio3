const skillGroups = [
  {
    title: 'Backend',
    skills: ['Java', 'Spring Boot', 'REST APIs', 'Microservices'],
  },
  {
    title: 'Frontend',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Data & messaging',
    skills: ['PostgreSQL', 'SQL', 'Redis', 'Apache Kafka'],
  },
  {
    title: 'Performance & reliability',
    skills: ['API caching', 'Load testing', 'Production debugging', 'SQL troubleshooting'],
  },
  {
    title: 'Project experience',
    skills: ['React', 'Next.js'],
  },
];

const Skills = () => {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="skills-section">
      <h2 id="skills-heading" className="section-title">
        Core <span className="text-gradient">Skills</span>
      </h2>
      <p className="skills-intro">
        I build Java and Spring Boot services and Angular interfaces for live trading and e-auction workflows.
      </p>

      <div className="skills-grid">
        {skillGroups.map(({ title, skills }) => (
          <div key={title} className="glass skills-card">
            <h3>{title}</h3>
            <ul role="list" className="tech-stack">
              {skills.map((skill) => (
                <li key={skill} className="tech-pill">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
