import React, { useState } from "react";

const experienceContent = [
  {
    year: "2024 - Present",
    company: "Sac AI Receptionist",
    position: "Founder & Backend Developer",
    location: "Sacramento, CA (Remote)",
    period: "FEB 2024 — PRESENT",
    summary: "Founded and built an AI-powered missed-call reception platform for local businesses.",
    paragraphs: [
      "Designed and built a missed-call text-back system in Python and Node.js/Express using Twilio Voice and SMS APIs.",
      "Detect unanswered calls, text callers in about eight seconds, qualify jobs with an LLM, and book available time slots.",
      "Took the product from idea to launch: Twilio number setup, deployment, onboarding, and a live demo line at (916) 313-8648.",
      "Built an AI resume-matching service that scores candidate-to-job relevance and flags hallucinated LLM output.",
      "Built an AI market-analysis dashboard that converts unstructured data into structured reports.",
      "Delivered LLM automation workflows for Upwork clients, including API integrations, third-party platforms, documentation, and stakeholder handoff.",
    ],
    tools: ["Python", "Node.js", "Express", "Twilio", "LLM APIs"],
    image: "img/projects/sac-ai-receptionist.png",
    imageAlt: "Sac AI Receptionist website",
    link: "",
  },
  {
    year: "2021 - 2024",
    company: "FASTVAN Technologies Inc",
    position: "Senior Full-Stack Developer",
    location: "Los Angeles, CA (Remote)",
    period: "JUL 2021 — JAN 2024",
    summary: "Modernized a legacy PHP platform and scaled modern Vue, Nuxt, and React applications backed by REST APIs.",
    paragraphs: [
      "Migrated the legacy PHP website and admin panel to Vue.js/Nuxt.js and React applications running on REST APIs.",
      "Rebuilt every existing feature and shipped 20+ new features across the relaunched platform.",
      "Helped the platform grow by 40,000 influencers and 5,000 brands within two years.",
      "Proposed and built UI changes that kept applications fast and scalable as features expanded.",
      "Traced user-reported issues with customer service and shipped fixes while reviewing teammates' code on every merge.",
    ],
    tools: ["Vue.js", "Nuxt.js", "React.js", "PHP", "REST APIs"],
    image: "img/experience/web-applications.svg",
    imageAlt: "Illustration of a modern web application and admin dashboard",
    link: "",
  },
  {
    year: "2017 - 2021",
    company: "Bitwise Industries",
    position: "Junior Backend Developer",
    location: "Fresno, CA (Hybrid)",
    period: "OCT 2017 — MAY 2021",
    summary: "Built and maintained backend systems for e-commerce and SaaS projects using SQL and NoSQL databases.",
    paragraphs: [
      "Contributed to 40+ e-commerce and SaaS client projects by building APIs and SQL/NoSQL data layers.",
      "Maintained backend and data systems after launch and supported ongoing client needs.",
      "Built CI/CD pipelines with GitHub Actions and Docker, reducing deployment time from three hours to 25 minutes.",
      "Resolved 75+ UI and backend bugs to improve platform stability and support a weekly release schedule.",
      "Reduced page load time by 30% through API response improvements and front-end optimization.",
    ],
    tools: ["Backend APIs", "SQL", "NoSQL", "GitHub Actions", "Docker"],
    image: "img/experience/backend-services.svg",
    imageAlt: "Illustration of backend services connecting an API, application, and database",
    link: "",
  },
];

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = experienceContent[activeIndex];

  return (
    <div className="experience-modern">
      <div className="experience-labels" aria-label="Select an experience">
        {experienceContent.map((item, index) => (
          <button
            key={`${item.company}-label`}
            type="button"
            className={`experience-label ${index === activeIndex ? "active" : ""}`}
            onClick={() => setActiveIndex(index)}
            aria-pressed={index === activeIndex}
            aria-controls="experience-detail"
          >
            <span className="experience-label-top">
              <span className="experience-label-year">{item.year}</span>
              <span className="experience-label-dot" aria-hidden="true" />
            </span>
            <span className="experience-label-company">{item.company}</span>
            <span className="experience-label-role">{item.position}</span>
          </button>
        ))}
      </div>

      <article className="experience-detail" id="experience-detail">
        <div className="experience-intro">
          <div className="experience-date">{activeItem.period}</div>
          <h3>{activeItem.position}</h3>
          <p className="experience-company-line">
            <strong>{activeItem.company}</strong>
            <span>{activeItem.location}</span>
          </p>

          <p className="experience-summary">{activeItem.summary}</p>

          <h4 className="experience-section-title">Highlights</h4>
          <ul className="experience-highlights">
            {activeItem.paragraphs.map((paragraph) => (
              <li key={paragraph}>{paragraph}</li>
            ))}
          </ul>

          <div className="experience-tags" aria-label="Technologies used">
            {activeItem.tools.map((tool) => (
              <span className="experience-tag" key={`${activeItem.company}-${tool}`}>
                {tool}
              </span>
            ))}
          </div>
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

        <div className="experience-visual">
          <div className="experience-visual-frame">
            <div className="experience-visual-header">
              <span>Experience snapshot</span>
              <span aria-hidden="true">✦</span>
            </div>
            <img
              src={`${process.env.PUBLIC_URL}/${activeItem.image}`}
              alt={activeItem.imageAlt}
              className="experience-visual-image"
            />
            <div className="experience-visual-caption">
              <span>{activeItem.company}</span>
              <span>{activeItem.year}</span>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default Experience;
