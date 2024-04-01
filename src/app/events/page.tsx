import { type Metadata } from 'next'
// import Link from 'next/link'
import { Button } from '@/components/button'
import { FadeIn } from '@/components/fadeIn'

export const metadata: Metadata = {
  title: 'Events',
  description:
    'Stay up-to-date with the latest events our team will be at!',
  // Change this!
}

const events = [
  {
    id: 1,
    title: 'Boost your conversion rate',
    href: '#',
    description:
      'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel iusto corrupti dicta laboris incididunt.',
    date: 'Mar 16, 2020',
    datetime: '2020-03-16',
  },
  {
    id: 2,
    title: 'Boost your conversion rate',
    href: '#',
    description:
      'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo. Non aliquid explicabo necessitatibus unde. Sed exercitationem placeat consectetur nulla deserunt vel iusto corrupti dicta laboris incididunt.',
    date: 'Mar 18, 2020',
    datetime: '2020-03-16',
  },
  // More posts...
]

// Will need to spilce data so the most recent json addition (higer id) is first

export default function Example() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <FadeIn>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">From the blog</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Learn how to grow your business with our expert advice.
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
                      <a href={event.href}>
                        <span className="absolute inset-0" />
                        {event.title}
                      </a>
                    </h3>
                    <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{event.description}</p>
                    <Button
                      href={event.href}
                      aria-label={`Read more: ${event.title}`}
                      className="mt-8"
                    >
                      Read more
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
