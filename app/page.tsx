"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const nav = [
  ["_about", "dev-about"], ["_skills", "dev-stack"], ["_projects", "dev-projects"],
  ["_experience", "dev-career"], ["_education", "dev-education"], ["_contact", "dev-contact"],
] as const;

const skills = [
  { folder: "☁ salesforce/", title: "Salesforce Platform", tags: ["Apex", "LWC", "Aura", "Flows", "Service Cloud", "Sales Cloud", "OmniStudio", "Experience Cloud", "Salesforce Voice"] },
  { folder: "☁ cloud/", title: "Cloud & Integrations", tags: ["AWS", "Amazon Connect", "Lambda", "S3", "MuleSoft", "DataWeave", "REST API", "EventBridge"] },
  { folder: "{ } backend/", title: "Backend Engineering", tags: ["C#", ".NET Core", "Web API", "Dapper", "SQL Server", "PostgreSQL", "DynamoDB", "Elasticsearch"] },
  { folder: "</> frontend/", title: "Frontend & Mobile", tags: ["Vue.js", "TypeScript", "Blazor WASM", "Vuetify", "Xamarin", ".NET MAUI", "AngularJS", "Android"] },
  { folder: "✦ AI/", title: "Artificial Intelligence", tags: ["Claude", "Claude Code", "ChatGPT", "Codex"] },
  { folder: "⑂ devops/", title: "DevOps & Tools", tags: ["Git", "GitHub Actions", "CI/CD", "Copado", "DevOps Center"] },
  { folder: "◇ architecture/", title: "System Design", tags: ["API Integration", "Event-Driven Systems", "Security", "Data Modeling", "Automation"] },
];

const projects = [
  {
    name: "Cloud Contact Center",
    description:
      "A cloud-based contact center solution designed to streamline sales and customer service operations through cloud telephony, automated IVR, intelligent agent routing, and outbound campaign management. The platform automatically displays customer profiles during calls and integrates data from multiple sources to support targeted marketing campaigns and personalized customer experiences.",
    tags: [
      "Salesforce Sales Cloud",
      "Salesforce Service Cloud",
      "Salesforce Voice",
      "Amazon Connect",
      "MuleSoft"
    ],
    image: {
      src: "/projects/cloud-contact-center-workstation.webp",
      alt: "A headset beside a monitor displaying a call-routing dashboard",
    },
  },
  {
    name: "Renewable Energy Project Management Platform",
    description:
      "An enterprise project management platform designed to streamline the planning, execution, and monitoring of renewable energy projects. The platform supports end-to-end site lifecycle management, including site construction, job and task management, cost tracking, resource allocation, and user management.",
    tags: ["Salesforce", "Sitetracker"],
    image: {
      src: "/projects/renewable-energy-site.webp",
      alt: "A hard hat and project timeline tablet overlooking solar panels and wind turbines",
    },
  },
  {
    name: "Accounting & Tax Management Platform",
    description:
      "An end-to-end accounting and tax management platform designed for a US-based accounting firm. The platform centralizes multi-client management, tax preparation, sales tax filing, bookkeeping, payroll, and financial operations. It streamlines business workflows, reduces manual administrative efforts, and simplifies the management of client information and accounting activities.",
    tags: ["Blazor", ".NET", "SQL Server", "RingCentral", "Dapper"],
    image: {
      src: "/projects/accounting-tax-management.webp",
      alt: "A financial dashboard on a laptop beside tax forms and a calculator",
    },
  },
  {
    name: "Hospitality Integration & Automation Platform",
    description:
      "An enterprise integration solution designed to connect multiple business systems within the hospitality industry. The platform leverages API-led connectivity, automated data transformation, and cross-platform integrations to streamline business processes, improve operational efficiency, and enhance the customer experience.",
    tags: ["Skyvia", "Salesforce", "AWS"],
    image: {
      src: "/projects/hospitality-integration.webp",
      alt: "A hotel reception desk with connected reservation and guest service panels",
    },
  },
  {
    name: "Insurance Sales & Management Platform",
    description:
      "An enterprise application designed to streamline insurance sales operations, lead management, agent performance tracking, and training. The platform enables insurance agents and management teams to automate workflows, efficiently manage daily operations, and improve overall business productivity.",
    tags: [
      "Xamarin",
      "Angular",
      ".NET",
      "Elasticsearch",
      "Vue.js",
      "SQL Server",
      "AWS"
    ],
    image: {
      src: "/projects/insurance-sales-dashboard.webp",
      alt: "A tablet displaying an insurance sales pipeline and agent performance charts",
    },
  },
  {
    name: "Healthcare Management Application",
    description:
      "A HIPAA-compliant healthcare application designed to streamline patient management, appointment scheduling, and healthcare service delivery. The platform facilitates secure communication between patients and healthcare providers, protects sensitive medical information, and enhances operational efficiency through a seamless digital healthcare experience.",
    tags: ["Android", "iOS", ".NET", "Firebase"],
    image: {
      src: "/projects/healthcare-appointment-tablet.webp",
      alt: "An appointment and messaging tablet beside a stethoscope in an exam room",
    },
  }
] as const;

