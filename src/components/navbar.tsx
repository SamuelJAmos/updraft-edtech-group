'use client'

import { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import updraftLogo from '@/images/logo/updraftLogo.svg'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

// Navigation links will be for the MAIN page
// button on the right will be for events
// Discuss the ORDER in which these links should appear.
// What story/journey do we want?
// Initial thoughts Services -> Team -> About Us -> Contact

// Remove services -> move About to the services section

const navigation = [
  { name: 'About Us', href: '/#about-us' },
  { name: 'Team', href: '/#team' },
  { name: 'Services', href: '/#services' },
  { name: 'Contact', href: '/#contact-us' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const { scrollTo } = useSmoothScroll()

  const handleLinkClick = (href: string) => {
    if (pathname !== '/') {
      router.push(href)
    } else {
      const id = href.slice(2)
      scrollTo(id)
    }
  }

  return (
    <header className="sticky top-0 z-10 bg-slate-400">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <Image
              className="h-12 w-auto"
              src={updraftLogo}
              alt="Updraft Education Group"
            />
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-semibold leading-6 text-gray-900"
              onClick={(e) => {
                e.preventDefault()
                handleLinkClick(item.href)
              }}
            >
              {item.name}
            </Link>
          ))}
          {/* This tag can be for events. It can be shown once there are events. */}
          {/* Is it okay to just leave it as events??? */}
          {/* If so, we can display the MOST current event... Show example on hero component */}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link
            href="/events"
            className="text-sm font-semibold leading-6 text-gray-900"
          >
            Events <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </nav>
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-10" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <Image
                className="h-12 w-auto"
                src={updraftLogo}
                alt="Updraft Education Group"
              />
            </Link>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="py-6">
                <Link
                  href="/events"
                  className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  Events
                </Link>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  )
}
