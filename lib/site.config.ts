/**
 * ============================================================================
 *  SITE CONFIG — single source of truth for this client.
 * ----------------------------------------------------------------------------
 *  This is the ONLY file you edit to rebrand the site for a new client or to
 *  update Alpha Projects' details. Change the values here, drop assets in
 *  /public/images, and the whole site re-skins.
 *
 *  Design direction: industrial premium — condensed uppercase display
 *  headlines, deep navy palette with electric-green accents, strong CTAs,
 *  confident trade/engineering tone.
 * ============================================================================
 */

import {
  Wrench,
  Zap,
  Droplets,
  Trash2,
  Truck,
  AppWindow,
  Building2,
} from 'lucide-react'

export const siteConfig = {
  // ---- Brand -------------------------------------------------------------
  brand: {
    name: 'Alpha Projects',
    shortName: 'Alpha',
    tagline: 'Serve With Excellence',
    eyebrow: '15+ Years Experience · South Africa',
    location: 'South Africa',
    // Drop the supplied logo at /public/images/logo.png and set this to
    // '/images/logo.png' to swap the wordmark for the real logo image.
    logoSrc: '',
    yearsExperience: '15+',
  },

  // ---- Hero --------------------------------------------------------------
  hero: {
    eyebrow: 'One Team. Complete Solutions.',
    headline: 'Mechanical. Electrical. Plumbing.',
    headlineAccent: 'Construction & More.',
    subheadline:
      'Alpha Projects delivers professional, reliable and affordable solutions for industrial, commercial and residential needs. Quality workmanship — on time, every time.',
    primaryCta: 'Get a Free Quote',
    secondaryCta: 'View Our Services',
    image: '/images/hero.jpg',
    highlights: [
      { title: 'Industrial', description: 'Plant & site solutions' },
      { title: 'Commercial', description: 'Offices & business premises' },
      { title: 'Residential', description: 'Homes & private projects' },
    ],
  },

  // ---- About -------------------------------------------------------------
  about: {
    heading: 'Built on quality. Focused on you.',
    body: [
      'Alpha Projects is a multi-disciplinary team delivering complete mechanical, electrical, plumbing and construction solutions under one roof. With over 15 years of hands-on experience, we take on industrial, commercial and residential work with the same commitment to quality.',
      'From structural welding and electrical installations to plumbing, renovations, transport and site services — no job is too big or too small. We do it all, and we do it right.',
    ],
    stats: [
      { value: '15+', label: 'Years Experience' },
      { value: '7', label: 'Service Divisions' },
      { value: '100%', label: 'Quality Workmanship' },
      { value: '24/7', label: 'Reliable Support' },
    ],
  },

  // ---- Services (from the supplied flyer) --------------------------------
  services: [
    {
      title: 'Mechanical & Welding',
      icon: Wrench,
      description: 'Structural welding, plant repairs and heavy mechanical work.',
      details: [
        'Structural welding & repairs',
        'Readymix truck refurbishment',
        'Mixer drum re-blading',
        'Crusher & conveyor installations',
        'Pump, motor & gearbox repairs',
        'General maintenance',
      ],
    },
    {
      title: 'Electrical',
      icon: Zap,
      description: 'Certified electrical installations, wiring and fault finding.',
      details: [
        'Electrical installations',
        'DB boards & breaker upgrades',
        'Cable installations & terminations',
        'Motor, pump & equipment wiring',
        'Fault finding & maintenance',
        '3 Phase & Single Phase',
      ],
    },
    {
      title: 'Plumbing',
      icon: Droplets,
      description: 'Repairs, installations and drainage for home and business.',
      details: [
        'General plumbing repairs',
        'New installations',
        'Leak detection & repairs',
        'Water supply & drainage',
        'Commercial & residential',
      ],
    },
    {
      title: 'Property & Site Services',
      icon: Trash2,
      description: 'Rubbish removal, clean-ups and building maintenance.',
      details: [
        'Rubbish removal',
        'Site clean-ups',
        'Garden & property clearing',
        'Building maintenance',
      ],
    },
    {
      title: 'Moving & Transport',
      icon: Truck,
      description: 'Safe, reliable moving and equipment transport.',
      details: [
        'Household moving',
        'Office relocations',
        'Equipment & furniture transport',
        'Safe & reliable service',
      ],
    },
    {
      title: 'Aluminium & Glass',
      icon: AppWindow,
      description: 'Window frames, doors, tinting and glass replacement.',
      details: [
        'Aluminium window frames',
        'Aluminium doors',
        'Window tinting',
        'Glass replacement & repairs',
      ],
    },
    {
      title: 'Vibracrete & Construction',
      icon: Building2,
      description: 'Walls, security boundaries and small construction projects.',
      details: [
        'Vibracrete wall installations',
        'Boundary & security walls',
        'Site offices & temporary structures',
        'Small construction projects',
      ],
    },
  ],

  // ---- Gallery: before / after transformations ---------------------------
  gallery: {
    heading: 'Transforming spaces. Delivering results.',
    intro:
      'Real projects, real results. See the difference quality workmanship makes.',
    // Drop matching images in /public/images to replace the placeholders.
    pairs: [
      {
        title: 'Ablution Facility Refurbishment',
        before: '/images/before-1.jpg',
        after: '/images/after-1.jpg',
      },
      {
        title: 'Shower & Wet-Room Renovation',
        before: '/images/before-2.jpg',
        after: '/images/after-2.jpg',
      },
    ],
  },

  // ---- Why choose us -----------------------------------------------------
  whyUs: [
    {
      title: 'No Job Too Big or Too Small',
      description: 'From a single repair to a full site project — we do it all.',
    },
    {
      title: '15+ Years Experience',
      description: 'Skilled, multi-trade team with a proven track record.',
    },
    {
      title: 'Quality Workmanship',
      description: 'Lasting results built to a professional standard, every time.',
    },
    {
      title: 'On Time, Every Time',
      description: 'Reliable scheduling and clear communication throughout.',
    },
  ],

  // ---- Contact (from the supplied flyer) ---------------------------------
  contact: {
    phone: '065 159 5195',
    whatsapp: '27713508589', // 071 350 8589 in international format
    whatsappDisplay: '071 350 8589',
    email: 'sharmendesousa@gmail.com',
    address: 'South Africa',
  },

  // ---- Social ------------------------------------------------------------
  social: {
    facebook: 'https://www.facebook.com/', // Alpha Projects — update to the page URL
  },

  // ---- Agency credit -----------------------------------------------------
  agency: {
    name: 'Crous WebCo',
  },
} as const

export type SiteConfig = typeof siteConfig

/** Build a wa.me link with an optional prefilled message. */
export function whatsappUrl(message = "Hi Alpha Projects, I'd like to request a quote.") {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`
}
