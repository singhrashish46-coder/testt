export const BRAND = {
  name:      'Stupidesigner',
  tagline:   'Stupid name. Smart design.',
  email:     'hello@stupidesigner.com',
  upwork:    'https://www.upwork.com',
  handle:    '@xures_h',
  instagram: 'https://www.instagram.com/stupidesigner',
  linkedin:  'https://www.linkedin.com/in/stupidesigner',
  location:  'Barwala, India',
  year:      new Date().getFullYear().toString(),
}

export const NAV_LINKS = [
  { label: 'Work',    href: '/#work' },
  { label: 'Library', href: '/library' },
  { label: 'Process', href: '/#process' },
  { label: 'About',   href: '/#about' },
]

export const FILTER_CATEGORIES = [
  { id: 'all',        label: 'All' },
  { id: 'thumbnails', label: 'Thumbnails' },
  { id: 'video',      label: 'Video' },
  { id: 'decks',      label: 'Decks' },
]

/**
 * THUMBNAIL_CATEGORIES — the single source of truth for the
 * Thumbnail Library's category pills.
 *
 * This is the ONLY place a new category needs to be registered.
 * Add an entry here + tag channels in channelsMeta.js with the
 * matching `portfolioCategory` id, and the category automatically
 * appears in the Library — no other code changes required.
 */
export const THUMBNAIL_CATEGORIES = [
  { id: 'pov-history',           label: 'POV History',           description: 'Curated thumbnails for first-person, you-are-there history content.' },
  { id: 'educational-explainer', label: 'Educational / Explainer', description: 'Curated thumbnails for educational and explainer content.' },
  { id: 'fitness-health',        label: 'Fitness & Health',       description: 'Curated thumbnails for fitness, health and wellness content.' },
  { id: 'storytelling-fantasy',  label: 'Storytelling',           description: 'Curated thumbnails for narrative and story-driven content.' },
  { id: 'boomer-stories',        label: 'Boomer Stories',         description: 'Curated thumbnails for nostalgic, everyday life-style content.' },
  { id: 'wildlife-animal',       label: 'Wildlife',               description: 'Curated thumbnails for wildlife and animal-focused content.' },
  { id: 'documentary-crime',     label: 'Documentary',            description: 'Curated thumbnails for documentary and true-crime content.' },
  { id: 'sleep-mystery',         label: 'Sleep & Mystery',        description: 'Curated thumbnails for mystery, eerie and sleep-aid content.' },
  { id: 'automotive',            label: 'Automotive',             description: 'Curated thumbnails for automotive and machine-focused content.' },
  { id: 'space-science',         label: 'Space & Science',        description: 'Curated thumbnails for space, science and cosmic content.' },
]

export const PROOF_STATS = [
  { num: '200', suffix: '+',  desc: 'Thumbnails delivered' },
  { num: '100', suffix: '%',  desc: 'Job Success Score on Upwork' },
  { num: '20',  suffix: '+',  desc: 'Channels & brands shipped' },
  { num: '48',  suffix: 'h',  desc: 'Average turnaround' },
]

export const SERVICES = [
  { id: 'thumbnails', title: 'Thumbnail design', description: 'Scroll-stopping thumbnails built for click-through, not just looks. A/B-ready and series-consistent.' },
  { id: 'branding',   title: 'Channel branding', description: 'Logos, banners, palettes, mascots, and full brand kits that make a channel instantly recognisable.' },
  { id: 'video',      title: 'Video editing',    description: 'Long-form and short-form cuts paced to hold attention — clean motion, subtitles, retention rhythm.' },
  { id: 'seo',        title: 'Titles & SEO',     description: 'Titles, descriptions, metadata written to match the thumbnail and get the video found.' },
]

export const PROCESS_STEPS = [
  { number: '01', title: 'Brief',     description: 'Drop the topic, the vibe, and any references. A messy voice note works.' },
  { number: '02', title: 'Concepts',  description: 'You get 2-3 distinct directions within the agreed turnaround — not one safe guess.' },
  { number: '03', title: 'Revisions', description: 'We tighten the chosen direction until it is right. Clear rounds, no endless loops.' },
  { number: '04', title: 'Delivery',  description: 'Final files in every size you need, plus source files. Ready to upload.' },
]

export const TESTIMONIALS = [
  {
    name:  'Daniel H.',
    role:  'YouTuber · Scribble Scholar / Strength Mode',
    quote: 'Gets the brief on the first try and the turnaround is unreal. Our CTR jumped the week we switched to him.',
    stars: 5,
  },
  {
    name:  'Enrico V.',
    role:  'Channel Manager · multiple niches',
    quote: 'Reliable, fast, and actually understands what makes people click. He is part of the team now, not a vendor.',
    stars: 5,
  },
  {
    name:  'Janar T.',
    role:  'Founder · CarTech Explained',
    quote: 'Took our whole channel identity from scattered to sharp. The brand kit alone was worth it.',
    stars: 5,
  },
]

export const TRUST_CHIPS = [
  'Scribble Scholar', 'Strength Mode', 'The Steady Farmer', 'CarTech Explained', '+ more',
]

/* ── Branding showcase data ────────────────────────────────────────── */
export const BRANDING_PROJECT = {
  client:   'Air India',
  year:     '2024',
  scope:    'Brand Identity · Merchandise Design',
  brief:    'Air India needed a cohesive line of branded travel goods — duffels, a weekender, and a passport cover — that carried one identity across very different blank products from different suppliers.',
  approach: 'Each stock product was rebuilt in the Air India identity: the wing mark, woven logo straps, the signature warm palette, and a monogram pattern derived from the wing — so a green duffel and a beige weekender read as one airline.',
  hero:     '/assets/branding/airindia-duffel-red-after.jpg',
  outcomes: ['4 products rebranded', '1 cohesive identity', 'Print-ready files'],
  palette: [
    { name: 'Air India Red',  hex: '#C8102E' },
    { name: 'Gold Wing',      hex: '#B5922F' },
    { name: 'Cream',          hex: '#F2EAD7' },
    { name: 'Deep Navy',      hex: '#1A1F3C' },
    { name: 'Off White',      hex: '#FAF8F4' },
  ],
  beforeAfter: [
    { label: 'Passport Cover', before: '/assets/branding/airindia-passport-before.jpg',      after: '/assets/branding/airindia-passport-after.jpg'  },
    { label: 'Duffel — Red',   before: '/assets/branding/airindia-duffel-red-before.jpg',    after: '/assets/branding/airindia-duffel-red-after.jpg' },
    { label: 'Duffel — Black', before: '/assets/branding/airindia-duffel-black-before.jpg',  after: '/assets/branding/airindia-duffel-black-after.jpg' },
    { label: 'Weekender Tote', before: '/assets/branding/airindia-tote-before.jpg',          after: '/assets/branding/airindia-tote-after.jpg'       },
  ],
  gallery: [
    '/assets/branding/airindia-duffel-red-after.jpg',
    '/assets/branding/airindia-duffel-black-after.jpg',
    '/assets/branding/airindia-passport-after.jpg',
    '/assets/branding/airindia-tote-after.jpg',
  ],
}
