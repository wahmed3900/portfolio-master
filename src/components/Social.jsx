import React from "react";

const SocialShare = [
  {
    iconName: "fa fa-linkedin",
    link: "https://www.linkedin.com/in/waqas-ahmed-558a6a40a/",
  },
  { iconName: "fa fa-github", link: "https://github.com/wahmed3900" },
  { label: "X", link: "https://x.com/AWaqus" },
];

const Social = ({ className = "" }) => {
  return (
    <ul className={`social list-unstyled pt-1 mb-0 ${className}`.trim()}>
      {SocialShare.map((val, i) => (
        <li key={val.link} style={{ animationDelay: `${i * 0.18}s` }}>
          <a href={val.link} target="_blank" rel="noreferrer" aria-label={val.label || val.iconName.replace("fa fa-", "")}>
            {val.iconName ? (
              <i className={val.iconName}></i>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.153h7.594l5.243 6.932 6.064-6.932zm-1.29 19.49h2.039L6.486 3.24H4.298z" />
              </svg>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default Social;
