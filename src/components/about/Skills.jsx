import React from "react";

const skillGroups = [
  {
    category: "AI & LLM",
    skills: [
      { name: "Claude", icon: "anthropic", fallback: "C" },
      { name: "ChatGPT", icon: "openai", image: "img/chatgpt.png", fallback: "GPT" },
      { name: "LLM Integration", icon: "llm", image: "img/llm-integration.png", fallback: "LLM" },
      { name: "Prompt Engineering", icon: "prompt", image: "img/prompt-engineering.png", fallback: "PE" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "JavaScript", icon: "javascript", fallback: "JS" },
      { name: "TypeScript", icon: "typescript", fallback: "TS" },
      { name: "React.js", icon: "react", fallback: "R" },
      { name: "Vue.js", icon: "vuedotjs", fallback: "V" },
      { name: "Nuxt.js", icon: "nuxt", fallback: "N" },
      { name: "Next.js", icon: "nextdotjs", fallback: "N" },
      { name: "Tailwind CSS", icon: "tailwindcss", fallback: "TW" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Python", icon: "python", fallback: "PY" },
      { name: "Django", icon: "django", fallback: "DJ" },
      { name: "FastAPI", icon: "fastapi", fallback: "FA" },
      { name: "Node.js", icon: "nodedotjs", fallback: "JS" },
      { name: "Express.js", icon: "express", fallback: "EX" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "postgresql", fallback: "PG" },
      { name: "MySQL", icon: "mysql", fallback: "MY" },
      { name: "MongoDB", icon: "mongodb", fallback: "MDB" },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: "amazonwebservices", image: "img/aws.png", fallback: "AWS" },
      { name: "Kubernetes", icon: "kubernetes", fallback: "K8s" },
      { name: "Git", icon: "git", fallback: "G" },
      { name: "CI/CD", icon: "githubactions", fallback: "CI" },
    ],
  },
];

const Skills = () => {
  const handleIconLoad = (event) => {
    const fallbackElement = event.currentTarget.nextElementSibling;
    if (fallbackElement) fallbackElement.style.display = "none";
  };

  const handleIconError = (event) => {
    event.currentTarget.style.display = "none";

    const fallbackElement = event.currentTarget.nextElementSibling;
    if (fallbackElement) fallbackElement.style.display = "inline-flex";
  };

  return (
    <div className="col-12">
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.category}>
            <h4 className="skill-group-title">{group.category}</h4>

            <div className="skill-icon-list">
              {group.skills.map((skill) => (
                <div
                  className="skill-icon-card"
                  key={skill.name}
                  title={skill.name}
                  aria-label={skill.name}
                >
                  <span className="skill-symbol">
                    <img
                      className="skill-logo"
                      src={skill.image
                        ? `${process.env.PUBLIC_URL}/${skill.image}`
                        : `https://cdn.simpleicons.org/${skill.icon}/E8EDF5`}
                      alt=""
                      loading="lazy"
                      onLoad={handleIconLoad}
                      onError={handleIconError}
                    />
                    <span
                      className={`skill-fallback skill-fallback-${skill.icon}`}
                      aria-hidden="true"
                    >
                      {skill.fallback}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
