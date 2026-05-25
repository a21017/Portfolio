import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { Tools } from './components/Tools'
import { OurWork } from './components/OurWork'
import { Why } from './components/Why'
import { Team } from './components/Team'
import { BigCta } from './components/BigCta'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Process />
        <Tools />
        <OurWork />
        <Why />
        <Team />
        <BigCta />
      </main>
      <Footer />
    </>
  )
}
