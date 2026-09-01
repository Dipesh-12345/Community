'use client';

import Link from "next/link";
import "../styles/cybersecurity-about.css";

interface TeamMember {
  role: string;
  description: string;
  icon: string;
}

interface Service {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

const teamMembers: TeamMember[] = [
  {
    role: "Security Researchers",
    description: "Dedicated professionals conducting vulnerability research and security audits across modern infrastructure",
    icon: "🔬"
  },
  {
    role: "Ethical Hackers",
    description: "Certified professionals performing authorized penetration testing and security assessments",
    icon: "🔐"
  },
  {
    role: "Security Engineers",
    description: "Building defensive tools and implementing secure-by-design solutions for community protection",
    icon: "🛡️"
  },
  {
    role: "Community Educators",
    description: "Teaching cybersecurity best practices and digital literacy to organizations and individuals",
    icon: "📚"
  }
];

const services: Service[] = [
  {
    title: "Vulnerability Disclosure",
    description: "Responsible reporting with coordinated timelines and transparent communication",
    icon: "🎯",
    features: ["Verified findings", "Clear mitigation steps", "Coordinated disclosure timeline"]
  },
  {
    title: "Security Audits",
    description: "Comprehensive assessments of systems, configurations, and security practices",
    icon: "✓",
    features: ["Infrastructure review", "Code analysis", "Best practices evaluation"]
  },
  {
    title: "Security Training",
    description: "Practical workshops and resources for building secure development practices",
    icon: "🎓",
    features: ["Team workshops", "Public resources", "Hands-on labs"]
  },
  {
    title: "Community Defense",
    description: "Tools and guidance for organizations to strengthen their security posture",
    icon: "🚀",
    features: ["Open-source tools", "Documentation", "Best practice guides"]
  }
];

const coreValues = [
  {
    title: "Ethical First",
    body: "All research and testing conducted with explicit consent and within legal boundaries"
  },
  {
    title: "Transparency",
    body: "Clear communication with stakeholders and public disclosure of security findings"
  },
  {
    title: "Education",
    body: "Building a culture of security awareness and empowering organizations to defend themselves"
  },
  {
    title: "Collaboration",
    body: "Working with vendors, organizations, and the community toward shared security goals"
  }
];

export function CyberSecurityAbout() {
  return (
    <main className="cyber-about-container">
      {/* Hero Section */}
      <section className="cyber-hero">
        <div className="cyber-hero-content">
          <h1 className="cyber-title">Cybersecurity Community Team</h1>
          <p className="cyber-subtitle">
            Building a safer digital ecosystem through ethical security research, transparent disclosure, and community education
          </p>
          <div className="cyber-hero-cta">
            <Link href="/manifesto" className="btn btn-primary">
              Our Principles
            </Link>
            <Link href="/members" className="btn btn-secondary">
              Meet the Team
            </Link>
          </div>
        </div>
        <div className="cyber-hero-stats">
          <div className="stat-box">
            <div className="stat-number">500+</div>
            <div className="stat-label">Vulnerabilities Disclosed</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">150+</div>
            <div className="stat-label">Security Professionals</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Organizations Supported</div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="cyber-mission">
        <h2>Our Mission</h2>
        <p>
          We are a community of security professionals dedicated to making the internet safer through 
          ethical research, responsible disclosure, and practical security education. We believe in working 
          transparently with organizations, disclosing findings responsibly, and empowering teams to build 
          secure systems.
        </p>
      </section>

      {/* Team Roles Section */}
      <section className="cyber-team">
        <h2>Who We Are</h2>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-icon">{member.icon}</div>
              <h3>{member.role}</h3>
              <p>{member.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="cyber-services">
        <h2>What We Do</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex}>
                    <span className="check-mark">✓</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values Section */}
      <section className="cyber-values">
        <h2>Core Values</h2>
        <div className="values-grid">
          {coreValues.map((value, index) => (
            <div key={index} className="value-card">
              <h3>{value.title}</h3>
              <p>{value.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Approach Section */}
      <section className="cyber-approach">
        <h2>Our Approach</h2>
        <div className="approach-steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Research & Test</h3>
            <p>Conduct thorough security research with explicit authorization and clear scope</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Document Findings</h3>
            <p>Prepare clear, reproducible reports with mitigation guidance</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Coordinate Disclosure</h3>
            <p>Work with vendors on timeline and coordinate public release</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Share & Educate</h3>
            <p>Publish findings and educational resources for community benefit</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cyber-cta">
        <h2>Join Our Community</h2>
        <p>Whether you're a security professional, researcher, or organization looking to improve security posture, there's a place for you</p>
        <div className="cta-buttons">
          <Link href="/contact" className="btn btn-primary">
            Get in Touch
          </Link>
          <Link href="/outreach" className="btn btn-secondary">
            Learn More
          </Link>
        </div>
      </section>

      {/* Footer Links */}
      <section className="cyber-footer-links">
        <Link href="/textfiles">Security Resources</Link>
        <Link href="/hacktivism">Digital Rights</Link>
        <Link href="/apps">Security Tools</Link>
      </section>
    </main>
  );
}
