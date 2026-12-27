/** Most recent first. Shown on the home and about pages. */
export const competitions = [
  { year: '2026', name: 'World Robot Olympiad', detail: 'Coached Team Sankofa Tech to a Bronze medal in Puerto Rico' },
  { year: '2025', name: 'World Robot Olympiad', detail: 'Coached two Ghana teams in Singapore, both Bronze medallists' },
  { year: '2022', name: 'World Robot Olympiad', detail: 'Represented Ghana in Germany' },
  { year: '2022', name: 'Robofest Online', detail: 'Represented Ghana' },
  { year: '2021', name: 'RiSE National Robotics Competition', detail: 'Won 1st place' },
];

export const otherInterests = [
  'STEM Education & Outreach',
  'Robotics Tutoring',
  'Music',
  'Mentoring',
  'Gaming',
  'Traveling',
  'Formula 1',
  'Photography',
  'Driving',
  'Technology Trends',
];

export const services = [
  {
    title: 'Websites and apps',
    description: 'Full-stack web and mobile applications, from the database to the screens people use.',
    skills: ['Web development', 'App development', 'Database management', 'System design'],
  },
  {
    title: 'Robotics and IoT',
    description: 'LEGO robots, Arduino projects and connected devices that sense and react.',
    skills: ['LEGO robotics', 'Arduino', 'Internet of Things', 'Sensors and automation'],
  },
  {
    title: 'STEM tutoring',
    description: 'Programming and robotics lessons for students.',
    skills: ['Computer programming', 'Robotics tutoring', 'Mentoring'],
  },
  {
    title: 'Tech advice',
    description: 'Help with system design, networking and choosing the right technology.',
    skills: ['System design', 'Computer networking'],
  },
];

export const projectGroups = [
  { id: 'work', title: 'Current and client work' },
  { id: 'robotics', title: 'Robotics' },
  { id: 'school', title: 'School group projects' },
  { id: 'personal', title: 'Personal' },
];

interface Project {
  title: string;
  group: string;
  description: string;
  tech: string[];
  image: string;
  /** Wider version for the home page. */
  wideImage?: string;
  /** Tailwind object-fit/position classes, when the default centre crop hides the subject. */
  imagePosition?: string;
  url?: string;
  /** Route of a playable demo on this site. */
  demo?: string;
}

