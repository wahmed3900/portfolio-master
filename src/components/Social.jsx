import React from "react";

const SocialShare = [
  {
    iconName: "fa fa-linkedin",
    link: "https://www.linkedin.com/in/waqas-ahmed-558a6a40a/",
  },
  { iconName: "fa fa-github", link: "https://github.com/wahmed3900" },
];

const Social = ({ className = "" }) => {
  return (
    <ul className={`social list-unstyled pt-1 mb-0 ${className}`.trim()}>
      {SocialShare.map((val, i) => (
        <li key={val.link} style={{ animationDelay: `${i * 0.18}s` }}>
          <a href={val.link} target="_blank" rel="noreferrer" aria-label={val.iconName.replace("fa fa-", "")}>
            <i className={val.iconName}></i>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default Social;
