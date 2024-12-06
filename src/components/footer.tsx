'use client'

import Link from 'next/link'
const navigation = {
  main: [
    { name: 'Home', href: '/' },
    { name: 'Team', href: '/#team' },
    { name: 'Our Value', href: '/#our-value' },
    { name: 'Strategy', href: '/#strategy' },
    { name: 'Contact', href: '/#contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-7xl overflow-hidden px-6 py-20 sm:py-24 lg:px-8">
        <nav
          className="-mb-6 columns-3 sm:flex sm:justify-center sm:space-x-12" aria-label="Footer"
        >
          {navigation.main.map((item) => (
            <div key={item.name} className="pb-6">
              <Link
                className="text-sm leading-6 text-gray-600 hover:text-gray-900"
                href={item.href}
              >
                {item.name}
              </Link>
            </div>
          ))}
        </nav>
        <p className="mt-10 text-center text-xs leading-5 text-gray-500">
          &copy; 2024 Updraft EdTech Group LLC. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
