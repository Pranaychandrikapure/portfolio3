import { motion, useReducedMotion } from 'framer-motion';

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
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" aria-labelledby="skills-heading" style={{ minHeight: '60vh', padding: '100px 5%' }}>
      <h2 id="skills-heading" style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', textAlign: 'center' }}>
        Core <span className="text-gradient">Skills</span>
      </h2>
      <p style={{ maxWidth: '42rem', margin: '1rem auto 2.5rem', textAlign: 'center' }}>
        I build Java and Spring Boot services and Angular interfaces for live trading and e-auction workflows.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 16rem), 1fr))',
        gap: '1.25rem',
        maxWidth: '72rem',
        margin: '0 auto'
      }}>
        {skillGroups.map(({ title, skills }) => (
          <motion.div
            key={title}
            className="glass"
            initial={false}
            whileHover={reduceMotion ? undefined : { y: -4, borderColor: 'var(--accent-purple)' }}
            style={{ padding: '1.25rem', border: '1px solid rgba(255, 255, 255, 0.1)' }}
          >
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.85rem', color: 'var(--text-primary)' }}>
              {title}
            </h3>
            <ul role="list" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', padding: 0, margin: 0, listStyle: 'none' }}>
              {skills.map((skill) => (
                <li key={skill} style={{
                  color: 'var(--text-primary)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  borderRadius: '999px',
                  padding: '0.3rem 0.7rem',
                  fontSize: '0.9rem'
                }}>
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
