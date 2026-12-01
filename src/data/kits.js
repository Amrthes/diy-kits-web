export const DEFAULT_KIT_INFO = {
  explore:
    'Movement, mechanics, creativity and the satisfaction of making something work.',
  inside:
    'Exact kit contents will be confirmed and editable as this product moves into launch.',
  guide:
    'A step-by-step video guide placeholder is ready for your future tutorial.',
};

export const KITS = [
  {
    id: 'motorized-snail',
    name: 'Motorized Snail',
    description:
      'A hands-on crawling robot build that introduces movement, mechanisms and making.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-1.png',
  },
  {
    id: 'two-wheel-tanker',
    name: 'Two Wheel Tanker',
    description:
      'Build a sturdy two-wheel machine and explore motion, balance and control.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-2.png',
  },
  {
    id: 'quad-leg-walker',
    name: 'Quad Leg Walker',
    description:
      'Assemble a four-legged walking creation and discover how linked parts make motion.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-3.png',
  },
  {
    id: 'diy-bipedal-robot',
    name: 'DIY Bipedal Robot',
    description:
      'A playful two-legged build for curious makers who want to understand engineering.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-4.png',
  },
  {
    id: 'motorized-butterfly',
    name: 'Motorized Butterfly',
    description:
      'Bring a mechanical butterfly to life while exploring movement and creative design.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-5.png',
  },
  {
    id: 'mini-dog',
    name: 'Mini Dog',
    description:
      'Build a friendly moving companion and learn through a joyful robotics project.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-6.png',
  },
  {
    id: 'diy-jumping-robot',
    name: 'DIY Jumping Robot',
    description:
      'A lively build that turns a set of parts into a robot that really jumps.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-7.png',
  },
  {
    id: 'wind-powered-car',
    name: 'Wind Powered Car',
    description:
      'Experiment with wind, wheels and clean-energy motion in a hands-on car build.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-8.png',
  },
  {
    id: 'robotic-arm',
    name: 'Robotic Arm',
    description:
      'Explore the fundamentals of picking, placing and controlled mechanical movement.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-9.png',
  },
  {
    id: 'obstacle-avoider-car',
    name: 'Obstacle Avoider Car',
    description:
      'Build a smart-looking car and explore how a robot responds to its surroundings.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-10.png',
  },
  {
    id: 'line-follower-robot',
    name: 'Line Follower Robot',
    description:
      'Create a robot that follows a path and discover the fun of guided movement.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-11.png',
  },
  {
    id: 'solar-car',
    name: 'Solar Car',
    description:
      'Turn light into movement and explore a bright, renewable way to power a build.',
    category: 'diy',
    age: '8+',
    price: 'Price on request',
    image: '/images/kit-12.png',
  },
];

export const RESERVE_KIT_OPTIONS = KITS.map((k) => ({
  id: k.id,
  name: k.name,
}));

export const FILTER_OPTIONS = [
  { id: 'all', label: 'All builds' },
  { id: 'diy', label: 'DIY kits' },
];
