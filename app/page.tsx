import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Doctors from '@/components/Doctors'
import Expertise from '@/components/Expertise'
import Stats from '@/components/Stats'
import VisitPrep from '@/components/VisitPrep'
import Values from '@/components/Values'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <Doctors />
      <Expertise />
      <Stats />
      <VisitPrep />
      <Values />
      <Footer />
    </main>
  )
}
