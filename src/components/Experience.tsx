import SystemAnalystExperience from "./SystemAnalystExperience"
import WesclicExperience from "./WesclicExperience"
import SectionHeading from "./SectionHeading"
import { journey } from "../data/journey"
export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          number="03"
          label="Professional journey"
          title="Learning in the real world."
        >
          Experience at the intersection of business, product, and technology.
        </SectionHeading>
        <div className="timeline">
          {journey.map((entry, index) =>
            entry.id === "jababeka" ? (
              <SystemAnalystExperience key={entry.id} entry={entry} />
            ) : (
              <WesclicExperience
                key={entry.id}
                entry={entry}
                number={index + 1}
              />
            ),
          )}
        </div>
      </div>
    </section>
  )
}
