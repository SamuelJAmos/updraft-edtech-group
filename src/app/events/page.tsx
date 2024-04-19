import { type Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { Button } from '@/components/button'
import { FadeIn } from '@/components/fadeIn'
import { events } from '@/data/events/events'

export const metadata: Metadata = {
  title: 'Events',
  description:
    'Stay up-to-date with the latest events our team will be at!',
  // Change this!
}



export default function Events() {
  return (
    <section className="bg-blue-300 dark:bg-blue-950 py-24 sm:py-32">
      <Suspense fallback={<p>Loading...</p>}>
        <FadeIn>
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Events</h2>
              <p className="mt-2 text-lg leading-8 text-gray-600">
                See what events the Updraft Edtech team will be at!
              </p>
              <div className="mt-10 space-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16">
                {events.map((event) => (
                  <article key={event.id} className="flex max-w-xl flex-col items-start justify-between">
                    <div className="flex items-center gap-x-4 text-xs">
                      <time dateTime={event.datetime} className="text-gray-500">
                        {event.date}
                      </time>
                    </div>
                    <div className="group relative">
                      <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                        <Link href={event.href} target="_blank" rel="noopener noreferrer">
                          <span className="absolute inset-0" />
                          {event.title}
                        </Link>
                      </h3>
                      <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{event.description}</p>
                    </div>
                    <Button
                      href={event.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read more: ${event.title}`}
                      className="mt-8"
                    >
                      Read more
                    </Button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </Suspense>
    </section>
  )
}
