'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Building2,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  Github,
  Globe,
  Layers,
  LayoutTemplate,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Server,
  ShoppingCart,
  Sparkles,
  Terminal,
  Users,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import ThemeToggle from './components/ThemeToggle';

const EMAIL = 'vikas8102k@gmail.com';
const RESUME_URL = '/Vikas-Verma-Resume.pdf';
const GITHUB_URL = 'https://github.com/vverma08';
const LINKEDIN_URL = 'https://www.linkedin.com/in/vikas-verma-47a929209/';

type ProjectLink = { label: string; url: string };
type ProjectCategory = 'platforms' | 'web';

type Project = {
  number: string;
  name: string;
  type: string;
  previewLabel: string;
  previewTheme: 'lime' | 'emerald' | 'teal' | 'amber' | 'slate';
  category: ProjectCategory;
  icon: typeof Globe;
  featured?: boolean;
  live?: boolean;
  description: string;
  stack: string[];
  links?: ProjectLink[];
};

const projects: Project[] = [
  {
    number: '01',
    name: 'Sysnova CRM',
    type: 'CRM · Multi-tenant platform',
    previewLabel: 'crm.sysnovatech.com',
    previewTheme: 'lime',
    category: 'platforms',
    icon: Workflow,
    featured: true,
    live: true,
    description:
      'A Laravel CRM platform with multi-tenant authentication, modular business functionality, data transfer workflows, background jobs and automated CI/CD deployment.',
    stack: ['Laravel 13', 'PHP 8.3+', 'MySQL', 'Alpine.js', 'Tailwind CSS', 'GitHub Actions'],
    links: [
      { label: 'Visit CRM', url: 'https://crm.sysnovatech.com/' },
      { label: 'Sysnova Tech', url: 'https://sysnovatech.com/' },
    ],
  },
  {
    number: '02',
    name: 'Sysnova ERP',
    type: 'ERP · Business platform',
    previewLabel: 'app.sysnovatech.com',
    previewTheme: 'emerald',
    category: 'platforms',
    icon: Layers,
    featured: true,
    live: true,
    description:
      'An enterprise ERP web platform supporting dashboard workflows, operational visibility and integrated business management under the Sysnova Technologies ecosystem.',
    stack: ['ERP', 'Web Platform', 'Dashboard', 'Full-Stack'],
    links: [
      { label: 'Visit ERP', url: 'https://app.sysnovatech.com/dashboard' },
      { label: 'Sysnova Tech', url: 'https://sysnovatech.com/' },
    ],
  },
  {
    number: '03',
    name: 'Antre Job Portal',
    type: 'In-house recruitment platform',
    previewLabel: 'atr.const-ant.com',
    previewTheme: 'teal',
    category: 'platforms',
    icon: Globe,
    live: true,
    description:
      'Hiring platform with dedicated candidate and organization portals—covering job discovery, applications, aptitude, MCQ, spoken and coding assessments, plus company listings, placement drives, interviews and test management.',
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    links: [{ label: 'Visit Antre', url: 'https://atr.const-ant.com/' }],
  },
  {
    number: '04',
    name: 'GVMS',
    type: 'Mobile app backend · Modular monolith',
    previewLabel: 'REST APIs · Admin Panel',
    previewTheme: 'slate',
    category: 'platforms',
    icon: Building2,
    description:
      'Laravel backend powering a client mobile app for steam-cleaning and related service bookings alongside cleaning-product orders. Delivered the admin panel and REST APIs using a modular-monolith architecture.',
    stack: ['Laravel', 'PHP', 'MySQL', 'REST APIs'],
  },
  {
    number: '05',
    name: 'NASSCOM Community Portal',
    type: 'Drupal · Community platform',
    previewLabel: 'community.nasscom.in',
    previewTheme: 'emerald',
    category: 'platforms',
    icon: Users,
    live: true,
    description:
      'Contributed custom Drupal modules and community-portal features, maintained a custom theme with Twig and Tailwind CSS, implemented UI refinements and improved performance through caching and search optimization.',
    stack: ['Drupal', 'PHP', 'MySQL', 'Twig', 'SCSS', 'Tailwind CSS', 'JavaScript'],
    links: [
      { label: 'Community Portal', url: 'https://community.nasscom.in/' },
      { label: 'NASSCOM', url: 'https://nasscom.in/' },
    ],
  },
  {
    number: '06',
    name: 'GeoStat & SkillExpress',
    type: 'Websites · Custom MVC CMS',
    previewLabel: 'geostat.in · skillexpress.in',
    previewTheme: 'lime',
    category: 'web',
    icon: LayoutTemplate,
    live: true,
    description:
      'Full-stack dynamic websites built with Core PHP and MySQL, featuring a custom MVC-based CMS for content management, structured application design and responsive front-end implementation.',
    stack: ['Core PHP', 'MySQL', 'MVC', 'JavaScript', 'HTML5', 'CSS3'],
    links: [
      { label: 'GeoStat', url: 'https://www.geostat.in/' },
      { label: 'SkillExpress', url: 'https://www.skillexpress.in/' },
    ],
  },
  {
    number: '07',
    name: 'Point of Sale (POS) System',
    type: 'Business software',
    previewLabel: 'Inventory · Billing · Checkout',
    previewTheme: 'amber',
    category: 'web',
    icon: ShoppingCart,
    description:
      'Web-based POS application organized with MVC architecture, covering product and order workflows, cart management, inventory tracking, billing and checkout operations.',
    stack: ['PHP', 'MySQL', 'MVC', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    number: '08',
    name: 'School Websites',
    type: 'CodeIgniter · Web development',
    previewLabel: 'MVC · Responsive Portals',
    previewTheme: 'slate',
    category: 'web',
    icon: Code2,
    description:
      'Practical school website projects built with CodeIgniter, applying MVC organization and structured framework-driven web development for maintainable, responsive pages.',
    stack: ['CodeIgniter', 'PHP', 'MVC', 'HTML5', 'CSS3'],
  },
  {
    number: '09',
    name: 'Electricity Billing System',
    type: 'Java · Desktop application',
    previewLabel: 'Desktop App · Invoicing',
    previewTheme: 'teal',
    category: 'web',
    icon: Zap,
    description:
      'Desktop application developed in Java for generating electricity invoices and managing customer billing records cleanly.',
    stack: ['Java', 'Desktop App', 'Billing'],
  },
];

const skills = [
  {
    title: 'Backend development',
    subtitle: 'APIs, frameworks & scalable application architecture',
    icon: Server,
    items: [
      'PHP',
      'Laravel',
      'Symfony',
      'Drupal',
      'CodeIgniter',
      'Python',
      'REST APIs',
      'GraphQL',
      'Authentication & RBAC',
      'Queues & Background Jobs',
    ],
  },
  {
    title: 'Frontend development',
    subtitle: 'Responsive interfaces, modern React & component systems',
    icon: Code2,
    items: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Alpine.js',
      'HTML5',
      'CSS3',
      'Responsive Design',
    ],
  },
  {
    title: 'Data & infrastructure',
    subtitle: 'Relational/NoSQL storage, containers & delivery pipelines',
    icon: Database,
    items: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'SQLite',
      'Redis',
      'Docker',
      'Kubernetes',
      'Git & GitHub',
      'CI/CD Pipelines',
      'Linux & Cloud Deployment',
    ],
  },
  {
    title: 'AI & automation',
    subtitle: 'Python workflows, LLM applications & intelligent systems',
    icon: BrainCircuit,
    items: [
      'Python',
      'Machine Learning',
      'Generative AI',
      'LLM Applications',
      'RAG Systems',
      'Prompt Engineering',
      'AI Agents',
      'AI Workflow Automation',
    ],
  },
];

