import wanderlustHero from '../assets/wanderlust-hero.jpg';

export interface ProjectCaseStudy {
  id: string;
  number: string;
  slug: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  cardTheme: 'blue' | 'dark' | 'phone' | 'light-editorial';
  heroImage?: string;
  overview: string;
  problemStatement: string;
  ourSolution: string;
  mainFeatures: {
    title: string;
    description: string;
  }[];
  userExperience: string;
  technologyStack: string[];
  projectImpact: string[];
  previewTabs: {
    label: string;
    headline: string;
    summary: string;
    highlights: string[];
  }[];
}

export const projectsData: ProjectCaseStudy[] = [
  {
    id: 'careerlens-ai',
    number: '01',
    slug: 'careerlens-ai',
    title: 'CareerLens AI',
    accentWord: 'AI',
    subtitle: 'Your AI Career Preparation Partner.',
    category: 'AI & EdTech Platform',
    shortDescription:
      'An intelligent platform that analyzes your resume, compares it with job descriptions and prepares you for interviews using Google Gemini API.',
    cardTheme: 'blue',
    overview:
      'CareerLens AI is an intelligent career readiness workspace built to help students, job seekers, and early-career engineers bridge the gap between their current resume and target roles through structured AI feedback.',
    problemStatement:
      'Candidates frequently apply to roles without clear visibility into skill gaps, ATS keyword alignment, or role-specific interview questions—relying on generic templates instead of actionable, tailored feedback.',
    ourSolution:
      'We designed and engineered a focused, step-by-step web platform powered by the Google Gemini API that parses resume content against a target job description, surfaces prioritized improvements, and generates realistic technical and behavioral interview prep.',
    mainFeatures: [
      {
        title: 'Resume & JD Alignment Engine',
        description:
          'Side-by-side comparison highlighting matched strengths, missing competencies, and concrete phrasing improvements.',
      },
      {
        title: 'AI Mock Interview Coach',
        description:
          'Role-calibrated questions generated from your actual resume experience and target job requirements.',
      },
      {
        title: 'Actionable Readiness Breakdown',
        description:
          'Structured skill-gap cards and prioritized next steps instead of vague, walls-of-text AI responses.',
      },
      {
        title: 'Clean Distraction-Free Workspace',
        description:
          'Minimalist editorial interface with progressive disclosure so candidates stay focused while preparing.',
      },
    ],
    userExperience:
      'Every interaction was designed around clarity under pressure: upload or paste a resume, add a target job description, and receive clearly segmented insights within seconds—organized into scannable cards, checklists, and guided practice prompts.',
    technologyStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Google Gemini API',
      'Node.js',
      'Framer Motion',
    ],
    projectImpact: [
      'Unified resume review, job-description matching, and interview prep into one cohesive workflow.',
      'Structured Gemini prompt engineering delivers consistent, scannable feedback instead of unstructured chat.',
      'Responsive desktop and mobile layout built for quick pre-interview review sessions.',
    ],
    previewTabs: [
      {
        label: 'Resume Analyzer',
        headline: 'Structured Resume & Role Fit Diagnosis',
        summary:
          'Evaluates experience bullets, project depth, and role alignment directly against the target job description.',
        highlights: [
          'Detects missing technical & domain keywords',
          'Suggests impact-oriented bullet rewrites',
          'Separates critical gaps from optional polish',
        ],
      },
      {
        label: 'JD Comparison',
        headline: 'Side-by-Side Skill & Requirement Matrix',
        summary:
          'Maps job description expectations against your current profile so you know exactly what to emphasize.',
        highlights: [
          'Core stack & competency coverage breakdown',
          'Role seniority and project-scope alignment check',
          'Exportable tailoring checklist',
        ],
      },
      {
        label: 'Interview Prep',
        headline: 'Tailored Technical & Behavioral Questions',
        summary:
          'Generates role-specific prompts grounded in the candidate’s listed projects and target company requirements.',
        highlights: [
          'Follow-up probing questions based on your resume',
          'STAR-framework behavioral prompt guidance',
          'Focused practice mode with structured tips',
        ],
      },
    ],
  },
  {
    id: 'praxes',
    number: '02',
    slug: 'praxes',
    title: 'Praxes',
    subtitle: 'College Technical & Cultural Festival Platform.',
    category: 'Event & Registration Platform',
    shortDescription:
      'Tech & cultural festival registration platform engineered for rapid event discovery, team signups, and digital pass verification.',
    cardTheme: 'dark',
    overview:
      'Praxes is a dedicated web platform for a college technical and cultural festival, bringing event schedules, rulebooks, solo/team registrations, and attendee pass workflows into one unified experience.',
    problemStatement:
      'College festivals often juggle scattered Google Forms, PDF rulebooks, and manual payment spreadsheets, creating confusion for participants and heavy coordination bottlenecks for student organizers.',
    ourSolution:
      'We built a bold, dark-contrast event hub with instant track filtering, frictionless team registration flows, and organized organizer verification—giving attendees a modern festival experience from first click to check-in.',
    mainFeatures: [
      {
        title: 'Multi-Track Event Directory',
        description:
          'Filter seamlessly across technical competitions, workshops, cultural showcases, and flagship nights.',
      },
      {
        title: 'Solo & Team Registration Flow',
        description:
          'Dynamic forms that adapt to individual entries or multi-member squads with instant validation.',
      },
      {
        title: 'Schedule & Venue Timeline',
        description:
          'Clear day-by-day timetable so participants never miss overlapping sessions or check-in windows.',
      },
      {
        title: 'Digital Pass & Organizer View',
        description:
          'Clean participant confirmation cards paired with structured registration tracking for coordinators.',
      },
    ],
    userExperience:
      'Designed with high-contrast typography and rapid mobile navigation so students browsing on campus phones can inspect rules, form teams, and register in under two minutes.',
    technologyStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Vite'],
    projectImpact: [
      'Replaced fragmented form links with a single unified festival identity and registration flow.',
      'Reduced participant confusion with centralized schedules, eligibility rules, and instant confirmation states.',
      'Mobile-first architecture built to handle high-concurrency campus registration spikes.',
    ],
    previewTabs: [
      {
        label: 'Event Catalog',
        headline: 'Curated Technical & Cultural Tracks',
        summary:
          'Browse hackathons, robotics challenges, design sprints, and cultural competitions with clear team rules.',
        highlights: [
          'Instant category and day filtering',
          'Prize pool, team size & venue visibility',
          'Direct one-click registration entry',
        ],
      },
      {
        label: 'Team Signup',
        headline: 'Guided Multi-Member Registration',
        summary:
          'Captures team lead, squad members, college IDs, and event selections without clunky multi-page reloads.',
        highlights: [
          'Adaptive fields per event team-size limit',
          'Inline email & phone validation',
          'Structured summary before final confirmation',
        ],
      },
      {
        label: 'Festival Schedule',
        headline: 'Live Day-Wise Agenda & Check-In',
        summary:
          'Clean chronological timeline helping attendees plan workshops, prelims, and evening showcases.',
        highlights: [
          'Clear room & auditorium tags',
          'Conflict-free morning/afternoon/evening grouping',
          'Responsive mobile agenda cards',
        ],
      },
    ],
  },
  {
    id: 'wanderlust',
    number: '03',
    slug: 'wanderlust',
    title: 'Wanderlust',
    subtitle: 'Travel & Accommodation Booking Web Application.',
    category: 'Travel & Hospitality Product',
    shortDescription:
      'Discover your next destination with curated stays, transparent pricing, and an editorial mobile-first booking interface.',
    cardTheme: 'phone',
    heroImage: wanderlustHero,
    overview:
      'Wanderlust is a full-featured travel and accommodation discovery web application designed to make browsing boutique stays, comparing destinations, and managing listings feel atmospheric and effortless.',
    problemStatement:
      'Many accommodation platforms overwhelm travelers with cluttered badges, aggressive popups, and dense tables that bury the visual character of unique stays.',
    ourSolution:
      'We crafted an editorial-meets-hospitality booking experience anchored by immersive destination photography, crisp filter controls, interactive map/location context, and a streamlined listing & reservation flow.',
    mainFeatures: [
      {
        title: 'Curated Destination Discovery',
        description:
          'Browse stays by vibe—mountains, desert retreats, coastal villas, or architectural city lofts.',
      },
      {
        title: 'Rich Listing Detail Pages',
        description:
          'High-resolution imagery, host details, amenities breakdown, and transparent nightly pricing.',
      },
      {
        title: 'Host Listing Management',
        description:
          'Clean creation and editing flows empowering property owners to publish stays in minutes.',
      },
      {
        title: 'Mobile-First Booking UX',
        description:
          'Thumb-friendly navigation, instant search refinement, and responsive cards across all screen sizes.',
      },
    ],
    userExperience:
      'Visual hierarchy lets landscape photography breathe while keeping essential booking decisions—dates, guest capacity, price, and verified reviews—immediately legible.',
    technologyStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST APIs'],
    projectImpact: [
      'Elevated stay discovery with clean editorial framing instead of cluttered marketplace noise.',
      'Delivered end-to-end guest browsing and host listing workflows in one responsive application.',
      'Consistent typography and spacing across mobile portrait and widescreen desktop views.',
    ],
    previewTabs: [
      {
        label: 'Explore Stays',
        headline: 'Atmospheric Destination Feed',
        summary:
          'Category-driven browsing with clean photography cards and instant location & price filtering.',
        highlights: [
          'Category chips for terrains and stay styles',
          'High-contrast editorial card typography',
          'Fast search across cities and regions',
        ],
      },
      {
        label: 'Stay Details',
        headline: 'Transparent Breakdown & Reviews',
        summary:
          'Presents amenities, host information, location context, and clear pricing without hidden surprises.',
        highlights: [
          'Clean amenity icon grid',
          'Verified guest review section',
          'Sticky reservation summary panel',
        ],
      },
      {
        label: 'Host Portal',
        headline: 'Effortless Property Publishing',
        summary:
          'Enables hosts to list new properties, update availability, and refine descriptions cleanly.',
        highlights: [
          'Structured listing creation form',
          'Image preview & category tagging',
          'Instant listing edit & management controls',
        ],
      },
    ],
  },
  {
    id: 'spotify-clone',
    number: '04',
    slug: 'spotify-clone',
    title: 'Spotify Clone',
    subtitle: 'Music Streaming UI & Web Application.',
    category: 'Media & Audio Experience',
    shortDescription:
      'A responsive music streaming interface and web audio player engineered for smooth playback, playlist discovery, and tactile UI craft.',
    cardTheme: 'light-editorial',
    overview:
      'Our Spotify Clone reimagines the desktop and mobile music streaming experience as a responsive web player—combining real-time audio controls, curated playlists, and fluid state synchronization.',
    problemStatement:
      'Media web apps often lag during rapid track switching or break layout proportions between desktop sidebar views and compact mobile players.',
    ourSolution:
      'We engineered a clean component architecture with persistent playback state, interactive seek/volume controls, keyboard-friendly navigation, and responsive grid/rail layouts.',
    mainFeatures: [
      {
        title: 'Persistent Audio Player Bar',
        description:
          'Play, pause, skip, scrub progress, and adjust volume seamlessly while browsing playlists.',
      },
      {
        title: 'Curated Playlists & Albums',
        description:
          'Editorial grid of featured mixes, recently played collections, and tracklist views.',
      },
      {
        title: 'Instant Track Search & Queue',
        description:
          'Filter songs by title or artist and inspect upcoming tracks in the active queue.',
      },
      {
        title: 'Adaptive Desktop & Mobile Shell',
        description:
          'Multi-pane desktop navigation collapses gracefully into a compact mobile mini-player.',
      },
    ],
    userExperience:
      'Snappy micro-interactions on track hover, active equalizer indicators, and uninterrupted playback make exploring music feel immediate and tactile.',
    technologyStack: ['React', 'TypeScript', 'Web Audio API', 'Tailwind CSS', 'Framer Motion'],
    projectImpact: [
      'Demonstrates real-time client state management across sidebar, library grid, and persistent player bar.',
      'Smooth, responsive layout adapting cleanly from ultrawide monitors to mobile screens.',
      'Clean, modular audio hook architecture ready for streaming API integration.',
    ],
    previewTabs: [
      {
        label: 'Browse & Mixes',
        headline: 'Editorial Album & Playlist Grid',
        summary:
          'Quick access to curated mixes, mood collections, and featured releases with hover play triggers.',
        highlights: [
          'Instant hover-to-play card controls',
          'Smooth adaptive column grid',
          'Active track highlighting across views',
        ],
      },
      {
        label: 'Active Player',
        headline: 'Real-Time Scrubbing & Queue State',
        summary:
          'Persistent bottom player bar syncing track progress, play/pause state, and next/previous transitions.',
        highlights: [
          'Interactive seek bar and duration readout',
          'Shuffle, repeat, and mute controls',
          'Zero-glitch state persistence across routes',
        ],
      },
      {
        label: 'Library & Search',
        headline: 'Fast Filtering Across Tracks & Artists',
        summary:
          'Locate songs, switch playlists, and organize favorite listening sessions with minimal friction.',
        highlights: [
          'Instant client-side track search',
          'Clean track duration and artist metadata',
          'Responsive mobile mini-player drawer',
        ],
      },
    ],
  },
];
