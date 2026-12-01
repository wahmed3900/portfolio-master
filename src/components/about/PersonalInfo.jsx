import React from "react";

const personalInfoContent = [
  { meta: "first name", metaInfo: "Waqas" },
  { meta: "last name", metaInfo: "Ahmed" },
  { meta: "Location", metaInfo: "Sacramento, CA" },
  { meta: "Phone", metaInfo: "+1 279-292-2348" },
  { meta: "Email", metaInfo: "wahmed07860786@gmail.com" },
];

const PersonalInfo = () => {
  return (
    <ul className="about-list list-unstyled open-sans-font">
      {personalInfoContent.map((val) => (
        <li key={`${val.meta}-${val.metaInfo}`}>
          <span className="title">{val.meta}: </span>
          <span className="value d-block d-sm-inline-block d-lg-block d-xl-inline-block">
            {val.metaInfo}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default PersonalInfo;
