import { Container } from "./container";
import { FadeIn } from "./fadeIn";

export default function Hero() {
  return (
    <>
      <Container as="section" id="about-us">
        <FadeIn>
          <div className="relative isolate px-6 lg:px-8">
            <div className="mx-auto max-w-2xl py-24 sm:py-32 lg:py-56">
              <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                  About Updraft Education Group
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  The Updraft Edtech Group was formed with the mission of providing
                  financial and intellectual capital to promising companies in the
                  education and EdTech communities. We chose the name Updraft as we
                  deliver an upward current of tangible resources to help businesses
                  reach their full potential. Our group brings together a broad
                  spectrum of skills and expertise in every segment of business
                  development, operations, and merger and acquisition transactions.
                  Each member of Updraft is a recognized leader in our field and
                  collectively, we have almost 400 years of hands-on experience in
                  growing and sustaining successful companies.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </>
  )
}
