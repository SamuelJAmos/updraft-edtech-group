import Image from "next/image"

import berjAikian from '@/images/team/ba-v1-headshot.png'
import chuckAmos from '@/images/team/ca-v1-headshot.png'
import scottAnderson from '@/images/team/sa-v1-headshot.png'
import toddBrekhus from '@/images/team/tb-v1-headshot.png'
import debDevries from '@/images/team/dd-v1-headshot.png'
import kathyHurley from '@/images/team/kh-v1-headshot.png'
import chadJohnson from '@/images/team/cj-v1-headshot.png'
import lilKellogg from '@/images/team/lk-v1-headshot.png'
import scottKinney from '@/images/team/sk-v1-headshot.png'
import dustyMoore from '@/images/team/dm-v1-headshot.png'
import jeffPatterson from '@/images/team/jp-v1-headshot.png'
import benPowell from '@/images/team/bp-v1-headshot.png'
import Link from "next/link"

const people = [
  {
    name: 'Berj Akian',
    role: 'CEO and Founder, ClassLink',
    image: berjAikian,
    imageAlt: 'Berj Akian',
    href: 'Berj-Akian',
    linkedinUrl: '#',
  },
  {
    name: 'Chuck Amos',
    role: 'CEO, The Amos Group',
    image: chuckAmos,
    imageAlt: 'Chuck Amos',
    href: 'Chuck-Amos',
    linkedinUrl: '#',
  },
  {
    name: 'Scott Anderson',
    role: 'J.D. and C.P.A.',
    image: scottAnderson,
    imageAlt: 'Scott Anderson',
    href: 'Scott-Anderson',
    linkedinUrl: '#',
  },
  {
    name: 'Todd Brekhus',
    role: 'Product and Strategy Executive, Renaissance',
    image: toddBrekhus,
    imageAlt: 'Todd Brekhus',
    href: 'Todd-Brekhus',
    linkedinUrl: '#',
  },
  {
    name: 'Deb DeVries',
    role: 'Consultant, Garwoods, LLC',
    image: debDevries,
    imageAlt: 'Deb DeVries',
    href: 'Deb-DeVries',
    linkedinUrl: '#',
  },
  {
    name: 'Kathy Hurley',
    role: 'Consultant, !Need company name!',
    image: kathyHurley,
    imageAlt: 'Kathy Hurley',
    href: 'Kathy-Hurley',
    linkedinUrl: '#',
  },
  {
    name: 'Chad Johnson',
    role: 'Investment Banking, Cherry Tree',
    image: chadJohnson,
    imageAlt: 'Chad Johnson',
    href: 'Chad-Johnson',
    linkedinUrl: '#',
  },
  {
    name: 'Lil Kellogg',
    role: 'Consultant, Kellogg Consulting',
    image: lilKellogg,
    imageAlt: 'Lil Kellogg',
    href: 'Lil-Kellogg',
    linkedinUrl: '#',
  },
  {
    name: 'Scott Kinney',
    // The role is a little long causing the linkedin icons placement to be off, ask about this...
    role: 'Operating Consultant and former CEO Discovery Education',
    image: scottKinney,
    imageAlt: 'Scott Kinney',
    href: 'Scott-Kinney',
    linkedinUrl: '#',
  },
  {
    name: 'Dusty Moore',
    role: 'CEO, iCEV',
    image: dustyMoore,
    imageAlt: 'Dusty Moore',
    href: 'Dusty-Moore',
    linkedinUrl: '#',
  },
  {
    name: 'Jeff Patterson',
    role: 'CEO and Founder, Gaggle',
    image: jeffPatterson,
    imageAlt: 'Jeff Patterson',
    href: 'Jeff-Patterson',
    linkedinUrl: '#',
  },
  {
    name: 'Ben Powell',
    role: 'Managing Director, EdBD Group',
    image: benPowell,
    imageAlt: 'Ben Powell',
    href: 'Ben-Powell',
    linkedinUrl: '#',
  },
  // More people...
]

export default function Team() {
  return (
    <section id="team" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div id="team" className="mx-auto max-w-2xl pt-3 lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our team
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We’re a dynamic group of individuals who are passionate about what
            we do and dedicated to delivering the best results for our clients.
          </p>
        </div>
        <ul
          role="list"
          className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3"
        >
          {people.map((person) => (
            <li key={person.name}>
              <Link href={person.href}>
                <Image
                  className="aspect-[3/2] w-full rounded-2xl object-cover"
                  src={person.image}
                  alt={person.imageAlt}
                />
                <h3 className="mt-6 text-lg font-semibold leading-8 tracking-tight text-gray-900">
                  {person.name}
                </h3>
              </Link>
              <p className="text-base leading-7 text-gray-600">{person.role}</p>
              <ul role="list" className="mt-6 flex gap-x-6">
                <li>
                  <a
                    href={person.linkedinUrl}
                    className="text-gray-400 hover:text-gray-500"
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
                  </a>
                </li>
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
