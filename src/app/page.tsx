'use client'

import { Suspense } from 'react'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

import Hero from '@/components/hero'
import Team from '@/components/team'
import Services from '@/components/services'
import Contact from '@/components/contact'

export default function Home() {
  const { scrollTo, searchParams } = useSmoothScroll()

  return (
    <main className="bg-blue-300 dark:bg-blue-950">
      <Suspense fallback={<div>Loading...</div>}>
        {searchParams.get('hash') && <div />}
      </Suspense>
      <Hero />
      <Team />
      <Services />
      <Contact />
    </main>
  )
}