import { useRef, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function VideoSection() {
  const sectionRef = useScrollReveal()
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  return (
    <section className="bg-charcoal py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[900px] mx-auto">
        <h2
          ref={sectionRef}
          className="reveal font-display font-semibold text-2xl md:text-[38px] uppercase tracking-[-0.05em] leading-none text-beige text-center mb-12 md:mb-16"
        >
          …AND PLAY THE <span className="italic">GAME!</span>
        </h2>

        {/* Video player */}
        <div className="video-wrapper relative bg-black rounded-lg overflow-hidden shadow-2xl aspect-video">
          {/* Quote overlay on solid black - shown before playing */}
          {!isPlaying && (
            <button
              onClick={handlePlayClick}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black text-beige px-8 cursor-pointer group"
              aria-label="Play video"
            >
              <p className="font-mono text-center text-sm md:text-base italic leading-relaxed max-w-[500px] mb-2">
                "Every animal has its own sensory world, its own thin slice of the fullness of reality."
              </p>
              <p className="font-display font-bold text-base md:text-lg mb-8">
                Ed Yong
              </p>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-beige/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-beige/30 transition-colors">
                <svg className="w-6 h-6 md:w-8 md:h-8 text-beige ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </button>
          )}

          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            controls={isPlaying}
            playsInline
            preload="auto"
            onEnded={() => setIsPlaying(false)}
            onPause={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
          >
            {/* Video source - replace with Cloudinary URL when available */}
            <source src="/assets/trailer.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  )
}
