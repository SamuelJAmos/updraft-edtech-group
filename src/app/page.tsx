import Hero from '@/components/hero'
import Team from '@/components/team'
import Services from '@/components/services'
import Contact from '@/components/contact'
import SuspenseLayout from "@/components/suspenseLayout"

export default function Home() {

  return (
    <main className="bg-blue-300 dark:bg-blue-950">
      <SuspenseLayout />
      <Hero />
      <Team />
      <Services />
      <Contact />
    </main>
  )
}