const career = [
  {
    date: "HEAD → current",
    role: "Senior Platform Consultant",
    company: "10Pearls",
    detail:
      "Joined in August 2026 as a Senior Platform Consultant, delivering enterprise Salesforce and Sitetracker solutions for the renewable energy sector. Collaborating with a cross-functional team on platform implementations, enhancements, integrations, and ongoing technical support.",
  },
  {
    date: "2022 — 2026",
    role: "Salesforce Technical Consultant",
    company: "Tectonic IDC",
    detail:
      "Joined as a Salesforce Technical Consultant and was promoted to Senior Technical Consultant within a year. Delivered Salesforce solutions across hospitality, nonprofit, and recruitment industries, collaborating with cross-functional teams, engaging directly with clients, and working across various technologies, platforms, and integrations.",
  },
  {
    date: "2019 — 2022",
    role: "Senior Software Engineer",
    company: "Auriga Solutions",
    detail:
      "Joined as a Software Engineer and was promoted to Senior Software Engineer during nearly four years at Auriga Solutions. Developed and delivered diverse software solutions using .NET, Xamarin, Vue.js, AngularJS, SQL Server, and Elasticsearch. Led a development team, contributed to technical implementations, and managed project deliveries.",
  },
  {
    date: "2018 — 2019",
    role: "Xamarin Developer",
    company: "LN Technologies",
    detail:
      "Joined as a Xamarin Developer, building cross-platform and native mobile applications using Xamarin.Forms, Xamarin Native, and MvvmCross. Successfully developed and published four applications on Android and iOS within a short period, including a VoIP calling application and a HIPAA-compliant healthcare application, leveraging technologies such as Firebase and Twilio.",
  },
  {
    date: "2016 - 2018",
    role: "Software Engineer",
    company: "Logic Unit",
    detail: (
      <>
        Started my professional career as a Software Engineer at Logic Unit, building a strong
        foundation in software development while working across diverse projects and teams.
        Independently developed and published a mobile application, including its backend
        services, which has since achieved <strong>50K+ downloads across Android and iOS</strong>.
      </>
    ),
  },
];

const certifications = ["Salesforce Administrator", "Platform App Builder", "Platform Developer I", "Platform Developer II", "Sharing & Visibility Architect", "MuleSoft Developer"];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.45 }}>{children}</motion.div>;
}

function SectionHeading({ number, label, title }: { number: string; label: string; title: string }) {
  return <><p className="section-kicker">// {number}. {label}</p><h2 className="section-title"><span>#</span> {title}</h2></>;
}

function CodeWindow() {
  const lines: ReactNode[] = [
    <><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</>,
    <>  name: <span className="code-green">&quot;Hasan Ahmed&quot;</span>,</>,
    <>  role: <span className="code-green">&quot;Senior Platform Consultant&quot;</span>,</>,
    <>  experience: <span className="code-green">&quot;10+ years&quot;</span>,</>,
    <>  location: <span className="code-green">&quot;Karachi, Pakistan&quot;</span>,</>,
    <>  stack: [</>,
    <>    <span className="code-green">&quot;Salesforce&quot;</span>, <span className="code-green">&quot;Apex&quot;</span>, <span className="code-green">&quot;Blazor&quot;</span>, <span className="code-green">&quot;VueJS&quot;</span>, <span className="code-green">&quot;AngularJS&quot;</span></>,
    <>    <span className="code-green">&quot;MuleSoft&quot;</span>, <span className="code-green">&quot;AWS&quot;</span>, <span className="code-green">&quot;.NET&quot;</span>,<span className="code-green">&quot;Android&quot;</span>, <span className="code-green">&quot;Azure&quot;</span></>,
    <>  ],</>,
    <>  certifications: <span className="code-orange">6</span>,</>,
    <>  industryProjects: <span className="code-green">&quot;5+&quot;</span>,</>,
    <>  nextGoal: <span className="code-green">&quot;Architect&quot;</span></>,
    <>{'};'}</>,
  ];
  return <div className="code-window surface" aria-label="TypeScript profile summary"><div className="window-bar"><span className="window-dots"><i/><i/><i/></span><span>hasan.ts</span><span>TypeScript</span></div><div className="code-body">{lines.map((line, i) => <div className="code-line" key={i}><span className="line-no">{String(i + 1).padStart(2, "0")}</span><span>{line}</span></div>)}</div></div>;
}

