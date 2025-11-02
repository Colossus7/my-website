import React from 'react'
import {TitleHeader} from "../components/TitleHeader.jsx";
import {techStackIcons} from "../constants/index.js";
import TechIcon from "../components/Models/TechLogos/TechIcon.jsx";

const TechStack = () => {
  return (
    <div id ="skills" className="flex-center
    section-padding">
      {/*<div className="w-full h-full md:px-10 px-5">*/} {/*Original Code from Adrian*/}
      <div className="w-full h-full px-6 md:px-12 py-10">
        <TitleHeader
        title="Technical Skills That I Have"
        sub="🤝 My Tech Stack And Tools I use"
        />
        <div className="tech-grid">
          {techStackIcons.map((icon) => (
            // <div key={icon.name} className="card-border tech-card relative overflow-hidden
            // group xl:rounded-full rounded-lg"> //from Adrian source
            <div key={icon.name} className="card-border tech-card relative overflow-hidden group rounded-xl mt-10">
              <div className="tech-card-animated-bg"/>
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                <TechIcon model={icon}/>
                  </div>
              <div className="padding-x w-full">
              <p>{icon.name}</p>
              </div>

                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default TechStack
