// ProjectPage.jsx
import React, { useState } from "react";
import "./Projectpage.css";

// Renders **bold** and [text](url) inside plain description strings.
const renderText = (text) =>
  text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={i}>{renderText(bold[1])}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={i} className="desc-link" href={link[2]} target="_blank" rel="noopener noreferrer">
          {link[1]}
        </a>
      );
    }
    return part;
  });

const ALL = "All";

// One active filter per section: a language chip or a topic chip, not both.
const filterItems = (items, active) =>
  active === ALL ? items : items.filter((p) => p.tags && p.tags.includes(active));

const isLang = (t) => t.length <= 2;

const TOPIC_NOTES = {
  "Interactive Computer Graphics": [
    "Yes I used to consider pursuing computer graphics as a career. I'm amazed at how math and algorithms enhance visual effects we see in movies and animation. I stepped into the field hoping to help artists open doors for their imagination, and perhaps to become a technical artist myself.",
    "However, the current field is highly hyped over Generative AI, which is widely controversial. Does it in fact help or harm artists? It not only takes away the joy of the creative process but also job opportunities, pushing artists into a difficult position. My heart breaks every time I hear how AI has affected their lives. Some quit their jobs. Some are artists I admire. Some are even my friends.",
    "I still love computer graphics, but I don't want to be part of the hype that harms artists. I know there is exciting and thoughtful research on using AI in art. But no technical advance fixes the core problem on its own. Artists need laws and safeguards that protect their consent and their ownership of their own work.",
  ]
};

function FilterBar({ items, active, onChange }) {
  const counts = {};
  items.forEach((p) => (p.tags || []).forEach((t) => { counts[t] = (counts[t] || 0) + 1; }));
  const entries = Object.entries(counts);
  const options = [[ALL, items.length], ...entries.filter(([t]) => !isLang(t))];
  const pick = (name) => onChange(active === name && name !== ALL ? ALL : name);
  const note = TOPIC_NOTES[active];
  return (
    <>
    <div className="filter-bar">
      {options.map(([name, n]) => (
        <button
          key={name}
          type="button"
          className={`filter-chip ${active === name ? "active" : ""}`}
          aria-pressed={active === name}
          onClick={() => pick(name)}
        >
          {name} ({n})
        </button>
      ))}
    </div>
    {note && (
      <div className="topic-note">
        {note.map((para, i) => <p key={i}>{para}</p>)}
      </div>
    )}
    </>
  );
}

const currentProjects = [
  {
    id: "current-1",
    date: "7/2026 - present",
    title: "Towards Measurable, Governed Onboarding for Human-AI Teams",
    tags: ["EN", "Human-AI Interaction", "Medical AI"],
    link: "https://reswork.smu.edu.sg/projects/towards-measurable-governed-onboarding-human-ai-teams",
    with: "with Prof. Min Hun Lee at Resilient Workforces Institute, Singapore Management University",
    desc: "This project transforms AI onboarding from a static document or slide deck into an interactive, hands-on learning program focused on stroke rehabilitation video assessment. The project aims to help users develop the skills needed for Human-AI collaboration: recognizing where AI is reliable, identifying common failures, interpreting supporting evidence, and making adjustments that improve outcomes.",
  },
];