const experience = [
  {
    role: 'Software Engineer',
    company: 'RCV Technologies Pvt. Ltd.',
    companyUrl: 'https://www.rcvtechnologies.com/',
    period: 'Apr 2026 – Present',
    current: true,
    highlights: [
      'Developing Antre Job Portal, an in-house hiring platform with candidate and organization portals covering job discovery, applications, aptitude, MCQ, spoken and coding assessments, placement drives and interview workflows.',
      'Built the Laravel backend for GVMS using a modular-monolith architecture, delivering the admin panel and REST APIs for time-slot cleaning-service bookings and product orders.',
      'Collaborate across Git, GitHub and GitLab workflows, supporting code reviews and deployment activities.',
    ],
    stack: ['PHP', 'Laravel', 'MySQL', 'REST APIs', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    role: 'Software Developer',
    company: 'BlueLupin Technologies Pvt. Ltd.',
    companyUrl: 'https://bluelupin.com/',
    period: 'Nov 2024 – Mar 2026',
    highlights: [
      'Developed and maintained custom Drupal modules and portal features for the NASSCOM Community Portal.',
      'Built and maintained a custom Drupal theme with Twig, SCSS and Tailwind CSS, translating UI designs into reusable templates and refinements.',
      'Improved performance, responsiveness and content discovery through caching and search optimization alongside Git-based deployments.',
    ],
    stack: ['Drupal', 'PHP', 'MySQL', 'Twig', 'SCSS', 'Tailwind CSS', 'JavaScript', 'jQuery'],
  },
  {
    role: 'Independent Web Developer',
    company: 'Self-Employed',
    period: 'Jun 2024 – Oct 2024',
    highlights: [
      'Created GeoStat and SkillExpress websites using Core PHP, MySQL, HTML, CSS and JavaScript with a custom MVC-based CMS.',
      'Built a web-based Point of Sale (POS) system covering product/order management, cart handling, inventory tracking, billing and checkout.',
      'Applied CodeIgniter in school website projects and broadened full-stack capabilities in Node.js and React.',
    ],
    stack: ['Core PHP', 'CodeIgniter', 'MySQL', 'MVC', 'JavaScript', 'Node.js', 'React'],
  },
  {
    role: 'Software Consultant',
    company: 'Masthead Technologies Pvt. Ltd.',
    companyUrl: 'https://mastheadtechnologies.com/',
    period: 'Jul 2023 – May 2024',
    highlights: [
      'Managed and monitored web-crawling operations and large-scale data-extraction workflows, maintaining collection reliability and consistency.',
      'Analyzed logs and investigated crawling failures to resolve workflow bottlenecks and maintain data quality.',
      'Developed scripts for repeatable data processing and automation, and supported database maintenance and deployment troubleshooting.',
    ],
    stack: ['Data Workflows', 'Web Crawling', 'Automation Scripts', 'Log Analysis', 'Databases'],
  },
];

const credentials = [
  {
    badge: 'EDU',
    title: 'B.Tech — Electronics & Computer Engineering',
    subtitle: 'Guru Nanak Dev University, Regional Campus, Jalandhar · 2019–2023',
  },
  {
    badge: 'TRN',
    title: 'SDET Trainee — Bebo Technologies',
    subtitle: 'Software development & testing training · 2 months, 2023',
  },
  {
    badge: 'HSC',
    title: 'Senior Secondary (PSEB)',
    subtitle: 'D.A.V. Collegiate Senior Secondary School, Jalandhar · 2017–2019',
  },
];

const summaryMetrics = [
  {
    icon: Briefcase,
    value: '3+ Years',
    label: 'Web, API & backend engineering',
  },
  {
    icon: Globe,
    value: '8 Live URLs',
    label: 'Across 5 production platforms & sites',
  },
  {
    icon: Layers,
    value: '4 Roles',
    label: 'RCV Tech, BlueLupin, Self-Employed, Masthead',
  },
  {
    icon: BrainCircuit,
    value: 'Full-Stack + AI',
    label: 'PHP / JS ecosystems, Docker & GenAI',
  },
];

const navLinks = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
];

