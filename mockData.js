export const INITIAL_USERS = [
  {
    id: 'usr_admin_1',
    name: 'Sarah Connor',
    email: 'admin@eventflow.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    title: 'Platform Administrator'
  },
  {
    id: 'usr_org_1',
    name: 'Marcus Vance',
    email: 'organizer@techpulse.io',
    role: 'event_admin',
    organization: 'TechPulse Events Global',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    title: 'Senior Event Producer'
  },
  {
    id: 'usr_org_2',
    name: 'Elena Rostova',
    email: 'elena@creativedesign.co',
    role: 'event_admin',
    organization: 'Nordic Creative Guild',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    title: 'Creative Director'
  },
  {
    id: 'usr_attendee_1',
    name: 'Alex Rivera',
    email: 'alex.rivera@gmail.com',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    title: 'Product Engineer'
  }
];

export const INITIAL_EVENTS = [
  {
    id: 'evt-101',
    title: 'NextGen AI & Cloud Summit 2026',
    subtitle: 'The premier conference on foundation models, AI agents, and resilient infrastructure.',
    category: 'Technology',
    date: '2026-11-28',
    time: '09:00 AM - 05:30 PM EST',
    location: 'Metropolitan Pavilion, New York & Virtual Stream',
    isVirtual: false,
    organizerId: 'usr_org_1',
    organizerName: 'TechPulse Events Global',
    featured: true,
    status: 'upcoming',
    banner: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80',
    description: 'Join 1,200+ technology leaders, systems architects, and AI researchers for an intensive single-day summit exploring the productionization of generative intelligence, low-latency agentic loops, and scalable GPU clusters.',
    agenda: [
      { time: '09:00 AM', title: 'Keynote: Autonomous Systems at Scale', speaker: 'Dr. Katherine Bell' },
      { time: '11:00 AM', title: 'Deep Dive: State Management in Next-Gen Architectures', speaker: 'Liam Chen' },
      { time: '02:00 PM', title: 'Panel: Security, Red Teaming & Model Alignment', speaker: 'Industry Board' },
      { time: '04:15 PM', title: 'Live Benchmarking & Fireside Q&A', speaker: 'Marcus Vance' }
    ],
    tiers: [
      { id: 't-1', name: 'Standard Pass', price: 149, description: 'Full access to main stage, breakout rooms & lunch.', total: 500, available: 142 },
      { id: 't-2', name: 'VIP Executive', price: 399, description: 'Priority VIP seating, private speaker dinner & backstage lounge.', total: 100, available: 18 },
      { id: 't-3', name: 'Virtual Pass', price: 49, description: 'Full 4K live stream access, interactive Q&A & recorded transcripts.', total: 1000, available: 620 }
    ],
    tags: ['AI', 'Cloud', 'Engineering', 'Architecture']
  },
  {
    id: 'evt-102',
    title: 'Minimalist Design & UX Architecture Forum',
    subtitle: 'Crafting thoughtful digital interfaces with restrained typography and zero clutter.',
    category: 'Design',
    date: '2026-12-05',
    time: '10:00 AM - 04:00 PM CET',
    location: 'Kulturhuset Studio, Stockholm & Remote',
    isVirtual: false,
    organizerId: 'usr_org_2',
    organizerName: 'Nordic Creative Guild',
    featured: true,
    status: 'upcoming',
    banner: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80',
    description: 'A curated gathering for interface architects and design engineers who value precision, spatial harmony, and monochrome ergonomics over superficial visual noise.',
    agenda: [
      { time: '10:00 AM', title: 'The Anatomy of Monochromatic Typography', speaker: 'Elena Rostova' },
      { time: '11:30 AM', title: 'Spatial Hierarchy Without Color Clutter', speaker: 'Sven Lindqvist' },
      { time: '02:00 PM', title: 'Hands-on Design Review & Micro-interactions', speaker: 'Workshop Leads' }
    ],
    tiers: [
      { id: 't-1', name: 'General Admission', price: 89, description: 'Physical admittance, exhibition access & workshop materials.', total: 250, available: 45 },
      { id: 't-2', name: 'Studio Group Pass (3 Seats)', price: 219, description: 'Discounted admission for design teams of three.', total: 50, available: 8 }
    ],
    tags: ['UX/UI', 'Typography', 'Minimalism', 'Product Design']
  },
  {
    id: 'evt-103',
    title: 'Global Fintech & Decentralized Ledger Summit',
    subtitle: 'Regulatory shifts, cross-border settlement, and high-frequency settlement rails.',
    category: 'Finance',
    date: '2026-12-12',
    time: '08:30 AM - 06:00 PM GMT',
    location: 'ExCeL London, London, UK',
    isVirtual: false,
    organizerId: 'usr_org_1',
    organizerName: 'TechPulse Events Global',
    featured: false,
    status: 'upcoming',
    banner: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=80',
    description: 'Connecting global treasury officers, fintech founders, and central banking technologists to discuss real-time liquidity pools and modernized payment infrastructures.',
    agenda: [
      { time: '09:00 AM', title: 'Opening Address: Global Liquidity 2027', speaker: 'David Thorne' },
      { time: '11:15 AM', title: 'Programmable Currencies in Production', speaker: 'Fintech Working Group' },
      { time: '03:30 PM', title: 'Fraud Mitigation in Zero-Latency Systems', speaker: 'Security Keynote' }
    ],
    tiers: [
      { id: 't-1', name: 'Standard Delegate', price: 295, description: 'All stages, networking app and exhibition hall access.', total: 400, available: 88 },
      { id: 't-2', name: 'Executive Pass', price: 590, description: 'VIP investor lounge, 1-on-1 meeting scheduler, gala dinner.', total: 100, available: 12 }
    ],
    tags: ['Fintech', 'Banking', 'Web3', 'Payments']
  },
  {
    id: 'evt-104',
    title: 'Founder Pitch Night: Deep Tech Cohort',
    subtitle: '12 early-stage hardware, robotics, and synthetic biology startups pitching top angel syndicates.',
    category: 'Startups',
    date: '2026-12-18',
    time: '06:00 PM - 09:30 PM PST',
    location: 'Pier 27 Maritime Building, San Francisco, CA',
    isVirtual: false,
    organizerId: 'usr_org_1',
    organizerName: 'TechPulse Events Global',
    featured: false,
    status: 'upcoming',
    banner: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1200&auto=format&fit=crop&q=80',
    description: 'An intimate, high-stakes evening where 12 vetted frontier founders present to 80+ accredited partners and venture operators. Followed by curated networking and wine tasting.',
    agenda: [
      { time: '06:00 PM', title: 'Doors Open & Cocktail Reception', speaker: 'Organizing Committee' },
      { time: '06:45 PM', title: 'Cohort Pitches: Part I (Robotics & Bio)', speaker: '6 Founders' },
      { time: '07:45 PM', title: 'Intermission & Partner Q&A', speaker: 'Advisory Panel' },
      { time: '08:15 PM', title: 'Cohort Pitches: Part II (Compute & Quantum)', speaker: '6 Founders' }
    ],
    tiers: [
      { id: 't-1', name: 'Investor Seat', price: 75, description: 'For accredited investors and angel operators only.', total: 150, available: 24 },
      { id: 't-2', name: 'Observer Pass', price: 35, description: 'General audience seating in the balcony.', total: 80, available: 5 }
    ],
    tags: ['Startups', 'Venture', 'DeepTech', 'Pitching']
  },
  {
    id: 'evt-105',
    title: 'Hands-on Microservices Performance Tuning Masterclass',
    subtitle: 'Interactive live-debugging workshop on memory footprints, thread locks, and distributed tracing.',
    category: 'Workshops',
    date: '2026-12-22',
    time: '01:00 PM - 05:00 PM EST',
    location: 'Online Live Interactive Lab',
    isVirtual: true,
    organizerId: 'usr_org_2',
    organizerName: 'Nordic Creative Guild',
    featured: false,
    status: 'upcoming',
    banner: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80',
    description: 'Bring your laptop and IDE for a 4-hour immersive debugging sprint. You will be given intentionally degraded microservices environments and taught how to triage and resolve latency bottlenecks under heavy synthetic load.',
    agenda: [
      { time: '01:00 PM', title: 'System Setup & Baseline Profiling Tools', speaker: 'Senior Lab Lead' },
      { time: '02:00 PM', title: 'Challenge 1: Resolving Async Deadlocks', speaker: 'Lab Exercise' },
      { time: '03:30 PM', title: 'Challenge 2: Optimizing p99 Tail Latency', speaker: 'Lab Exercise' }
    ],
    tiers: [
      { id: 't-1', name: 'Workshop Seat', price: 110, description: 'Includes dedicated sandbox environment & code repository access.', total: 60, available: 14 }
    ],
    tags: ['Performance', 'Backend', 'DevOps', 'Masterclass']
  }
];

