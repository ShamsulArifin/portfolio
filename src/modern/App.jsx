import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import WorkIndex from './components/WorkIndex.jsx'
import Experience from './components/Experience.jsx'
import Explore from './components/Explore.jsx'
import Footer from './components/Footer.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import InteractiveSpheres from './components/InteractiveSpheres.jsx'
import GraphPings from './components/GraphPings.jsx'
import useReveal from './hooks/useReveal.js'
import useVisitorCount from './hooks/useVisitorCount.js'

export default function App() {
  useReveal()
  const visitorCount = useVisitorCount()

  return (
    <>
      <div className="bg-art" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-ring bg-ring--one" />
        <div className="bg-ring bg-ring--two" />
        <div className="bg-ring bg-ring--three" />
        <div className="bg-beam" />
      </div>
      <a className="skip-link" href="#work">Skip to work</a>
      <Header />
      <main id="main">
        <Hero />
        <WorkIndex />
        <Experience />
        <Explore />
      </main>
      <Footer count={visitorCount} />
      <InteractiveSpheres count={visitorCount} />
      <GraphPings />
      <CustomCursor />
    </>
  )
}
