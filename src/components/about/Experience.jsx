import React, { useState } from "react";

const experienceContent = [
  {
    year: "2024 - Present",
    company: "Upwork Freelancing",
    position: "Senior Back-end Developer | AI Web Developer",
    location: "Sacramento, California",
    period: "JUL 2024 — PRESENT",
    summary: "Build Python-based AI automation workflows that streamline business processes and reduce repetitive manual work.",
    paragraphs: [
      "Developed 5+ AI-powered applications, including an AI Phone Receptionist with automated missed-call SMS follow-ups.",
      "Built an AI Resume Matching system with hallucination detection and candidate-to-job relevance scoring.",
      "Created an AI Market Analysis Dashboard for structured insight generation.",
      "Integrated LLM services with backend APIs and external platforms to orchestrate workflows, process data, and automate task execution.",
      "Worked with stakeholders to translate operational requirements into technical workflows, document integrations, and deliver knowledge transfer.",
    ],
    tools: ["Python", "LLM APIs", "Backend APIs", "AI Automation"],
    link: "",
    accent: "#7c4dff",
  },
  {
    year: "2021 - 2024",
    company: "RewardStyle",
    position: "Mid-level Full Stack Developer",
    location: "New York",
    period: "SEP 2021 — MAR 2024",
    summary: "Modernized a legacy PHP website and admin panel, rebuilding existing features and adding 20+ features across modern web applications.",
    paragraphs: [
      "Built web applications with Vue.js, Nuxt.js, React.js, and REST APIs.",
      "Helped attract 40,000 more influencers and 5,000 more brands to the new web application over two years.",
      "Collaborated in an agile team, tracked stories and bugs in Jira, and participated in sprint planning and retrospectives.",
      "Pair-programmed and reviewed code with teammates, and worked with customer service to identify and resolve UX problems.",
    ],
    tools: ["Vue.js", "Nuxt.js", "React.js", "REST APIs", "Jira"],
    link: "",
    accent: "#7c4dff",
  },
  {
    year: "2017 - 2020",
    company: "Bitwise Industries",
    position: "Junior Back-end Developer",
    location: "Fresno, California",
    period: "FEB 2017 — DEC 2020",
    summary: "Designed and maintained 40+ backend projects across e-commerce and SaaS, using SQL and NoSQL databases.",
    paragraphs: [
      "Built full-stack applications using React, Django, and MySQL, following high-performance cloud technology standards.",
      "Resolved 75+ UI and backend bugs across multiple modules, improving stability and supporting weekly releases.",
      "Used agile practices to increase project delivery speed by 25% while maintaining documentation.",
      "Partnered with senior engineers on code reviews and commit approvals, supporting knowledge transfer within the team.",
    ],
    tools: ["React", "Django", "MySQL", "SQL", "NoSQL"],
    link: "",
    accent: "#7c4dff",
  },
];

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = experienceContent[activeIndex];

  return (
    <div className="experience-modern">
      <div className="experience-timeline" aria-label="Experience timeline">
        <div className="experience-timeline-line" />

        {experienceContent.map((item, index) => (
          <button
            key={item.company}
            type="button"
            className={`experience-node ${index === activeIndex ? "active" : ""}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${item.position} at ${item.company}`}
            style={{ "--node-accent": item.accent }}
          >
            <span className="experience-node-pulse" />
          </button>
        ))}
      </div>

      <div className="experience-labels">
        {experienceContent.map((item, index) => (
          <button
            key={`${item.company}-label`}
            type="button"
            className={`experience-label ${index === activeIndex ? "active" : ""}`}
            onClick={() => setActiveIndex(index)}
          >
            <span className="experience-label-year">{item.year}</span>
            <span className="experience-label-company">{item.company}</span>
            <span className="experience-label-role">{item.position}</span>
          </button>
        ))}
      </div>

      <div className="experience-detail">
        <div className="experience-intro">
          <h3>{activeItem.position}</h3>
          <p className="experience-company-line">
            {activeItem.company} <span>{activeItem.location}</span>
          </p>
          <div className="experience-date">{activeItem.period}</div>

          <p className="experience-summary">{activeItem.summary}</p>

          {activeItem.paragraphs.map((paragraph, index) => (
            <p className="experience-text" key={`${activeItem.company}-paragraph-${index}`}>
              {paragraph}
            </p>
          ))}

          <div className="experience-cta-group">
            {activeItem.link ? (
              <a
                href={activeItem.link}
                target="_blank"
                rel="noreferrer"
                className="experience-cta"
              >
                View {activeItem.company} <span>↗</span>
              </a>
            ) : null}
          </div>

          {/* <div className="experience-tags">
            {activeItem.tools.map((tool) => (
              <span className="experience-tag" key={`${activeItem.company}-${tool}`}>
                {tool}
              </span>
            ))}
          </div> */}
        </div>

        <div className="experience-visual" aria-hidden="true">
          <div className="experience-visual-card">
            <span>{activeItem.company}</span>
            <strong>{activeItem.position}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
