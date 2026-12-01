import React, { useMemo, useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Modal from "react-modal";
import ModalContent from "./ModalContent";

Modal.setAppElement("#root");

const portfolioData = [
  {
    id: 1,
    title: "Sac AI Receptionist",
    category: "AI & AUTOMATION",
    projectType: "AI-powered SaaS",
    client: "Sac AI Receptionist",
    description: "A SaaS tool that helps local service businesses recover missed calls by automatically texting callers back within seconds.",
    achievements: [
      "Automatically sends SMS follow-ups when calls go unanswered.",
      "Offers an optional Claude-powered AI receptionist that answers calls, understands caller needs, checks real-time availability, and books appointments.",
      "Built a multi-tenant backend with Node.js, Express, Twilio, and MongoDB to serve client businesses.",
      "Deployed with WebSocket support for real-time AI voice conversations."
    ],
    skills: [
      "Node.js",
      "Express",
      "Twilio API",
      "MongoDB",
      "Claude",
      "WebSockets"
    ],
    previewLabel: "Visit Sac AI Receptionist",
    previewUrl: "https://sacaireceptionist.com/",
    image: "img/projects/sac-ai-receptionist.png",
    icon: "fa fa-phone",
  },
  {
    id: 2,
    title: "ApplyFit Resume Matching",
    category: "AI & AUTOMATION",
    projectType: "AI application",
    client: "ApplyFit",
    description: "A web app that matches resume keywords against job descriptions to show candidates how well they fit a role.",
    achievements: [
      "Added hallucination detection that verifies each claimed match against the original resume text.",
      "Integrated an LLM fallback chain using Claude, Gemini, and Groq for reliability.",
      "Deployed the FastAPI backend on Render and the frontend on Vercel.",
      "Integrated Stripe for Pro subscriptions and MongoDB for subscription status."
    ],
    skills: [
      "Python",
      "FastAPI",
      "LLM API Integration",
      "Stripe",
      "MongoDB",
      "Render",
      "Vercel"
    ],
    previewLabel: "Visit ApplyFit",
    previewUrl: "https://applyfit-frontend.vercel.app/",
    image: "img/projects/applyfit.png",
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
    id: 5,
    title: "Comal Taqueria Website",
    category: "WEB DESIGN",
    projectType: "Restaurant landing page",
    client: "Comal Taqueria (concept)",
    description: "A concept website for a fictional Mexican taqueria, showcasing a bold branded design with a custom tile pattern, a priced menu with dietary labels, the restaurant story, weekly hours, and location.",
    achievements: [
      "Designed for mobile-first restaurant browsing, with today's hours shown near the top of the page.",
      "Added a call-to-order button that dials directly from a phone.",
      "Included one-click Google Maps directions and a weekly hours table."
    ],
    skills: [
      "Web Design",
      "Landing Page",
      "Responsive Design",
      "HTML",
      "CSS"
    ],
    previewLabel: "Visit Website",
    previewUrl: "https://restaurant-demo-sigma-rose.vercel.app/",
    image: "img/projects/comal-taqueria.png",
    icon: "fa fa-cutlery",
  },
  {
    id: 6,
    title: "AI Output Validation Framework",
    category: "AI & AUTOMATION",
    projectType: "AI testing framework",
    client: "AI Output Validation",
    description: "A Python framework that automatically validates AI model outputs before they reach users.",
    achievements: [
      "Uses JSON Schema validators to check output structure and semantic checks to detect off-topic or inconsistent answers.",
      "Tracks output quality over time with a metrics layer.",
      "Provides a CLI harness for running validation suites and a pytest suite for automated testing.",
      "Tests AI agents against realistic and adversarial scenarios before launch."
    ],
    skills: [
      "Python",
      "Integration Testing",
      "AI Model Integration",
      "pytest",
      "JSON Schema"
    ],
    image: "img/projects/ai-validation.png",
    icon: "fa fa-check-circle",
  },
  {
    id: 7,
    title: "University Challenge - BeautyConnect",
    category: "WEB DESIGN",
    projectType: "React.js",
    client: "BeautyConnect",
    description: "Full-stack beauty service automation platform with React, Node.js, and REST APIs, featuring secure authentication, online booking, admin management, and responsive user experiences.",
    achievements: [
      "Awarded recognition in a university-wide technology competition",
      "Architected and developed a scalable React frontend",
      "Built a secure authentication and API integration system",
      "Developed a comprehensive admin management platform",
      "Implemented dynamic booking and review features",
      "Designed a mobile-first responsive interface",
      "Collaborated with backend developers",
    ],
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Responsive Layouts",
      "Node.js",
      "Git / GitHub",
    ],
    image: "img/projects/BeautyConnect.jpg",
    contentImages: [
      "img/projects/BeautyConnect.jpg",
      "img/projects/BeautyConnect-1.jpg",
      "img/projects/BeautyConnect-2.jpg",
      "img/projects/BeautyConnect-3.jpg",
      "img/projects/BeautyConnect-4.jpg",
      "img/projects/BeautyConnect-5.jpg",
      "img/projects/BeautyConnect-6.jpg",
    ],
  },
  {
    id: 8,
    title: "First Indexed - MED",
    category: "FULLSTACK",
    projectType: "WordPress",
    client: "First Indexed Company",
    description: "",
    achievements: [
      "Delivered a comprehensive product experience platform by developing product pages, application guides, and educational resources for Total Contact Cast Kits.",
      "Improved customer engagement and communication workflows through the implementation of interactive sample request, inquiry, and contact forms.",
      "Enhanced website usability and accessibility by optimizing navigation structure and creating a seamless user journey across products, resources, and support content.",
      "Streamlined healthcare information access by integrating reimbursement guidance, CPT codes, insurance resources, and clinical references into an organized digital experience.",
      "Built scalable frontend solutions with reusable components and maintainable architecture to support future product and content expansion.",
    ],
    skills: ["HTML", "CSS", "PHP", "UI Design", "WordPress"],
    previewLabel: "Visit Website",
    image: "img/projects/m-medusa.jpg",
    contentImages: [
      "img/projects/m-medusa.jpg",
      "img/projects/m-medusa-1.JPG",
    ],
    previewUrl: "https://m-medusa.com/",
  },
  {
    id: 9,
    title: "São Paulo - Website",
    category: "FULLSTACK",
    projectType: "WordPress",
    client: "São Paulo, Brazil",
    description: "Web site development, with online registration, login and payment gateway. Both front end and backend. Fully responsive and mobile compatible.",
    achievements: [],
    skills: ["HTML", "CSS", "PHP", "UI Design", "WordPress"],
    previewLabel: "Visit Website",
    image: "img/projects/blessa.jpg",
    contentImages: [
      "img/projects/blessa.jpg",
      "img/projects/blessa-1.jpg",
      "img/projects/blessa-2.jpg",
    ],
    previewUrl: "https://blessa.com.br/",
  },
  {
    id: 10,
    title: "Learning Management Systems (LMS)",
    category: "FULLSTACK",
    projectType: "React / Angular",
    client: "",
    description: "LMS and application features include course management, content management, student information, online quizzes and assessments, assignments, progress tracking, analytics dashboards, and role-based access control (RBAC).",
    achievements: [
      "Designed and developed a scalable Learning Management System (LMS) supporting teacher, student, and administrator workflows for digital education management.",
      "Built comprehensive teacher and student modules enabling course management, content delivery, online assessments, assignment submission, and real-time learning progress tracking.",
      "Implemented an advanced admin platform for managing institutions, users, courses, permissions, and system-wide analytics.",
      "Developed data-driven dashboards and reporting features to provide insights into student performance, engagement, and academic progress.",
      "Created secure and scalable application architecture with role-based access control, optimized workflows, and maintainable frontend components.",
      "Enhanced user experience through intuitive navigation and responsive design, ensuring accessibility across desktop, tablet, and mobile devices.",
    ],
    skills: ["React.js / Angular", "TypeScript", "HTML5", "Responsive Web Design", "Learning Management Systems (LMS)"],
    previewLabel: "Visit Website",
    image: "img/projects/lms.jpg",
    contentImages: ["img/projects/lms.jpg"],
    previewUrl: "https://app.digitalliteracykp.edu.pk/",
  },
  {
    id: 11,
    title: "Plane - Landing Page",
    category: "WEB DESIGN",
    projectType: "Next.js",
    client: "",
    description: "",
    achievements: [],
    skills: ["HTML", "CSS", "TypeScript", "Next.js"],
    previewLabel: "Visit Website",
    image: "img/projects/plane.jpg",
    contentImages: [
      "img/projects/plane.jpg",
      "img/projects/plane-1.jpg",
      "img/projects/plane-2.jpg",
      "img/projects/plane-3.jpg",
      "img/projects/plane-4.jpg",
    ],
    previewUrl: "https://plane.so/",
  },
  {
    id: 12,
    title: "Zeshack - Ecommerce",
    category: ["FULLSTACK", "WEB DESIGN"],
    projectType: "Shopify",
    client: "",
    description: "I design Shopify stores that not only look stunning but are optimized to drive sales and conversions. Every element is crafted with user experience, branding, and performance in mind to help your online business succeed.",
    achievements: [],
    skills: [],
    previewLabel: "Visit Website",
    image: "img/projects/zeshack.jpg",
    contentImages: [
      "img/projects/zeshack.jpg",
      "img/projects/zeshack-1.jpg",
      "img/projects/zeshack-2.jpg",
      "img/projects/zeshack-3.jpg",
      "img/projects/zeshack-4.jpg",
    ],
    previewUrl: "https://zeshack.com/",
  },
  {
    id: 13,
    title: "popovleather - Ecommerce",
    category: ["FULLSTACK", "WEB DESIGN"],
    projectType: "Shopify",
    client: "",
    description: "Beautiful website design for fashion industry with all ecommerce features including secure checkout and payment process. The website technology is Shopify.",
    achievements: [],
    skills: [],
    previewLabel: "Visit Website",
    image: "img/projects/popovleather.jpg",
    contentImages: [
      "img/projects/popovleather.jpg",
      "img/projects/popovleather-1.jpg",
      "img/projects/popovleather-2.jpg",
      "img/projects/popovleather-3.jpg",
      "img/projects/popovleather-4.jpg",
    ],
    previewUrl: "https://www.popovleather.com/",
  }
];

