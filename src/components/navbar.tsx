'use client'

import { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import updraftLogo from '@/images/logo/updraftLogo.svg'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

const navigation = [
  { name: 'About Us', href: '/#about-us' },
  { name: 'Team', href: '/#team' },
  { name: 'Our Value', href: '/#our-value' },
  { name: 'Strategy', href: '/#strategy' },
  { name: 'Contact', href: '/#contact-us' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const { scrollTo } = useSmoothScroll()

  const handleLinkClick = (href: string) => {
    const id = href.slice(2)
    if (pathname !== '/') {
      router.push(`/?hash=${id}`)
    } else {
      scrollTo(id)
    }
  }

  return (
    <header className="sticky top-0 z-10 bg-slate-300">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          
        </div>
        <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Your Company</span>
            <Image
              className="h-14 w-auto"
              src={updraftLogo}
              alt="Updraft Education Group"
            />
          </Link>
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
        

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <div className="lg:flex lg:gap-x-12">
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
          </div>
          {/* <Link
            href="/events"
            className="text-sm font-semibold leading-6 text-gray-900"
          >
            Events <span aria-hidden="true">&rarr;</span>
          </Link> */}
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
                className="h-11 w-auto"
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
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.href)
                      setMobileMenuOpen(false)
                    }}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="py-6">
                <Link
                  href="/events"
                  className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  onClick={() => setMobileMenuOpen(false)}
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
