import React from "react";

const achievementsContent = [
  { title: "8+", subTitle1: "years of", subTitle2: "experience" },
  { title: "5+", subTitle1: "AI-powered", subTitle2: "applications" },
];

const Achievements = () => {
  return (
    <div className="row">
      {achievementsContent.map((val) => (
        <div className="col-6" key={`${val.title}-${val.subTitle2}`}>
          <div className="box-stats with-margin">
            <h3 className="poppins-font position-relative">{val.title}</h3>
            <p className="open-sans-font m-0 position-relative text-uppercase">
              {val.subTitle1} <span className="d-block">{val.subTitle2}</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Achievements;
