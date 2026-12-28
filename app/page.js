import SystemVisual from "./components/SystemVisual";
import ExperienceItem from "./components/ExperienceItem";
import Image from "next/image";
import Link from "next/link";

const infrastructureProjects = [
  {
    n: "01",
    kind: "FEATURED / LINUX HOMELAB",
    title: "Raspberry Pi 5 homelab & automation",
    text: "Built a Docker-based Linux homelab with Prometheus, Grafana, and service monitoring. Automated consistent backups and isolated restore checks, then added a Python control dashboard with bounded CPU/memory tests and temperature-aware case automation.",
    tags: ["Linux", "Docker", "Python", "systemd", "Prometheus", "Grafana"],
    visual: "homelab",
    repo: "https://github.com/jzaval17/raspberry-pi-homelab",
    highlights: ["SHA256 verification + SQLite restore checks", "Thermal safeguards + scheduled hardware controls"],
  },
  {
    n: "02",
    kind: "MONITORING & OPERATIONS",
    title: "Infrastructure monitoring system",
    text: "Built Prometheus and PromQL dashboards for CPU, memory, disk, network, and system health. A Raspberry Pi centralizes monitoring for Windows and Linux, with automated resource and availability alerts.",
    tags: ["Prometheus", "Grafana", "Alertmanager", "Raspberry Pi"],
    visual: "monitoring",
    highlights: ["Windows + Linux monitoring", "Discord webhook alerts"],
  },
  {
    n: "03",
    kind: "CLOUD INFRASTRUCTURE",
    title: "Cloud infrastructure deployment",
    text: "Deployed a Linux server on AWS EC2 with SSH key-based authentication and VPC networking. Hosted a public-facing web service and validated availability, connectivity, and infrastructure performance.",
    tags: ["AWS EC2", "Linux", "SSH", "VPC"],
    visual: "cloud",
    highlights: ["Secure remote administration", "Public-facing web service"],
  },
];

const sideProjects = [
  {
    title: "Tower detection · CostQuest",
    image: "/projects/tower-detection.webp",
    kind: "COMPUTER VISION",
    text: "Satellite imagery preprocessing and Mask R-CNN detection for towers, shadows, and buildings.",
    tags: ["Python", "Mask R-CNN"],
    metric: "92% mAP",
    link: "https://www.costquest.com/",
  },
  {
    title: "Pawsitive Studying",
    image: "/projects/pawsitive-studying.webp",
    kind: "SOFTWARE DEVELOPMENT",
    text: "Backend development and engagement analysis for a study companion that helps students stay focused.",
    tags: ["React Native", "Express", "MongoDB", "Azure"],
    metric: "+20% focus",
  },
  {
    title: "Sea level rise prediction",
    image: "/projects/sea-level.webp",
    kind: "DATA SCIENCE",
    text: "Historic NOAA data, regression and SVM forecasting, and an interactive dashboard for exploring sea level trends.",
    tags: ["Python", "Scikit-learn", "Streamlit"],
    metric: "0.93 test-set R²",
    link: "https://github.com/jzaval17/DATA-301/tree/main/proj1",
  },
];

const experience = [
  {
    role: "Information Systems Specialist",
    company: "Kern Medical",
    logo: "/logos/kern-medical.png",
    location: "Bakersfield, CA",
    dates: "NOV 2025 – PRESENT",
    current: true,
    bullets: [
      "Resolve 25–30 Tier 2 incidents weekly across EHR platforms, endpoints, and network access, maintaining 99%+ system availability.",
      "Provision, configure, and troubleshoot 10+ devices weekly for clinical and administrative staff, reducing workstation downtime by 15–20%.",
      "Resolve authentication and configuration issues across EHR and endpoint systems, reducing access-related incidents by 15%.",
    ],
  },
  {
    role: "IT Support Lead",
    company: "Cal Poly Information Technology Services",
    logo: "/logos/calpoly-shield.svg",
    logoStyle: "calpoly-logo",
    location: "San Luis Obispo, CA",
    dates: "MAY 2024 – JUN 2025",
    bullets: [
      "Deployed 100+ systems in three months, improving employee onboarding efficiency by 20%.",
      "Managed 200+ user accounts through Active Directory to support secure access control.",
      "Troubleshot Windows and macOS hardware, software, and network issues.",
    ],
  },
  {
    role: "IT Operations Engineer Intern",
    company: "DormMe",
    logo: "/logos/dormme.jpg",
    logoStyle: "dormme-logo",
    location: "San Luis Obispo, CA",
    dates: "JAN – JUN 2025",
    bullets: [
      "Engineered backend infrastructure for 800+ users with 99.8% uptime.",
      "Deployed 15+ software updates and patches across production and staging.",
      "Resolved 70+ technical incidents and cut resolution time by 25% through proactive monitoring.",
    ],
  },
  {
    role: "Machine Learning Researcher",
    company: "Cal Poly · AI for Search & Rescue",
    logo: "/logos/calpoly-shield.svg",
    logoStyle: "calpoly-logo",
    location: "San Luis Obispo, CA",
    dates: "JAN – JUN 2025",
    bullets: [
      "Designed and deployed K-means, KNN, and SVM models with 80%+ accuracy in predicting missing person locations.",
      "Improved model inputs through end-to-end Pandas preprocessing of large-scale search and rescue datasets.",
    ],
  },
  {
    role: "Student Lead",
    company: "Cal Poly University Housing",
    logo: "/logos/calpoly-shield.svg",
    logoStyle: "calpoly-logo",
    location: "San Luis Obispo, CA",
    dates: "JUN – SEP 2023",
    bullets: ["Coordinated move-in logistics and led more than 30 volunteers."],
  },
];

