import { useState } from 'react'
import SectionHeading from './SectionHeading'
import SystemAnalysisWorkflow from './SystemAnalysisWorkflow'
const expertise=[{name:'System Analysis',intro:'Making complexity understandable.',description:'Translate business processes into clear requirements and structured system documentation.',skills:['Business Process Analysis','SDLC','BRD','UML','Flowchart','ERD','SRS'],steps:['Business needs','Requirements','System blueprint']},{name:'UI/UX Design',intro:'A clear path for every user.',description:'Connect user needs with thoughtful flows, responsive interfaces, and interactive prototypes.',skills:['Figma','Wireframing','Prototyping','User Flows','Responsive Design'],steps:['User flows','Wireframes','Prototype']},{name:'Full-Stack Development',intro:'From a blueprint to a working product.',description:'Build connected interfaces, application logic, and databases for practical web applications.',skills:['React','Vite','Laravel','PHP','MySQL','REST API Integration'],steps:['React interface','Laravel API','MySQL database']}]
export default function WhatIDo() {
  const [active, setActive] = useState<number | null>(0)
  return (
    <section id="skills" className="section expertise-section">
      <div className="container">
        <SectionHeading number="02" label="Core expertise" title="Three disciplines. One connected process.">
          From defining the right problem to building a solution that works.
        </SectionHeading>
        <div className="expertise-options expertise-accordion" aria-label="Expertise areas">
          {expertise.map((item, index) => (
            <div key={item.name}>
              <button
                id={`expertise-trigger-${index}`}
                aria-expanded={active === index}
                aria-controls={`expertise-detail-${index}`}
                onClick={() => setActive(active === index ? null : index)}
              >
                <span className="mono">0{index + 1}</span>
                <span>{item.name}</span>
                <span aria-hidden="true">{active === index ? "?" : "+"}</span>
              </button>
              {active === index && (
                <div className="expertise-detail" id={`expertise-detail-${index}`} role="region" aria-labelledby={`expertise-trigger-${index}`}>
                  <p className="eyebrow">{item.name}</p>
                  <h3>{item.intro}</h3>
                  <p>{item.description}</p>
                  {index === 0 ? <SystemAnalysisWorkflow /> : <div className="process-diagram" aria-label={`${item.name} process`}>
                    {item.steps.map((step, stepIndex) => (
                      <div key={step}>
                        <span className="mono">0{stepIndex + 1}</span>
                        <span>{step}</span>
                        {stepIndex < 2 && <span aria-hidden="true">?</span>}
                      </div>
                    ))}
                  </div>}
                  <div className="tags">{item.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
