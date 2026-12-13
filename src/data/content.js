// ============================================================
// Code Galaxy — content & data model
// All copy + domain / project / crew data lives here.
// ============================================================

export const COLORS = {
  bg: '#05050f',
  purple: '#7c6ff7',
  teal: '#1dc891',
  blue: '#378add',
  amber: '#f0a500',
  pink: '#d4537e',
  text: '#f0f0ff',
  muted: '#8a8aaa',
};

export const DOMAINS = [
  {
    id: 'web',
    name: 'Embedded Systems & IoT',
    icon: 'globe',
    color: '#378add',
    emissive: '#185fa5',
    orbitRadius: 3.5,
    orbitSpeed: 0.4,
    orbitPhase: 0,
    tech: ['ESP32','Arduino', 'Sensors', 'MQTT'],
    description: "Build intelligent hardware using microcontrollers, sensors and connected devices. Bring robots to life through real-time systems.",
    openRoles: 8,
  },
  {
    id: 'app',
    name: 'Robotics & Automation',
    icon: 'smartphone',
    color: '#7c6ff7',
    emissive: '#534ab7',
    orbitRadius: 4.8,
    orbitSpeed: 0.28,
    orbitPhase: Math.PI / 3,
    tech: ['ROS 2', 'PID', 'CAD', 'Motor Control'],
    description: 'Design, build and control robots that interact with the real world. Explore motion control, navigation and autonomous systems.',
    openRoles: 6,
  },
  {
    id: 'ai',
    name: 'AI / ML',
    icon: 'brain',
    color: '#1dc891',
    emissive: '#0f6e56',
    orbitRadius: 6.2,
    orbitSpeed: 0.2,
    orbitPhase: (2 * Math.PI) / 3,
    tech: ['PyTorch', 'TensorFlow', 'scikit-learn', 'LangChain'],
    description: 'Train models, build pipelines, and put intelligence into products.',
    openRoles: 5,
  },
  {
    id: 'ui',
    name: 'Drones & Autonomous Systems',
    icon: 'palette',
    color: '#d4537e',
    emissive: '#993556',
    orbitRadius: 3.8,
    orbitSpeed: 0.35,
    orbitPhase: Math.PI,
    tech: ['OpenCV','PX4','ROS 2'],
    description: 'Build autonomous vehicles and drones using computer vision, navigation algorithms and real-time sensing.',
    openRoles: 4,
  },
  {
    id: 'backend',
    name: 'AI & Computer Vision',
    icon: 'server',
    color: '#f0a500',
    emissive: '#854f0b',
    orbitRadius: 5.5,
    orbitSpeed: 0.25,
    orbitPhase: (4 * Math.PI) / 3,
    tech: ['Python','OpenCV','PyTorch','Machine Learning'],
    description: 'Give robots the ability to perceive, learn and make decisions using artificial intelligence and computer vision',
    openRoles: 6,
  },
  {
    id: 'opensource',
    name: 'Open source',
    icon: 'git',
    color: '#8a8aaa',
    emissive: '#5f5e5a',
    orbitRadius: 7.0,
    orbitSpeed: 0.15,
    orbitPhase: (5 * Math.PI) / 3,
    tech: ['GitHub', 'PR reviews', 'OSS contributions', 'Docs'],
    description: 'Contribute to real projects used by thousands. Your name on the commit log.',
    openRoles: 10,
  },
];

export const DOMAIN_COLOR = Object.fromEntries(DOMAINS.map((d) => [d.id, d.color]));

export const PROJECTS = [
  { name: 'Autonomous Maze Solver', category: 'Ground', photo: 'AMS', alt: 'Maze solver beside the competition arena', description: 'At RoboFest 5.0, the team ran its robot through a maze revealed on competition day.' },
  { name: 'Intelligent Ground Vehicle', category: 'Ground', photo: 'IGV', second: 'IGV_', alt: 'Six-wheel rover with rocker-bogie suspension', description: 'The suspension lets the wheels follow uneven terrain while the differential helps balance the chassis.' },
  { name: 'Autonomous Underwater Vehicle', category: 'Underwater', photo: 'AUV', alt: 'Underwater prototype with its tubular frame', description: 'The team demonstrated the vehicle underwater during the second level of RoboFest 5.0.' },
  { name: 'CropDrop Bot', category: 'Ground', photo: 'CROP_DROP_BOT', alt: 'CropDrop Bot electronics mounted on a wheeled chassis', description: 'Built for the e-Yantra agricultural logistics challenge using embedded control and Python.' },
  { name: 'Hexapod', category: 'Ground', photo: 'Hexapod', alt: 'Six articulated legs extending from the hexapod chassis', description: 'The club’s six-legged robot cleared Stage 1 at RoboFest 4.0.' },
  { name: 'Drone', category: 'Aerial', photo: 'DRONE', alt: 'Multirotor airframe and electronics viewed from above', description: 'An aerial platform from the club’s unmanned vehicle project collection.' },
];

export const PROJECT_FILTERS = ['All', 'Ground', 'Underwater', 'Aerial'];

export const BRANCHES = [
  'CSE S1', 'CSE S2', 'CSE-AI S1', 'CSE-AI S2',
  'ECE S1', 'ECE S2', 'EEE S1', 'Mechanical S1', 'Other',
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'domains', label: 'Domains' },
  { id: 'projects', label: 'Projects' },
  { id: 'activities', label: 'Activities' },
  { id: 'team', label: 'Club life' },
  { id: 'join', label: 'Join' },
];

export const initials = (name) =>
  name.split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase();
