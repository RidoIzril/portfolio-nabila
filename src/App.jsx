import "./App.css";
import { useEffect, useState, useRef } from "react";
import bgImage from "./assets/Bg.png";
import nabilaImage from "./assets/nabila1.jpeg";
import qrCv from "./assets/qrcv.png";
import upnLogo from "./assets/logoupn.png";
import organizationImage from "./assets/organisasi.png";
import sentimentImage from "./assets/sentiment.png";
import excelLogo from "./assets/excel.png";
import orangeLogo from "./assets/collab.png";
import pythonLogo from "./assets/python.png";
import branchParetoChart from "./assets/branch-pareto-chart.png";
import branchGrowthChart from "./assets/branch-growth-chart.png";
import regionalProductMix from "./assets/regional-product-mix.png";
import iknDashboardInterface from "./assets/ikn-dashboard-interface.png";
import iknDashboardCharts from "./assets/ikn-dashboard-charts.png";
import iknDashboardWordcloud from "./assets/ikn-dashboard-wordcloud.png";
import iknScreenDashboard from "./assets/ikn-screen-dashboard.png";
import reconciliationFindingsCharts from "./assets/reconciliation-key-findings-charts.png";
import certificatePlaceholder1 from "./assets/Sertif2.png";
import certificatePlaceholder2 from "./assets/Sertif3.png";
import certificatePlaceholder3 from "./assets/Sertif4.png";
import certificatePlaceholder4 from "./assets/Sertif5.png";
import certificatePlaceholder5 from "./assets/Sertif6.png";
import certificatePlaceholder6 from "./assets/Sertif1.png";


function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
  const sections = document.querySelectorAll(".resume-section");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("resume-animated");
        }
      });
    },
    { threshold: 0.12 }
  );
  sections.forEach((section) => observer.observe(section));

  // Section-specific motion: each part has its own natural entrance.
  const motionGroups = [
    [".about-heading, .about-text, .role-bar", "motion-copy"],
    [".about-photo", "motion-photo"],
    [".contact-title", "motion-title"],
    [".contact-card", "motion-card"],
    [".resume-block", "motion-panel"],
    [".cv-area, .right-info-block", "motion-panel"],
    [".education-card, .experience-card", "motion-row"],
    [".organization-photo", "motion-photo"],
    [".organization-content", "motion-panel"],
    [".organization-item", "motion-timeline"],
    [".softskill-area", "motion-panel"],
    [".softskill, .skill", "motion-chip"],
    [".project-image-wrapper", "motion-project-image"],
    [".project-title, .project-description", "motion-copy"],
    [".project-item, .project-tech, .project-buttons", "motion-project-row"],
    [".analytics-heading, .analytics-intro", "motion-copy"],
    [".analytics-kpi", "motion-card"],
    [".analytics-insight", "motion-panel"],
    [".analytics-visual", "motion-project-image"],
    [".regional-heading, .regional-intro", "motion-copy"],
    [".regional-chart-card, .regional-case-card, .regional-recommendations", "motion-panel"],
    [".regional-branch-card", "motion-card"],
    [".ikn-project-copy", "motion-copy"],
    [".ikn-tech-row, .ikn-project-links", "motion-project-row"],
    [".ikn-gallery-heading", "motion-copy"],
    [".recon-heading, .recon-intro", "motion-copy"],
    [".recon-stat", "motion-card"],
    [".recon-problem, .recon-approach-card, .recon-note", "motion-panel"],
    [".recon-formula", "motion-project-row"],
    [".findings-heading, .findings-intro", "motion-copy"],
    [".findings-chart-panel, .findings-key-card", "motion-panel"],
    [".finding-item", "motion-row"],
    [".certificate-heading", "motion-copy"],
    [".certificate-card", "motion-card"],
  ];

  const motionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("motion-in");
          motionObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -45px 0px" }
  );

  motionGroups.forEach(([selector, motionClass]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.classList.add("motion-item", motionClass);
      element.style.setProperty("--motion-delay", `${Math.min(index, 6) * 85}ms`);
      motionObserver.observe(element);
    });
  });

  // Keep the navigation indicator in sync with the section being viewed.
  const navLinks = document.querySelectorAll(".topbar-link, .project-dropdown-link");
  const projectsTrigger = document.querySelector(".projects-dropdown-trigger");
  const projectSectionIds = new Set([
    "projects",
    "branch-analytics",
    "regional-mix",
    "ikn-analysis",
    "excel-reconciliation",
    "reconciliation-findings",
  ]);
  const pageSections = document.querySelectorAll("#home, #about, #resume, #projects, #branch-analytics, #regional-mix, #ikn-analysis, #excel-reconciliation, #reconciliation-findings, #certificates");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
          if (projectsTrigger) {
            projectsTrigger.classList.toggle("active", projectSectionIds.has(entry.target.id));
          }
        }
      });
    },
    { rootMargin: "-30% 0px -55% 0px" }
  );
  pageSections.forEach((section) => sectionObserver.observe(section));

  // Start the laptop opening sequence only when the IKN section enters view.
  const iknSection = document.querySelector("#ikn-analysis");
  const iknLaptopObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("ikn-is-in-view");
        iknLaptopObserver.unobserve(entry.target);
      }
    },
    { threshold: 0.22 }
  );
  if (iknSection) iknLaptopObserver.observe(iknSection);

  return () => {
    observer.disconnect();
    motionObserver.disconnect();
    sectionObserver.disconnect();
    iknLaptopObserver.disconnect();
  };
}, []);
const [openSections, setOpenSections] = useState({
  education: true,
  experience: true,
  interest: true,
  skillset: true,
  organization: true,
  softskill: true,
});

const toggleSection = (section) => {
  setOpenSections((prev) => ({
    ...prev,
    [section]: !prev[section],
  }));
};

