import { useScrollReveal } from '../hooks/useScrollReveal'

function CircleImage({ illustration, vrScreenshot, altIllustration, altVR }) {
  return (
    <div className="relative w-full aspect-square max-w-[482px] mx-auto group cursor-pointer">
      {/* VR screenshot (bottom layer - revealed on hover) */}
      <img
        src={vrScreenshot}
        alt={altVR}
        className="absolute inset-0 w-full h-full object-cover rounded-full"
      />
      {/* Illustration (top layer - fades out on hover) */}
      <img
        src={illustration}
        alt={altIllustration}
        className="absolute inset-0 w-full h-full object-cover rounded-full transition-opacity duration-500 ease-in-out group-hover:opacity-0"
      />
    </div>
  )
}

export default function Features() {
  const leftRef = useScrollReveal()
  const rightRef = useScrollReveal({ threshold: 0.2 })

  return (
    <section className="bg-beige py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1100px] mx-auto">
        {/* Section header */}
        <h2 className="font-display font-semibold text-2xl md:text-[37px] uppercase tracking-[-0.05em] leading-none text-charcoal mb-12 md:mb-20 text-center md:text-left">
          Discover <span className="italic">NEW</span> animals…
        </h2>

        {/* Two circular image cards side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-20">
          {/* Left card - Snake */}
          <div ref={leftRef} className="reveal flex flex-col items-center">
            <CircleImage
              illustration="/assets/animal-left.png"
              vrScreenshot="/assets/animal-left-bg.png"
              altIllustration="Snake illustration with tropical plants"
              altVR="Snake UV vision - blue forest scene"
            />
          </div>

          {/* Right card - Tarsier */}
          <div ref={rightRef} className="reveal flex flex-col items-center">
            <CircleImage
              illustration="/assets/animal-right.png"
              vrScreenshot="/assets/animal-right-bg.png"
              altIllustration="Tarsier illustration with tropical plants"
              altVR="Tarsier night vision - dark forest scene"
            />
          </div>
        </div>

        {/* Bottom text */}
        <h3 className="font-display font-semibold text-2xl md:text-[39px] uppercase tracking-[-0.05em] leading-none text-charcoal text-center md:text-right">
          …experience their <span className="italic">SENSES</span>…
        </h3>
      </div>
    </section>
  )
}
