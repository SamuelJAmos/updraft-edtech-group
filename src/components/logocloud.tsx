import Link from 'next/link';
import Image from 'next/image';
import { FadeIn } from "./fadeIn"
import AdaptiveReaderLogo from '@/images/invested/AdaptiveReaderLogo.png';

export default function Example() {
    return (
        <section id="portfolio" className="scroll-mt-20 py-6 sm:py-12">
            <FadeIn>
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="text-center text-3xl font-bold tracking-tight text-blue-900 sm:text-5xl">
                        Our Portfolio
                    </h2>
                    <div className="mx-auto mt-10 grid grid-cols-1 gap-x-8 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
                        <Link href="/AdaptiveReader.pdf" target="_blank" rel="noopener noreferrer">
                            <Image
                                alt="Adaptive Reader"
                                src={AdaptiveReaderLogo}
                                width={1470}
                                height={270}
                                className="rounded-lg border-2 border-sky-400 cursor-pointer"
                            />
                        </Link>
                    </div>
                </div>
            </FadeIn>
        </section>
    );
}