export const INITIAL_BOOKINGS = [
  {
    id: 'bkg-9021',
    eventId: 'evt-101',
    eventTitle: 'NextGen AI & Cloud Summit 2026',
    eventDate: '2026-11-28',
    eventTime: '09:00 AM - 05:30 PM EST',
    eventLocation: 'Metropolitan Pavilion, New York',
    userId: 'usr_attendee_1',
    userName: 'Alex Rivera',
    userEmail: 'alex.rivera@gmail.com',
    tierName: 'Standard Pass',
    quantity: 1,
    unitPrice: 149,
    totalAmount: 149,
    paymentMethod: 'Credit Card (ending 4242)',
    transactionId: 'txn_9824_mock',
    bookingRef: 'EF-2026-8819',
    status: 'confirmed',
    bookedAt: '2026-11-20T14:32:00Z',
    reminderEnabled: true,
    reminderTime: '24h_before'
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    userId: 'usr_attendee_1',
    type: 'reminder',
    title: 'Upcoming Event Reminder',
    message: 'NextGen AI & Cloud Summit 2026 is scheduled in 6 days. Check your schedule and digital pass.',
    time: '2 hours ago',
    read: false,
    eventId: 'evt-101'
  },
  {
    id: 'notif-2',
    userId: 'usr_attendee_1',
    type: 'payment',
    title: 'Payment Successful',
    message: 'Your booking EF-2026-8819 for NextGen AI & Cloud Summit ($149) has been confirmed.',
    time: '2 days ago',
    read: true,
    eventId: 'evt-101'
  },
  {
    id: 'notif-3',
    userId: 'usr_org_1',
    type: 'sales',
    title: 'New Ticket Sold',
    message: 'Alex Rivera purchased 1x Standard Pass for NextGen AI & Cloud Summit 2026.',
    time: '2 days ago',
    read: true,
    eventId: 'evt-101'
  }
];
