"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  Copy,
  Database,
  Download,
  GraduationCap,
  Mail,
  Menu,
  Server,
  Wrench,
  X,
} from "lucide-react";
import {
  SiC,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiIntellijidea,
  SiJavascript,
  SiJupyter,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPycharm,
  SiPython,
  SiScikitlearn,
  SiStreamlit,
  SiTensorflow,
} from "react-icons/si";
import {
  FaJava,
} from "react-icons/fa6";
import {
  TbApi,
  TbChartHistogram,
  TbSql,
} from "react-icons/tb";
import {
  VscVscode,
} from "react-icons/vsc";

const EMAIL = "mishraadarshkumar554@gmail.com";
const GITHUB = "https://github.com/mishraadarshkumar554-cmyk";
const LINKEDIN = "https://linkedin.com/in/adarsh-kumar-mishra-17924b386";

const navLinks = ["About", "Skills", "Projects", "Contact"];

const skills = [
  {
    title: "Programming",
    icon: Code2,
    size: "half",
    items: [
      { name: "Python", icon: SiPython, color: "#4b8bbe" },
      { name: "Java", icon: FaJava, color: "#f89820" },
      { name: "C", icon: SiC, color: "#a8b9cc" },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "SQL", icon: TbSql, color: "#3ee6e0" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    size: "half",
    items: [
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#f7931e" },
      { name: "NumPy", icon: SiNumpy, color: "#4dabcf" },
      { name: "Pandas", icon: SiPandas, color: "#e70488" },
      { name: "Matplotlib", icon: TbChartHistogram, color: "#5aa9e6" },
      { name: "Deep Learning", icon: SiTensorflow, color: "#ff6f00" },
      { name: "Streamlit", icon: SiStreamlit, color: "#ff4b4b" },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    size: "half",
    items: [
      { name: "FastAPI", icon: SiFastapi, color: "#05b3a0" },
      { name: "REST APIs", icon: TbApi, color: "#8b7bff" },
      { name: "Python Backend", icon: SiPython, color: "#4b8bbe" },
      { name: "Flask", icon: SiFlask, color: "#eef0ff" },
    ],
  },
  {
    title: "Database",
    icon: Database,
    size: "half",
    items: [
      { name: "MySQL", icon: SiMysql, color: "#5d9ec0" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#6a9fd8" },
    ],
  },
  {
    title: "Tools & IDEs",
    icon: Wrench,
    size: "full",
    items: [
      { name: "VS Code", icon: VscVscode, color: "#2f9ceb" },
      { name: "PyCharm", icon: SiPycharm, color: "#21d789" },
      { name: "IntelliJ IDEA", icon: SiIntellijidea, color: "#ff5a87" },
      { name: "JupyterLab", icon: SiJupyter, color: "#f37626" },
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "#eef0ff" },
    ],
  },
];

const projects = [
  {
    name: "Credit Wise",
    category: "Machine learning for fintech",
    theme: "violet",
    stat: "3",
    statLabel: "ML algorithms compared",
    description:
      "An intelligent loan prediction platform that evaluates loan eligibility using machine learning. Includes model comparison, applicant analytics and an interactive Streamlit dashboard.",
    highlights: ["Loan eligibility prediction", "Interactive analytics dashboard"],
    tech: ["Python", "Scikit-learn", "Pandas", "Streamlit", "NumPy", "MySQL"],
    github: `${GITHUB}/credit-wise-loan-prediction`,
  },
  {
    name: "Kishan Sathi",
    category: "Deep learning for agriculture",
    theme: "leaf",
    stat: "97.38%",
    statLabel: "validation accuracy",
    description:
      "An AI-powered agricultural assistance platform designed to identify crop diseases through image classification using EfficientNetB0, helping make crop health information more accessible.",
    highlights: ["16.33 MB model size", "Crop disease classification"],
    tech: ["Python", "TensorFlow", "EfficientNetB0", "Flask", "Deep Learning"],
    github: "", // paste the repository link here to show the button
  },
];

const marquee = [
  "Python",
  "Machine Learning",
  "FastAPI",
  "Deep Learning",
  "PostgreSQL",
  "Scikit-learn",
  "REST APIs",
  "TensorFlow",
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/* Animated neural network that reaches toward the cursor */
function NeuralCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -999, y: -999 };
    let nodes = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const line = (a, b, reach, color) => {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance > reach) return;
      ctx.strokeStyle = `rgba(${color}, ${(1 - distance / reach) * 0.55})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      nodes.forEach((node, i) => {
        if (!still) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) line(node, nodes[j], 120, "139, 123, 255");
        line(node, pointer, 190, "62, 230, 224");
        ctx.fillStyle = i % 4 === 0 ? "#3ee6e0" : "#8b7bff";
        ctx.beginPath();
        ctx.arc(node.x, node.y, i % 4 === 0 ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const loop = () => {
      if (visible) draw();
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(85, Math.floor((width * height) / 11000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
      draw();
    };

    const move = (event) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const sizeWatcher = new ResizeObserver(resize);
    const viewWatcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    sizeWatcher.observe(canvas);
    viewWatcher.observe(canvas);
    window.addEventListener("pointermove", move);
    if (!still) loop();

    return () => {
      cancelAnimationFrame(frame);
      sizeWatcher.disconnect();
      viewWatcher.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="neural-canvas" aria-hidden="true" />;
}

/* Soft light that follows the cursor across a card */
function spotlight(event) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--x", `${event.clientX - box.left}px`);
  card.style.setProperty("--y", `${event.clientY - box.top}px`);
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hasImage, setHasImage] = useState(true);
  const imageRef = useRef(null);

  useEffect(() => {
    const img = imageRef.current;
    if (img && img.complete && img.naturalWidth === 0) setHasImage(false);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <main>
      <div className="scroll-progress" aria-hidden="true" />

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          AM<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          ))}
        </nav>

        <a href={`mailto:${EMAIL}`} className="button button-solid nav-button">
          Let's connect <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          className="menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Hero */}
      <section id="home" className="hero">
        <NeuralCanvas />

        <div className="hero-inner">
          <div className="hero-content">
            <p className="availability">
              <span className="status-dot" />
              Open to learning & collaboration
            </p>

            <h1>
              Adarsh
              <br />
              Kumar
              <br />
              <span className="gradient-text">Mishra</span>
            </h1>

            <h2>AI/ML & Backend Developer</h2>

            <p className="hero-description">
              I am a Computer Science Engineering student passionate about Artificial
              Intelligence, Machine Learning and Backend Development. I enjoy building
              practical applications, solving problems and exploring how technology can
              make a difference.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button button-solid">
                Explore my work <ArrowUpRight size={18} />
              </a>
              <a href="/resume.pdf" download className="button button-outline">
                <Download size={17} /> Download resume
              </a>
            </div>

            <div className="social-links">
              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <Mail size={20} />
              </a>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            {hasImage ? (
              <img
                ref={imageRef}
                src="/ai-brain-hero.png"
                alt="Futuristic holographic artificial intelligence brain"
                className="ai-brain-image"
                onError={() => setHasImage(false)}
              />
            ) : (
              <BrainCircuit className="brain-fallback" strokeWidth={0.8} />
            )}
          </div>
        </div>
      </section>

      {/* Moving tech strip */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((word, i) => (
            <span key={i}>{word}</span>
          ))}
        </div>
      </div>

      {/* About */}
      <section id="about" className="section">
        <h2 className="section-title">Curious mind, driven by innovation</h2>

        <div className="about-grid">
          <div className="about-text">
            <p className="about-lead">
              My goal is to become an AI/ML Engineer and build technology that makes a
              meaningful difference in the real world.
            </p>
            <p>
              I'm a Computer Science Engineering student passionate about Artificial
              Intelligence, Machine Learning and Backend Development. I enjoy exploring
              new technologies, solving problems and transforming ideas into practical
              applications.
            </p>
            <p>
              My journey involves building intelligent systems, working with data and
              developing reliable backend solutions. I'm continuously improving my
              technical skills through hands-on projects and consistent learning.
            </p>
          </div>

          <div className="education-card card" onPointerMove={spotlight}>
            <GraduationCap size={40} strokeWidth={1.4} />
            <p>Education</p>
            <h3>B.Tech in Computer Science Engineering</h3>
            <p>Silicon Institute of Technology, Sambalpur</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2 className="section-title">My tech stack</h2>

        <div className="skills-grid">
          {skills.map(({ title, icon: Icon, size, items }) => (
            <div className={`card skill-card ${size}`} key={title} onPointerMove={spotlight}>
              <h3>
                <Icon size={22} /> {title}
              </h3>
              <ul>
                {items.map((item) => (
                  <li key={item.name}>
                    <item.icon size={26} color={item.color} aria-hidden="true" />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2 className="section-title">Projects I've built</h2>

        <div className="project-list">
          {projects.map((project) => (
            <article
              className={`card project-card ${project.theme}`}
              key={project.name}
              onPointerMove={spotlight}
            >
              <div className="project-stat">
                <strong>{project.stat}</strong>
                <span>{project.statLabel}</span>
              </div>

              <div className="project-body">
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <Check size={16} /> {item}
                    </li>
                  ))}
                </ul>

                <ul className="tag-list">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-outline"
                  >
                    <GitHubIcon /> View code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <div className="contact-panel">
          <h2>Let's build something together</h2>
          <p>
            I'm open to learning, sharing ideas and collaborating on interesting projects
            in Artificial Intelligence and Backend Development.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${EMAIL}`} className="button button-dark">
              <Mail size={18} /> Send me an email
            </a>
            <button type="button" onClick={copyEmail} className="button button-clear">
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <span aria-live="polite">{copied ? "Email copied" : "Copy email address"}</span>
            </button>
          </div>

          <div className="contact-socials">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon /> LinkedIn
            </a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer">
              <GitHubIcon /> GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="logo">
          AM<span>.</span>
        </a>
        <p>Designed & built by Adarsh Kumar Mishra.</p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </main>
  );
}
