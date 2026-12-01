
import { useState } from "react";
import travel from "./assets/travel.png";
import expense from "./assets/expenseTracker.png";
import music from "./assets/mp3.png";
import portrait from "./assets/mypicture2.png";
import "./App.css";

const projects = [
  {
    name: "Track Me",
    type: "Expense tracker",
    image: expense,
    description:
      "A full-stack personal finance application for managing income, expenses, and financial transactions.",
    skills: ["C#", "ASP.NET MVC", "SQLite", "EF Core"],
    repo: "ExpenseTracker",
    demo: "https://jade-trackme.onrender.com/",
  },
  {
    name: "Go Travel",
    type: "Travel website",
    image: travel,
    description:
      "An interactive travel website showcasing Philippine destinations and travel planning.",
    skills: ["React", "JavaScript", "HTML", "CSS"],
    repo: "travelwebsite-frontend",
    demo: "https://jade-gotravel.netlify.app/",
  },
  {
    name: "Click and Listen",
    type: "MP3 player",
    image: music,
    description:
      "A web-based music player with interactive playlists and audio playback controls.",
    skills: ["JavaScript", "HTML", "CSS"],
    repo: "clickandlisten",
    demo: "https://jade-clickandlisten.netlify.app/",
  },
];

const groups = [
  ["Web development", ["JavaScript", "React", "HTML", "CSS", "Vite"]],
  [
    "Application development",
    ["C#", "ASP.NET MVC", ".NET MAUI", "React Native", "Python"],
  ],
  [
    "Data & operations",
    ["SQL", "Power BI", "Excel", "Fiix CMMS", "Dynamics 365"],
  ],
];

const jobs = [
  [
    "Junior Maintenance Coordinator",
    "Sep 2025 – Present",
    "Inventory control, asset record reconciliation, maintenance planning, procurement and calibration coordination.",
  ],
  [
    "Acting Junior Coordinator",
    "Aug 2024 – Sep 2025",
    "CMMS administration, spare parts coordination and Excel-based tracking tools.",
  ],
  [
    "Machine Operator",
    "Sep 2018 – Sep 2025",
    "Production equipment operation, troubleshooting and collaboration with maintenance teams.",
  ],
];

const linkedin = "https://www.linkedin.com/in/jade-soloriano/";

export default function App() {
  const [light, setLight] = useState(false);

  return (
    <div className={light ? "site light" : "site"}>
      <header>
        <nav className="wrap nav" aria-label="Main navigation">
          <a className="brand" href="#home">
            <span>JS</span> Jade Soloriano
          </a>

          <div className="navlinks">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>

            <button
              className="theme"
              onClick={() => setLight(!light)}
              aria-label={
                light ? "Switch to dark theme" : "Switch to light theme"
              }
            >
              {light ? "☾" : "☀"}
            </button>
          </div>
        </nav>
      </header>

      <main className="wrap" id="home">
        <section className="hero">
          <div>
            <p className="eyebrow">
              TORONTO, CANADA · SOFTWARE & TECHNOLOGY
            </p>

            <h1>
              Building practical
              <br />
              solutions with <em>technology.</em>
            </h1>

            <h2>Hi, I’m Jade Soloriano.</h2>

            <p className="intro">
              Software Engineering graduate with a background in information
              technology, systems management and manufacturing operations. I
              enjoy building user-friendly applications and solving real-world
              problems.
            </p>

            <div className="actions">
              <a className="primary" href="#projects">
                Explore my projects ↓
              </a>

              <a
                className="secondary"
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="portrait">
            <img src={portrait} alt="Jade Soloriano" />

            <div className="portraitlabel">
              <span>SOFTWARE ENGINEERING</span>
              <strong>Technology meets operations.</strong>
            </div>
          </div>
        </section>

        <section id="projects">
          <p className="eyebrow">01 / SELECTED WORK</p>

          <h2 className="heading">Software projects</h2>

          <p className="muted">
            A selection of my personal and academic development work.
            Explore the live demos below.
          </p>

          <div className="projectgrid">
            {projects.map((p) => (
              <article className="project" key={p.name}>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${p.name} live demo`}
                >
                  <img
                    src={p.image}
                    alt={`${p.name} application screenshot`}
                    loading="lazy"
                  />
                </a>

                <div className="projectbody">
                  <p className="eyebrow">{p.type}</p>

                  <h3>{p.name}</h3>

                  <p>{p.description}</p>

                  <div className="tags">
                    {p.skills.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>

                  <div className="projectlinks">
                    <a
                      className="primary"
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>

                    <a
                      className="repo"
                      href={`https://github.com/TryToMakeItSimple/${p.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Original Source Code ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="note">
            All projects have interactive live demos. Track Me may take a
            minute or longer to load after inactivity due to free hosting.
            Source code links refer to the original project repositories.
          </p>

          <article className="portfolioitem">
            <div>
              <p className="eyebrow">THIS WEBSITE</p>

              <h3>Personal portfolio</h3>

              <p>
                A React and Vite website showcasing my projects, technical
                skills and professional background.
              </p>
            </div>

            <div className="tags">
              <span>React</span>
              <span>Vite</span>
              <span>CSS</span>
            </div>
          </article>
        </section>

        <section id="skills">
          <p className="eyebrow">02 / TOOLKIT</p>

          <h2 className="heading">Technical skills</h2>

          <div className="skillgrid">
            {groups.map(([name, skills]) => (
              <article className="panel" key={name}>
                <h3>{name}</h3>

                <div className="tags">
                  {skills.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about">
          <p className="eyebrow">03 / BACKGROUND</p>

          <h2 className="heading">About me</h2>

          <p className="intro">
            I combine software engineering education with over eight years of
            manufacturing and maintenance experience at DECIEM. My work with
            data, inventory and maintenance systems has strengthened my
            analytical thinking and practical problem-solving skills.
          </p>

          <div className="aboutgrid">
            <div>
              <h3>Professional experience · DECIEM</h3>

              {jobs.map(([title, date, desc]) => (
                <article className="timeline" key={title}>
                  <small>{date}</small>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </article>
              ))}
            </div>

            <div>
              <h3>Education</h3>

              <article className="timeline">
                <small>2023 – 2024</small>
                <h4>Diploma, Software Engineering</h4>
                <p>Canadian Business College</p>
              </article>

              <article className="timeline">
                <small>2008 – 2012</small>
                <h4>Bachelor’s Degree, Information Technology</h4>
                <p>Iloilo Doctors’ College</p>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <p className="eyebrow">04 / GET IN TOUCH</p>

          <h2 className="heading">Let’s connect.</h2>

          <p>
            Interested in software development, technology or data-driven
            solutions? Connect with me on LinkedIn.
          </p>

          <a
            className="primary"
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn ↗
          </a>
        </section>
      </main>

      <footer className="wrap">
        © {new Date().getFullYear()} Jade Soloriano{" "}
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
