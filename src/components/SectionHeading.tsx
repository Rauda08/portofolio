import type { ReactNode } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
export default function SectionHeading({number,label,title,children}:{number:string;label:string;title:string;children?:ReactNode}){const ref=useScrollReveal();return <div ref={ref} className="section-heading reveal"><div><p className="eyebrow"><span className="section-number">{number} /</span>{label}</p><h2>{title}</h2></div>{children&&<p>{children}</p>}</div>}
