import { useState } from "react"
import Carousel from "./Carousel"
import Lightbox from "./Lightbox"
import { internshipPhotos } from "../data/internshipPhotos"
export default function InternshipPhotos() {
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <div className="internship-photos">
      <p className="eyebrow">THE PEOPLE BEHIND THE PROCESS</p>
      <h4>Internship moments.</h4>
      <Carousel
        autoPlay
        paused={selected !== null}
        items={internshipPhotos}
        label="Internship group photos"
        onExpand={setSelected}
      />
      {selected !== null && (
        <Lightbox
          items={internshipPhotos}
          index={selected}
          onChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}
