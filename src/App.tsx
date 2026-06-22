import { Github, Linkedin, Mail, Phone, ExternalLink, Code2, MapPin } from 'lucide-react';

const DATA = {
  name: 'Vengadeshwaran B',
  title: 'Software Engineer',
  tagline: 'Backend systems · Distributed systems · AI infrastructure',
  email: 'vengadeshb.works@gmail.com',
  phone: '+91 63805 42192',
  location: 'Bengaluru, India',
  links: {
    github: 'https://github.com/vengadesh-max',
    linkedin: 'https://www.linkedin.com/in/vengadeshb/',
    leetcode: 'https://leetcode.com/u/Vengadesh_25/',
  },
};

const EXPERIENCE = [
  {
    company: 'Formi (Agentic Universe)',
    role: 'SDE-1',
    period: 'Jun 2026 — Present',
    location: 'Bengaluru, India',
    stack: ['Python', 'Celery', 'Redis', 'WebSockets', 'GitLab', 'Grafana'],
    bullets: [
      'Engineered core components of a production-grade AI voice agent platform handling real-time STT/TTS pipelines.',
      'Designed distributed Celery worker architecture for post-call analysis and async event processing across 3+ concurrent workflow stages.',
      'Reduced job failure rates through retry logic and signal handling improvements.',
    ],
  },
  {
    company: 'Pixxel Space',
    role: 'SWE Intern — Backend',
    period: 'Dec 2025 — Apr 2026',
    location: 'Bengaluru, India',
    stack: ['Python', 'PostgreSQL', 'Flask', 'FastAPI', 'GraphQL', 'Linux'],
    bullets: [
      'Designed and shipped a checkout platform for verification teams to test internal satellite servers across software releases.',
      'Integrated GitHub API for release fetching and PostgreSQL (Alembic migrations) for persistent storage of test reports, session metadata, and user records.',
      'Architected a PostgreSQL + Flask REST API to track orbital data files across a 6-satellite constellation; database stores 200,000+ orbital records ingested via daily automated pipelines.',
      'Engineered multi-parameter search endpoints with filtering on spacecraft ID, time range, file type, and operational status, leveraging PostgreSQL GIST indexing for high-performance geospatial-temporal retrieval.',
      'Developed shell script suite covering full DB maintenance lifecycle: setup, pg_dump backups, backfill, and verification with integration testing across staging and production.',
      'Automated real-time workflow logging and authored system design docs, RCA reports, and maintenance runbooks in Confluence.',
    ],
  },
  {
    company: 'SatSure Analytics',
    role: 'SDE Intern — Data Team',
    period: 'Jun 2025 — Sep 2025',
    location: 'Bengaluru, India',
    stack: ['Python', 'Airflow', 'AWS S3', 'Docker', 'PostgreSQL', 'JIRA'],
    bullets: [
      'Built an end-to-end Crop Classification post-processing pipeline using Apache Airflow for orchestration and Retool for a frontend dashboard.',
      'Achieved 95%+ processing success rate across file validation, geospatial integrity checks, and area analysis modules.',
      'Reduced the geospatial team\u2019s manual workload by 30% through full automation of previously hand-operated validation and reporting steps.',
      'Delivered real-time status dashboards and error reporting via Retool, improving team visibility into pipeline health and failure root causes.',
    ],
  },
];

const PROJECTS = [
  {
    name: 'AskMyDoc',
    stack: ['FastAPI', 'React', 'LangChain', 'FAISS', 'RAG', 'Generative AI'],
    bullets: [
      'Full-stack web app using FastAPI and React.js with WebSocket integration enabling reliable PDF uploads and advanced querying.',
      'Used PyPDF2 for text extraction and LangChain for context-driven responses.',
      'Integrated Google Generative AI embeddings and FAISS for high-speed similarity search, optimizing query performance by 80% with responses under 8 seconds.',
    ],
  },
];

