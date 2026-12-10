"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { Check, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const nav = [
  ["_about", "dev-about"], ["_skills", "dev-stack"], ["_projects", "dev-projects"],
  ["_experience", "dev-career"], ["_contact", "dev-contact"],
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
    visual: "flow"
  },
  {
    name: "Renewable Energy Project Management Platform",
    description:
      "An enterprise project management platform designed to streamline the planning, execution, and monitoring of renewable energy projects. The platform supports end-to-end site lifecycle management, including site construction, job and task management, cost tracking, resource allocation, and user management.",
    tags: ["Salesforce", "Sitetracker"],
    visual: "browser"
  },
  {
    name: "Accounting & Tax Management Platform",
    description:
      "An end-to-end accounting and tax management platform designed for a US-based accounting firm. The platform centralizes multi-client management, tax preparation, sales tax filing, bookkeeping, payroll, and financial operations. It streamlines business workflows, reduces manual administrative efforts, and simplifies the management of client information and accounting activities.",
    tags: ["Blazor", ".NET", "SQL Server", "RingCentral", "Dapper"],
    visual: "api"
  },
  {
    name: "Hospitality Integration & Automation Platform",
    description:
      "An enterprise integration solution designed to connect multiple business systems within the hospitality industry. The platform leverages API-led connectivity, automated data transformation, and cross-platform integrations to streamline business processes, improve operational efficiency, and enhance the customer experience.",
    tags: ["Skyvia", "Salesforce", "AWS"],
    visual: "api"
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
    visual: "api"
  },
  {
    name: "Healthcare Management Application",
    description:
      "A HIPAA-compliant healthcare application designed to streamline patient management, appointment scheduling, and healthcare service delivery. The platform facilitates secure communication between patients and healthcare providers, protects sensitive medical information, and enhances operational efficiency through a seamless digital healthcare experience.",
    tags: ["Android", "iOS", ".NET", "Firebase"],
    visual: "api"
  }
] as const;

const career = [
  { date: "HEAD → current", role: "Senior Platform Consultant", company: "10Pearls", detail: "Enterprise Salesforce consulting and platform solutions." },
  { date: "2022 — 2026", role: "Salesforce Technical Consultant", company: "Tectonic", detail: "CRM implementations, cloud integrations, and contact center solutions." },
  { date: "2019 — 2022", role: "Senior Software Engineer", company: "", detail: "Enterprise application development and backend services." },
  { date: "2018 — 2019", role: "Xamarin Developer", company: "LN Technologies", detail: "Cross-platform mobile application engineering." },
  { date: "2016 - 2018", role: "Software Engineer", company: "Logic Unit", detail: "Initial commit." },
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
    <>    <span className="code-green">&quot;Salesforce&quot;</span>, <span className="code-green">&quot;Apex&quot;</span>, <span className="code-green">&quot;LWC&quot;</span>,</>,
    <>    <span className="code-green">&quot;MuleSoft&quot;</span>, <span className="code-green">&quot;AWS&quot;</span>, <span className="code-green">&quot;.NET&quot;</span></>,
    <>  ],</>,
    <>  certifications: <span className="code-orange">6</span>,</>,
    <>  industryProjects: <span className="code-green">&quot;5+&quot;</span>,</>,
    <>  nextGoal: <span className="code-green">&quot;Solution Architect&quot;</span></>,
    <>{'};'}</>,
  ];
  return <div className="code-window surface" aria-label="TypeScript profile summary"><div className="window-bar"><span className="window-dots"><i/><i/><i/></span><span>hasan.ts</span><span>TypeScript</span></div><div className="code-body">{lines.map((line, i) => <div className="code-line" key={i}><span className="line-no">{String(i + 1).padStart(2, "0")}</span><span>{line}</span></div>)}</div></div>;
}