function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function InfrastructureVisual({ type }) {
  return (
    <div className={`visual ${type}`} aria-hidden="true">
      <span className="visual-label">
        {type === "cloud"
          ? "CLOUD / DEPLOYMENT TOPOLOGY"
          : type === "homelab"
          ? "LINUX / RECOVERY / AUTOMATION"
          : "OBSERVABILITY / SYSTEM HEALTH"}
      </span>
      {type === "cloud" ? (
        <div className="cloud-topology">
          <span>SSH KEY</span>
          <i>→</i>
          <div>
            <small>AWS / VPC</small>
            <strong>LINUX SERVER</strong>
            <span>EC2 → WEB SERVICE</span>
          </div>
        </div>
      ) : type === "homelab" ? (
        <div className="monitor-chart">
          <div className="monitor-sources">
            <span>DOCKER SERVICES</span>
            <span>PYTHON CONTROLS</span>
            <span>SYSTEMD TIMERS</span>
          </div>
          <svg viewBox="0 0 500 100">
            <path
              pathLength="1"
              d="M0 75 H75 V45 H150 V25 H250 V45 H350 V65 H425 V75 H500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          <span className="monitor-alert">SNAPSHOT → CHECKSUM → ISOLATED RESTORE</span>
        </div>
      ) : (
        <div className="monitor-chart">
          <div className="monitor-sources">
            <span>WINDOWS</span>
            <span>LINUX</span>
            <span>RASPBERRY PI</span>
          </div>
          <svg viewBox="0 0 500 100">
            <path
              pathLength="1"
              d="M0 75 L40 75 L55 35 L70 70 L130 68 L145 20 L160 60 L230 62 L245 42 L260 60 L320 65 L340 30 L355 62 L420 60 L435 15 L450 55 L500 53"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          <span className="monitor-alert">METRICS → DASHBOARDS → ALERTS</span>
        </div>
      )}
      <span className="visual-bottom">
        {type === "cloud"
          ? "SECURE ACCESS / NETWORK CONNECTIVITY"
          : type === "homelab"
          ? "RASPBERRY PI 5 / TESTED GUARDRAILS"
          : "PROMETHEUS / GRAFANA / ALERTMANAGER"}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero" id="top">
        <div>
          <p className="eyebrow">
            <i className="dot" />
            JUAN ZAVALA / INFORMATION SYSTEMS SPECIALIST
          </p>
          <h1>
            <span className="headline-line"><span>Systems online.</span></span>{" "}
            <span className="headline-line"><em>People connected.</em></span>
          </h1>
          <p className="intro">
            I’m Juan. I connect the dots between infrastructure and the people
            who depend on it — through everyday IT support, infrastructure
            monitoring, and cloud systems.
          </p>
          <div className="actions">
            <a className="button" href="#projects">
              Explore my work <span aria-hidden="true">↗</span>
            </a>
            <a
              href="/juan-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero-meta">
            BAKERSFIELD, CALIFORNIA <span>IT FIRST / HARDWARE + SOFTWARE</span>
          </div>
        </div>
        <SystemVisual />
      </section>

      <div className="impact-strip" aria-label="Experience and project highlights">
        <div>
          <strong>100+</strong>
          <span>systems deployed at Cal Poly</span>
        </div>
        <div className="monitoring-highlight">
          <strong>Raspberry Pi homelab</strong>
          <span>Linux · verified backups · hardware automation</span>
        </div>
        <a href="#homelab-project">
          Explore the Pi project. <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="stack">
        <span>MY TOOLBOX</span>
        {[
          "Active Directory",
          "Prometheus",
          "Grafana",
          "Jira",
          "Jamf",
          "ScreenConnect",
          "TCP/IP",
          "Linux",
        ].map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
        <em>+</em>
      </div>

      <section id="experience" className="section experience-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / EXPERIENCE</p>
            <h2>
              Technology that <em>people rely on.</em>
            </h2>
          </div>
          <p>
            Healthcare support.
            <br />{" "}
            Campus IT. Production operations.
          </p>
        </div>
        <div className="experience-layout">
          <div className="experience">
            {experience.map((job, index) => (
              <ExperienceItem key={job.role} job={job} initiallyOpen={index === 0} />
            ))}
          </div>
          <aside
            className="capabilities"
            aria-label="IT, hardware, and software skills"
          >
            <div className="capability primary-capability">
              <p className="eyebrow">CORE / IT OPERATIONS</p>
              <h3>Support that goes deeper.</h3>
              <p>
                Tier 2 support, endpoint provisioning, EHR troubleshooting,
                access management, and infrastructure monitoring.
              </p>
              <Tags
                items={[
                  "Active Directory",
                  "Jira",
                  "Jamf",
                  "ScreenConnect",
                  "DNS",
                  "DHCP",
                ]}
              />
            </div>
            <div className="capability">
              <p className="eyebrow">ALONGSIDE / HARDWARE</p>
              <h3>Hands on with systems.</h3>
              <p>
                Device setup and troubleshooting across Windows and macOS, plus
                Raspberry Pi projects and Linux servers.
              </p>
              <Tags items={["Workstations", "Endpoints", "Raspberry Pi"]} />
            </div>
            <div className="capability">
              <p className="eyebrow">ALONGSIDE / SOFTWARE</p>
              <h3>Code when it helps.</h3>
              <p>
                A computer science foundation for backend infrastructure,
                software deployment, data, and practical problem solving.
              </p>
              <Tags items={["Python", "Java", "SQL", "Software updates"]} />
            </div>
          </aside>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / INFRASTRUCTURE PROJECTS</p>
            <h2>
              Build it. Monitor it. <em>Keep it running.</em>
            </h2>
          </div>
          <p>
            Hands-on work in cloud systems
            <br />{" "}
            and infrastructure visibility.
          </p>
        </div>
        <div className="projects infrastructure-projects">
          {infrastructureProjects.map((project) => (
            <article
              className="project"
              id={project.visual === "homelab" ? "homelab-project" : project.visual === "monitoring" ? "monitoring-project" : undefined}
              key={project.n}
            >
              <InfrastructureVisual type={project.visual} />
              <div className="project-content">
                <p className="kicker">
                  {project.kind}
                  <span>/{project.n}</span>
                </p>
                <h3>{project.title}</h3>
                <p className="description">{project.text}</p>
                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Tags items={project.tags} />
                {project.repo && (
                  <a
                    className="project-link"
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View source and validation on GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="secondary-heading">
          <p className="eyebrow">ON THE SIDE / SOFTWARE & DATA</p>
          <p>A few more ways I explore technology.</p>
        </div>
        <div className="side-projects">
          {sideProjects.map((project) => (
            <article className="side-project" key={project.title}>
              <div className="side-project-cover" aria-hidden="true">
                <Image src={project.image} alt="" width={960} height={640}
                  sizes="(max-width: 720px) 100vw, 33vw" unoptimized />
              </div>
              <p className="kicker">{project.kind}</p>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <span className="side-metric">{project.metric}</span>
              <Tags items={project.tags} />
              {project.link && (
                <a
                  className="project-link"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.kind === "COMPUTER VISION" ? "About CostQuest ↗" : "View project ↗"}
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section about">
        <div>
          <p className="eyebrow">03 / THE PERSON BEHIND THE SYSTEMS</p>
          <h2>
            Always curious.
            <br />
            <em>Hands-on by default.</em>
          </h2>
          <p className="about-text">
            I like understanding how things work — then figuring out how to make
            them better. With a B.S. in Computer Science from Cal Poly and
            experience in healthcare and campus IT, I bring a practical approach
            to troubleshooting hardware, software, and the systems connecting
            them.
          </p>
          <p className="about-text">
            Away from the keyboard, I’m usually working out, bowling, hiking
            around San Luis Obispo, or trying a new recipe. Raspberry Pi
            experiments have a way of bringing me back to the keyboard.
          </p>
          <div className="interests">
            <span>↗ Raspberry Pi tinkerer</span>
            <span>↗ Trail explorer</span>
            <span>↗ Lifelong learner</span>
          </div>
        </div>
        <div className="education-card">
          <p className="eyebrow">EDUCATION</p>
          <h3>Cal Poly, San Luis Obispo</h3>
          <p>Bachelor of Science in Computer Science</p>
          <p className="date">GRADUATED JUNE 2025</p>
          <details>
            <summary>
              Earlier education <span>+</span>
            </summary>
            <p>CSU Bakersfield · Dual Enrollment · 2020–2021</p>
            <p>Bakersfield College · Dual Enrollment · 2020–2021</p>
            <p>Ridgeview High School · 2017–2021</p>
          </details>
          <Link className="project-link" href="/resume">
            See the full résumé ↗
          </Link>
        </div>
      </section>

      <section id="contact" className="contact">
        <p className="eyebrow">
          <i className="dot" />
          04 / START A CONVERSATION
        </p>
        <h2>
          Good technology starts
          <br />
          <em>with good people.</em>
        </h2>
        <a className="email" href="mailto:jazavala805@gmail.com">
          jazavala805@gmail.com <em>↗</em>
        </a>
        <div className="socials">
          <a
            href="https://github.com/jzaval17"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/jz805/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <Link href="/resume">Résumé ↗</Link>
        </div>
      </section>
      <footer>
        <span>© {new Date().getFullYear()} Juan Zavala</span>
        <span>IT / HARDWARE / SOFTWARE</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
