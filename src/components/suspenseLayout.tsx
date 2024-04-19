'use client'

import { Suspense } from 'react'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'


export default function SuspenseLayout() {
    const { scrollTo, searchParams } = useSmoothScroll()
    return (
        <Suspense fallback={<div>Loading...</div>}>
            {searchParams.get('hash') && <div />}
        </Suspense>
    )
}
