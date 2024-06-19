import React from 'react'
import { FadeIn } from "./fadeIn"


export default function Strategy() {
  return (
    <section id="strategy" className="py-6 sm:py-12">
        <FadeIn>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className=" px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-blue-900 dark:text-blue-400 sm:text-5xl">
                Strategy
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-blue-200">
                At Updraft EdTech Group, we invest in venture-stage companies within the PreK-12 market, driven by a vision to transform the mission and business of education. We seek companies that have demonstrated robust customer engagement and offer a strong, innovative product value proposition. Our focus is on emerging technology companies with the potential to create new markets or introduce disruptive technologies that address stale niches in the education sector.
              </p>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-blue-200">
                We are dedicated to partnering with companies that not only have the potential for significant growth but also have a meaningful impact on the educational landscape.
              </p>
            </div>
          </div>
        </div>
        </FadeIn>
    </section>
  )
}