function ProjectVisual({ type }: { type: (typeof projects)[number]["visual"] }) {
  if (type === "flow") return <div className="visual-flow" aria-label="Voice to AWS to CRM diagram"><span>Voice</span><i/><span>AWS</span><i/><span>CRM</span></div>;
  if (type === "browser") return <div className="visual-browser" aria-label="Portal interface diagram"><div className="aside"><b/><b/><b/></div><div className="pane"><b/><div><i/><i/></div></div></div>;
  return <div className="visual-api" aria-label="API integration diagram"><span>CRM</span><span>···</span><span>Cloud</span><span>DB</span><span>API</span><span>Service</span></div>;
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
    <header className="site-header"><div className="shell header-inner"><a className="brand" href="#dev-home">&lt;hasan.SE/&gt;</a><Button className="mobile-toggle" variant="ghost" size="icon" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</Button><nav className={`nav-links${menuOpen ? " open" : ""}`} aria-label="Main navigation">{nav.map(([text, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{text}</a>)}</nav></div></header>

    <main>
      <section id="dev-home" className="hero"><div className="shell"><div className="hero-grid"><Reveal><span className="online"><span className="online-dot"/> system.status = &quot;online&quot;</span><p className="prompt"><span>$</span> whoami</p><h1>Hasan Ahmed<span className="cursor">_</span></h1><p className="role">&gt; Senior Platform Consultant</p><p className="hero-description">Software Engineer. Salesforce Specialist. Cloud Integration Consultant. Building scalable systems and solving complex business problems through technology.</p><div className="hero-actions"><Button asChild><a href="#dev-projects">view_projects()</a></Button><Button asChild variant="outline"><a href="#dev-contact">contact_me()</a></Button></div></Reveal><Reveal><CodeWindow/></Reveal></div><div className="stats">{[["10+","Years Experience"],["4+","Salesforce Years"],["5+","Industry Projects"],["06","Certifications"]].map(([value,label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></div></section>

      <section id="dev-about" className="section"><div className="shell"><Reveal><SectionHeading number="01" label="introduction" title="About me"/><div className="about-grid"><div className="about-copy"><p>I am a senior technology consultant with over a decade of software engineering experience, specializing in Salesforce, cloud integrations, and enterprise application development.</p><p>My approach combines technical expertise with business understanding to deliver maintainable, scalable, and reliable solutions.</p></div><div className="focus-panel surface"><span className="mono">// Currently focused on</span><p className="mono">Solution Architecture, Enterprise Integrations, Technical Leadership &amp; Cloud Engineering.</p></div></div></Reveal></div></section>

      <section id="dev-stack" className="section"><div className="shell"><Reveal><SectionHeading number="02" label="dependencies" title="Tech stack"/></Reveal><div className="stack-grid">{skills.map((group) => <Reveal key={group.title}><div className="stack-card surface"><div className="folder">{group.folder}</div><h3>{group.title}</h3><div className="tags">{group.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div></Reveal>)}</div></div></section>

      <section id="dev-projects" className="section"><div className="shell"><Reveal><SectionHeading number="03" label="repositories" title="Featured projects"/><p className="prompt"><span>$</span> ls ./industry-projects</p></Reveal><div className="projects-grid">{projects.map((project) => <Reveal key={project.name}><article className="project-card surface"><div className="project-top"><span>▱ Repository</span><span>Enterprise</span></div><h3>{project.name}</h3><div className="project-visual"><ProjectVisual type={project.visual}/></div><p>{project.description}</p><div className="tags">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></article></Reveal>)}</div><p className="project-note">/* Representative solutions from 5+ industry projects. */</p></div></section>

      <section id="dev-career" className="section"><div className="shell"><Reveal><SectionHeading number="04" label="commit history" title="Career timeline"/><div className="timeline">{career.map((item) => <div className="timeline-item" key={item.role}><span className="timeline-date">{item.date}</span><h3>{item.role}</h3>{item.company && <p>{item.company}</p>}<p>{item.detail}</p></div>)}</div></Reveal></div></section>

      <section id="dev-certifications" className="section"><div className="shell"><Reveal><SectionHeading number="05" label="verified skills" title="Certifications"/><div className="cert-grid">{certifications.map((cert) => <div className="cert surface" key={cert}><Check size={18} aria-hidden="true"/><span>{cert}</span></div>)}</div></Reveal></div></section>

      <section id="dev-contact" className="section"><div className="shell"><Reveal><SectionHeading number="06" label="establish connection" title="Let's connect"/><div className="contact-grid"><div><p className="contact-intro">Interested in collaborating on enterprise solutions, Salesforce implementations, or software engineering projects?</p><div className="contact-lines mono"><a href="mailto:hasanahmed9444@gmail.com">email: hasanahmed9444@gmail.com</a><a href="tel:+923082965341">phone: +92-308-2965341</a><a href="https://www.linkedin.com/in/hahmed-dev/" target="_blank" rel="noopener noreferrer">linkedin: /in/hahmed-dev/</a><span className="muted">location: Karachi, Pakistan</span></div><div style={{ marginTop: 30 }}><Button asChild><a href="mailto:hasanahmed9444@gmail.com">send_message()</a></Button></div></div><Terminal/></div></Reveal></div></section>
    </main>
    <footer className="footer"><div className="shell footer-inner"><span>&lt;/&gt; Built with passion &amp; logic. © {new Date().getFullYear()} Hasan Ahmed</span><span>⑂ main &nbsp; ✓ Ready &nbsp; UTF-8 &nbsp; TypeScript</span></div></footer>
  </>;
}
