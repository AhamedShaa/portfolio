import Hero from '../sections/Hero'
import Marquee from '../components/Marquee'
import About from '../sections/About'
import FeaturedWork from '../sections/FeaturedWork'
import Capabilities from '../sections/Capabilities'
import Journey from '../sections/Journey'
import Skills from '../sections/Skills'
import Contact from '../sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <FeaturedWork />
      <Capabilities />
      <Journey />
      <Skills />
      <Contact />
    </>
  )
}
