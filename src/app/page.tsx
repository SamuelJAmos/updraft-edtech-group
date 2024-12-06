import Hero from '@/components/hero'
import Invested from '@/components/logocloud'
import Team from '@/components/team'
import Services from '@/components/services'
import Strategy from "@/components/strategy"
import Contact from '@/components/contact'

export default function Home() {

  return (
    <main className="bg-blue-50">
      <Hero />
      <Invested />
      <Team />
      <Services />
      <Strategy />
      <Contact />
    </main>
  )
}