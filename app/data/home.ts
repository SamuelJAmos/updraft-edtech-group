/*
 * Home page copy, in page order. Edit text here, not in the components.
 *
 * Lines marked DRAFT are new and wait for member approval (they are listed
 * under "Copy changes for approval" in the pull request). Everything else is
 * the existing site wording, unchanged.
 */

export const hero = {
  // DRAFT
  heading: 'The capital and expertise to grow your education company',
  // DRAFT
  subhead:
    'Updraft invests in promising PreK-12 and EdTech companies and puts a team of experienced education leaders to work alongside you.',
  primaryAction: { label: 'Talk with us', to: '/#contact-us' }, // DRAFT
  secondaryAction: { label: 'Meet the team', to: '/#team' }, // DRAFT
}

export const challenge = {
  id: 'the-challenge',
  // DRAFT (heading and all three points)
  heading: 'Growing an education company is hard to do alone',
  points: [
    {
      title: 'Schools buy slowly.',
      text: 'District budgets, procurement rules and the school calendar can stretch one sale across many months.',
    },
    {
      title: 'Capital alone is not enough.',
      text: 'Funding keeps you moving, but it does not tell you which doors to knock on or how to open them.',
    },
    {
      title: 'Trust takes years to earn.',
      text: 'Educators buy from people they know, and those relationships are hard to build from scratch.',
    },
  ],
}

export const whoWeAre = {
  id: 'who-we-are',
  heading: 'Leaders who have built education companies', // DRAFT
  // Existing hero paragraph, moved here unchanged.
  text: 'The Updraft Edtech Group was formed with the mission of providing financial and intellectual capital to promising companies in the education and EdTech communities. We chose the name Updraft as we deliver an upward current of tangible resources to help businesses reach their full potential. Our group brings together a broad spectrum of skills and expertise in every segment of business development, operations, and merger and acquisition transactions. Each member of Updraft is a recognized leader in our field and collectively, we have almost 400 years of hands-on experience in growing and sustaining successful companies.',
  // Figures are the members' own; the labels reuse their wording where they can.
  figures: [
    { value: 'Almost 400', label: 'years of hands-on experience' },
    { value: '12', label: 'members, each a recognized leader in our field' },
    { value: '17', label: 'areas of skills and knowledge we share' }, // DRAFT label
  ],
  backgrounds: 'Among us are founders, CEOs, CFOs and M&A professionals.', // DRAFT
}

export const partner = {
  id: 'strategy',
  heading: 'How we partner with you', // DRAFT (was "Strategy")
  // DRAFT (step titles and step text)
  steps: [
    {
      title: 'Start a conversation',
      text: 'Tell us about your company, your customers and where you want to take it.',
    },
    {
      title: 'We invest',
      text: 'We invest in venture-stage companies within the PreK-12 market.',
    },
    {
      title: 'We grow it together',
      text: 'Our members share their experience and connections as partners in your journey.',
    },
  ],
  investHeading: 'Who we invest in', // DRAFT
  // Existing Strategy paragraphs, unchanged.
  investText: [
    'At Updraft EdTech Group, we invest in venture-stage companies within the PreK-12 market, driven by a vision to transform the mission and business of education. We seek companies that have demonstrated robust customer engagement and offer a strong, innovative product value proposition. Our focus is on emerging technology companies with the potential to create new markets or introduce disruptive technologies that address stale niches in the education sector.',
    'We are dedicated to partnering with companies that not only have the potential for significant growth but also have a meaningful impact on the educational landscape.',
  ],
}

export type CapabilityIcon = 'lead' | 'build' | 'market' | 'fund'

export const value = {
  id: 'our-value',
  heading: 'What we bring to your company', // DRAFT
  // The six cornerstone words, unchanged (shown as one small line).
  cornerstones: [
    'Powerful',
    'Connected',
    'Experienced',
    'Successful',
    'Passionate',
    'Knowledgeable',
  ],
  // Existing Our Value paragraphs, unchanged.
  intro:
    'These are the cornerstone characteristics of Updraft EdTech Group. We are a unique investment group that believes the value in working with us extends far beyond the capital we invest. Our intrinsic value lies in the diverse and extensive array of experience and expertise we share with our portfolio clients. No other investment group can match our deep understanding of the market dynamics necessary to build a successful education company. Here is a glimpse of the breadth and depth of skills and knowledge we offer:',
  closing:
    'At Updraft EdTech Group, we are more than investors; we are partners in your journey to success, leveraging our unparalleled expertise to help you navigate, thrive, and grow in the education industry.',
  // The 17 capability lines are unchanged. The group names are DRAFT.
  groups: [
    {
      name: 'Lead and operate',
      icon: 'lead' as CapabilityIcon,
      items: [
        'Overall company management with CEO, President, and General Manager experience',
        'Company financial management with CFO and Financial Analyst experience',
        'Company operational management with COO and Operations Management experience',
        'Legal and contract evaluation experience',
        'Business plan development and acceleration',
      ],
    },
    {
      name: 'Build and sell',
      icon: 'build' as CapabilityIcon,
      items: [
        'Product development and technical design expertise',
        'Sales leadership and strategy proficiency',
        'Marketing leadership and strategy proficiency',
        'Market and product research experience',
        'Education distribution strategy development',
      ],
    },
    {
      name: 'Know the market',
      icon: 'market' as CapabilityIcon,
      items: [
        'Deep U.S. and global education industry knowledge – over 400 years combined',
        'Education community and relationship-building expertise',
        'Education association management know-how',
        'Government relations proficiency',
        'Influential connections within the education and private sector communities',
      ],
    },
    {
      name: 'Fund and partner',
      icon: 'fund' as CapabilityIcon,
      items: [
        'Merger & Acquisition and investment experience',
        'Business development and strategic partnerships expertise',
      ],
    },
  ],
}

export const portfolio = {
  id: 'portfolio',
  heading: 'Our Portfolio',
  linkLabel: 'Overview (PDF)', // DRAFT
  // Add a company by adding an entry here.
  companies: [
    {
      name: 'Adaptive Reader',
      logo: '/images/invested/AdaptiveReaderLogo.png',
      logoWidth: 1470,
      logoHeight: 270,
      overview: '/AdaptiveReader.pdf',
    },
  ],
}

export const team = {
  id: 'team',
  heading: 'Our team',
  text: 'We’re a dynamic group of individuals who are passionate about what we do and dedicated to delivering the best results for our clients.',
}

export const contact = {
  id: 'contact-us',
  heading: 'Contact',
  // DRAFT
  text: 'Tell us about your company and what you are building. A member of Updraft will get back to you.',
  formUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeiJ7IQ8jcPHGq2wuoS_eYFDavXf4WiluEykNAAGNneaOnKmA/viewform?embedded=true',
  formTitle: 'Contact form',
  flyer: { label: 'Download our flyer', to: '/flyer.pdf' },
}
