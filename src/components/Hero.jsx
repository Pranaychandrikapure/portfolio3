import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div>
        <h2>Hello, I&apos;m <span className="text-gradient">Pranay</span></h2>
        <h1>SOFTWARE<br/>DEVELOPER</h1>
        <p style={{ maxWidth: '800px' }}>
          Software developer with experience in developing scalable enterprise applications using Java, Spring Boot, PostgreSQL, Redis, Kafka, and Akka. Currently working on large-scale commodity trading and eAuction platforms at NCDEX e-Markets Ltd. Experienced in designing REST APIs, microservices, real-time event-driven systems, and distributed architectures. Passionate about backend engineering, system design, and high-performance applications.
        </p>
        <a 
          href="https://docs.google.com/uc?export=download&id=1DaTCzsVR_FRxKXvZ3pMNU6s4KZ7F_Be4" 
          target="_blank"
          rel="noreferrer"
          className="glass" 
          style={{ 
            display: 'inline-block', 
            padding: '12px 28px', 
            color: 'var(--accent-cyan)', 
            textDecoration: 'none', 
            fontWeight: '600', 
            letterSpacing: '1px',
            border: '1px solid rgba(0, 255, 255, 0.2)',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => { 
            e.target.style.background = 'rgba(0, 255, 255, 0.1)'; 
            e.target.style.borderColor = 'var(--accent-cyan)';
          }}
          onMouseOut={(e) => { 
            e.target.style.background = 'rgba(20, 20, 25, 0.4)'; 
            e.target.style.borderColor = 'rgba(0, 255, 255, 0.2)';
          }}
        >
          DOWNLOAD RESUME
        </a>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <ChevronDown size={24} color="var(--accent-cyan)" />
        Scroll to Explore
      </div>
    </section>
  );
};

export default Hero;
