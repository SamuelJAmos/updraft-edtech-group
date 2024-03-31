import Hero from '@/components/hero'
import Team from '@/components/team'
import Services from '@/components/services'
import Contact from '@/components/contact'

// Discuss padding changes between sections...

// Bug to fix with linking... just display home instead of the section but direct user to the section! 
// To replicate go to events then click team then click contact and the team /href will be displayed in the url

// Fix contact section... the boxes seem to be too big

export default function Home() {
  return (
    <main className="bg-slate-100">
      <Hero />
      <Team />
      <Services />
      <Contact />
    </main>
  )
}