type FilterKey = 'all' | 'live' | 'platforms' | 'web';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#home');
  const [projectFilter, setProjectFilter] = useState<FilterKey>('all');
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMenu = () => setMenuOpen(false);

  const filterTabs: { key: FilterKey; label: string; count: number }[] = useMemo(
    () => [
      { key: 'all', label: 'All Projects', count: projects.length },
      { key: 'live', label: 'Live', count: projects.filter((p) => p.live).length },
      {
        key: 'platforms',
        label: 'Platforms & APIs',
        count: projects.filter((p) => p.category === 'platforms').length,
      },
      {
        key: 'web',
        label: 'Web & Software',
        count: projects.filter((p) => p.category === 'web').length,
      },
    ],
    []
  );

  const visibleProjects = useMemo(() => {
    if (projectFilter === 'all') return projects;
    if (projectFilter === 'live') return projects.filter((p) => p.live);
    return projects.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <main>
      <div className="noise" />
      <div className="ambient-glow" aria-hidden="true" />

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">V.</span>
          <span>
            VIKAS VERMA
            <span className="brand-sub">FULL-STACK &amp; AI</span>
          </span>
        </a>
        <div className="mobile-header-controls">
          <ThemeToggle className="theme-toggle-mobile" />
          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={activeSection === href ? 'nav-active' : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <div className="nav-actions">
            <ThemeToggle className="theme-toggle-desktop" />
            <a
              className="nav-cv"
              href={RESUME_URL}
              download="Vikas-Verma-Resume.pdf"
              onClick={closeMenu}
            >
              <Download size={14} /> Download CV
            </a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Hire me <ArrowUpRight size={14} />
            </a>
          </div>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse" /> OPEN TO ROLES &amp; PROJECTS
          </div>
          <p className="hero-kicker">Hello, I’m</p>
          <h1>
            Vikas <span>Verma.</span>
          </h1>
          <h2>
            Full-Stack Developer <i>crafting</i>
            <br />
            scalable web &amp; AI solutions.
          </h2>
          <p className="hero-description">
            I design and ship reliable full-stack applications across modern backend architectures,
            responsive frontends, databases and containerized infrastructure—with Python and AI
            engineering driving the next generation of products I build.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="button button-ghost" href="#contact">
              Hire me <ArrowRight size={16} />
            </a>
            <a
              className="button button-ghost"
              href={RESUME_URL}
              download="Vikas-Verma-Resume.pdf"
            >
              Download CV <Download size={15} />
            </a>
          </div>

          <div className="hero-meta">
            <div className="hero-socials">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={16} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <Mail size={16} />
              </a>
            </div>
            <span className="meta-divider" />
            <span>
              <MapPin size={14} /> Noida, India
            </span>
            <span className="meta-divider" />
            <span>
              <span className="available-dot" /> 3+ yrs experience
            </span>
          </div>
        </div>

        <div className="hero-showcase" aria-label="Developer profile summary">
          <div className="showcase-grid-bg" aria-hidden="true" />
          <div className="terminal-card">
            <div className="terminal-bar">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-title">
                <Terminal size={12} /> vikas.config.ts
              </span>
              <span className="terminal-status">
                <span className="available-dot" /> ACTIVE
              </span>
            </div>
            <div className="terminal-body">
              <div className="code-line">
                <span className="tok-kw">export const</span>{' '}
                <span className="tok-var">developer</span> <span className="tok-op">=</span> {'{'}
              </div>
              <div className="code-line indent">
                <span className="tok-key">role</span>:{' '}
                <span className="tok-str">&apos;Full-Stack Software Engineer&apos;</span>,
              </div>
              <div className="code-line indent">
                <span className="tok-key">location</span>:{' '}
                <span className="tok-str">&apos;Noida, India&apos;</span>,
              </div>
              <div className="code-line indent">
                <span className="tok-key">experience</span>:{' '}
                <span className="tok-str">&apos;3+ years&apos;</span>,
              </div>
              <div className="code-line indent">
                <span className="tok-key">backend</span>: [
                <span className="tok-str">&apos;Laravel&apos;</span>,{' '}
                <span className="tok-str">&apos;Symfony&apos;</span>,{' '}
                <span className="tok-str">&apos;Drupal&apos;</span>],
              </div>
              <div className="code-line indent">
                <span className="tok-key">frontend</span>: [
                <span className="tok-str">&apos;React&apos;</span>,{' '}
                <span className="tok-str">&apos;Next.js&apos;</span>,{' '}
                <span className="tok-str">&apos;Tailwind&apos;</span>],
              </div>
              <div className="code-line indent">
                <span className="tok-key">aiStack</span>: [
                <span className="tok-str">&apos;Python&apos;</span>,{' '}
                <span className="tok-str">&apos;LLMs&apos;</span>,{' '}
                <span className="tok-str">&apos;RAG&apos;</span>],
              </div>
              <div className="code-line indent">
                <span className="tok-key">openTo</span>: [
                <span className="tok-accent">&apos;full-time&apos;</span>,{' '}
                <span className="tok-accent">&apos;remote&apos;</span>,{' '}
                <span className="tok-accent">&apos;projects&apos;</span>],
              </div>
              <div className="code-line">{'}'};</div>
            </div>
            <div className="terminal-footer">
              <span>
                <span className="live-dot" /> Production-ready mindset
              </span>
              <span>PORTFOLIO / 2026</span>
            </div>
          </div>

          <div className="showcase-mini-grid">
            <div className="mini-stat-card">
              <Code2 size={16} />
              <div>
                <strong>Full-Stack</strong>
                <span>Web, APIs &amp; CMS</span>
              </div>
            </div>
            <div className="mini-stat-card">
              <BrainCircuit size={16} />
              <div>
                <strong>AI &amp; Data</strong>
                <span>Python, RAG &amp; Automation</span>
              </div>
            </div>
          </div>
        </div>

        <a className="scroll-cue" href="#overview">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="section-wrap metrics-band" id="overview" aria-label="Career highlights">
        <div className="metrics-grid">
          {summaryMetrics.map(({ icon: Icon, value, label }) => (
            <div className="metric-card" key={value}>
              <span className="metric-icon">
                <Icon size={18} />
              </span>
              <div>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about section-wrap section" id="about">
        <div className="section-label">01 / ABOUT ME</div>
        <div className="about-grid">
          <div>
            <h2 className="section-heading">
              I turn ideas into
              <br />
              <span>production software.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p className="lead">
              I’m a full-stack software engineer with 3+ years of experience building complete,
              maintainable web applications from architecture to deployment.
            </p>
            <p>
              My work spans backend systems and APIs, modern frontend interfaces, relational and
              NoSQL databases, authentication, background processing, Dockerized environments and
              CI/CD pipelines. I care about clean engineering and understanding how every layer
              fits together—not just shipping a screen.
            </p>
            <p>
              Alongside full-stack product engineering, I work with Python, machine learning and
              Generative AI to build practical LLM-powered features, RAG workflows and intelligent
              automation that solve real business problems.
            </p>
            <div className="about-stats">
              <div>
                <strong>3+ years</strong>
                <span>Web &amp; backend delivery</span>
              </div>
              <div>
                <strong>Modular</strong>
                <span>APIs, CMS &amp; DevOps</span>
              </div>
              <div>
                <strong>AI-ready</strong>
                <span>Python &amp; GenAI focus</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap section" id="skills">
        <div className="section-label">02 / TECHNICAL TOOLKIT</div>
        <div className="section-title-row">
          <h2 className="section-heading">
            Tools I work with<span>.</span>
          </h2>
          <p>
            A versatile full-stack toolkit spanning backend systems, modern frontends,
            infrastructure and AI engineering.
          </p>
        </div>

        <div className="skill-grid">
          {skills.map(({ title, subtitle, icon: Icon, items }, i) => (
            <article className={`skill-card${i === 3 ? ' skill-card-accent' : ''}`} key={title}>
              <div className="skill-card-head">
                <span className="skill-icon">
                  <Icon size={20} />
                </span>
                <div className="skill-card-title">
                  <h3>{title}</h3>
                  <p>{subtitle}</p>
                </div>
                <span className="card-number">0{i + 1}</span>
              </div>
              <div className="skill-tags">
                {items.map((item) => (
                  <span key={item} className={i === 3 ? 'focus-tag' : ''}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="focus-note">
          <Sparkles size={17} />
          <p>
            <strong>AI &amp; Engineering Focus:</strong> Combining solid full-stack delivery with
            Python, machine learning, Generative AI, LLM applications, RAG architectures and
            workflow automation to build smarter, practical software.
          </p>
        </div>
      </section>

      <section className="section-wrap section" id="experience">
        <div className="section-label">03 / EXPERIENCE &amp; CREDENTIALS</div>
        <div className="section-title-row">
          <h2 className="section-heading">
            Where I’ve been<span>.</span>
          </h2>
          <p>Hands-on engineering experience shaped by building, scaling and shipping software.</p>
        </div>

        <div className="timeline">
          {experience.map((item, i) => (
            <article
              className={`timeline-item${item.current ? ' timeline-item-current' : ''}`}
              key={`${item.company}-${item.period}`}
            >
              <div className="timeline-rail" aria-hidden="true">
                <span className="timeline-dot" />
                <span className="timeline-index">0{i + 1}</span>
              </div>
              <div className="timeline-content">
                <div className="timeline-head">
                  <div>
                    <h3>{item.role}</h3>
                    {item.companyUrl ? (
                      <a
                        className="company company-link"
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.company} <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <p className="company">{item.company}</p>
                    )}
                  </div>
                  <span className={`period${item.current ? ' period-current' : ''}`}>
                    {item.current && <span className="available-dot" />}
                    {item.period}
                  </span>
                </div>
                <ul className="timeline-bullets">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="timeline-stack">
                  {item.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="credential-grid">
          {credentials.map((cred) => (
            <div className="education" key={cred.title}>
              <span className="education-icon">{cred.badge}</span>
              <div>
                <h3>{cred.title}</h3>
                <p>{cred.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-wrap section" id="projects">
        <div className="section-label">04 / SELECTED WORK</div>
        <div className="section-title-row">
          <h2 className="section-heading">
            Projects with purpose<span>.</span>
          </h2>
          <div className="filter-tabs" role="tablist" aria-label="Filter projects">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={projectFilter === tab.key}
                className={`filter-tab${projectFilter === tab.key ? ' filter-tab-active' : ''}`}
                onClick={() => setProjectFilter(tab.key)}
              >
                {tab.label}
                <span>{tab.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid">
          {visibleProjects.map((project) => {
            const Icon = project.icon;
            return (
              <article
                className={`project-card${project.featured ? ' project-card-featured' : ''}`}
                key={project.number}
              >
                <div className={`project-preview preview-${project.previewTheme}`}>
                  <div className="preview-chrome">
                    <span className="preview-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="preview-url">{project.previewLabel}</span>
                    {project.live && <span className="live-badge">LIVE</span>}
                  </div>
                  <div className="preview-stage">
                    <span className="preview-icon">
                      <Icon size={21} />
                    </span>
                    <span className="preview-num">{project.number}</span>
                  </div>
                </div>

                <div className="project-body">
                  <div className="project-type">{project.type}</div>
                  <h3>
                    {project.name}
                    <span>.</span>
                  </h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  {project.links && project.links.length > 0 && (
                    <div className="project-links">
                      {project.links.map((item) => (
                        <a
                          key={item.url + item.label}
                          className="project-link"
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.label} <ArrowUpRight size={14} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="ai-band">
        <div className="section-wrap ai-inner">
          <div className="ai-icon">
            <BrainCircuit size={27} />
          </div>
          <div>
            <div className="section-label">THE NEXT CHAPTER</div>
            <h2>
              From web platforms
              <br />
              to <span>AI-powered systems.</span>
            </h2>
            <p>
              Building on full-stack software engineering foundations with Python, machine
              learning, LLMs, RAG pipelines and agentic automation to deliver real-world impact.
            </p>
            <div className="ai-pills">
              <span>Python</span>
              <span>LLM Applications</span>
              <span>RAG Pipelines</span>
              <span>AI Agents</span>
              <span>Workflow Automation</span>
            </div>
          </div>
          <div className="ai-stamp">
            BUILD
            <br />
            SCALE
            <br />
            INNOVATE<span>↗</span>
          </div>
        </div>
      </section>

      <section className="section-wrap section contact-section" id="contact">
        <div className="contact-panel">
          <div className="contact-grid">
            <div>
              <div className="section-label">05 / HIRE ME</div>
              <h2 className="section-heading">
                Hire me for your
                <br />
                next <span>role or project.</span>
              </h2>
              <p className="contact-copy">
                Open to full-time software engineering roles, projects and technical
                collaborations. Let’s discuss how I can help your team build and ship.
              </p>
              <div className="availability-pills">
                <span>Full-time roles</span>
                <span>Projects</span>
                <span>Remote &amp; hybrid</span>
              </div>
              <div className="contact-cta-row">
                <a className="button button-primary" href={`mailto:${EMAIL}`}>
                  Send an email <ArrowUpRight size={16} />
                </a>
                <a
                  className="button button-ghost"
                  href={RESUME_URL}
                  download="Vikas-Verma-Resume.pdf"
                >
                  Download CV <Download size={15} />
                </a>
              </div>
            </div>

            <div className="contact-links">
              <div className="contact-row">
                <a className="contact-row-main" href={`mailto:${EMAIL}`}>
                  <span className="contact-icon">
                    <Mail size={19} />
                  </span>
                  <span>
                    <small>EMAIL</small>
                    <strong>{EMAIL}</strong>
                  </span>
                </a>
                <button
                  type="button"
                  className={`copy-button${copied ? ' copy-button-done' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                className="contact-row-link"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-icon">
                  <Linkedin size={19} />
                </span>
                <span>
                  <small>LINKEDIN</small>
                  <strong>Connect professionally</strong>
                </span>
                <ArrowUpRight size={18} />
              </a>

              <a
                className="contact-row-link"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-icon">
                  <Github size={19} />
                </span>
                <span>
                  <small>GITHUB</small>
                  <strong>github.com/vverma08</strong>
                </span>
                <ArrowUpRight size={18} />
              </a>

              <a
                className="contact-row-link"
                href={RESUME_URL}
                download="Vikas-Verma-Resume.pdf"
              >
                <span className="contact-icon">
                  <Download size={19} />
                </span>
                <span>
                  <small>RESUME / CV</small>
                  <strong>Download PDF</strong>
                </span>
                <Download size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">V.</span>
          <span>
            VIKAS VERMA
            <span className="brand-sub">FULL-STACK &amp; AI</span>
          </span>
        </a>
        <span>Designed &amp; built with curiosity. © 2026 Vikas Verma.</span>
        <div className="footer-right">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={15} />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={15} />
          </a>
          <a href={`mailto:${EMAIL}`} aria-label="Email">
            <Mail size={15} />
          </a>
          <a href="#home" className="back-top">
            TOP ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