const SKILLS = {
  Languages: ['Python', 'C++', 'SQL'],
  'Backend & APIs': ['FastAPI', 'Flask', 'Spring Boot', 'REST API', 'Node.js', 'Django'],
  'Cloud & DevOps': ['AWS', 'Docker', 'Kubernetes', 'Linux', 'VM Deployment', 'Staging Environment Testing'],
  Databases: ['PostgreSQL', 'PostGIS', 'pg_dump', 'MySQL', 'MongoDB'],
  'Data & ML': ['Apache Airflow', 'NLP', 'TensorFlow', 'Kafka', 'Machine Learning Specialization'],
  'Developer Tools': ['Git', 'Jupyter Notebook', 'Postman', 'JIRA', 'Bitbucket', 'VS Code', 'Colab', 'Claude'],
};

const ACHIEVEMENTS = [
  'Solved 650+ problems across LeetCode, Codechef.',
  'Competitive Programming: Max Rating 1935 on LeetCode.',
  '2nd place out of 6000 participants — Cosmocloud Low Code Hackathon.',
  'Shortlisted among Top 10% to the Final of SCIMIT-2024 National level project expo.',
  'Publication: "AI Query System For Scalable Information Retrieval Using GenAI And Vector Databases."',
];

const EDUCATION = {
  institution: 'Trichy Engineering College, Tiruchirappalli',
  degree: 'Bachelors of Computer Science and Engineering',
  period: 'Sep 2021 — May 2025',
  gpa: '8.5 / 10',
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-xs font-mono text-neutral-500">{'// '}{String(SECTION_INDEX[id]).padStart(2, '0')}</span>
        <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-neutral-200">{title}</h2>
        <div className="h-px flex-1 bg-neutral-800" />
      </div>
      {children}
    </section>
  );
}

