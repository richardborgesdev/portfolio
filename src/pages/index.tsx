import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import StructuredData from '@site/src/components/StructuredData';

import styles from './index.module.css';

function CompactHeader() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <header className={styles.compactHeader}>
      <div className="container">
        <div className={styles.headerContent}>
          <div className={styles.profileSection}>
            <img
              className={styles.profilePhoto}
              src="https://avatars.githubusercontent.com/u/19519036?v=4"
              alt="Richard Borges"
            />
            <div className={styles.profileInfo}>
              <Heading as="h1" className={styles.name}>
                {siteConfig.title}
              </Heading>
              <p className={styles.tagline}>{siteConfig.tagline}</p>
            </div>
          </div>
          <div className={styles.quickContact}>
            <div className={styles.contactRow}>
              <span>📧 rbdevcontact@gmail.com</span>
              <span>📍 Joinville, Santa Catarina, Brazil</span>
            </div>
            <div className={styles.contactRow}>
              <span>🇺🇸 Duolingo English Fluency: Advanced</span>
              <Link className={styles.portfolioLink} to="/learning-hubs/intro">
                Learning Hubs 📚
              </Link>
            </div>
            <div className={styles.socialLinks}>
              <Link
                to="https://www.linkedin.com/in/richardborgesdev"
                className={styles.socialLink}
              >
                LinkedIn
              </Link>
              <Link
                to="https://github.com/richardborgesdev"
                className={styles.socialLink}
              >
                GitHub
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.resumeSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          {title}
        </Heading>
        {children}
      </div>
    </section>
  );
}

function SkillBadge({ skill }: { skill: string }) {
  return <span className={styles.skillBadge}>{skill}</span>;
}

