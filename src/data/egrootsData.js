export const MARQUEE_ITEMS = [
  { label: 'Custom PCB Designing', outlined: false },
  { label: '3D Designing', outlined: true },
  { label: 'Design to Product', outlined: false },
  { label: 'Embedded Systems', outlined: true },
  { label: 'STEM DIY Kits', outlined: false },
  { label: 'Robotics Labs', outlined: true },
];

export const IMPACT_STATS = [
  { num: '01', value: '1,000+', label: 'Students Trained' },
  { num: '02', value: '25+', label: 'Schools Benefited' },
  { num: '03', value: '170+', label: 'National Robotics Champions' },
  { num: '04', value: '30+', label: 'Hackathons' },
];

export const DISCIPLINES = [
  {
    code: '01 / PCB',
    title: 'Custom PCB Designing',
    description:
      'Electronic circuit design, PCB layout development and custom hardware solutions.',
    theme: 'pcb',
    highlights: [
      'Schematic capture & multi-layer PCB layout',
      'Component selection & BOM optimization',
      'Prototype bring-up, testing & DFM review',
    ],
  },
  {
    code: '02 / CAD',
    title: '3D Designing & Engineering',
    description:
      'Mechanical CAD modelling, 3D component design and engineering prototyping.',
    theme: 'cad',
    highlights: [
      'Parametric CAD assemblies & tolerances',
      'Enclosure design for 3D printing & molding',
      'Kinematic linkage & mechanism simulation',
    ],
  },
  {
    code: '03 / D2P',
    title: 'Design to Product',
    description:
      'Transforming ideas into functional prototypes and manufacturable products.',
    theme: 'd2p',
    highlights: [
      'End-to-end hardware + firmware integration',
      'Iterative bench validation & reliability testing',
      'Production-ready documentation & handoff',
    ],
  },
  {
    code: '04 / STEM',
    title: 'STEM Education & Robotics',
    description:
      'Hands-on STEM learning through robotics kits, practical activities and institutional programs.',
    theme: 'stem',
    highlights: [
      'In-house designed STEM DIY robotics kits',
      'School robotics labs & curriculum setup',
      'Competition mentorship & hackathon bootcamps',
    ],
  },
];

export const APPROACH_STEPS = [
  {
    num: '01',
    title: 'IDEA',
    description:
      'We listen, question and sharpen the problem until the idea has a clear purpose.',
    icon: 'idea',
  },
  {
    num: '02',
    title: 'DESIGN',
    description:
      'Mechanical CAD and electronic schematics turn the concept into a buildable plan.',
    icon: 'design',
  },
  {
    num: '03',
    title: 'PROTOTYPE',
    description:
      '3D-printed parts and prototype PCBs give the idea its first physical form.',
    icon: 'prototype',
  },
  {
    num: '04',
    title: 'BUILD',
    description:
      'Assembly and integration bring mechanics, electronics and firmware together.',
    icon: 'build',
  },
  {
    num: '05',
    title: 'TEST',
    description:
      'Every system is tested, validated and refined until it performs reliably.',
    icon: 'test',
  },
  {
    num: '06',
    title: 'PRODUCT',
    description:
      'A functional, manufacturable product, ready for the real world.',
    icon: 'product',
  },
];

export const FEATURED_STEM_KITS = [
  {
    slug: 'quad-leg-walker',
    kitId: 'quad-leg-walker',
    name: 'Quad Leg Walker',
    image: '/images/kit-quad-leg-walker.webp',
    categories: ['Robotics Kits', 'Mechanical Kits', 'Motion & Mechanism Kits'],
    description:
      'Build a four-legged walking robot and explore mechanical linkages, motion mechanisms and robotics.',
    learn: [
      'Learn mechanisms',
      'Explore motion & gears',
      'Build • Assemble • Experiment',
    ],
    tags: ['MECHANICAL LINKAGES', 'MOTION MECHANISMS', 'ROBOTICS'],
    featured: true,
  },
  {
    slug: 'mini-dog',
    kitId: 'mini-dog',
    name: 'Mini Dog',
    image: '/images/kit-mini-dog.webp',
    categories: ['Robotics Kits', 'Mechanical Kits', 'Motion & Mechanism Kits'],
    description:
      'Build a walking robot pet and learn gear mechanisms and legged locomotion.',
    learn: [
      'Learn gear mechanism',
      'Explore legged motion',
      'Build • Assemble • Experiment',
    ],
    tags: ['GEAR MECHANISMS', 'LEGGED LOCOMOTION'],
    featured: false,
  },
  {
    slug: 'jumping-robot',
    kitId: 'diy-jumping-robot',
    name: 'DIY Jumping Robot',
    image: '/images/kit-jumping-robot.webp',
    categories: ['Robotics Kits', 'Motion & Mechanism Kits'],
    description:
      'Understand energy storage, spring mechanisms and motion through an interactive jumping robot.',
    learn: [
      'Learn energy & motion',
      'Explore mechanisms',
      'Build • Assemble • Experiment',
    ],
    tags: ['ENERGY STORAGE', 'SPRING MECHANISMS', 'MOTION'],
    featured: false,
  },
  {
    slug: 'wind-powered-car',
    kitId: 'wind-powered-car',
    name: 'Wind Powered Car',
    image: '/images/kit-wind-powered-car.webp',
    categories: ['Engineering Kits', 'Motion & Mechanism Kits'],
    description:
      'Explore wind energy, motion and force by building a car powered by wind.',
    learn: [
      'Explore wind energy',
      'Learn motion & force',
      'Build • Assemble • Experiment',
    ],
    tags: ['WIND ENERGY', 'MOTION', 'FORCE'],
    featured: false,
  },
];