type Project = (typeof projects)[number];

function ProjectCard({ project }: { project: Project }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const technologyTags = project.tags.map((tag) => (
    <span className="tag" key={tag}>{tag}</span>
  ));

  return (
    <>
      <article className="project-card surface">
        <div className="project-top"><span>▱ Repository</span><span>Enterprise</span></div>
        <h3>{project.name}</h3>
        <div className="project-visual">
          <Image
            {...project.image}
            fill
            sizes="(max-width: 700px) 90vw, (max-width: 900px) 45vw, (max-width: 1228px) 30vw, 336px"
          />
        </div>
        <p className="project-preview">{project.description}</p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="project-read-more"
          aria-haspopup="dialog"
          aria-controls={dialogId}
          onClick={(event) => {
            event.currentTarget.focus();
            dialogRef.current?.showModal();
          }}
        >
          Read more<span className="sr-only"> about {project.name}</span>
          <ArrowUpRight size={15} aria-hidden="true"/>
        </Button>
        <div className="tags">{technologyTags}</div>
      </article>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="project-dialog surface"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="window-bar project-dialog-bar">
          <span>Project overview</span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Close project details"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={20} aria-hidden="true"/>
          </Button>
        </div>
        <div className="project-dialog-body">
          <h2 id={titleId}>{project.name}</h2>
          <div className="project-visual">
            <Image {...project.image} fill sizes="(max-width: 672px) 90vw, 566px"/>
          </div>
          <p>{project.description}</p>
          <div className="project-dialog-stack">
            <h3>Technologies</h3>
            <div className="tags">{technologyTags}</div>
          </div>
        </div>
      </dialog>
    </>
  );
}

function Terminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<{ command: string; response: string }[]>([]);
  const responses: Record<string, string> = {
    help: "Commands: about, skills, projects, contact, clear",
    about: "Hasan Ahmed — Senior Platform Consultant based in Karachi, Pakistan.",
    skills: "Salesforce · Apex · LWC · MuleSoft · AWS · .NET · TypeScript",
    projects: "cloud-contact-center · customer-portal · enterprise-integration",
    contact: "hasanahmed9444@gmail.com · linkedin.com/in/hahmed-dev/",
  };
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = command.trim().toLowerCase();
    if (!input) return;
    if (input === "clear") setHistory([]);
    else setHistory((items) => [...items, { command: input, response: responses[input] ?? `Command not found: ${input}. Type help.` }]);
    setCommand("");
  }
  return <div className="terminal surface"><div className="window-bar"><span className="window-dots"><i/><i/><i/></span><span>contact.sh</span><span>bash</span></div><div className="terminal-body" aria-live="polite"><p className="muted">Type <span className="code-green">help</span> to explore.</p>{history.map((item, index) => <div key={index}><p><span className="code-green">hasan@portfolio:~$</span> {item.command}</p><p className="muted">{item.response}</p></div>)}<form onSubmit={submit} className="terminal-entry"><label htmlFor="terminal-command">hasan@portfolio:~$</label><input id="terminal-command" value={command} onChange={(event) => setCommand(event.target.value)} autoComplete="off" spellCheck={false} aria-label="Terminal command" /></form></div></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#dev-home">&lt;hasan.SE/&gt;</a>
        <Button
          className="mobile-toggle"
          variant="ghost"
          size="icon"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20}/> : <Menu size={20}/>}
        </Button>
        <nav className={`nav-links${menuOpen ? " open" : ""}`} aria-label="Main navigation">
          {nav.map(([text, id]) => (
            <a className="nav-page-link" key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {text}
            </a>
          ))}
          <Button asChild size="sm" className="nav-download">
            <a href="/hasan-cv.pdf" download="Hasan Ahmed - CV.pdf" onClick={() => setMenuOpen(false)}>
              <Download size={15} aria-hidden="true"/>
              Download CV/Resume
            </a>
          </Button>
        </nav>
      </div>
    </header>

    <main>
      <section id="dev-home" className="hero"><div className="shell"><div className="hero-grid"><Reveal><span className="online"><span className="online-dot"/> system.status = &quot;online&quot;</span><p className="prompt"><span>$</span> whoami</p><h1>Hasan Ahmed<span className="cursor">_</span></h1><p className="role">&gt; Senior Software Consultant</p><p className="hero-description">Software Engineer. Salesforce Specialist. Cloud Integration Consultant. Building scalable systems and solving complex business problems through technology.</p><div className="hero-actions"><Button asChild><a href="#dev-projects">view_projects()</a></Button><Button asChild variant="outline"><a href="#dev-contact">contact_me()</a></Button></div></Reveal><Reveal><CodeWindow/></Reveal></div><div className="stats">{[["10+","Years Experience"],["4+","Salesforce Years"],["5+","Industry Projects"],["06","Certifications"]].map(([value,label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></div></section>

      <section id="dev-about" className="section"><div className="shell"><Reveal><SectionHeading number="01" label="introduction" title="About me"/><div className="about-grid"><div className="about-copy"><p>I am a Senior Technology Consultant with over a decade of software engineering experience, specializing in Salesforce, full-stack development, cloud integrations, and enterprise application development.</p><p>My expertise spans modern frontend frameworks, backend architectures, API development, database design, and cloud technologies, enabling me to build end-to-end solutions across diverse industries.</p><p>My approach combines technical expertise with business understanding to deliver maintainable, scalable, secure, and reliable solutions that drive business value.</p></div><div className="focus-panel surface"><span className="mono">// Currently focused on</span><p className="mono">Technical Architecture, AI Engineer, Enterprise Integrations, Technical Leadership &amp; Cloud Engineering.</p></div></div></Reveal></div></section>

      <section id="dev-stack" className="section"><div className="shell"><Reveal><SectionHeading number="02" label="dependencies" title="Tech stack"/></Reveal><div className="stack-grid">{skills.map((group) => <Reveal key={group.title}><div className="stack-card surface"><div className="folder">{group.folder}</div><h3>{group.title}</h3><div className="tags">{group.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div></Reveal>)}</div></div></section>

      <section id="dev-projects" className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading number="03" label="repositories" title="Featured projects"/>
            <p className="prompt"><span>$</span> ls ./industry-projects</p>
          </Reveal>
          <div className="projects-grid">
            {projects.map((project) => (
              <Reveal key={project.name}><ProjectCard project={project}/></Reveal>
            ))}
          </div>
          <p className="project-note">
            /* Representative solutions from 5+ industry projects. I’ve highlighted the major ones here, with many more beyond this selection. */
          </p>
        </div>
      </section>

      <section id="dev-career" className="section"><div className="shell"><Reveal><SectionHeading number="04" label="commit history" title="Career timeline"/><div className="timeline">{career.map((item) => <div className="timeline-item" key={item.role}><span className="timeline-date">{item.date}</span><h3>{item.role}</h3>{item.company && <p>{item.company}</p>}<p>{item.detail}</p></div>)}</div></Reveal></div></section>

      <section id="dev-certifications" className="section"><div className="shell"><Reveal><SectionHeading number="05" label="verified skills" title="Certifications"/><div className="cert-grid">{certifications.map((cert) => <div className="cert surface" key={cert}><Check size={18} aria-hidden="true"/><span>{cert}</span></div>)}</div></Reveal></div></section>

      <section id="dev-education" className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading number="06" label="academic background" title="Education"/>
            <article className="education-card surface">
              <h3>Bachelor of Software Engineering</h3>
              <a
                href="https://www.bahria.edu.pk/home/campus?campus=karachi"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bahria University, Karachi Campus
                <ArrowUpRight size={16} aria-hidden="true"/>
              </a>
              <p>My studies in software design and development laid the foundation for a career building applications and solving business problems.</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section id="dev-contact" className="section"><div className="shell"><Reveal><SectionHeading number="07" label="establish connection" title="Let's connect"/><div className="contact-grid"><div><p className="contact-intro">Interested in collaborating on enterprise solutions, Salesforce implementations, or software engineering projects?</p><div className="contact-lines mono"><a href="mailto:hasanahmed9444@gmail.com">email: hasanahmed9444@gmail.com</a><a href="tel:+923082965341">phone: +92-308-2965341</a><a href="https://www.linkedin.com/in/hahmed-dev/" target="_blank" rel="noopener noreferrer">linkedin: /in/hahmed-dev/</a><span className="muted">location: Karachi, Pakistan</span></div><div style={{ marginTop: 30 }}><Button asChild><a href="mailto:hasanahmed9444@gmail.com">send_message()</a></Button></div></div><Terminal/></div></Reveal></div></section>
    </main>
    <footer className="footer"><div className="shell footer-inner"><span>&lt;/&gt; Built with passion &amp; logic. © {new Date().getFullYear()} Hasan Ahmed</span><span>⑂ main &nbsp; ✓ Ready &nbsp; UTF-8 &nbsp; TypeScript</span></div></footer>
  </>;
}
