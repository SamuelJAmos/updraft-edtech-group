import { FadeIn } from "./fadeIn"

const features = [
  {
    name: 'Deep U.S. and global education industry knowledge – over 400 years combined'
  },
  {
    name: 'Overall company management with CEO, President, and General Manager experience'
  },
  {
    name: 'Company financial management with CFO and Financial Analyst experience'
  },
  {
    name: 'Company operational management with COO and Operations Management experience'
  },
  {
    name: 'Product development and technical design expertise'
  },
  {
    name: 'Sales leadership and strategy proficiency'
  },
  {
    name: 'Marketing leadership and strategy proficiency'
  },
  {
    name: 'Merger & Acquisition and investment experience'
  },
  {
    name: 'Legal and contract evaluation experience'
  },
  {
    name: 'Business plan development and acceleration'
  },
  {
    name: 'Education community and relationship-building expertise'
  },
  {
    name: 'Education association management know-how'
  },
  {
    name: 'Business development and strategic partnerships expertise'
  },
  {
    name: 'Education distribution strategy development'
  },
  {
    name: 'Government relations proficiency'
  },
  {
    name: 'Market and product research experience'
  },
  {
    name: 'Influential connections within the education and private sector communities'
  },
]

export default function Services() {
  return (
    <section id="our-value" className="py-6 sm:py-12">
      <FadeIn>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className=" px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-widest text-blue-900 dark:text-blue-400 sm:text-5xl">
                POWERFUL * CONNECTED * EXPERIENCED * SUCCESSFUL * PASSIONATE * KNOWLEDGEABLE
              </h2>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-blue-200">
                These are the cornerstone characteristics of Updraft EdTech Group. We are a unique investment group that believes the value in working with us extends far beyond the capital we invest. Our intrinsic value lies in the diverse and extensive array of experience and expertise we share with our portfolio clients. No other investment group can match our deep understanding of the market dynamics necessary to build a successful education company. Here is a glimpse of the breadth and depth of skills and knowledge we offer:
              </p>
            </div>
          </div>
          <div className=" mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            <dl className="text-center col-span-2 grid grid-cols-1 gap-x-8 gap-y-2 text-base leading-8 text-gray-600 dark:text-blue-200 sm:grid-cols-2 lg:gap-y-2">
              {features.map((feature) => (
                <div key={feature.name} className="relative">
                  <dt className="font-semibold text-blue-900 dark:text-blue-400">
                    {feature.name}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
          <div className=" px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">    
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-blue-200">
                At Updraft EdTech Group, we are more than investors; we are partners in your journey to success, leveraging our unparalleled expertise to help you navigate, thrive, and grow in the education industry.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
