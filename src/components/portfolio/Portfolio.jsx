import React, { useMemo, useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Modal from "react-modal";
import ModalContent from "./ModalContent";

Modal.setAppElement("#root");

const portfolioData = [
  {
    id: 1,
    title: "AI Phone Receptionist",
    category: "AI & AUTOMATION",
    projectType: "AI automation",
    client: "AI-powered business workflow",
    description: "An AI phone receptionist with automated SMS follow-ups for missed calls, built as part of business-process automation work.",
    achievements: [
      "Engineered Python-based AI automation workflows using LLM APIs.",
      "Automated missed-call SMS follow-ups to reduce repetitive manual operations.",
      "Integrated backend APIs and external platforms to orchestrate workflow execution."
    ],
    skills: [
      "Python",
      "LLM Integration",
      "Backend APIs",
      "Workflow Automation"
    ],
    previewLabel: "View Project Details",
    icon: "fa fa-phone",
  },
  {
    id: 2,
    title: "AI Resume Matching",
    category: "AI & AUTOMATION",
    projectType: "AI application",
    client: "AI-powered application",
    description: "An AI resume-matching application that evaluates candidate-to-job relevance and includes hallucination detection.",
    achievements: [
      "Built an AI-powered resume matching system as one of 5+ intelligent application solutions.",
      "Added hallucination detection and candidate-to-job relevance scoring.",
      "Integrated LLM services with backend APIs and external platforms."
    ],
    skills: [
      "Python",
      "LLM Integration",
      "Relevance Scoring",
      "Hallucination Detection"
    ],
    previewLabel: "View Project Details",
    icon: "fa fa-file-text-o",
  },
  {
    id: 3,
    title: "StockAI Market Analysis Dashboard",
    category: "AI & AUTOMATION",
    projectType: "AI-powered market analytics",
    client: "StockAI",
    description: "A live market dashboard covering US stocks, NASDAQ, crypto, forex, futures, options, and indices, with interactive candlestick charts and AI-generated analysis.",
    achievements: [
      "Computes RSI, MACD, Bollinger Bands, and ATR for each asset.",
      "Uses Gemini to generate sentiment analysis, support and resistance levels, risk notes, and summaries.",
      "Built a Next.js and TypeScript frontend with Google sign-in and deployed it to Vercel.",
      "Developed the Python FastAPI backend and deployed it to Google Cloud Run.",
      "Includes tiered subscription plans and interactive candlestick charts."
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "Gemini API",
      "Google Cloud Run",
      "Vercel",
      "Technical Indicators",
      "Candlestick Charts"
    ],
    previewLabel: "Visit StockAI",
    previewUrl: "https://stock-dashboard-frontend-one.vercel.app/",
    image: "img/projects/stockai.png",
    icon: "fa fa-bar-chart",
  },
  {
    id: 4,
    title: "RewardStyle Platform Modernization",
    category: "FULLSTACK",
    projectType: "Web application",
    client: "RewardStyle",
    description: "Modernized a legacy PHP website and admin panel into modern web applications, rebuilding existing functionality and adding more than 20 features.",
    achievements: [
      "Rebuilt existing features and added 20+ features using Vue.js, Nuxt.js, React.js, and REST APIs.",
      "Helped attract 40,000 more influencers and 5,000 more brands over two years.",
      "Worked with customer service to understand and resolve user experience issues."
    ],
    skills: [
      "Vue.js",
      "Nuxt.js",
      "React.js",
      "REST APIs"
    ],
    previewLabel: "View Project Details",
    icon: "fa fa-refresh",
  }
];

const tabFilters = ["ALL", "AI & AUTOMATION", "FULLSTACK"];

const getProjectCategories = (project) => {
  const rawCategories = Array.isArray(project?.categories)
    ? project.categories
    : Array.isArray(project?.category)
      ? project.category
      : [project?.category];

  return rawCategories
    .filter(Boolean)
    .map((category) => String(category).toUpperCase());
};

const Portfolio = ({ projects = portfolioData }) => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const activeFilter = tabFilters[activeTabIndex];

    if (activeFilter === "ALL") return projects;

    return projects.filter((project) =>
      getProjectCategories(project).includes(activeFilter)
    );
  }, [activeTabIndex, projects]);

  const closeModal = () => setSelectedProject(null);

  return (
    <>
      <Tabs selectedIndex={activeTabIndex} onSelect={setActiveTabIndex}>
        <TabList className="portfolio-tab-list">
          {tabFilters.map((tab) => (
            <Tab key={tab}>{tab}</Tab>
          ))}
        </TabList>

        <div className="portfolio-tab-content">
        {tabFilters.map((tab, index) => (
          <TabPanel key={tab}>
            {index === activeTabIndex && (
              <ul className="row grid justify-content-center">
                {filteredProjects.map((project, projectIndex) => (
                  <li
                    key={project.id}
                    data-aos="fade-right"
                    data-aos-duration="1200"
                    data-aos-delay={projectIndex * 100}
                  >
                    <figure onClick={() => setSelectedProject(project)}>
                      {project.image ? (
                        <img src={project.image} alt={project.title} />
                      ) : (
                        <div className="portfolio-project-placeholder" aria-hidden="true">
                          <i className={project.icon}></i>
                        </div>
                      )}
                      <div className="hover-content-wrapper">
                        <span className="content-title">{project.title}</span>
                      </div>
                    </figure>
                  </li>
                ))}
              </ul>
            )}
          </TabPanel>
        ))}
      </div>

        {selectedProject && (
          <Modal
            isOpen={Boolean(selectedProject)}
            onRequestClose={closeModal}
            contentLabel={selectedProject.title}
            className="custom-modal dark"
            overlayClassName="custom-overlay dark"
            closeTimeoutMS={500}
          >
            <div>
              <button className="close-modal" onClick={closeModal}>
                <img src="/img/cancel.svg" alt="close icon" />
              </button>

              <div className="box_inner portfolio">
                <ModalContent project={selectedProject} />
              </div>
            </div>
          </Modal>
        )}
      </Tabs>
    </>
  );
};

export default Portfolio;