export const projects: Project[] = [
  {
    title: 'The Talking Drum Renaissance',
    group: 'robotics',
    description:
      "Team Sankofa Tech's project for the WRO 2026 international final in San Juan, Puerto Rico. It uses AI and robotics to revive Ghana's talking drum as a way to warn communities about dangerous weather. I coached the team for Mikrobot Academy, and it won a Bronze medal.",
    tech: ['Coaching', 'Robotics', 'AI'],
    image: '/images/talking-drum.webp',
    imagePosition: 'object-[50%_45%]',
  },
  {
    title: 'Research & Robotics at CSIR-INSTI',
    group: 'work',
    description: 'My national service work at CSIR-INSTI in Accra, contributing to research and robotics projects.',
    tech: ['Research', 'Robotics', 'National Service'],
    image: '/images/csir-insti-crop.webp',
  },
  {
    title: 'Melora',
    group: 'school',
    description: 'A 2022 mobile app that works like Shazam: it listens to a song, tells you what it is and lets you download it. I designed the UI and UX in Figma.',
    tech: ['UI/UX design', 'Figma', 'Mobile', 'Java', 'Android'],
    image: '/images/melora-crop.webp',
  },
  {
    title: 'Career Atlas',
    group: 'school',
    description: 'A website where job seekers find openings and employers find people to hire. I designed the interface and built the frontend.',
    tech: ['CSS', 'HTML', 'TypeScript', 'Java'],
    image: '/images/career-atlas-crop.webp',
  },
  {
    title: 'Echo Bank AI',
    group: 'school',
    description: 'A banking website that uses AI to help reduce faulty transactions, built as part of my studies. I built the frontend.',
    tech: ['AI', 'Web', 'HTML', 'CSS', 'TypeScript', 'Java'],
    image: '/images/echo-bank.jpg',
    imagePosition: 'object-contain bg-white',
  },
  {
    title: 'SiteTrack',
    group: 'work',
    description: 'A management system for construction companies covering worker attendance, payroll and stock transfers between sites. I built it for a company, and it is now in use.',
    tech: ['Web', 'Database', 'Management System'],
    image: '/images/sitetrack-crop.webp',
    wideImage: '/images/sitetrack.jpg',
    imagePosition: 'object-left-top',
  },
  {
    title: 'WRO 2025 RoboMission robots',
    group: 'robotics',
    description: 'Two LEGO Mindstorms EV3 robots for the two Ghana teams I coached in Singapore: DYNAMITE (RoboMission Elementary) and APEX WARRIORS (RoboMission Junior). Both teams won Bronze medals.',
    tech: ['LEGO Mindstorms', 'EV3', 'Robotics', 'Sensors', 'Algorithms'],
    image: '/images/wro-2025-crop.webp',
  },
  {
    title: 'WRO run analyzer',
    group: 'robotics',
    description:
      "A tool I'm building that tracks a robot in phone video of its practice runs, compares each run with the planned path and shows which part of a mission to fix first. So far it has been tested on simulated runs.",
    tech: ['Python', 'Computer vision', 'Robotics'],
    image: '/images/run-analyzer.webp',
    imagePosition: 'object-contain bg-white',
  },
  {
    title: 'RiSE 2021 national competition',
    group: 'robotics',
    description: 'Won 1st place and the trophy at the Robotics-inspired Science Education (RiSE) national competition, run by the Ghana Robotics Academy Foundation.',
    tech: ['Robotics', 'Competition', 'STEM'],
    image: '/images/rise-2021.webp',
  },
  {
    title: 'Snake Game',
    group: 'personal',
    description: 'The classic game in Python, with three difficulty levels, special food, sound effects, high scores and custom backgrounds.',
    tech: ['Python', 'Pygame'],
    image: '/images/snake-crop.webp',
    url: 'https://github.com/KT-Devv/Snake_game',
    demo: '/snake',
  },
];

export const education = [
     {
    degree: 'High School Diploma',
    course: 'General Science',
    institution: 'Our Lady of Grace Senior High School',
    year: '2019 to 2022',
    status: 'Graduated',
  },
    {
    degree: 'BSc Computer Science',
    course: 'Computer Science',
    institution: 'Kwame Nkrumah University of Science and Technology',
    year: '2022 to 2026',
    status: 'Completed, graduating February 2027',
  },
];

export const experience = [
  {
    role: 'Research Intern (National Service)',
    organization: 'Electronics Division, CSIR-INSTI',
    year: 'Nov 2026 to now',
    description:
      'Working on research projects in the division. Set up and exhibited robots at the AI and Robotics Exhibition 2026.',
  },
  {
    role: 'Robotics Coach',
    organization: 'Mikrobot Academy',
    year: 'Oct 2025 to now',
    description: 'Preparing and coaching teams for the World Robot Olympiad.',
  },
  {
    role: 'Intern',
    organization: 'CSIR-INSTI',
    year: 'May and Oct to Nov 2025',
    description: 'Helped prepare for the RoboMission qualifiers, then coached two teams for the WRO international final.',
  },
  {
    role: 'Volunteer',
    organization: 'Ghana Robotics Academy Foundation (GRAF)',
    year: 'Jan 2024 to now',
    description: 'Volunteering with the foundation.',
  },
];

export const contact = {
  email: 'ohenebantim14@gmail.com',
  location: 'Accra, Ghana',
  linkedin: 'https://www.linkedin.com/in/oheneba-ntim-595700230',
};

export const technologies = [
  'TypeScript',
  'JavaScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'C++',
  'SQL',
  'PostgreSQL',
  'Android Studio',
  'Arduino',
  'Raspberry Pi',
  'LEGO Mindstorms',
  'Git & GitHub',
  'Figma',
];
