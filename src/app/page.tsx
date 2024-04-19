'use client'

import Hero from '@/components/hero'
import Team from '@/components/team'
import Services from '@/components/services'
import Contact from '@/components/contact'

import { Suspense } from "react"

export default function Home() {
  return (
    <main className="bg-blue-300 dark:bg-blue-950">
      <Suspense fallback={<p>Loading...</p>}>
        <Hero />
      </Suspense>
      <Suspense fallback={<p>Loading...</p>}>
        <Team />
      </Suspense>
      <Suspense fallback={<p>Loading...</p>}>
        <Services />
      </Suspense>
      <Suspense fallback={<p>Loading...</p>}>
        <Contact />
      </Suspense>
    </main>
  )
}