function ExperienceItem({
  title,
  company,
  location,
  period,
  description,
}: {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}) {
  return (
    <div className={styles.experienceItem}>
      <div className={styles.experienceHeader}>
        <h3 className={styles.jobTitle}>{title}</h3>
        <span className={styles.period}>{period}</span>
      </div>
      <div className={styles.companyInfo}>
        <strong>{company}</strong> • {location}
      </div>
      <ul className={styles.achievements}>
        {description.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function EducationItem({
  degree,
  institution,
  location,
  period,
  details,
}: {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string[];
}) {
  return (
    <div className={styles.educationItem}>
      <div className={styles.experienceHeader}>
        <h3 className={styles.degree}>{degree}</h3>
        <span className={styles.period}>{period}</span>
      </div>
      <div className={styles.companyInfo}>
        <strong>{institution}</strong> • {location}
      </div>
      {details && (
        <ul className={styles.details}>
          {details.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();

  const skills = {
    ai: [
      'AI Agents',
      'Multi-agent Systems',
      'MCP & Tool Calling',
      'Context Engineering',
      'Mastra',
      'Claude Code',
      'AI-assisted Delivery',
    ],
    fullstack: [
      'TypeScript',
      'Node.js',
      'React',
      'Vue.js',
      'APIs & BFFs',
      'System Design',
    ],
    platform: [
      'Software Architecture',
      'Platform Engineering',
      'Microfrontends',
      'Design Systems',
      'Developer Experience',
      'Observability',
    ],
    leadership: [
      'Technical Leadership',
      'Mentorship',
      'Code Review at Scale',
      'Architecture Councils',
      'Scrum / Agile',
    ],
    earlier: [
      'PHP',
      'Java',
      'Canvas API',
      'SQL Server',
      'PostgreSQL',
      'Oracle',
    ],
  };

  const experiences = [
    {
      title: 'Senior Software Engineer II',
      company: 'Jusbrasil',
      location: 'Brazil',
      period: 'Nov 2026 - Present',
      description: [
        'Legal tech platform. Working on Jus IA, the AI assistant for legal professionals',
      ],
    },
    {
      title: 'Frontend Architect',
      company: 'Conta Azul',
      location: 'Joinville, Brazil',
      period: 'Nov 2019 - Oct 2026',
      description: [
        'Grew from mid-level engineer (2019) to senior (2022), specialist (2024) and architect (2025) on a SaaS platform for SMBs and accountants',
        "Built the AI-native platform for the company's web products: shared microfrontends, starters with authentication, observability and stack standards, design engineering and DevEx",
        'Led the Vue 2 → Vue 3 migration with an incremental rollout; the Design System reached 100% Vue 3 in March 2026',
        'First to structure AI coding instructions across teams, standardizing how engineers work with AI tools',
        'Team multiplier: 2,893 code reviews, organizer of the Frontend Council (2023–2026) and facilitator of the frontend guild (2021–2025)',
      ],
    },
    {
      title: 'Volunteer Mentor',
      company: 'Codenation',
      location: 'Joinville, Brazil',
      period: 'Mar 2020 - Jun 2020',
      description: [
        'Mentored participants of AceleraDev, an acceleration program for developers and data scientists, with technical feedback and programming support',
      ],
    },
    {
      title: 'Tech Lead',
      company: 'Softexpert',
      location: 'Joinville, Brazil',
      period: 'Dec 2013 - Nov 2019',
      description: [
        'Grew from intern to Tech Lead on an enterprise platform for document management (ECM), process management (BPM) and quality (EQM)',
        'Built a JavaScript Canvas API tool for BPM diagrams that replaced a legacy Adobe Flash solution, later extended to root-cause analysis (5 Whys, Ishikawa)',
        'Tech Lead and Scrum Master of the audit team for one year',
      ],
    },
  ];

  const education = [
    {
      degree: 'MBA in AI Engineering & Multi-Agents',
      institution: 'FIAP',
      location: 'São Paulo, Brazil (online)',
      period: '2027 - 2028 (starting)',
      details: [
        'Agent architecture, RAG and context engineering, multi-agent orchestration, MCP and A2A, evals, observability and AgentOps',
      ],
    },
    {
      degree: 'Postgraduate Specialization in Web Technologies and Innovations',
      institution: 'Centro Universitário Senac',
      location: 'Santa Catarina, Brazil',
      period: '2016 - 2018',
    },
    {
      degree: 'Bachelor of Computer Science',
      institution: 'State University of Santa Catarina (UDESC)',
      location: 'Santa Catarina, Brazil',
      period: '2009 - 2013',
      details: [
        'Scientific publication on cache coherence in cooperative systems with mobility support',
      ],
    },
    {
      degree: 'Computer Technician',
      institution: 'Unisociesc (Escola Técnica Tupy)',
      location: 'Santa Catarina, Brazil',
      period: '2007 - 2008',
    },
  ];

  return (
    <Layout
      title={`${siteConfig.title} - Fullstack & AI Engineer`}
      description="Richard Borges, Fullstack & AI Engineer with 13+ years building products end to end. Senior Software Engineer II at Jusbrasil, working on Jus IA."
    >
      <StructuredData />
      <CompactHeader />
      <main>
        {/* Professional Summary */}
        <ResumeSection title="Professional Summary">
          <div className={styles.summary}>
            <p>
              Fullstack and AI engineer with 13+ years building products end to
              end, now a Senior Software Engineer II at Jusbrasil working on Jus
              IA, the AI assistant for legal professionals. My focus is AI
              engineering on solid fullstack foundations: agents and multi-agent
              systems, MCP and context engineering, built with TypeScript,
              Node.js and good system design. In 2027 I start an MBA in AI
              Engineering &amp; Multi-Agents at FIAP.
            </p>
            <p>
              At Conta Azul I grew from mid-level engineer to architect in
              almost 7 years. I built the AI-native platform for the
              company&apos;s web products (shared microfrontends, starters,
              DevEx and AI coding instructions), led the Design System migration
              to Vue 3 and worked as a team multiplier, with 2,893 code reviews.
            </p>
            <p>
              A career driven by curiosity since my first typing course at age
              8, with a technical degree (Tupy, 2008), a Bachelor&apos;s in
              Computer Science (UDESC, 2013) and a postgraduate specialization
              in Web Technologies (Senac, 2018). I keep studying in public in
              the Learning Hubs: AI agents, system design, backend and cloud.
            </p>
          </div>
        </ResumeSection>

        {/* Technical Skills */}
        <ResumeSection title="Technical Skills">
          <div className={styles.skillsGrid}>
            <div className={styles.skillCategory}>
              <h3>AI Engineering</h3>
              <div className={styles.skillsList}>
                {skills.ai.map((skill, index) => (
                  <SkillBadge key={index} skill={skill} />
                ))}
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3>Fullstack</h3>
              <div className={styles.skillsList}>
                {skills.fullstack.map((skill, index) => (
                  <SkillBadge key={index} skill={skill} />
                ))}
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3>Platform & Architecture</h3>
              <div className={styles.skillsList}>
                {skills.platform.map((skill, index) => (
                  <SkillBadge key={index} skill={skill} />
                ))}
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3>Leadership</h3>
              <div className={styles.skillsList}>
                {skills.leadership.map((skill, index) => (
                  <SkillBadge key={index} skill={skill} />
                ))}
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3>Earlier in my career</h3>
              <div className={styles.skillsList}>
                {skills.earlier.map((skill, index) => (
                  <SkillBadge key={index} skill={skill} />
                ))}
              </div>
            </div>
          </div>
        </ResumeSection>

        {/* Professional Experience */}
        <ResumeSection title="Professional Experience">
          <div className={styles.experienceList}>
            {experiences.map((exp, index) => (
              <ExperienceItem
                key={index}
                title={exp.title}
                company={exp.company}
                location={exp.location}
                period={exp.period}
                description={exp.description}
              />
            ))}
          </div>
        </ResumeSection>

        {/* Education */}
        <ResumeSection title="Education">
          <div className={styles.educationList}>
            {education.map((edu, index) => (
              <EducationItem
                key={index}
                degree={edu.degree}
                institution={edu.institution}
                location={edu.location}
                period={edu.period}
                details={edu.details}
              />
            ))}
          </div>
        </ResumeSection>

        {/* Certifications */}
        <ResumeSection title="Recent Certifications">
          <div className={styles.certifications}>
            <ul className={styles.certificationsList}>
              <li>
                Claude Code 101 and Claude Code in Action (Anthropic, 2026)
              </li>
              <li>
                Mastra 101 and Build Your First Agent in TypeScript (Mastra,
                2026)
              </li>
              <li>From Senior to Staff+ (LinuxTips, 2025)</li>
              <li>
                Notion Academy: Essentials, Workflows, Advanced and AI (2026)
              </li>
              <li>Duolingo English Fluency: Advanced (estimated)</li>
            </ul>
          </div>
        </ResumeSection>
      </main>
    </Layout>
  );
}
