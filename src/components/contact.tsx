import { FadeIn } from "./fadeIn";

export default function Contact() {
  return (
    <section id="contact-us" className="scroll-mt-20 py-6 sm:py-12">
      <FadeIn>
        <div className="mx-auto max-w-7xl text-center px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-16 divide-y divide-gray-100 lg:mx-0 lg:max-w-none">
            <div className="grid grid-cols-1 gap-x-8 gap-y-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-5xl text-blue-900">
                  Contact
                </h2>
                {/* <p className="mt-4 leading-7 text-gray-600">
                  Download our flyer here.
                </p> */}
                <a href="/flyer.pdf" download className="mt-4 leading-7 text-gray-600 underline hover:text-gray-800">
  Download our flyer here.
</a>
              </div>
              <div className="flex justify-center ">
              <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSeiJ7IQ8jcPHGq2wuoS_eYFDavXf4WiluEykNAAGNneaOnKmA/viewform?embedded=true" width="640" height="1600" frameBorder="0" marginHeight={0} marginWidth={0}>Loading…</iframe>
                {/* <div className="rounded-2xl bg-gray-50 p-10 px-20">
                  <h3 className="text-base font-semibold leading-7 text-gray-900">
                    Inquire more
                  </h3>
                  <dl className="mt-3 space-y-1 text-sm leading-6 text-gray-600">
                    <div>
                      <dt className="sr-only">Inquire more</dt>
                      <dd>
                        <a
                          className="font-semibold text-indigo-600"
                          href="mailto:collaborate@example.com"
                        >
                          inquire@updraftExample.com
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