const tabFilters = ["ALL", "AI & AUTOMATION", "FULLSTACK", "WEB DESIGN"];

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
        <div className="portfolio-section-heading">
          <div>
            <span className="portfolio-eyebrow">Selected work</span>
            <h2>Projects &amp; experiences</h2>
          </div>
        </div>

        <TabList className="portfolio-tab-list">
          {tabFilters.map((tab) => (
            <Tab key={tab}>{tab}</Tab>
          ))}
        </TabList>

        <div className="portfolio-tab-content">
        {tabFilters.map((tab, index) => (
          <TabPanel key={tab}>
            {index === activeTabIndex && (
              <ul className="portfolio-project-grid">
                {filteredProjects.map((project, projectIndex) => (
                  <li
                    key={project.id}
                    data-aos="fade-up"
                    data-aos-duration="1200"
                    data-aos-delay={projectIndex * 60}
                  >
                    <button
                      type="button"
                      className="portfolio-project-card"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View details for ${project.title}`}
                    >
                      <div className="portfolio-card-image">
                        {project.image ? (
                          <img src={project.image} alt="" loading="lazy" />
                        ) : (
                          <div className="portfolio-card-placeholder" aria-hidden="true">
                            <i className={project.icon || "fa fa-code"}></i>
                          </div>
                        )}
                        <span className="portfolio-card-image-action" aria-hidden="true">
                          <i className="fa fa-arrow-up"></i>
                        </span>
                      </div>
                      <div className="portfolio-card-body">
                        <span className="portfolio-card-category">{project.projectType || getProjectCategories(project).join(" / ")}</span>
                        <h3>{project.title}</h3>
                        {project.description && <p>{project.description}</p>}
                        {Array.isArray(project.skills) && project.skills.length > 0 && (
                          <div className="portfolio-card-skills">
                            {project.skills.slice(0, 3).map((skill) => (
                              <span key={skill}>{skill}</span>
                            ))}
                          </div>
                        )}
                        <span className="portfolio-card-link">
                          View project <i className="fa fa-arrow-right" aria-hidden="true"></i>
                        </span>
                      </div>
                    </button>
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
            className="custom-modal dark portfolio-project-modal"
            overlayClassName="custom-overlay dark"
            closeTimeoutMS={500}
          >
            <div>
              <button type="button" className="close-modal" onClick={closeModal} aria-label="Close project details">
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
