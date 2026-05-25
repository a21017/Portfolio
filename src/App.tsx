import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { Tools } from './components/Tools'
import { Cases } from './components/Cases'
import { Why } from './components/Why'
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
        <Cases />
        <Why />
        <BigCta />
      </main>
      <Footer />
    </>
  )
}
