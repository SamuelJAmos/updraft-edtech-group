import Hero from '@/components/hero'
import Team from '@/components/team'
import Services from '@/components/services'
import Contact from '@/components/contact'

export default function Home() {

  return (
    <main className="bg-blue-300 dark:bg-blue-950">
      <Hero />
      <Team />
      <Services />
      <Contact />
    </main>
  )
}