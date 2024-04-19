import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { smoothScroll } from '@/lib/smoothScroll'

export const useSmoothScroll = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    const hash = searchParams.get('hash')
    if (hash) {
      smoothScroll(`#${hash}`, 100)
      history.replaceState(null, '', pathname)
    }
  }, [pathname, searchParams])

  const scrollTo = (id: string) => {
    smoothScroll(`#${id}`, 100)
  }

  return { scrollTo, searchParams }
}