const SECTION_INDEX: Record<string, number> = {
  about: 1, experience: 2, projects: 3, skills: 4, achievements: 5, education: 6, contact: 7,
};

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-300 antialiased font-sans">
      {/* Top nav */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-neutral-900 bg-[#0a0a0a]/80 backdrop-blur">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* <a href="#top" className="font-mono text-sm text-neutral-100">{DATA.name.split(' ')[0].toLowerCase()}<span className="text-neutral-600">.dev</span></a> */}
          <nav className="hidden sm:flex items-center gap-6 font-mono text-xs text-neutral-500">
            {['experience', 'projects', 'skills', 'contact'].map((s) => (
              <a key={s} href={`#${s}`} className="hover:text-neutral-200 transition-colors">{s}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="max-w-3xl mx-auto px-6 pt-32 pb-24 space-y-20">
        {/* Hero */}
        <section className="space-y-5">
          <p className="font-mono text-xs text-neutral-500">{'> '}whoami</p>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-neutral-100">
            {DATA.name}
          </h1>
          <p className="text-lg text-neutral-400 font-light">{DATA.title} — {DATA.tagline}</p>
          <p className="text-neutral-400 leading-relaxed max-w-2xl">
            Backend engineer building distributed systems, data pipelines, and AI infrastructure.
            Currently engineering real-time voice agent pipelines at Formi; previously engineered
            satellite ground system tooling at Pixxel Space and geospatial data pipelines at SatSure.
          </p>
          <div className="flex items-center flex-wrap gap-x-5 gap-y-2 pt-1 font-mono text-xs text-neutral-500">
            <span className="flex items-center gap-1.5"><MapPin size={12} />{DATA.location}</span>
            <a href={`mailto:${DATA.email}`} className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors"><Mail size={12} />{DATA.email}</a>
            <a href={`tel:${DATA.phone}`} className="flex items-center gap-1.5 hover:text-neutral-200 transition-colors"><Phone size={12} />{DATA.phone}</a>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <a href={DATA.links.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-neutral-100 transition-colors border border-neutral-800 px-3 py-1.5 rounded-sm">
              <Github size={14} />github
            </a>
            <a href={DATA.links.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-neutral-100 transition-colors border border-neutral-800 px-3 py-1.5 rounded-sm">
              <Linkedin size={14} />linkedin
            </a>
            <a href={DATA.links.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-neutral-100 transition-colors border border-neutral-800 px-3 py-1.5 rounded-sm">
              <Code2 size={14} />leetcode
            </a>
          </div>
        </section>

        <Section id="experience" title="Experience">
          <div className="space-y-10">
            {EXPERIENCE.map((exp) => (
              <div key={exp.company} className="grid sm:grid-cols-[140px_1fr] gap-4">
                <div className="font-mono text-xs text-neutral-600 pt-0.5">{exp.period}</div>
                <div className="space-y-2">
                  <h3 className="text-base text-neutral-100">
                    {exp.role} <span className="text-neutral-500">·</span>{' '}
                    <span className="text-neutral-300">{exp.company}</span>
                  </h3>
                  <p className="font-mono text-xs text-neutral-600">{exp.location}</p>
                  <ul className="space-y-1.5 pt-1">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="text-sm text-neutral-400 leading-relaxed flex gap-2">
                        <span className="text-neutral-700 mt-1.5 shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.stack.map((s) => (
                      <span key={s} className="font-mono text-[10px] text-neutral-500 bg-neutral-900 px-2 py-0.5 rounded-sm border border-neutral-800">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="space-y-8">
            {PROJECTS.map((p) => (
              <div key={p.name} className="space-y-2">
                <h3 className="text-base text-neutral-100">{p.name}</h3>
                <ul className="space-y-1.5">
                  {p.bullets.map((b, i) => (
                    <li key={i} className="text-sm text-neutral-400 leading-relaxed flex gap-2">
                      <span className="text-neutral-700 mt-1.5 shrink-0">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.stack.map((s) => (
                    <span key={s} className="font-mono text-[10px] text-neutral-500 bg-neutral-900 px-2 py-0.5 rounded-sm border border-neutral-800">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="space-y-4">
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div key={cat} className="grid sm:grid-cols-[180px_1fr] gap-2">
                <span className="font-mono text-xs text-neutral-500">{cat}</span>
                <span className="text-sm text-neutral-300 leading-relaxed">{items.join(' · ')}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="achievements" title="Leadership & Achievements">
          <ul className="space-y-2">
            {ACHIEVEMENTS.map((a, i) => (
              <li key={i} className="text-sm text-neutral-400 leading-relaxed flex gap-2">
                <span className="text-neutral-700 mt-1.5 shrink-0">•</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="education" title="Education">
          <div className="grid sm:grid-cols-[140px_1fr] gap-4">
            <div className="font-mono text-xs text-neutral-600 pt-0.5">{EDUCATION.period}</div>
            <div className="space-y-1">
              <h3 className="text-base text-neutral-100">{EDUCATION.institution}</h3>
              <p className="text-sm text-neutral-400">{EDUCATION.degree}</p>
              <p className="font-mono text-xs text-neutral-600">GPA: {EDUCATION.gpa}</p>
            </div>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="space-y-2 text-sm">
            <a href={`mailto:${DATA.email}`} className="flex items-center gap-2 text-neutral-300 hover:text-neutral-100 transition-colors">
              <Mail size={14} className="text-neutral-600" />{DATA.email}
            </a>
            <a href={`tel:${DATA.phone}`} className="flex items-center gap-2 text-neutral-300 hover:text-neutral-100 transition-colors">
              <Phone size={14} className="text-neutral-600" />{DATA.phone}
            </a>
            <a href={DATA.links.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-neutral-300 hover:text-neutral-100 transition-colors">
              <Github size={14} className="text-neutral-600" />github.com/vengadesh-max
            </a>
            <a href={DATA.links.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-neutral-300 hover:text-neutral-100 transition-colors">
              <Linkedin size={14} className="text-neutral-600" />linkedin.com/in/vengadeshb
            </a>
            <a href={DATA.links.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-neutral-300 hover:text-neutral-100 transition-colors">
              <Code2 size={14} className="text-neutral-600" />leetcode.com/u/Vengadesh_25
            </a>
          </div>
        </Section>

        <footer className="pt-12 border-t border-neutral-900">
          <p className="font-mono text-xs text-neutral-600">
          
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
