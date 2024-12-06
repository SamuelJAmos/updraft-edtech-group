import Image from "next/image"
import Link from "next/link"
import { FadeIn } from "./fadeIn"
import { teamMembers } from '@/data/team/teamMembers'

export default function Team() {
  return (
    <section id="team" className="scroll-mt-20">
      <div className="py-6 sm:py-12">
        <FadeIn>
          <div className="mx-auto max-w-7xl text-center px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-3xl font-bold tracking-tight text-blue-900 sm:text-5xl">
                Our team
              </h2>
              <p className="mt-4 text-xl leading-8 text-gray-600">
                We’re a dynamic group of individuals who are passionate about what
                we do and dedicated to delivering the best results for our clients.
              </p>
            </div>
            <ul
              role="list"
              className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-8"
            >
              {teamMembers.map((member) => (
                <li key={member.name} className="rounded-2xl bg-slate-200 px-8 py-10">
                  <Link href={`/${member.slug}`}>
                    <Image
                      className="mx-auto h-48 w-48 rounded-full md:h-56 md:w-56"
                      width={400}
                      height={400}
                      src={member.image}
                      alt={member.imageAlt}
                    />
                    <h3 className="mt-6 text-lg font-semibold leading-7 tracking-tight text-gray-900">
                      {member.name}
                    </h3>
                    <p className="text-base leading-6 text-gray-600">{member.role}</p>
                  </Link>
                  <ul role="list" className="mt-6 flex justify-center gap-x-6">
                    <li>
                      <Link
                        href={member.linkedinUrl}
                        className="text-gray-400 hover:text-gray-500"
                        target="_blank" rel="noopener noreferrer"
                      >
                        <span className="sr-only">LinkedIn</span>
                        <svg
                          className="h-5 w-5"
                          aria-hidden="true"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </Link>
                    </li>
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
