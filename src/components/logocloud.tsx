import Link from 'next/link';
import Image from 'next/image';
import { FadeIn } from "./fadeIn"
import AdaptiveReaderLogo from '@/images/invested/AdaptiveReaderLogo.png';

export default function Example() {
    return (
        <section id="portfolio" className="scroll-mt-20 py-6 sm:py-12">
            <FadeIn>
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="text-center text-lg/8 font-semibold text-gray-900">
                        Our Portfolio
                    </h2>
                    <div className="mx-auto mt-10 grid max-w-lg grid-cols-4 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-6 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
                        <Link href="/AdaptiveReader.pdf" target="_blank" rel="noopener noreferrer">
                            <Image
                                alt="Adaptive Reader"
                                src={AdaptiveReaderLogo}
                                width={158}
                                height={48}
                                className="col-span-2 max-h-12 w-full object-contain lg:col-span-1 cursor-pointer"
                            />
                        </Link>
                    </div>
                </div>
            </FadeIn>
        </section>
    );
}