export const ALL_STEM_PRODUCTS = [
  ...FEATURED_STEM_KITS,
  {
    slug: 'motorized-butterfly',
    kitId: 'motorized-butterfly',
    name: 'Motorized Butterfly',
    image: '/images/kit-motorized-butterfly.jpg',
    categories: ['Robotics Kits', 'Mechanical Kits', 'Motion & Mechanism Kits'],
    description:
      'Build a wing-flapping butterfly and understand gear mechanisms and biomimicry.',
    learn: [
      'Learn gear mechanism',
      'Explore biomimicry',
      'Build • Assemble • Experiment',
    ],
    tags: ['GEAR MECHANISMS', 'BIOMIMICRY'],
    featured: false,
  },
  {
    slug: 'bipedal-robot',
    kitId: 'diy-bipedal-robot',
    name: 'DIY Bipedal Robot',
    image: '/images/kit-bipedal-robot.webp',
    categories: ['Robotics Kits', 'Mechanical Kits', 'Motion & Mechanism Kits'],
    description:
      'Explore two-legged walking mechanisms, linkages and motion engineering.',
    learn: [
      'Learn bipedal walking mechanism',
      'Explore linkages & motion',
      'Build • Assemble • Experiment',
    ],
    tags: ['WALKING MECHANISMS', 'LINKAGES', 'MOTION ENGINEERING'],
    featured: false,
  },
  {
    slug: 'two-wheel-tanker',
    kitId: 'two-wheel-tanker',
    name: 'Two Wheel Tanker',
    image: '/images/kit-two-wheel-tanker.webp',
    categories: ['Robotics Kits', 'Engineering Kits'],
    description:
      'Build a compact tracked tank robot and understand tank drive mechanisms and battery-powered motion.',
    learn: [
      'Learn tank drive mechanism',
      'Battery powered',
      'Build • Assemble • Experiment',
    ],
    tags: ['TANK DRIVE', 'BATTERY-POWERED MOTION'],
    featured: false,
  },
  {
    slug: 'motorized-snail',
    kitId: 'motorized-snail',
    name: 'DIY Motorized Snail',
    image: '/images/kit-motorized-snail.jpg',
    categories: ['Robotics Kits', 'Mechanical Kits', 'Motion & Mechanism Kits'],
    description:
      'Build a crawling snail robot and learn how rotary motion can be converted into crawling motion.',
    learn: [
      'Converts rotary motion to crawling motion',
      'Learn mechanism & motion',
      'Build • Assemble • Experiment',
    ],
    tags: ['MECHANISM', 'DC MOTOR', 'ASSEMBLY', 'MOTION & FORCE'],
    featured: false,
  },
];

export const PROJECTS_ACHIEVEMENTS = [
  {
    tag: 'NATIONAL ROBOTICS',
    metric: '170+',
    title: 'National Robotics Champions',
    summary:
      'Mentored student teams across India to design, build and win at national robotics championships.',
  },
  {
    tag: 'HACKATHONS',
    metric: '30+',
    title: 'Hackathons & Innovation Challenges',
    summary:
      'Guided rapid hardware + software prototyping sprints from problem statement to live demo.',
  },
  {
    tag: 'SCHOOL ECOSYSTEM',
    metric: '25+',
    title: 'Schools Benefited Across Regions',
    summary:
      'Set up hands-on STEM labs, DIY robotics curricula and teacher enablement programs.',
  },
  {
    tag: 'WORKBENCH TRAINING',
    metric: '1,000+',
    title: 'Students Trained Hands-On',
    summary:
      'Practical engineering workshops covering electronics, CAD, 3D printing and mechanical assembly.',
  },
];
