import { useEffect } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function ContactSection() {
  const ref = useScrollReveal()

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://server.fillout.com/embed/v1/'
    script.async = true
    document.body.appendChild(script)
    return () => document.body.removeChild(script)
  }, [])

  return (
    <section
      className="relative py-24 md:py-32 px-6 md:px-10 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/assets/forest-bg.png)' }}
    >
      <div className="absolute inset-0 bg-charcoal/15" />

      <div ref={ref} className="reveal relative z-10 max-w-[694px] mx-auto">
        <div className="bg-black/50 backdrop-blur-sm rounded-[45px] p-10 md:p-14 text-center">
          <h2 className="font-display font-semibold text-2xl md:text-[35px] uppercase tracking-[-0.05em] text-beige mb-4 leading-tight">
            Subscribe for Updates
          </h2>
          <p className="font-mono text-sm md:text-[19px] md:leading-[1.5] text-beige leading-relaxed mb-8 max-w-[500px] mx-auto">
            Get ready to dive into a world of non-human centric experiences and expand your view of the world through our fully immersive learning experience. Sign up now for exclusive updates!
          </p>

          <div
            data-fillout-id="78qD2ywSious"
            data-fillout-embed-type="standard"
            data-fillout-inherit-parameters
            data-fillout-dynamic-resize
            data-fillout-domain="forms.dali.dartmouth.edu"
            style={{ width: '100%' }}
          />
        </div>
      </div>
    </section>
  )
}
