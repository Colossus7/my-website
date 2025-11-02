import React,{useRef} from "react";
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {useGSAP} from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  const project1Ref = useRef(null);
  const project2Ref = useRef(null);
  const project3Ref = useRef(null);
  useGSAP(() => {
      const projects = [project1Ref.current, project2Ref.current, project3Ref.current];

      projects.forEach((card, index) => {
      gsap.fromTo(card,{
        y:50,
        opacity: 0
      },
      {
        y:0,
        opacity: 1,
        duration: 1,
        delay: 0.3 * (index + 1),
        scrollTrigger: {
          trigger: card,
          start: 'top bottom-=100'
        }
      }
    )
  })


  gsap.fromTo(sectionRef.current,
    {opacity:0},
    {opacity:1, duration:1}
  )
},[])

  return (
    <section id="work" ref={sectionRef} className="scroll-mt-32 app-showcase" >
      <div className="w-full">
        <div className="show-case-layout">
          {/*Left*/}
          <div className="first-project-wrapper" ref={project1Ref}>
            <div className="image-wrapper">
              <img src="/images/project4.PNG" alt="Bowling"/>

            </div>
            <div className="text-content">
              <h2>This 3D bowling alley static scene is built by using Three.js as part of my practice in Computer Graphics</h2>
              <p>This mini project use both HTML and JavaScript while also using WebGL for 3D modelling.</p>
              <p>This scene consist of a bowling ball, pins(which are using more than one geometries), floor(by plane geometry with texture,
              shadows, and some lighting. It also applies some rendering techniques by setup camera, material texture and some shadow mapping.
              </p>
            </div>

          </div>
          {/*Right*/}
          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={project2Ref}>
            <div className="image-wrapper bg-[#ffefdb]">
              <img src="/images/Tanaka.jpg" alt="Guitar Online Store"/>
            </div>
            <h2>Tanaka Guitar</h2>
          </div>
            <div className="project" ref={project3Ref}>
              <div className="image-wrapper bg-[#ffefdb]">
                <img src="/images/AXForTreasure.png" alt="AxforTreasure Final Game Scene"/>
              </div>
              <h2>AXForTreasure Final Game Scene</h2>
            </div>
        </div>
       </div>
      </div>
    </section>
  )
}
export default ShowcaseSection
