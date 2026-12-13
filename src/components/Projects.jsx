import { ArrowUpRight } from 'lucide-react';
import cricketAuctionImg from '../assets/images/cricket-auction.webp';
import nestImg from '../assets/images/nest-commerce.webp';
import nayaanImg from '../assets/images/nayaan.webp';

const projects = [
  {
    title: 'Cricket Auction Platform',
    description: 'A live cricket player auction that brings player registration, bidding, team budgets, and scheduling into one app.',
    tech: ['Java', 'Spring Boot', 'Next.js', 'PostgreSQL'],
    image: cricketAuctionImg,
    imageHeight: 533,
    link: 'https://github.com/Pranaychandrikapure/cricket-auction-prj',
    label: 'Frontend code',
    extra: { link: 'https://github.com/Pranaychandrikapure/cricket-auction-backend', label: 'Backend code' },
  },
  {
    title: 'Nest E-commerce',
    description: 'A Django e-commerce project for browsing products, managing a cart, and signing in.',
    tech: ['Python', 'Django'],
    image: nestImg,
    imageHeight: 508,
    link: 'https://github.com/Pranaychandrikapure/Django-Ecommerce',
    label: 'View code',
  },
  {
    title: 'Project Nayaan',
    description: 'A team project exploring an AI companion for blind and visually impaired people. The site presents the device concept and prototype.',
    tech: ['Team project', 'Prototype'],
    image: nayaanImg,
    imageHeight: 507,
    link: 'https://nayaan.vercel.app/',
    label: 'View project',
  },
];

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="section-title">
        Featured <span className="text-gradient">Projects</span>
      </h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="glass project-card">
            <div className="project-img-wrapper">
              <img src={project.image} alt="" width="1120" height={project.imageHeight} loading="lazy" decoding="async" />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul role="list" className="tech-stack">
                {project.tech.map((tech) => <li key={tech} className="tech-pill">{tech}</li>)}
              </ul>
              <div className="project-links">
                {[{ link: project.link, label: project.label }, project.extra].filter(Boolean).map(({ link, label }) => (
                  <a key={link} href={link} className="project-link" aria-label={label + ': ' + project.title}>
                    {label} <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