const handleContactPointerMove = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  event.currentTarget.style.setProperty("--pointer-x", `${x * 100}%`);
  event.currentTarget.style.setProperty("--pointer-y", `${y * 100}%`);
  event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 8}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 10}deg`);
};

const handleContactPointerLeave = (event) => {
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
};

const handleAboutPhotoPointerMove = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  event.currentTarget.style.setProperty("--photo-x", `${(x - 0.5) * 14}px`);
  event.currentTarget.style.setProperty("--photo-y", `${(y - 0.5) * 14}px`);
  event.currentTarget.style.setProperty("--photo-glow-x", `${x * 100}%`);
  event.currentTarget.style.setProperty("--photo-glow-y", `${y * 100}%`);
};

const handleAboutPhotoPointerLeave = (event) => {
  event.currentTarget.style.setProperty("--photo-x", "0px");
  event.currentTarget.style.setProperty("--photo-y", "0px");
};

useEffect(() => {
  const aboutCard = document.querySelector(".about-card");
  if (!aboutCard || !("IntersectionObserver" in window)) {
    aboutCard?.classList.add("about-is-visible");
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("about-is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  observer.observe(aboutCard);
  return () => observer.disconnect();
}, []);

const [activeCertificate, setActiveCertificate] = useState(null);
const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
const projectsMenuRef = useRef(null);
const certificateItems = [
  { id: 1, title: "Studi Independen MIKTI · MSIB 7", category: "Professional Program", image: certificatePlaceholder1 },
  { id: 2, title: "Best Presenter", category: "Award", image: certificatePlaceholder2 },
  { id: 3, title: "English Proficiency Test", category: "Language Certificate", image: certificatePlaceholder3 },
  { id: 4, title: "Himpunan Mahasiswa", category: "Organization", image: certificatePlaceholder4 },
  { id: 5, title: "Aliansi Pelajar Surabaya", category: "Organization", image: certificatePlaceholder5 },
  { id: 6, title: "Young Entrepreneur Festival 2022", category: "Achievement", image: certificatePlaceholder6 },
];

useEffect(() => {
  if (!activeCertificate) return;
  const handleKeyDown = (event) => {
    if (event.key === "Escape") setActiveCertificate(null);
  };
  document.addEventListener("keydown", handleKeyDown);
  document.body.style.overflow = "hidden";
  return () => {
    document.removeEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "";
  };
}, [activeCertificate]);

useEffect(() => {
  const handleOutsideClick = (event) => {
    if (projectsMenuRef.current && !projectsMenuRef.current.contains(event.target)) {
      setProjectsMenuOpen(false);
    }
  };
  const handleMenuEscape = (event) => {
    if (event.key === "Escape") setProjectsMenuOpen(false);
  };
  document.addEventListener("pointerdown", handleOutsideClick);
  document.addEventListener("keydown", handleMenuEscape);
  return () => {
    document.removeEventListener("pointerdown", handleOutsideClick);
    document.removeEventListener("keydown", handleMenuEscape);
  };
}, []);

  return (
    <main className={`portfolio ${isDarkMode ? "theme-dark" : ""}`}>

      <header className="site-topbar">
        <a className="topbar-brand" href="#home" aria-label="Nabila portfolio home">
          <span className="brand-mark">N</span>
          <span>NABILA <i>AHLISYA FATIR</i></span>
        </a>
        <nav className="topbar-nav" aria-label="Main navigation">
          <a href="#home" className="topbar-link active">Home</a>
          <a href="#about" className="topbar-link">About</a>
          <a href="#resume" className="topbar-link">Experience</a>

          <div className={`projects-dropdown ${projectsMenuOpen ? "is-open" : ""}`} ref={projectsMenuRef}>
            <button
              type="button"
              className="topbar-link projects-dropdown-trigger"
              aria-haspopup="true"
              aria-expanded={projectsMenuOpen}
              onClick={() => setProjectsMenuOpen((open) => !open)}
            >
              Projects
              <svg className="projects-chevron" viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3.5 6 4.5 4 4.5-4" />
              </svg>
            </button>
            <div className="projects-dropdown-menu" aria-label="Project pages">
              <a href="#projects" className="project-dropdown-link" onClick={() => setProjectsMenuOpen(false)}>
                <span className="dropdown-item-index">01</span>
                <span><strong>Sentiment Analysis</strong><small>East Java Regional Election 2024</small></span>
              </a>
              <a href="#branch-analytics" className="project-dropdown-link" onClick={() => setProjectsMenuOpen(false)}>
                <span className="dropdown-item-index">02</span>
                <span><strong>Branch Performance Analytics</strong><small>AMDK Distribution</small></span>
              </a>
              <a href="#regional-mix" className="project-dropdown-link" onClick={() => setProjectsMenuOpen(false)}>
                <span className="dropdown-item-index">03</span>
                <span><strong>Regional Product Mix</strong><small>Product patterns by region</small></span>
              </a>
              <a href="#ikn-analysis" className="project-dropdown-link" onClick={() => setProjectsMenuOpen(false)}>
                <span className="dropdown-item-index">04</span>
                <span><strong>X/Twitter Public Opinion</strong><small>IKN stance &amp; topic analysis</small></span>
              </a>
              <a href="#excel-reconciliation" className="project-dropdown-link" onClick={() => setProjectsMenuOpen(false)}>
                <span className="dropdown-item-index">05</span>
                <span><strong>Excel Reconciliation</strong><small>Validation across 11 branches</small></span>
              </a>
              <a href="#reconciliation-findings" className="project-dropdown-link" onClick={() => setProjectsMenuOpen(false)}>
                <span className="dropdown-item-index">06</span>
                <span><strong>Key Findings</strong><small>Results &amp; business impact</small></span>
              </a>
            </div>
          </div>

          <a href="#certificates" className="topbar-link">Certificates</a>
        </nav>
        <a className="topbar-contact" href="#contact">Let’s Talk <span>↗</span></a>
      </header>

      {/* =====================================================
          HERO
      ===================================================== */}
      <section id="home" className="hero assist-hero">
        <div className="assist-ambient assist-ambient-one" aria-hidden="true"></div>
        <div className="assist-ambient assist-ambient-two" aria-hidden="true"></div>
        <div className="assist-grid" aria-hidden="true"></div>
        <div className="assist-orbit assist-orbit-one" aria-hidden="true"></div>
        <div className="assist-orbit assist-orbit-two" aria-hidden="true"></div>

        <div className="assist-hero-inner">
          <div className="assist-copy">
            <div className="assist-eyebrow">
              <span className="assist-status-dot"></span>
              INFORMATION SYSTEMS · DATA &amp; BUSINESS ANALYTICS
            </div>

            <h1 className="assist-heading">
              Turning data<br />
              into <span>insights.</span>
            </h1>

            <p className="assist-description">
              Hi, I’m <strong>Nabila Ahlisya Fatir</strong> — an Information Systems
              graduate passionate about data analytics, business intelligence,
              and building meaningful digital solutions.
            </p>

            <div className="assist-actions">
              <a className="assist-primary-button" href="#projects">
                Explore my work
                <span className="assist-button-icon" aria-hidden="true">↗</span>
              </a>
              <a className="assist-secondary-button" href="#about">
                <span className="assist-play-icon" aria-hidden="true">▶</span>
                Get to know me
              </a>
            </div>

            <div className="assist-proof">
              <span className="assist-proof-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 14.3 9l5.8 2.3-5.8 2.3-2.3 5.8-2.3-5.8L3.9 11.3 9.7 9 12 3.2Z" fill="currentColor"/></svg></span>
              <span>Curious mind. Analytical thinking. Practical solutions.</span>
            </div>
          </div>

          <div className="assist-visual">
            <div className="assist-video-aura" aria-hidden="true"></div>
            <div className="assist-video-orbit" aria-hidden="true">
              <span className="assist-orbit-node"></span>
            </div>
            <button
              type="button"
              className={`assist-robot-frame ${isDarkMode ? "robot-dark-active" : ""}`}
              onClick={() => setIsDarkMode((current) => !current)}
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDarkMode}
              title={isDarkMode ? "Click to return to light mode" : "Click to activate dark mode"}
            >
              <span className="robot-click-ripple" aria-hidden="true"></span>
              <video
                className="assist-robot-video"
                src="https://strvid.nyc3.cdn.digitaloceanspaces.com/motionsite/hero_robo_video.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                aria-label="Animated robot assistant — click to change theme"
              />
              <span className="assist-video-caption">
                <span className="assist-caption-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="M9 7V5a3 3 0 0 1 6 0v2M8.5 12h.01M15.5 12h.01M9 16h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg></span>
                <span>
                  <strong>{isDarkMode ? "Dark mode activated" : "Meet my little assistant"}</strong>
                  <small>{isDarkMode ? "Click robot to return to light mode" : "Tap the robot to switch to dark mode"}</small>
                </span>
                <span className={`assist-caption-live ${isDarkMode ? "theme-live-dark" : ""}`}></span>
              </span>
              <span className="robot-theme-hint" aria-hidden="true">
                <span className="robot-theme-hint-icon">{isDarkMode ? "☀" : "☾"}</span>
                {isDarkMode ? "LIGHT MODE" : "DARK MODE"}
              </span>
            </button>

            <div className="assist-float-card assist-float-email">
              <span className="assist-float-icon blue"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 17.5 1.2-4.3L15.8 2.6a2.1 2.1 0 0 1 3 3L8.2 16.2 4 17.5Z M13.8 4.7l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <span><strong>Data analysis</strong><small>Find the story in data</small></span>
            </div>

            <div className="assist-float-card assist-float-summary">
              <span className="assist-float-icon green"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h8l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z M14 3.5v5h4M8 13h8M8 16.5h8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <span><strong>Business insights</strong><small>Turn findings into action</small></span>
            </div>

            <div className="assist-float-card assist-float-todo">
              <span className="assist-float-icon purple"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              <span><strong>Dashboard reports</strong><small>Clear, useful, actionable</small></span>
            </div>
          </div>
        </div>

        <div className="assist-bottomline">
          <span>INFORMATION SYSTEMS GRADUATE</span>
          <a href="#about">SCROLL TO EXPLORE <span>↓</span></a>
          <span>BASED IN INDONESIA</span>
        </div>
      </section>


      {/* =====================================================
          ABOUT + CONTACT
      ===================================================== */}
      <section className="about-section" id="about">

        {/* ================= ABOUT CARD ================= */}
        <div className="about-card">

          {/* ABOUT TEXT */}
          <div className="about-content">
            <div className="about-eyebrow">
              <span className="about-eyebrow-line"></span>
              A LITTLE INTRODUCTION
            </div>

            <div className="about-heading">
              Hi<span>,</span>
            </div>

            <div className="about-text">

              <p>
                <strong>I’m Nabila!</strong> An Information Systems graduate
                with an interest in Data Analytics, Business Analytics, and
                Risk Analytics. Currently working as a{" "}
                <strong>Branch Controller</strong>, with experience in
                operational data analysis, reporting, data validation, and
                reconciliation.
              </p>

              <p>
                This portfolio showcases my projects in data analysis,
                machine learning, NLP, and data visualization using Python,
                SQL, Excel, and other analytical tools.
              </p>

            </div>

            {/* ROLE BAR */}
            <div className="role-bar">
              <div className="role-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>
                BRANCH CONTROLLER | DATA &amp; BUSINESS ANALYTICS
              </span>
            </div>

          </div>


          {/* PHOTO */}
          <div
            className="about-photo"
            onPointerMove={handleAboutPhotoPointerMove}
            onPointerLeave={handleAboutPhotoPointerLeave}
          >
            <div className="about-photo-orbit about-photo-orbit-one"></div>
            <div className="about-photo-orbit about-photo-orbit-two"></div>
            <img
              src={nabilaImage}
              alt="Nabila Ahlisya Fatir"
            />
            <div className="about-photo-shine"></div>
            <div className="about-photo-tag">
              <span className="about-photo-tag-dot"></span>
              <span>DATA · BUSINESS · ANALYTICS</span>
            </div>
            <span className="about-photo-index">01 <i>/</i> ABOUT</span>
          </div>

        </div>


        {/* ================= CONTACT ================= */}
        <div className="contact-section" id="contact">
          <svg className="contact-orbit-art" viewBox="0 0 1200 520" aria-hidden="true">
            <path className="contact-orbit-path" d="M-80 430 C130 90 280 90 440 300 S760 610 930 280 S1110 60 1280 210" />
            <path className="contact-orbit-path orbit-path-secondary" d="M-100 500 C120 170 290 150 470 350 S770 630 950 330 S1130 130 1290 270" />
            <circle className="contact-orbit-dot" cx="440" cy="300" r="7" />
            <circle className="contact-orbit-dot dot-two" cx="930" cy="280" r="7" />
          </svg>

          {/* TITLE */}
          <div className="contact-title">
            <span>LET’S WORK</span>
            <span>TOGETHER</span>
            <small>Have a project in mind? Let’s make something meaningful.</small>
          </div>


          {/* CONTACT CARDS */}
          <div className="contact-grid">

            {/* EMAIL */}
            <a
              href="mailto:nabilaahlisya@gmail.com"
              className="contact-card email"
              onPointerMove={handleContactPointerMove}
              onPointerLeave={handleContactPointerLeave}
            >
              <div className="card-top">

                <svg
                  className="line-icon"
                  viewBox="0 0 64 48"
                  fill="none"
                >
                  <rect
                    x="4"
                    y="5"
                    width="56"
                    height="38"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="3"
                  />

                  <path
                    d="M5 8L32 28L59 8"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                </svg>

                <span className="arrow">↗</span>

              </div>

              <div className="card-line"></div>

              <small>
                nabilaahlisya@gmail.com
              </small>
            </a>


            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/nabilaahlisyafatir"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card linkedin"
              onPointerMove={handleContactPointerMove}
              onPointerLeave={handleContactPointerLeave}
            >
              <div className="card-top">

                <div className="linkedin-icon">
                  in
                </div>

                <span className="arrow">↗</span>

              </div>

              <div className="card-line"></div>

              <small>
                linkedin.com/in/nabilaahlisyafatir
              </small>

            </a>


            {/* WHATSAPP */}
            <a
              href="https://wa.me/6285732634585"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card whatsapp"
              onPointerMove={handleContactPointerMove}
              onPointerLeave={handleContactPointerLeave}
            >
              <div className="card-top">

                <svg
                  className="line-icon whatsapp-icon"
                  viewBox="0 0 64 64"
                  fill="none"
                >
                  <circle
                    cx="30"
                    cy="28"
                    r="20"
                    stroke="currentColor"
                    strokeWidth="3"
                  />

                  <path
                    d="M15 44L10 55L22 49"
                    stroke="currentColor"
                    strokeWidth="3"
                  />

                  <path
                    d="M23 24C25 29 30 34 35 36"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                </svg>

                <span className="arrow">↗</span>

              </div>

              <div className="card-line"></div>

              <small>
                wa.me/6285732634585
              </small>

            </a>


            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/nabilaahlisya/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card instagram"
              onPointerMove={handleContactPointerMove}
              onPointerLeave={handleContactPointerLeave}
            >
              <div className="card-top">

                <svg
                  className="line-icon instagram-icon"
                  viewBox="0 0 64 64"
                  fill="none"
                >
                  <rect
                    x="7"
                    y="7"
                    width="50"
                    height="50"
                    rx="14"
                    stroke="currentColor"
                    strokeWidth="3"
                  />

                  <circle
                    cx="32"
                    cy="32"
                    r="12"
                    stroke="currentColor"
                    strokeWidth="3"
                  />

                  <circle
                    cx="46"
                    cy="18"
                    r="3"
                    fill="currentColor"
                  />

                </svg>

                <span className="arrow">↗</span>

              </div>

              <div className="card-line"></div>

              <small>
                instagram.com/nabilaahlisya
              </small>

            </a>

          </div>

          <div className="contact-bottomline">
            <span><i className="contact-live-dot"></i> AVAILABLE FOR COLLABORATION</span>
            <span>HOVER TO INTERACT <b>↗</b></span>
          </div>
        </div>

      </section>

      {/* =====================================================
    RESUME SECTION
    EDUCATION + EXPERIENCE + ORGANIZATION + SOFTSKILL
      ===================================================== */}

<section
  id="resume"
  className="resume-section"
  style={{ backgroundImage: `url(${bgImage})` }}
>

  {/* ===================================================
      ROW 1
      EDUCATION + EXPERIENCE + QR + INTEREST + SKILLSET
  =================================================== */}

  <div className="resume-container">

    {/* ================= LEFT ================= */}
    <div className="resume-left">

      {/* EDUCATION */}
      <div className="resume-block education-block">

      <div className="section-heading-row">
        <h2>Education</h2>

        <button
          type="button"
          className={`heading-arrow ${openSections.education ? "is-open" : ""}`}
          onClick={() => toggleSection("education")}
          aria-expanded={openSections.education}
        >
          <svg viewBox="0 0 24 24">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <div className={`collapsible-content ${openSections.education ? "show" : ""}`}>
        <div className="education-cards">

                <div className="education-card">

                  <div className="education-year">
                    2019 – 2022
                  </div>

                  <div className="education-info">
                    <small>SMA IPIEMS Surabaya</small>
                    <strong>SCIENCE</strong>
                  </div>

                  <div className="education-icon">
                    ✦
                  </div>

                </div>


                <div className="education-card education-active">

                  <div className="education-year">
                    2022 – 2026
                  </div>

                  <div className="education-info">
                    <small>UPN “Veteran” Jawa Timur</small>
                    <strong>GPA 3.88/4.00</strong>
                    <strong>Information Systems</strong>
                  </div>

                  <div className="education-icon">
                    <img
                      src={upnLogo}
                      alt="Logo UPN"
                    />
                  </div>

                </div>

        </div>
      </div>  

      </div>


      {/* EXPERIENCE */}
      <div className="resume-block experience-block">

        <div className="section-heading-row">
          <h2>Experience</h2>

          <button
            type="button"
            className={`heading-arrow down ${openSections.experience ? "is-open" : ""}`}
            onClick={() => toggleSection("experience")}
            aria-label="Toggle Experience"
            aria-expanded={openSections.experience}
          >
            <svg viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>

      <div className={`collapsible-content ${openSections.experience ? "show" : ""}`}>
          {/* EXPERIENCE 1 */}
          <div className="experience-card">

            <div className="experience-top">

              <span className="experience-date">
                2026 – Present
              </span>

              <span className="company-name">
                ▣ PT SENTRAL ASRI PRIMASENTOSA (TANOBEL)
              </span>

              <span className="experience-icon">
                ✺
              </span>

            </div>

            <span className="employment-type">
              Full Time
            </span>

            <h3>
              Branch Controller & Analyst
            </h3>

            <div className="experience-line">
              <span></span>
              <span></span>
            </div>

            <div className="experience-period">
              <small>Apr 2026</small>
              <small>Present</small>
            </div>

          </div>


          {/* EXPERIENCE 2 */}
          <div className="experience-card">

            <div className="experience-top">

              <span className="experience-date">
                2024 – 2026
              </span>

              <span className="company-name">
                ▣ DEYN SCARF
              </span>

              <span className="experience-icon">
                ✺
              </span>

            </div>

            <span className="employment-type">
              Part Time
            </span>

            <h3>
              Digital Marketing (Host Live & Content Creator)
            </h3>

            <div className="experience-line">
              <span></span>
              <span></span>
            </div>

            <div className="experience-period">
              <small>Nov 2024</small>
              <small>Mar 2026</small>
            </div>

          </div>


          {/* EXPERIENCE 3 */}
          <div className="experience-card">

            <div className="experience-top">

              <span className="experience-date">
                2024
              </span>

              <span className="company-name">
                ▣ MIKTI (Masyarakat Industri Kreatif Teknologi Informasi dan Komunikasi Indonesia)
              </span>

              <span className="experience-icon">
                ✺
              </span>

            </div>

            <span className="employment-type">
              Independent Study Program – MSIB
            </span>

            <h3>
              Data Analyst
            </h3>

            <div className="experience-line">
              <span></span>
              <span></span>
            </div>

            <div className="experience-period">
              <small>Sept 2024</small>
              <small>Dec 2024</small>
            </div>

          </div>

        </div>

      </div>

    </div>


    {/* ================= RIGHT ================= */}

    <div className="resume-right">

      {/* QR */}
      <div className="cv-area">

        <a
          href="https://drive.google.com/file/d/1CfDWol5sDSudyCOtMVtlLUSHOxrmEhYP/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          className="qr-box"
        >
          <img
            src={qrCv}
            alt="Curriculum Vitae"
          />
        </a>

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="cv-button"
        >
          <strong>Click or scan this</strong>
          <span>to see my curriculum vitae</span>
        </a>

      </div>


      {/* INTEREST */}
      <div className="right-info-block">

        <div className="right-heading">

          <h2>
            Interest &amp; Expertise
          </h2>

          <button
            type="button"
            className={`heading-arrow down ${openSections.interest ? "is-open" : ""}`}
            onClick={() => toggleSection("interest")}
            aria-label="Toggle Interest and Expertise"
            aria-expanded={openSections.interest}
          >
            <svg viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

        </div>

<div className={`collapsible-content ${openSections.interest ? "show" : ""}`}>
        <ul className="interest-list">
          <li>Data Analytics</li>
          <li>Business Performance Analysis</li>
          <li>Data Storytelling</li>
        </ul>
</div>
      </div>


      {/* SKILLSET */}
      <div className="right-info-block skillset-block">

        <div className="right-heading">

          <h2>Skillset</h2>

          <span className="heading-arrow down">
            <svg viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>

        </div>

        <div className="skills-list">

          <span className="skill filled">Python</span>
          <span className="skill">Tableau</span>
          <span className="skill filled">Data Visualization</span>

          <span className="skill">SQL</span>
          <span className="skill filled">Spreadsheet</span>
          <span className="skill">Microsoft Excel</span>

          <span className="skill filled">Machine Learning</span>
          <span className="skill filled">NLP</span>
          <span className="skill">EDA</span>

          <span className="skill">Data Storytelling</span>
          <span className="skill">Audience Engagement</span>

          <span className="skill filled">Canva</span>
          <span className="skill filled">Capcut</span>
          <span className="skill">Video Editing</span>

        </div>

      </div>

    </div>

  </div>


  {/* ===================================================
      ROW 2
      ORGANIZATION + SOFTSKILL
  =================================================== */}

  <div className="organization-container">

    {/* ================= ORGANIZATION ================= */}

    <div className="organization-left">

      <div className="organization-photo">

        <img
          src={organizationImage}
          alt="Organization"
        />

      </div>


      <div className="organization-content">

        <div className="organization-title-row">

          <h2>Organization</h2>

          <span className="organization-arrow">

            <svg viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6" />
            </svg>

          </span>

        </div>


        <div className="organization-timeline">

          <div className="organization-item">

            <span className="timeline-dot"></span>

            <div className="organization-info">

              <strong>
                HIMPUNAN MAHASISWA SISTEM INFORMASI
              </strong>

              <strong>
                UPN “VETERAN” JAWA TIMUR
              </strong>

              <small>2024 – 2025</small>

              <b>Ketua</b>

            </div>

          </div>


          <div className="organization-item">

            <span className="timeline-dot"></span>

            <div className="organization-info">

              <strong>
                HIMPUNAN MAHASISWA SISTEM INFORMASI
              </strong>

              <strong>
                UPN “VETERAN” JAWA TIMUR
              </strong>

              <small>2023 – 2024</small>

              <b>Staff Kaderisasi</b>

            </div>

          </div>


          <div className="organization-item">

            <span className="timeline-dot"></span>

            <div className="organization-info">

              <strong>
                OSIS SMA IPIEMS
              </strong>

              <small>2023 – 2024</small>

              <b>Ketua</b>

            </div>

          </div>


          <div className="organization-item">

            <span className="timeline-dot"></span>

            <div className="organization-info">

              <strong>
                ALIANSI PELAJAR SURABAYA
              </strong>

              <small>2023 – 2024</small>

              <b>Kepala Divisi Sosial</b>

            </div>

          </div>

        </div>

      </div>

    </div>


    {/* ================= SOFTSKILL ================= */}

    <div className="softskill-area">

      <div className="softskill-title-row">

        <h2>Softskill</h2>

        <span className="softskill-arrow">

          <svg viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" />
          </svg>

        </span>

      </div>


      <div className="softskill-list">

        <span className="softskill filled">
          Analytics
        </span>

        <span className="softskill">
          Communication
        </span>

        <span className="softskill filled">
          Teamwork
        </span>

        <span className="softskill">
          Adaptability
        </span>

        <span className="softskill filled">
          Problem-Solving
        </span>

        <span className="softskill filled">
          Time Management
        </span>

        <span className="softskill filled">
          Critical Thinking
        </span>

        <span className="softskill">
          Attention to Detail
        </span>

        <span className="softskill">
          Leadership
        </span>

      </div>

    </div>

  </div>

</section>

{/* =====================================================
    PROJECT - SENTIMENT ANALYSIS
===================================================== */}

<section
  id="projects"
  className="project-section reveal-section"
  style={{ backgroundImage: `url(${bgImage})` }}
>

  <div className="project-container">

    {/* ================= PROJECT IMAGE ================= */}

    <div className="project-image-wrapper project-reveal project-image-reveal">

      <img
        src={sentimentImage}
        alt="Sentiment Analysis of East Java 2024 Regional Election News"
        className="project-image"
      />

    </div>


    {/* ================= PROJECT CONTENT ================= */}

    <div className="project-content">

      {/* TITLE */}

      <h2 className="project-title project-reveal project-title-reveal">
        Sentiment Analysis of East Java 2024
        <br />
        Regional Election News
      </h2>


      {/* DESCRIPTION */}

      <p className="project-description">
        NLP-based sentiment analysis of
        <strong> 2,058 news articles </strong>
        scraped from online news portals covering the 2024 East Java Regional Election.
      </p>


      {/* ================= PROBLEM ================= */}

      <div className="project-item project-reveal project-delay-2">

        <h3 className="project-label">
          Problem
        </h3>

        <p>
          The large volume of election-related news makes it difficult
          to <strong>manually identify</strong> overall sentiment and
          <strong> observe</strong> how media coverage changes throughout
          the election period.
        </p>

      </div>


      {/* ================= ACTION ================= */}

      <div className="project-item project-reveal project-delay-3">

        <h3 className="project-label">
          Action
        </h3>

        <p>
          <strong>Collected and processed</strong> election-related news
          articles using Python, performed text preprocessing and sentiment
          classification, then analyzed sentiment distribution and monthly
          trends through data visualization.
        </p>

      </div>


      {/* ================= RESULT ================= */}

      <div className="project-item project-reveal project-delay-4">

        <h3 className="project-label">
          Result
        </h3>

        <p>
          <strong>Developed visualizations</strong> showing the overall
          sentiment distribution and monthly sentiment trends,
          <strong> providing a clearer view</strong> of sentiment patterns
          in East Java election-related news coverage.
        </p>

      </div>


      {/* ================= TECH STACK ================= */}

      <div className="project-tech project-reveal project-delay-5">

        <span className="tech-title">
          Tech Stack:
        </span>

        <div className="tech-list">

    <img
      src={excelLogo}
      alt="Microsoft Excel"
      className="tech-logo"
    />

    <img
      src={orangeLogo}
      alt="Orange Data Mining"
      className="tech-logo"
    />

    <img
      src={pythonLogo}
      alt="Python"
      className="tech-logo"
    />

  </div>

      </div>


      {/* ================= BUTTONS ================= */}

      <div className="project-buttons">

        <a
          href="https://colab.research.google.com/drive/1faqv1UWajrGk3mYwTgpE0LDkL34nnRYO?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="project-button"
        >
          Open On Colab
          <span>↗</span>
        </a>

        <a
          href="https://github.com/nabilaahlisya/analysis-sentiment-pilkada-jatim-2024/blob/main/README.md"
          target="_blank"
          rel="noopener noreferrer"
          className="project-button"
        >
          Open On GitHub
          <span>↗</span>
        </a>

      </div>

    </div>

  </div>

</section>

{/* =====================================================
    BRANCH PERFORMANCE ANALYTICS — AMDK DISTRIBUTION
    Additional portfolio page based on supplied dashboard.
===================================================== */}
<section id="branch-analytics" className="branch-analytics-section">
  <div className="analytics-shell">
    <div className="analytics-eyebrow">
      <span className="analytics-eyebrow-dot"></span>
      DATA ANALYTICS CASE STUDY <span> / 2026</span>
    </div>

    <div className="analytics-heading-row">
      <div className="analytics-heading">
        <span className="analytics-kicker">BUSINESS PERFORMANCE · DISTRIBUTION</span>
        <h2>Branch Performance<br/><em>Analytics</em></h2>
      </div>
      <div className="analytics-intro">
        <p className="analytics-project-name">AMDK Distribution</p>
        <p>
          Analysis of <strong>9,015 billing transaction rows</strong> across
          11 branches, April–September 2026. <strong>Simulated dataset</strong>
          for portfolio purposes, modeled on real AMDK distribution business
          patterns. Prepared to support stock allocation and branch-priority decisions.
        </p>
      </div>
    </div>

    <div className="analytics-kpi-grid">
      <article className="analytics-kpi">
        <span className="kpi-label">TOTAL REVENUE</span>
        <strong>IDR 7.67 B</strong>
        <small>6 months · 11 branches</small>
      </article>
      <article className="analytics-kpi">
        <span className="kpi-label">REVENUE CONCENTRATION</span>
        <strong>5 of 11 SKUs</strong>
        <small>Account for 80% of revenue</small>
      </article>
      <article className="analytics-kpi kpi-positive">
        <span className="kpi-label">FASTEST GROWTH</span>
        <strong>West Jakarta</strong>
        <small>+6.2% / month</small>
      </article>
      <article className="analytics-kpi kpi-negative">
        <span className="kpi-label">LOWEST REVENUE</span>
        <strong>Dumai Branch</strong>
        <small>−5.4% / month</small>
      </article>
    </div>

    <div className="analytics-insights-grid">
      <article className="analytics-insight">
        <div className="insight-topline">
          <span>01 / PRODUCT MIX</span>
          <span className="insight-tag">PARETO ANALYSIS</span>
        </div>
        <h3>Which products actually move<br/>the revenue needle?</h3>
        <p>
          Of the 11 SKUs distributed, <strong>5 SKUs (45% of the SKU count)
          account for 80%</strong> of total revenue — a clear Pareto pattern.
        </p>
        <div className="analytics-visual">
          <img src={branchParetoChart} alt="Pareto chart showing five of eleven SKUs contribute 80 percent of revenue"/>
        </div>
        <p className="insight-caption">
          <strong>Botol 500ml Eco Lite</strong> and <strong>Galon 19L Handle</strong>
          each contribute roughly a fifth of national revenue.
        </p>
      </article>

      <article className="analytics-insight">
        <div className="insight-topline">
          <span>02 / BRANCH PERFORMANCE</span>
          <span className="insight-tag">GROWTH TREND</span>
        </div>
        <h3>Revenue ranking &amp; growth trend<br/>by branch</h3>
        <p>
          Trend is <strong>calculated from the slope of a monthly regression</strong>
          (not just the first vs. last month) to avoid bias from a single month's fluctuation.
        </p>
        <div className="analytics-visual">
          <img src={branchGrowthChart} alt="Branch revenue ranking and monthly regression growth trend"/>
        </div>
        <p className="insight-caption">
          <strong>Semarang needs the most urgent investigation:</strong> a −13.0%/month
          decline far steeper than any other branch, even though its total revenue is still mid-tier.
        </p>
      </article>
    </div>

    <div className="analytics-footnote">
      <span>PORTFOLIO CASE STUDY</span>
      <span>APRIL — SEPTEMBER 2026</span>
      <span>SIMULATED DATASET</span>
    </div>
  </div>
</section>

{/* =====================================================
    REGIONAL PRODUCT MIX — DUMAI VS KOTABUMI
    Added as a companion case-study page.
===================================================== */}
<section id="regional-mix" className="regional-mix-section">
  <div className="regional-shell">
    <div className="regional-eyebrow">
      <span className="analytics-eyebrow-dot"></span>
      DATA ANALYTICS CASE STUDY <span> / REGIONAL PRODUCT MIX</span>
    </div>

    <div className="regional-header">
      <div className="regional-heading">
        <span className="analytics-kicker">PRODUCT MIX · MARKET SEGMENTATION</span>
        <h2>Product patterns<br/><em>differ by region type.</em></h2>
      </div>
      <div className="regional-intro">
        <p>
          Branches are grouped by market character. <strong>Galon 19L is far more
          dominant in Rural areas (48.5% of revenue)</strong> than in Major Cities
          (20.3%), while <strong>small bottles &amp; cups are larger in Major Cities</strong>
          — reflecting a household-refill culture vs. retail/on-the-go consumption.
        </p>
      </div>
    </div>

    <div className="regional-main-grid">
      <div className="regional-left-column">
        <article className="regional-chart-card">
          <div className="regional-card-topline">
            <span>01 / PRODUCT CONTRIBUTION</span>
            <span className="regional-tag">BY REGION TYPE</span>
          </div>
          <h3>Product patterns differ<br/>by region type</h3>
          <p className="regional-copy">
            The product mix shifts with market character: rural branches lean
            toward large-format refill products, while major cities show a
            stronger contribution from smaller packages and cups.
          </p>
          <div className="regional-chart-frame">
            <img
              src={regionalProductMix}
              alt="Stacked column chart comparing product contribution across Kota Besar, Menengah, and Rural regions"
            />
          </div>
          <div className="regional-chart-caption">
            <span><i className="legend-dot legend-galon"></i>Galon</span>
            <span><i className="legend-dot legend-bottle"></i>Botol kecil</span>
            <span><i className="legend-dot legend-cup"></i>Cup</span>
            <span><i className="legend-dot legend-large"></i>Botol besar</span>
            <span><i className="legend-dot legend-other"></i>Lainnya</span>
          </div>
        </article>

        <article className="regional-recommendations">
          <div className="regional-card-topline">
            <span>03 / ACTION PLAN</span>
            <span className="regional-tag">STRATEGIC PRIORITIES</span>
          </div>
          <h3>Strategic Recommendations</h3>
          <ol>
            <li><strong>Secure the 5 core SKUs:</strong> across all branches they underpin 81% of revenue, a stockout here hits far harder than on long-tail SKUs.</li>
            <li><strong>Align Dumai’s Galon mix with Kotabumi’s:</strong> potential +IDR 70M / 6 months, no new market expansion needed.</li>
            <li><strong>Deep-dive Semarang:</strong> the network’s steepest decline (−13.0%/month); needs root-cause analysis before it erodes further.</li>
            <li><strong>Protect Modern Trade relationships:</strong> fewer orders than GT, but 66–84% of revenue; losing one large MT outlet hits disproportionately.</li>
            <li><strong>Keep investing in General Trade in Rural areas:</strong> GT’s share there (22–25%) far exceeds major cities (~9%).</li>
          </ol>
        </article>
      </div>

      <div className="regional-right-column">
        <article className="regional-case-card">
          <div className="regional-card-topline">
            <span>02 / BRANCH COMPARISON</span>
            <span className="regional-tag">COMPARABLE MARKETS</span>
          </div>
          <h3>Case study: Dumai vs. Kotabumi,<br/>two comparable branches with different outcomes</h3>
          <p className="regional-copy">
            Dumai and Kotabumi have equivalent market potential (both classified
            Rural, similar scale), yet <strong>Dumai’s revenue is 25% lower than
            Kotabumi’s</strong> — IDR 209M vs. IDR 279M over 6 months.
          </p>

          <div className="regional-branch-grid">
            <div className="regional-branch-card">
              <span className="branch-card-index">BRANCH 01</span>
              <h4>Dumai Branch</h4>
              <strong className="branch-revenue">IDR 209M</strong>
              <ul>
                <li>Galon: <b>43.3%</b> of revenue</li>
                <li>Small bottles: <b>35.5%</b></li>
                <li>Cup: <b>12.1%</b></li>
                <li>GT channel: <b>25.4%</b></li>
              </ul>
            </div>
            <div className="regional-branch-card branch-highlight">
              <span className="branch-card-index">BRANCH 02</span>
              <h4>Kotabumi Branch</h4>
              <strong className="branch-revenue">IDR 279M</strong>
              <ul>
                <li>Galon: <b>52.4%</b> of revenue</li>
                <li>Small bottles: <b>29.8%</b></li>
                <li>Cup: <b>10.1%</b></li>
                <li>GT channel: <b>21.6%</b></li>
              </ul>
            </div>
          </div>

          <div className="regional-recommendation-callout">
            <span className="callout-line"></span>
            <div>
              <strong>Quantitative Recommendations</strong>
              <p>
                Galon products contribute 9 percentage points less to Dumai’s
                revenue than in Kotabumi, despite being a key product in Rural
                markets. If Dumai achieved a similar product mix, it could
                generate an estimated <b>IDR 70 million (+34%)</b> in additional
                revenue over six months, or around <b>IDR 11.7 million per month</b>.
                <strong> This highlights an opportunity to review Galon availability
                and other factors influencing Dumai’s product mix, including sales
                strategies and demand patterns.</strong>
              </p>
            </div>
          </div>

          <a
            className="regional-dashboard-link"
            href="https://public.tableau.com/app/profile/nabila.ahlisya/viz/PROJECTPORTO/Dashboard1?publish=yes"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Click Here for Interactive Dashboard</span>
            <b>↗</b>
          </a>

          <div className="regional-tech">
            <span className="regional-tech-label">TECH STACK</span>
            <div className="regional-tech-logos">
              <img src={excelLogo} alt="Microsoft Excel"/>
              <span className="tableau-wordmark"><i>✣</i> tableau</span>
            </div>
          </div>
        </article>
      </div>
    </div>

    <div className="regional-footer">
      <span>BRANCH PERFORMANCE ANALYTICS</span>
      <span>PRODUCT MIX &amp; REGIONAL COMPARISON</span>
      <span>SIMULATED DATASET</span>
    </div>
  </div>
</section>

{/* =====================================================
    X/TWITTER PUBLIC OPINION ANALYSIS ON IKN
===================================================== */}
<section id="ikn-analysis" className="ikn-project-section">
  <div className="ikn-project-shell">
    <div className="ikn-section-eyebrow">
      <span className="analytics-eyebrow-dot"></span>
      DATA ANALYTICS CASE STUDY <span>/ PUBLIC OPINION &amp; NLP</span>
    </div>

    <div className="ikn-project-hero">
      <div className="ikn-laptop-stage">
        <div className="ikn-laptop-glow"></div>
        <div className="ikn-laptop-orbit orbit-one"></div>
        <div className="ikn-laptop-orbit orbit-two"></div>
        <div
          className="ikn-laptop-art"
          role="img"
          aria-label="Silver laptop opening to reveal the IKN public opinion analysis dashboard"
        >
          <svg className="ikn-laptop-svg" viewBox="0 0 640 470" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="ikn-lid-frame" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f9fcff" />
                <stop offset=".48" stopColor="#aebdce" />
                <stop offset="1" stopColor="#71849a" />
              </linearGradient>
              <linearGradient id="ikn-screen-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fafdff" />
                <stop offset="1" stopColor="#e8f2ff" />
              </linearGradient>
              <linearGradient id="ikn-base-metal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f8fbff" />
                <stop offset=".5" stopColor="#cbd6e2" />
                <stop offset="1" stopColor="#8c9caf" />
              </linearGradient>
              <linearGradient id="ikn-blue-chart" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#78b7fa" />
                <stop offset="1" stopColor="#286bb8" />
              </linearGradient>
              <filter id="ikn-laptop-shadow" x="-30%" y="-30%" width="160%" height="180%">
                <feGaussianBlur stdDeviation="13" />
              </filter>
              <clipPath id="ikn-screen-clip">
                <rect x="146" y="45" width="348" height="214" rx="9" />
              </clipPath>
            </defs>

            <ellipse cx="325" cy="414" rx="242" ry="27" fill="#416b9b" opacity=".16" filter="url(#ikn-laptop-shadow)" />
            <ellipse className="ikn-laptop-ground-glow" cx="325" cy="408" rx="225" ry="19" fill="#9dcaff" opacity=".28" />

            {/* Laptop screen lid: opens from the hinge */}
            <g className="ikn-screen-lid">
              <path d="M126 273 L145 38 Q147 25 161 24 L486 24 Q501 25 503 40 L523 273 Z" fill="url(#ikn-lid-frame)" stroke="#71849a" strokeWidth="3" />
              <rect x="146" y="45" width="348" height="214" rx="9" fill="#102c50" />
              <g clipPath="url(#ikn-screen-clip)">
                <image
                  href={iknScreenDashboard}
                  x="146"
                  y="45"
                  width="348"
                  height="214"
                  preserveAspectRatio="xMidYMid slice"
                />
              </g>
                <rect x="216" y="59" width="150" height="8" rx="4" fill="#244e7d" opacity=".9" />
                <rect x="216" y="77" width="78" height="4" rx="2" fill="#9bb2cc" />
                <g>
                  <rect x="216" y="94" width="78" height="42" rx="5" fill="#fff" stroke="#dce8f6" />
                  <rect x="302" y="94" width="78" height="42" rx="5" fill="#fff" stroke="#dce8f6" />
                  <rect x="388" y="94" width="91" height="42" rx="5" fill="#fff" stroke="#dce8f6" />
                  <rect x="224" y="103" width="25" height="4" rx="2" fill="#9bb2cc" />
                  <rect x="224" y="114" width="42" height="10" rx="3" fill="#3478c8" opacity=".9" />
                  <rect x="310" y="103" width="25" height="4" rx="2" fill="#9bb2cc" />
                  <rect x="310" y="114" width="42" height="10" rx="3" fill="#3478c8" opacity=".9" />
                  <rect x="396" y="103" width="32" height="4" rx="2" fill="#9bb2cc" />
                  <rect x="396" y="114" width="48" height="10" rx="3" fill="#3478c8" opacity=".9" />
                </g>
                <rect x="216" y="146" width="164" height="99" rx="5" fill="#fff" stroke="#dce8f6" />
                <rect x="389" y="146" width="90" height="99" rx="5" fill="#fff" stroke="#dce8f6" />
                <path d="M228 222 L249 207 L268 212 L287 187 L307 194 L326 174 L348 182 L366 163" fill="none" stroke="#3478c8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M228 222 L249 207 L268 212 L287 187 L307 194 L326 174 L348 182 L366 163 L366 232 L228 232 Z" fill="#9acbff" opacity=".2" />
                <g fill="url(#ikn-blue-chart)">
                  <rect x="401" y="204" width="9" height="26" rx="2" />
                  <rect x="415" y="190" width="9" height="40" rx="2" />
                  <rect x="429" y="178" width="9" height="52" rx="2" />
                  <rect x="443" y="194" width="9" height="36" rx="2" />
                  <rect x="457" y="168" width="9" height="62" rx="2" />
                </g>
                <g fill="#a8bdd4">
                  <rect x="228" y="154" width="55" height="4" rx="2" />
                  <rect x="401" y="154" width="42" height="4" rx="2" />
                </g>
              <path d="M314 31 Q325 27 336 31" stroke="#dce7f2" strokeWidth="2" fill="none" opacity=".8" />
              <circle cx="320" cy="34" r="2.3" fill="#536b84" />
              <path d="M126 273 L523 273" stroke="#71849a" strokeWidth="5" strokeLinecap="round" />
            </g>

            {/* Keyboard deck stays still while the screen opens */}
            <path d="M126 273 L523 273 L594 354 Q601 363 586 368 L66 368 Q51 363 59 354 Z" fill="url(#ikn-base-metal)" stroke="#7f91a5" strokeWidth="2.5" />
            <path d="M150 281 L500 281 L547 333 L104 333 Z" fill="#34465b" stroke="#8798aa" strokeWidth="2" />
            <g className="ikn-keyboard-keys" fill="#172b42" opacity=".9">
              {Array.from({length: 5}, (_, row) => Array.from({length: 13}, (_, col) => (
                <rect key={`${row}-${col}`} x={160 + col * 26 + row * 3} y={288 + row * 9} width="19" height="5.5" rx="1.8" />
              )))}
            </g>
            <path d="M260 340 L390 340 L402 357 L248 357 Z" fill="#a9b8c8" stroke="#8b9bad" strokeWidth="1.3" />
            <path d="M59 354 Q325 367 594 354" fill="none" stroke="#f8fbff" strokeWidth="2" opacity=".8" />
            <path d="M286 366 L365 366" stroke="#71849a" strokeWidth="2" strokeLinecap="round" opacity=".6" />
          </svg>
        </div>
        <span className="ikn-laptop-caption">INTERACTIVE FLASK DASHBOARD</span>
      </div>

      <div className="ikn-project-copy">
        <span className="ikn-project-kicker">SOCIAL LISTENING · INDONESIA</span>
        <h2>X/Twitter Public Opinion<br/><em>Analysis on IKN</em></h2>
        <p className="ikn-project-subtitle">What Does X/Twitter Really Think About IKN?</p>

        <div className="ikn-project-summary">
          <p>
            <strong>How does the public actually feel about IKN?</strong> This
            project dives into <strong>4,400 tweets</strong> from X/Twitter to map
            out <strong>stance patterns (pro vs. contra)</strong> and the
            <strong> key topics</strong> driving conversation around Indonesia’s
            capital city move.
          </p>
        </div>

        <p className="ikn-project-description">
          The core output is an <strong>interactive Flask-based dashboard</strong>
          {" "}that streamlines stance identification and classification, while
          automatically surfacing the underlying topic aspects behind each
          opinion — turning raw tweets into structured, explorable insights.
        </p>

        <div className="ikn-project-links">
          <a
            href="https://colab.research.google.com/drive/1F3ZknVtuxZ1RPrKg-K1oGK2n5eXJCdrI"
            target="_blank"
            rel="noopener noreferrer"
            className="ikn-project-button"
          >
            Open On Colab <span>↗</span>
          </a>
        </div>

        <div className="ikn-tech-row">
          <span className="ikn-tech-label">TECH STACK</span>
          <div className="ikn-tech-logos">
            <img src={excelLogo} alt="Microsoft Excel"/>
            <img src={orangeLogo} alt="Orange Data Mining"/>
            <img src={pythonLogo} alt="Python"/>
            <span className="flask-tech-mark"><i>◒</i> Flask</span>
          </div>
        </div>
      </div>
    </div>

    <div className="ikn-gallery-heading">
      <div>
        <span className="ikn-project-kicker">PRODUCT PREVIEW</span>
        <h3>From raw tweets to <em>actionable insights.</em></h3>
      </div>
      <span className="ikn-gallery-hint">DASHBOARD SNAPSHOTS <b>←</b></span>
    </div>
  </div>

  <div className="ikn-marquee" aria-label="Scrolling previews of the IKN analysis dashboard">
    <div className="ikn-marquee-track">
      <div className="ikn-marquee-group">
        <figure className="ikn-gallery-card">
          <img src={iknDashboardInterface} alt="Dashboard interface for uploading and classifying tweet data"/>
          <figcaption><span>01</span> Stance classification interface</figcaption>
        </figure>
        <figure className="ikn-gallery-card">
          <img src={iknDashboardCharts} alt="Dashboard charts showing stance and topic distribution"/>
          <figcaption><span>02</span> Stance and topic visualizations</figcaption>
        </figure>
        <figure className="ikn-gallery-card">
          <img src={iknDashboardWordcloud} alt="Word clouds comparing pro and contra public opinion"/>
          <figcaption><span>03</span> Pro vs. contra word clouds</figcaption>
        </figure>
      </div>
      <div className="ikn-marquee-group" aria-hidden="true">
        <figure className="ikn-gallery-card">
          <img src={iknDashboardInterface} alt=""/>
          <figcaption><span>01</span> Stance classification interface</figcaption>
        </figure>
        <figure className="ikn-gallery-card">
          <img src={iknDashboardCharts} alt=""/>
          <figcaption><span>02</span> Stance and topic visualizations</figcaption>
        </figure>
        <figure className="ikn-gallery-card">
          <img src={iknDashboardWordcloud} alt=""/>
          <figcaption><span>03</span> Pro vs. contra word clouds</figcaption>
        </figure>
      </div>
    </div>
  </div>

  <div className="ikn-project-footer">
    <span>PUBLIC OPINION ANALYSIS</span>
    <span>4,400 TWEETS · X / TWITTER</span>
    <span>INTERACTIVE FLASK DASHBOARD</span>
  </div>
</section>

{/* =====================================================
    EXCEL RECONCILIATION & VALIDATION — AMDK DISTRIBUTION
===================================================== */}
<section id="excel-reconciliation" className="recon-section">
  <div className="recon-shell">
    <div className="recon-eyebrow">
      <span className="analytics-eyebrow-dot"></span>
      DATA ANALYTICS CASE STUDY <span>/ EXCEL · VALIDATION · ROOT CAUSE</span>
    </div>

    <header className="recon-heading">
      <span className="analytics-kicker">DISTRIBUTION OPERATIONS · DATA QUALITY</span>
      <h2>Excel Reconciliation<br/><em>&amp; Validation</em></h2>
      <p className="recon-subtitle">AMDK Distribution · Data validation, reconciliation &amp; root cause analysis across 11 branches</p>
      <p className="recon-disclaimer">
        All data in this case study is synthetic, created for portfolio demonstration purposes.
        Discrepancy patterns were designed to resemble realistic distribution-operations scenarios.
      </p>
    </header>

    <div className="recon-stats">
      <article className="recon-stat">
        <span>OPERATIONAL SCOPE</span>
        <strong>11 Branches</strong>
        <small>Cross-branch reconciliation</small>
      </article>
      <article className="recon-stat">
        <span>RECONCILIATION AREAS</span>
        <strong>03 Areas</strong>
        <small>Cash-bank · Stock · Payment</small>
      </article>
      <article className="recon-stat recon-stat-accent">
        <span>CORE TOOL</span>
        <strong>Microsoft Excel</strong>
        <small>Formula-based validation workflow</small>
      </article>
    </div>

    <article className="recon-problem">
      <div className="recon-section-label">
        <span>01</span>
        <h3>Problem Statement</h3>
      </div>
      <p>
        <strong>Cash-bank, stock, and payment reconciliation across 11 branches was performed manually</strong>
        {" "}— cross-checking figures line by line across multiple sources (recorded balances,
        bank mutations, physical stock counts, payments, invoices). This was slow and error-prone,
        and small discrepancies could go undetected for months before compounding into larger issues.
      </p>
    </article>

    <div className="recon-approach-heading">
      <div className="recon-section-label">
        <span>02</span>
        <h3>Approach</h3>
      </div>
      <p>Formula-driven checks to match records, identify unmatched items, and trace discrepancy patterns.</p>
    </div>

    <div className="recon-approach-grid">
      <article className="recon-approach-card">
        <div className="recon-card-top">
          <span className="recon-index">A / 01</span>
          <span className="recon-category">CASH-BANK</span>
        </div>
        <h4>Aggregate credit &amp; debit by branch</h4>
        <p>
          <strong>SUMIFS</strong> to aggregate Credit/Debit per branch from raw mutation data,
          compared against recorded system balances; discrepancies traced by transaction date patterns.
        </p>
        <div className="recon-formula">
          <span>EXCEL FORMULA</span>
          <code>{"=SUMIFS('Mutasi Bank'!$F$2:$F$300,'Mutasi Bank'!$C$2:$C$300,A2)-SUMIFS('Mutasi Bank'!$E$2:$E$300,'Mutasi Bank'!$C$2:$C$300,A2)"}</code>
        </div>
        <div className="recon-card-foot">
          <span className="recon-dot"></span>
          Branch-level bank mutation comparison
        </div>
      </article>

      <article className="recon-approach-card">
        <div className="recon-card-top">
          <span className="recon-index">B / 02</span>
          <span className="recon-category">STOCK VALIDATION</span>
        </div>
        <h4>Match products regardless of row order</h4>
        <p>
          A composite key <strong>(Branch|Product)</strong> was built in both source tables,
          then <strong>INDEX/MATCH</strong> used to pair system vs. physical-count quantities
          regardless of row order — a more portable alternative to XLOOKUP.
        </p>
        <div className="recon-formula">
          <span>EXCEL FORMULA</span>
          <code>{"=INDEX('Stok Sistem'!$C$2:$C$122,MATCH(C2,'Stok Sistem'!$D$2:$D$122,0))"}</code>
        </div>
        <div className="recon-card-foot">
          <span className="recon-dot"></span>
          Branch and product key matching
        </div>
      </article>

      <article className="recon-approach-card recon-card-wide">
        <div className="recon-card-top">
          <span className="recon-index">C / 03</span>
          <span className="recon-category">PAYMENT VS. BILLING</span>
        </div>
        <h4>Flag unmatched payments and outstanding invoices</h4>
        <p>
          <strong>INDEX/MATCH with IFERROR</strong> to flag unmatched payments instead of erroring out.
          <strong> COUNTIF</strong> for payment-status counts; <strong>LARGE</strong> for top-N variance
          ranking without manual sorting.
        </p>
        <div className="recon-formula">
          <span>EXCEL FORMULA</span>
          <code>{'=IF(COUNTIF(\'Payment Detail\'!$F$2:$F$139,A2)=0,"Outstanding - belum ada pembayaran","Sudah dibayar")'}</code>
        </div>
        <div className="recon-card-foot">
          <span className="recon-dot"></span>
          Payment-status validation and variance prioritization
        </div>
      </article>
    </div>

    <aside className="recon-note">
      <div className="recon-note-icon">↗</div>
      <div>
        <strong>From manual checking to structured validation</strong>
        <p>
          The workflow organizes reconciliation into three traceable checks:
          bank mutations against recorded balances, system stock against physical counts,
          and payment details against billing records.
        </p>
      </div>
      <span className="recon-note-tag">SYNTHETIC CASE STUDY</span>
    </aside>

    <footer className="recon-footer">
      <span>EXCEL RECONCILIATION &amp; VALIDATION</span>
      <span>AMDK DISTRIBUTION · 11 BRANCHES</span>
      <span>SYNTHETIC DATASET</span>
    </footer>
  </div>
</section>

{/* =====================================================
    RECONCILIATION — KEY FINDINGS & BUSINESS IMPACT
===================================================== */}
<section id="reconciliation-findings" className="findings-section">
  <div className="findings-shell">
    <div className="findings-eyebrow">
      <span className="analytics-eyebrow-dot"></span>
      DATA ANALYTICS CASE STUDY <span>/ RESULTS &amp; OPERATIONAL INSIGHTS</span>
    </div>

    <header className="findings-heading">
      <span className="analytics-kicker">AMDK DISTRIBUTION · VALIDATION RESULTS</span>
      <h2>Key Findings &amp;<br/><em>Business Impact</em></h2>
      <p className="findings-subtitle">
        Reconciliation results across cash-bank records, physical stock, and payment invoices.
      </p>
    </header>

    <div className="findings-main-grid">
      <div className="findings-chart-column">
        <div className="findings-chart-panel">
          <div className="findings-panel-top">
            <div>
              <span className="findings-panel-kicker">RECONCILIATION DASHBOARD</span>
              <h3>Discrepancy overview</h3>
            </div>
            <span className="findings-panel-tag">11 BRANCHES</span>
          </div>
          <img
            src={reconciliationFindingsCharts}
            alt="Excel reconciliation charts showing cash-bank differences, top stock variances, payment matching, and invoice payment status"
            className="findings-chart-image"
          />
          <div className="findings-chart-caption">
            <span><i className="findings-legend-blue"></i> Cash-bank &amp; payment matching</span>
            <span><i className="findings-legend-red"></i> Stock variance</span>
            <span><i className="findings-legend-green"></i> Invoice payment status</span>
          </div>
        </div>

        <div className="findings-tech-panel">
          <div className="findings-tech-copy">
            <span className="findings-panel-kicker">TOOLS USED</span>
            <strong>Tech Stack</strong>
          </div>
          <div className="findings-tech-logo">
            <img src={excelLogo} alt="Microsoft Excel"/>
            <span>Microsoft Excel</span>
          </div>
          <span className="findings-workbook-note">Reconciliation workbook</span>
        </div>
      </div>

      <aside className="findings-key-card">
        <div className="findings-key-top">
          <span className="findings-key-number">04</span>
          <span className="findings-panel-kicker">RESULTS SUMMARY</span>
        </div>
        <h3>Key Findings</h3>
        <p className="findings-key-intro">
          Four operational insights surfaced from the reconciliation process.
        </p>

        <div className="finding-item">
          <span className="finding-index">01</span>
          <div>
            <strong>Cash Bank</strong>
            <p>4 branches showed discrepancies, including an IDR 17.9 million deficit in Bandung.</p>
          </div>
        </div>
        <div className="finding-item">
          <span className="finding-index">02</span>
          <div>
            <strong>Stock</strong>
            <p>5 branch-product pairs exceeded the ±5% variance threshold, with a 28% deficit in Gallon 19L Handle stock in Dumai.</p>
          </div>
        </div>
        <div className="finding-item">
          <span className="finding-index">03</span>
          <div>
            <strong>Payment vs. Invoice</strong>
            <p>16 payments required follow-up due to missing invoice references or incorrect branch records.</p>
          </div>
        </div>
        <div className="finding-item finding-impact">
          <span className="finding-index">04</span>
          <div>
            <strong>Business Impact</strong>
            <p>Findings support further discrepancy investigation and improved accuracy of operational records.</p>
          </div>
        </div>
      </aside>
    </div>

    <div className="findings-bottom-note">
      <div className="findings-bottom-icon">✓</div>
      <div>
        <strong>Turning reconciliation into actionable follow-up</strong>
        <p>
          The findings help prioritize cash-bank discrepancies, investigate stock variance,
          and resolve payment records that need additional verification.
        </p>
      </div>
      <span className="findings-synthetic-tag">SYNTHETIC DATASET</span>
    </div>

    <footer className="findings-footer">
      <span>KEY FINDINGS &amp; BUSINESS IMPACT</span>
      <span>AMDK DISTRIBUTION · 11 BRANCHES</span>
      <span>MICROSOFT EXCEL</span>
    </footer>
  </div>
</section>

{/* =====================================================
    CERTIFICATE GALLERY
===================================================== */}
<section id="certificates" className="certificate-section">
  <div className="certificate-shell">
    <div className="certificate-heading">
      <div className="certificate-eyebrow">
        <span className="analytics-eyebrow-dot"></span>
        MILESTONES &amp; RECOGNITION <span>/ CERTIFICATES</span>
      </div>
      <div className="certificate-title-row">
        <div>
          <span className="analytics-kicker">LEARNING · ACHIEVEMENTS · CONTRIBUTION</span>
          <h2>Certificates<span>.</span></h2>
          <p>
            A collection of learning milestones, recognitions, and organizational experiences.
            Select any certificate to view a larger preview.
          </p>
        </div>
        <div className="certificate-count">
          <strong>06</strong>
          <span>SELECTED<br/>CERTIFICATES</span>
        </div>
      </div>
    </div>

    <div className="certificate-grid">
      {certificateItems.map((certificate, index) => (
        <button
          type="button"
          className="certificate-card"
          key={certificate.id}
          onClick={() => setActiveCertificate(certificate)}
          aria-label={`Open ${certificate.title} certificate preview`}
        >
          <div className="certificate-image-wrap">
            <img src={certificate.image} alt={`Temporary preview for ${certificate.title}`} />
            <span className="certificate-zoom"><span>↗</span> View certificate</span>
          </div>
          <div className="certificate-card-info">
            <span className="certificate-card-number">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <strong>{certificate.title}</strong>
              <small>{certificate.category}</small>
            </div>
            <span className="certificate-open-icon">+</span>
          </div>
        </button>
      ))}
    </div>

    <div className="certificate-note">
      <span className="certificate-note-mark">i</span>
      <p>
        Certificate images are temporary visual placeholders. Replace them with the original
        certificate files when they are ready; the gallery and zoom interaction can remain unchanged.
      </p>
    </div>

    <footer className="certificate-footer">
      <span>LEARNING &amp; RECOGNITION</span>
      <span>6 CERTIFICATE PREVIEWS</span>
      <span>CLICK TO ENLARGE</span>
    </footer>
  </div>
</section>

{activeCertificate && (
  <div
    className="certificate-lightbox"
    role="dialog"
    aria-modal="true"
    aria-label={`${activeCertificate.title} enlarged preview`}
    onClick={() => setActiveCertificate(null)}
  >
    <div className="certificate-lightbox-content" onClick={(event) => event.stopPropagation()}>
      <button
        type="button"
        className="certificate-lightbox-close"
        onClick={() => setActiveCertificate(null)}
        aria-label="Close enlarged certificate"
      >
        ×
      </button>
      <div className="certificate-lightbox-image">
        <img src={activeCertificate.image} alt={`Enlarged temporary preview of ${activeCertificate.title}`} />
      </div>
      <div className="certificate-lightbox-caption">
        <div>
          <span>{activeCertificate.category}</span>
          <strong>{activeCertificate.title}</strong>
        </div>
        <small>Click outside or press ESC to close</small>
      </div>
    </div>
  </div>
)}

    </main>
  );
}

export default App;