const projects = [
  {
    id: 2,
    date: "6/2026",
    title: "Real-Time Rigging and Secondary Motion for Sketch-Based 3D Characters",
    tags: ["EN", "Interactive Computer Graphics"],
    desc: "Started as a personal playground, this project evolved into [my bachelor's thesis](https://github.com/letmaplespillthetea/teddy-thesis/blob/master/BachelorThesis_LeMinhTam.pdf), focusing on real-time rigging and secondary motion in sketch-based 3D character modeling.",
    repo: "https://github.com/letmaplespillthetea/teddy-thesis",
    live: "https://drive.google.com/file/d/1I5iRV3zM7-8uTwin8XAUYFY4X_89QOx_/view?usp=sharing",
    slide: "https://www.canva.com/design/DAHKjdaPyyI/5ZcwZrGKYqY9mPLUrRJn1w/view?embed",
  },
  {
    id: 9,
    date: "12/2025",
    title: "Cardio Graph RAG-X: OCR-Enhanced and Explainable Graph Retrieval-Augmented Generation for Heart Failure",
    tags: ["VI", "Explainable AI", "Applied Machine Learning", "Medical AI"],
    desc: "Project for 2025 Advanced Topics on Information Systems, done as a group project.",
    slide: "https://www.canva.com/design/DAG6sAdWBzk/b_q-CLIpmiFATpY0dHob6A/view?embed",
  },
  {
    id: 1,
    date: "10/2025",
    title: "#N/A: n41ve avenue",
    tags: ["EN", "Interactive Computer Graphics"],
    desc: "Developed the exhibition website for the #N/A: n41ve avenue pavilion, part of The Wrong Biennale 7th, showcasing works from 16 contemporary artists in an interactive digital space.",
    repo: "https://github.com/luotcode/naive_avenue",
    live: "https://www.instagram.com/p/DQjUbXDkvZP/",
    slide: "https://www.canva.com/design/DAG5aic5HN4/lt_3Vn4hRo-vppm3Q8eVpg/view?embed"
  },
  {
    id: 5,
    date: "4/2025",
    title: "Gaming as a Mirror of Mental Health",
    tags: ["EN", "Data Visualization"],
    desc: "An analysis of a 13,000-player survey across 109 countries, exploring how play styles can signal underlying psychological stress.",
    img: "https://raw.githubusercontent.com/letmaplespillthetea/Gaming-as-a-Mirror-of-Mental-Health/master/figures/overview.png",
    repo: "https://github.com/letmaplespillthetea/Gaming-as-a-Mirror-of-Mental-Health",
    live: "https://github.com/letmaplespillthetea/Gaming-as-a-Mirror-of-Mental-Health/blob/master/MentalHealthAndGame.pbix",
  },
  {
    id: 6,
    date: "12/2024",
    title: "Multi-label Classification of Vietnamese News Articles",
    tags: ["VI", "Applied Machine Learning"],
    desc: "Project for 2024 UET Field-oriented Data Mining, done as a group project.",
    repo: "https://github.com/letmaplespillthetea/Data-Mining-Field-oriented-Assignment",
    slide: "https://www.canva.com/design/DAGXwAGMDq0/tFLz1TUuMHuOncljq37XJw/view?embed",
  },
  {
    id: 7,
    date: "12/2024",
    title: "LR-XFL: Logical Reasoning-based Explainable Federated Learning",
    tags: ["VI", "Explainable AI", "Applied Machine Learning"],
    desc: "Project for 2024 UET Foundation of Information Systems, done as a group project.",
    repo: "https://github.com/letmaplespillthetea/LR-XFL",
    slide: "https://www.canva.com/design/DAHdxkAQ03k/792k9ZtgpKDO-CtSCgJklQ/view?embed",
  },
  {
    id: 8,
    date: "12/2024",
    title: "Explainable Deep Learning-based Solar Flare Prediction with post-hoc Attention for Operational Forecasting",
    tags: ["VI", "Explainable AI", "Applied Machine Learning"],
    desc: "Project for 2024 UET Service Science, done as a group project.",
    slide: "https://www.canva.com/design/DAGW0mHVEqs/T5m6BIc4VoQmgZ8u1u5mXg/view?embed",
  },
  {
    id: 3,
    date: "12/2023",
    title: "Lexicat Resource",
    tags: ["EN", "Others"],
    desc: "A Java English learning application inspired by cats. Project for 2023 UET Object-Oriented Programming.",
    img: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/910a52188534929.65af45eec884b.png",
    repo: "https://github.com/letmaplespillthetea/LexiCatResource---JavaFX-Project-for-INT2204",
    slide: "https://www.behance.net/embed/project/188534929?ilo0=1",
  },
  {
    id: 4,
    date: "5/2023",
    title: "ᓚᘏᗢ HomeCatHome (HomeSheepHome Parody)",
    tags: ["EN", "Others"],
    desc: "An SDL2 C++ puzzle game with 2D retro artstyle. Project for 2023 UET Advanced Programming",
    img: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5dd716189593205.65ae2ef189c18.png",
    repo: "https://github.com/letmaplespillthetea/HomeCatHome---SDL-Project-for-INT2215",
    live: "https://www.youtube.com/watch?v=6gIb3OcySU8",
    slide: "https://www.behance.net/embed/project/189593205?ilo0=1", 
  },
];

