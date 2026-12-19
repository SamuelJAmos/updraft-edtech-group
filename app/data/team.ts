/*
 * Team members, in the order they appear on the site.
 * To change a name, role or link, edit it here; nothing else needs to change.
 * Image paths are files in public/.
 */
export interface TeamMember {
  name: string
  role: string
  /** Member page URL, e.g. /Berj-Akian. Do not change: old links depend on it. */
  slug: string
  linkedinUrl: string
  headshot: string
  bioImage: string
}

export const teamMembers: TeamMember[] = [
  {
    name: 'Berj Akian',
    role: 'CEO and Founder, ClassLink',
    slug: 'Berj-Akian',
    linkedinUrl: 'https://www.linkedin.com/in/berjakian/',
    headshot: '/images/team/headshots/ba-headshot.png',
    bioImage: '/images/team/bios/baBio.png',
  },
  {
    name: 'Chuck Amos',
    role: 'CEO, The Amos Group',
    slug: 'Chuck-Amos',
    linkedinUrl: 'https://www.linkedin.com/in/chuck-a-49b348/',
    headshot: '/images/team/headshots/ca-headshot.png',
    bioImage: '/images/team/bios/caBio.png',
  },
  {
    name: 'Scott Anderson',
    role: 'J.D. and C.P.A.',
    slug: 'Scott-Anderson',
    linkedinUrl: 'https://www.linkedin.com/in/scott-anderson-2947436/',
    headshot: '/images/team/headshots/sa-headshot.png',
    bioImage: '/images/team/bios/saBio.jpg',
  },
  {
    name: 'Todd Brekhus',
    role: 'Product and Strategy Executive, Renaissance',
    slug: 'Todd-Brekhus',
    linkedinUrl: 'https://www.linkedin.com/in/brekhus/',
    headshot: '/images/team/headshots/tb-headshot.jpg',
    bioImage: '/images/team/bios/tbBio.png',
  },
  {
    name: 'Deb DeVries',
    role: 'Consultant, Garwoods, LLC',
    slug: 'Deb-DeVries',
    linkedinUrl: 'https://www.linkedin.com/in/deb-devries-426b035/',
    headshot: '/images/team/headshots/dd-headshot.png',
    bioImage: '/images/team/bios/ddBio.jpg',
  },
  {
    name: 'Brian Healy',
    role: 'Founder/CEO, Education Market Experts',
    slug: 'Brian-Healy',
    linkedinUrl: 'https://www.linkedin.com/in/brian-healy-36641b5/',
    headshot: '/images/team/headshots/bh-headshot.jpg',
    bioImage: '/images/team/bios/bhBio.jpg',
  },
  {
    name: 'Din Heiman',
    role: 'Principal – SquaredEdu',
    slug: 'Din-Heiman',
    linkedinUrl: 'https://www.linkedin.com/in/dheiman/',
    headshot: '/images/team/headshots/dh-headshot.jpeg',
    bioImage: '/images/team/bios/dhBio.jpg',
  },
  {
    name: 'Kathy Hurley',
    role: 'Consultant',
    slug: 'Kathy-Hurley',
    linkedinUrl: 'https://www.linkedin.com/in/kathymhurley/',
    headshot: '/images/team/headshots/kh-headshot.png',
    bioImage: '/images/team/bios/khBio.jpg',
  },
  {
    name: 'Chad Johnson',
    role: 'Investment Banking, Cherry Tree',
    slug: 'Chad-Johnson',
    linkedinUrl: 'https://www.linkedin.com/in/chad-johnson-34a3171/',
    headshot: '/images/team/headshots/cj-headshot.jpg',
    bioImage: '/images/team/bios/cjBio.jpg',
  },
  {
    name: 'Lil Kellogg',
    role: 'Consultant, Kellogg Consulting',
    slug: 'Lil-Kellogg',
    linkedinUrl: 'https://www.linkedin.com/in/lillian-kellogg-061bba1/',
    headshot: '/images/team/headshots/lk-headshot.png',
    bioImage: '/images/team/bios/lkBio.jpg',
  },
  {
    name: 'Scott Kinney',
    role: 'Operating Consultant and former CEO Discovery Education',
    slug: 'Scott-Kinney',
    linkedinUrl: 'https://www.linkedin.com/in/scott-kinney-2587053/',
    headshot: '/images/team/headshots/sk-headshot.png',
    bioImage: '/images/team/bios/skBio.jpg',
  },
  {
    name: 'Dusty Moore',
    role: 'CEO, iCEV',
    slug: 'Dusty-Moore',
    linkedinUrl: 'https://www.linkedin.com/in/dusty-moore-54197915/',
    headshot: '/images/team/headshots/dm-headshot.png',
    bioImage: '/images/team/bios/dmBio.jpg',
  },
]
