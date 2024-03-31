import { CheckIcon } from '@heroicons/react/20/solid'
import { Container } from "./container"
import { FadeIn } from "./fadeIn"

const features = [
  {
    name: 'Invite team members',
    description:
      'Rerum repellat labore necessitatibus reprehenderit molestiae praesentium.',
  },
  {
    name: 'List view',
    description:
      'Corporis asperiores ea nulla temporibus asperiores non tempore assumenda aut.',
  },
  {
    name: 'Keyboard shortcuts',
    description:
      'In sit qui aliquid deleniti et. Ad nobis sunt omnis. Quo sapiente dicta laboriosam.',
  },
  {
    name: 'Calendars',
    description:
      'Sed rerum sunt dignissimos ullam. Iusto iure occaecati voluptate eligendi fugiat sequi.',
  },
  {
    name: 'Notifications',
    description:
      'Quos inventore harum enim nesciunt. Aut repellat rerum omnis adipisci.',
  },
  {
    name: 'Boards',
    description:
      'Quae sit sunt excepturi fugit veniam voluptatem ipsum commodi.',
  },
  {
    name: 'Reporting',
    description:
      'Eos laudantium repellat sed architecto earum unde incidunt. Illum sit dolores voluptatem.',
  },
  {
    name: 'Mobile app',
    description:
      'Nulla est saepe accusamus nostrum est est. Fugit voluptatum omnis quidem voluptatem.',
  },
]

export default function Services() {
  return (
    <>
      <Container as="section" id="services" className="py-12 sm:py-24">
        <FadeIn>
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className=" px-6 lg:px-8">
              <div id="services" className="mx-auto max-w-2xl text-center">
                <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                  Services
                </h2>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui
                  lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat
                  fugiat aliqua.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
              <dl className="col-span-2 grid grid-cols-1 gap-x-8 gap-y-10 text-base leading-7 text-gray-600 sm:grid-cols-2 lg:gap-y-16">
                {features.map((feature) => (
                  <div key={feature.name} className="relative pl-9">
                    <dt className="font-semibold text-gray-900">
                      <CheckIcon
                        className="absolute left-0 top-1 h-5 w-5 text-indigo-500"
                        aria-hidden="true"
                      />
                      {feature.name}
                    </dt>
                    <dd className="mt-2">{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </FadeIn>
      </Container>
    </>
  )
}
