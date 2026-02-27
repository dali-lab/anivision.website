import Header from './components/Header'
import Hero from './components/Hero'
import AccordionSection from './components/Accordion'
import Features from './components/Features'
import VideoSection from './components/VideoSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AccordionSection />
        <Features />
        <VideoSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
