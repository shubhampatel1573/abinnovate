export interface ProcessStepData {
  number: string;
  title: string;
  shortDescription: string;
  detailDescription: string;
  deliverable: string;
}

export const processData: ProcessStepData[] = [
  {
    number: '01',
    title: 'Discover',
    shortDescription: 'Understand business goals and ideas.',
    detailDescription:
      'We dive into your vision, audience, constraints, and core value proposition so every design and engineering choice serves a clear purpose.',
    deliverable: 'Discovery brief & alignment notes',
  },
  {
    number: '02',
    title: 'Strategy',
    shortDescription: 'Define the product scope, requirements, and technology.',
    detailDescription:
      'We map user journeys, prioritize MVP features, and select a pragmatic, scalable architecture tailored to your timeline.',
    deliverable: 'Product roadmap & technical blueprint',
  },
  {
    number: '03',
    title: 'Design',
    shortDescription: 'Create intuitive and beautiful user experiences.',
    detailDescription:
      'We craft editorial visual systems, interactive prototypes, and responsive component patterns built for clarity and modern brand appeal.',
    deliverable: 'Interactive UI/UX & design system',
  },
  {
    number: '04',
    title: 'Develop',
    shortDescription: 'Build scalable, reliable digital products.',
    detailDescription:
      'We engineer clean, modular frontend and backend code with strong typing, smooth motion, and responsive cross-device behavior.',
    deliverable: 'Production-grade codebase & staging build',
  },
  {
    number: '05',
    title: 'Launch',
    shortDescription: 'Test, deploy, and release the product.',
    detailDescription:
      'We verify accessibility, responsiveness, and real user flows across browsers before shipping smoothly to production.',
    deliverable: 'QA-verified live deployment',
  },
  {
    number: '06',
    title: 'Grow',
    shortDescription: 'Maintain, improve, and scale the product.',
    detailDescription:
      'After launch, we support iterations, new feature releases, performance tuning, and ongoing product evolution.',
    deliverable: 'Continuous iteration & studio support',
  },
];
