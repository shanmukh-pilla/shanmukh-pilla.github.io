// Everything about Shanmukh that is not a project lives here.
// Source: the Notion home page (imported to notion-export/home.md).

export const site = {
  name: 'Shanmukh Pilla',
  role: 'Product designer & developer',
  focus: 'HCI · Human-centred AI · Interactive systems',
  intro:
    'I design and build digital products, from early concepts to working prototypes. I studied computer science, worked on industrial platforms, mobile apps and startup products, and now research how interface design shapes the way people think and act.',
  now: [
    "Master's student, Engineering of Socio-Technical Systems, University of Oldenburg",
    'Research Assistant (work study) at DFKI',
  ],
  email: 'pillashanmukh2211@gmail.com',
  uniEmail: 'shanmukh.pilla@uni-oldenburg.de',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shanmukhpilla/' },
    { label: 'Dribbble', url: 'https://dribbble.com/Shanmukhpilla' },
    { label: 'GitHub', url: 'https://github.com/shanmukh-pilla' },
  ],
};

// Verbatim from the Notion home page.
export const testimonials = [
  {
    quote:
      'I had the absolute pleasure of working with Shanmukh during his time at Urzza Charge Tech, where he handled UI/UX and graphic design like a pro. His creativity and dedication always stood out, and he brought a unique flair to everything he worked on. One thing I really admired about Shanmukh was his ability to deliver, even under extreme pressure. There were times when tasks would come in at the very last minute, and somehow, he would still pull off incredible designs without compromising on quality. His calmness and focus in those situations were honestly impressive. Beyond that, Shanmukh has a real knack for turning ideas into visually stunning and user-friendly designs.',
    name: 'Krishna Bhagavatula',
    title: 'Co-founder & CEO, Urzza Charge Tech',
  },
  {
    quote:
      'Shanmukh is a talented and dedicated designer with a keen eye for detail and a strong work ethic. He is a pleasure to work with and I have no hesitation in recommending him for any design project. His talent, creativity, and dedication can make him a valuable asset to any team.',
    name: 'Sathi Dey Sarkar',
    title: 'Digital Marketing Head, Urzza Charge Tech',
  },
];

export const education = [
  { title: "Master's, Engineering of Socio-Technical Systems", place: 'University of Oldenburg', period: 'Oct 2025 – present' },
  { title: "Bachelor's, Computer Science & Engineering", place: '', period: 'Jun 2018 – Jun 2022' },
];

export const experience = [
  { title: 'Research Assistant', place: 'DFKI', type: 'Work study', period: 'Jul 2026 – present', mark: 'D', tile: '#1f4e8c', logo: '/images/logos/dfki.png' },
  { title: 'User Experience Engineer', place: 'Tasko', type: 'Work study', period: 'Jul 2026 – Oct 2026', mark: 'T', tile: '#6a4cf0', logo: '/images/logos/tasko.png' },
  { title: 'Associate', place: 'Cognizant', type: 'Full time', period: 'Jan 2023 – Oct 2025', mark: 'C', tile: '#0b3d91', logo: '/images/logos/cognizant.png' },
  { title: 'UI Designer', place: 'Caset', type: 'Freelance', period: 'Jun 2023 – Nov 2023', mark: 'C', tile: '#1c1f26', logo: '/images/logos/caset.png' },
  { title: 'Full Stack Designer', place: 'Urzza Charge Tech', type: 'Freelance', period: 'Jan 2023 – Jul 2023', mark: 'U', tile: '#13a36b', logo: '/images/logos/urzza.png' },
  { title: 'Programmer Analyst Trainee', place: 'Cognizant', type: 'Internship', period: 'May 2022 – Oct 2022', mark: 'C', tile: '#0b3d91', logo: '/images/logos/cognizant.png' },
];

// Smaller UI pieces from the Notion "Recent Works (2)" gallery.
// To give one its own page later, write an MDX file in src/content/work with kind: more.
export const uiShots = [
  { title: 'Mobile app UI', tools: 'Figma', image: '/images/home/home-11.webp', color: '#0e8a7e', alt: 'Collection of mobile app screens designed in Figma' },
  { title: 'Web UI', tools: 'Figma', image: '/images/home/home-12.webp', color: '#ff6b35', alt: 'Collection of website screens designed in Figma' },
];