export default function ProjectPage() {
  const [slideUrl, setSlideUrl] = useState(null);
  const [zoomImg, setZoomImg] = useState(null);
  const [filterCurrent, setFilterCurrent] = useState(ALL);
  const [filterPast, setFilterPast] = useState(ALL);
  const [showCurrent, setShowCurrent] = useState(true);
  const [showPast, setShowPast] = useState(true);

  const openSlide = (url) => {
    if (!url) return;
    setSlideUrl(url);
    document.body.style.overflow = "hidden";
  };

  const closeSlide = () => {
    setSlideUrl(null);
    document.body.style.overflow = "";
  };

  return (
    <main className="projects-page">

      <div className="heading-row">
        <button
          type="button"
          className="projects-heading"
          aria-expanded={showCurrent}
          onClick={() => setShowCurrent((v) => !v)}
        >
          Current Project
        </button>
        <button
          type="button"
          className="heading-toggle"
          aria-label="Toggle Current Project"
          onClick={() => setShowCurrent((v) => !v)}
        >
          <span className={`heading-chevron ${showCurrent ? 'open' : ''}`} aria-hidden="true">▾</span>
        </button>
      </div>
      {showCurrent && (
      <section className="current-projects">
        <FilterBar items={currentProjects} active={filterCurrent} onChange={setFilterCurrent} />
        {filterItems(currentProjects, filterCurrent).map((p) => (
          <div key={p.id} className="timeline-item">
            <div className="timeline-marker">
              <span className="timeline-date">{p.date}</span>
              <span className="timeline-dot" />
            </div>
            <article className="project-card current-project-card">
            <div className="project-body">
              {p.tags && <div className="project-tags">
                {p.tags.map((t) => (
                  <span key={t} className={`project-tag ${t.length > 2 ? 'topic' : ''}`}>{t}</span>
                ))}
              </div>}
              <h2>
                <a href={p.link} target="_blank" rel="noopener noreferrer">{p.title}</a>
              </h2>
              <p className="project-with">{p.with}</p>
              <p>{renderText(p.desc)}</p>
            </div>
          </article>
          </div>
        ))}
      </section>
      )}

      <div className="heading-row">
        <button
          type="button"
          className="projects-heading"
          aria-expanded={showPast}
          onClick={() => setShowPast((v) => !v)}
        >
          Past Projects
        </button>
        <button
          type="button"
          className="heading-toggle"
          aria-label="Toggle Past Projects"
          onClick={() => setShowPast((v) => !v)}
        >
          <span className={`heading-chevron ${showPast ? 'open' : ''}`} aria-hidden="true">▾</span>
        </button>
      </div>
      {showPast && (
      <section className="projects-grid">
        <FilterBar items={projects} active={filterPast} onChange={setFilterPast} />
        {filterItems(projects, filterPast).map((p) => (
          <div key={p.id} className="timeline-item">
          <div className="timeline-marker">
            <span className="timeline-date">{p.date}</span>
            <span className="timeline-dot" />
          </div>
          <article className="project-card past-card">
            {(p.img || p.slide) && (
            <div className="project-media">
            {p.img ? (
                <img
                src={p.img}
                alt={p.title}
                className="project-thumb"
                onClick={() => (p.slide ? openSlide(p.slide) : setZoomImg(p.img))}
                />
            ) : (
                <iframe
                src={p.slide}
                title={p.title}
                className="project-iframe"
                frameBorder="0"
                allowFullScreen
                loading="lazy"
                allow="clipboard-write"
                referrerPolicy="strict-origin-when-cross-origin"
                />
            )}
            </div>
            )}


            <div className="project-body">
              {p.tags && <div className="project-tags">
                {p.tags.map((t) => (
                  <span key={t} className={`project-tag ${t.length > 2 ? 'topic' : ''}`}>{t}</span>
                ))}
              </div>}
              <h2>{p.title}</h2>
              <p>{renderText(p.desc)}</p>
              <div className="project-links">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer">
                    Repo
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer">
                    Demo
                  </a>
                )}
                {p.slide && (
                  <button
                    type="button"
                    className="slide-btn"
                    onClick={() => openSlide(p.slide)}
                    aria-label={`Open slideshow for ${p.title}`}
                  >
                    View slideshow
                  </button>
                )}
              </div>
            </div>
          </article>
          </div>
        ))}
      </section>
      )}

      {zoomImg && (
        <div
          className="slideshow-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomImg(null)}
        >
          <img className="zoom-img" src={zoomImg} alt="Enlarged project preview" />
        </div>
      )}

      {slideUrl && (
        <div
          className="slideshow-modal"
          role="dialog"
          aria-modal="true"
          onClick={closeSlide}
        >
          <div
            className="slideshow-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-slide"
              onClick={closeSlide}
              aria-label="Close slideshow"
              type="button"
            >
              ✕
            </button>
            <iframe
              className="slideshow-iframe"
              src={slideUrl}
              title="Slideshow"
              frameBorder="0"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </main>
  );
}
