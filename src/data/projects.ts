export interface ProjectCaseStudy {
  id: string;
  number: string;
  slug: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  cardTheme: 'dark' | 'light-editorial' | 'blue';
  overview: string[];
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
    id: 'praxes',
    number: '01',
    slug: 'praxes',
    title: 'Praxes',
    subtitle: 'Tech & Cultural Festival Registration Platform.',
    category: 'Event & Registration Platform',
    shortDescription:
      'Tech & cultural festival registration platform engineered for rapid event discovery, team signups, and digital pass verification.',
    cardTheme: 'dark',
    overview: [
      'Praxes is a dedicated web platform for a college technical and cultural festival, bringing event schedules, rulebooks, solo/team registrations, and attendee pass workflows into one unified experience.',
    ],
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
    id: 'hireboost-workspace',
    number: '02',
    slug: 'hireboost-workspace',
    title: 'HireBoost WorkSpace',
    accentWord: 'WorkSpace',
    subtitle: 'Career & Digital Consulting for the USA and Canada Market.',
    category: 'Career & Digital Consulting',
    shortDescription:
      'Full-service career and digital consulting firm specializing in ATS-optimized resume writing, cover letters, LinkedIn optimization, SEO, website development, and IT solutions.',
    cardTheme: 'light-editorial',
    overview: [
      'HireBoost WorkSpace is a full-service career and digital consulting firm specializing in ATS-optimized resume writing, cover letters, and end-to-end IT & digital solutions for the USA and Canada job market. We help professionals, job seekers, startups, and businesses position themselves strategically in today’s competitive landscape.',
      'Our expertise spans ATS-friendly resumes, executive cover letters, LinkedIn profile optimization, SEO services, website development, and comprehensive IT consulting solutions tailored to North American standards. At HireBoost WorkSpace, we combine industry insights, modern technology, and market-specific best practices to deliver results-driven solutions.',
      'Whether you are an individual aiming to secure interviews or a business seeking reliable digital and IT support, we provide scalable, ethical, and growth-focused services aligned with your goals. Our mission is simple: to boost careers, strengthen digital presence, and deliver measurable impact with clarity, integrity, and precision.',
    ],
    problemStatement:
      'Job seekers targeting the competitive USA and Canada market often struggle with ATS filtering and inconsistent positioning, while startups and growing businesses lack a unified partner for SEO, web development, and dependable IT consulting.',
    ourSolution:
      'We designed and built a clean, conversion-focused digital consulting platform tailored to North American standards—showcasing ATS resume writing, executive cover letters, LinkedIn optimization, SEO, website development, and IT advisory under one cohesive brand experience.',
    mainFeatures: [
      {
        title: 'ATS-Optimized Resumes & Cover Letters',
        description:
          'Role-calibrated resume architecture and executive cover letters structured specifically for USA and Canada hiring standards.',
      },
      {
        title: 'LinkedIn Profile Optimization',
        description:
          'Strategic headline, summary, and keyword positioning built to improve recruiter visibility and interview callbacks.',
      },
      {
        title: 'SEO & Website Development',
        description:
          'Modern responsive websites paired with technical and on-page SEO to strengthen search presence for startups and SMBs.',
      },
      {
        title: 'End-to-End IT Consulting',
        description:
          'Scalable, ethical technology advisory and digital support aligned with long-term business growth.',
      },
    ],
    userExperience:
      'Structured around clarity and trust: visitors can quickly navigate between individual career-acceleration services and business IT & digital solutions without friction, supported by clear service scopes and direct consultation pathways.',
    technologyStack: ['React', 'TypeScript', 'Tailwind CSS', 'SEO Architecture', 'Node.js'],
    projectImpact: [
      'Unified career advisory and B2B digital/IT consulting into a single cohesive web presence tailored to North American standards.',
      'Clear service segmentation guides both individual job seekers and business decision-makers directly to relevant packages.',
      'Fast, responsive editorial interface built to reinforce credibility, clarity, and precision.',
    ],
    previewTabs: [
      {
        label: 'Career Services',
        headline: 'ATS Resumes, Cover Letters & LinkedIn',
        summary:
          'Positioned specifically for professionals and job seekers navigating the USA and Canada hiring landscape.',
        highlights: [
          'ATS-compliant formatting & keyword alignment',
          'Executive cover letter storytelling',
          'Recruiter-ready LinkedIn profile optimization',
        ],
      },
      {
        label: 'Digital & SEO',
        headline: 'Web Development & Search Growth',
        summary:
          'Custom web experiences and search engine optimization built to help startups and businesses convert.',
        highlights: [
          'Modern responsive brand websites',
          'Technical & content SEO foundations',
          'Conversion-oriented service architecture',
        ],
      },
      {
        label: 'IT Consulting',
        headline: 'Scalable & Ethical IT Support',
        summary:
          'End-to-end digital and IT consulting aligned with North American operational and growth standards.',
        highlights: [
          'Tailored technical roadmaps for startups',
          'Reliable digital operations support',
          'Growth-focused advisory with measurable clarity',
        ],
      },
    ],
  },
  {
    id: 'careerlens-ai',
    number: '03',
    slug: 'careerlens-ai',
    title: 'CareerLens AI',
    accentWord: 'AI',
    subtitle: 'Your AI Career Preparation Partner.',
    category: 'AI & EdTech Platform',
    shortDescription:
      'An intelligent platform that analyzes your resume, compares it with job descriptions and prepares you for interviews using Google Gemini API.',
    cardTheme: 'blue',
    overview: [
      'CareerLens AI is an intelligent career readiness workspace built to help students, job seekers, and early-career engineers bridge the gap between their current resume and target roles through structured AI feedback.',
    ],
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
];
