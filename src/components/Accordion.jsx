import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const items = [
  {
    title: 'The Problem',
    content:
      'Our view of the world is very human-centric, limiting our understanding of the earth to the human experience. Animals, on the other hand, perceive the world in a fundamentally different way. Most often, this kind of knowledge is taught in classroom settings with through textbooks or other forms of more passive learning. So how can we translate this information into an engaging educational tool that could help us see the world as it is seen by animals.',
  },
  {
    title: 'The Solution: Anivision',
    content:
      'Anivision is a scientific virtual reality platform that lets users explore and compare their experiences to that of animals with extreme adaptations — like the tarsier\'s night-vision eyes or the honey bee\'s ultraviolet sight. In the VR world, users can toggle between a human and animal view as they explore different habitats, encouraging a self-motivated learning experience. Paired with educational materials to facilitate the activity, Anivision brings classroom concepts into the context of personal experience, forming a fully immersive learning experience.',
  },
  {
    title: 'The Impact',
    content:
      'Anivision expands our understanding of the world to include non-human-centric experiences, provides a novel, immersive, and engaging platform for learning, and provokes exploration of the world from different perspectives.',
  },
]

export default function AccordionSection() {
  const [openIndex, setOpenIndex] = useState(-1)
  const sectionRef = useScrollReveal({ threshold: 0.1 })

  return (
    <section className="bg-charcoal text-beige py-24 md:py-32 px-6 md:px-10">
      <div ref={sectionRef} className="reveal max-w-[800px] mx-auto">
        <h2 className="font-display font-semibold text-6xl md:text-[96px] uppercase tracking-[-0.05em] text-center mb-12 md:mb-16 leading-[0.96]">
          Anivision
        </h2>

        <div className="space-y-0">
          {items.map((item, i) => (
            <div key={i} className="border-t border-beige/30 last:border-b">
              <button
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className="w-full flex items-center justify-between py-4 md:py-5 text-left group cursor-pointer"
              >
                <span className="font-mono text-base md:text-[24px] text-beige/90 group-hover:text-beige transition-colors">
                  {item.title}
                </span>
                <span className="font-mono text-lg md:text-2xl text-beige/60 ml-4 flex-shrink-0 transition-transform duration-300">
                  {openIndex === i ? '−' : '+'}
                </span>
              </button>

              <div
                className={`accordion-content ${openIndex === i ? 'open' : ''}`}
              >
                <p className="font-mono text-base md:text-[24px] leading-relaxed text-beige/80 pb-6 md:pb-8 pl-0 md:pl-8 max-w-[600px]">
                  {item.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
