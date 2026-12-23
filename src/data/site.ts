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

// UI design showcases, from the Past Projects PDF. Images are cut out of their slides.
// "focus" repeats the tags each piece had in that PDF.
export const showcases = [
  { title: 'AR book finder for libraries', image: '/images/ui/ar-library.webp', focus: ['UX', 'UI', 'AR'], alt: 'Three phone screens: browsing books, a book detail page, and AR arrows leading down a library aisle',
    text: 'Large libraries make a single book hard to find. Pick a book in the app and AR arrows on the camera view walk you to its shelf, with the distance counting down as you go.' },
  { title: 'AR city navigation', image: '/images/ui/ar-navigation.webp', focus: ['UI', 'AR'], alt: 'Two phone screens: a list of popular places with crowd levels, and AR directions over a seaside promenade',
    text: 'New residents and visitors often feel anxious in an unfamiliar city. Directions are drawn onto the live camera view, with crowd levels and walking time shown before you set off.' },
  { title: 'Vista on the smartwatch', image: '/images/ui/vista-watch.webp', focus: ['UX', 'UI optimisation'], alt: 'Six smartwatch screens for rooms, active devices, a TV remote and a light dimmer',
    text: 'Managing many devices from the wrist got confusing. Rooms and active devices became the two ways in, with counts for device status and large buttons for quick control.' },
  { title: 'Vista voice control', image: '/images/ui/vista-voice.webp', focus: ['VUI', 'UX'], alt: 'Three smartwatch screens: the Vista logo, a spoken request, and the confirmation with a sound wave',
    text: 'For moments when hands are busy. A clear prompt, a prominent microphone and an immediate spoken and written confirmation, so you always know the request was understood.' },
  { title: 'Music player', image: '/images/ui/music-player.webp', focus: ['User-centred design'], alt: 'Two music player screens on an orange to purple gradient: now playing and a library of albums',
    text: 'A calmer take on a cluttered category: clear visual hierarchy, simple navigation and playback controls that are easy to reach, so finding and organising music takes less effort.' },
  { title: 'Instagram, reimagined in a vintage UI', image: '/images/ui/vintage-instagram.webp', focus: ['UI', 'Creativity'], alt: 'Two Instagram screens styled like an old desktop window with menus and scroll bars',
    text: 'A playful exploration: what if Instagram had been designed for the desktop windows of the 90s? A reminder of how much screen space, touch and expectations have changed.' },
  { title: 'Job search app', image: '/images/ui/job-search.webp', focus: ['UI'], alt: 'Three job app screens: a dashboard, search results and a job description with an apply button',
    text: 'Job apps often bury the search. Here the search bar and job types come first, so people reach relevant openings in fewer steps.' },
  { title: 'UGA short-film streaming', image: '/images/ui/uga-streaming.webp', focus: ['Interaction design', 'UX'], alt: 'Two dark streaming app screens: a home page of short films and a film detail page',
    text: 'Independent short films get lost on large platforms. A dark, cinematic interface with curated rows such as UGA Short Films and Upcoming gives them a home of their own.' },
];

// Creative works: graphic design, video editing and short films (from the Notion portfolio).
const gd = (n: number, client: string, alt: string) => ({ image: `/images/graphic-designs/graphic-designs-${n}.webp`, client, alt });
export const graphics = [
  gd(1, 'Caset', 'Caset Academy poster for a three-week app-building course'),
  gd(3, 'Caset', 'Caset Buy and Trade Streaks ad with a phone in hand'),
  gd(5, 'Caset', 'Caset daily stock prediction challenge on a dark background'),
  gd(7, 'Caset', 'Caset Introducing Contracts announcement'),
  gd(14, 'Caset', 'Caset ad: Trade just got a 21st century update'),
  gd(11, 'Caset', 'OG Clan winners announcement with three medals'),
  gd(2, 'Urzza Charge Tech', 'Urzza ad for starting an EV charging business, yellow'),
  gd(12, 'Urzza Charge Tech', 'Urzza ad for starting an EV charging business, mint'),
  gd(10, 'Urzza Charge Tech', 'Urzza DC fast charger network post'),
  gd(15, 'Urzza Charge Tech', 'Urzza DC fast charger network banner with a map pin'),
  gd(20, 'Urzza Charge Tech', 'Urzza post: why your EV voltage matters'),
  gd(25, 'Urzza Charge Tech', 'UrzzaGo charging app download ad'),
  gd(26, 'Urzza Charge Tech', 'Join Urzza as a franchisee ad'),
  gd(8, 'Urzza Charge Tech', 'Urzza Powering Green India standee'),
  gd(19, 'Urzza Charge Tech', 'Urzza Vizag EV Drive standee'),
  gd(18, 'Urzza Charge Tech', 'Urzza welcome email layout'),
  gd(4, 'OutofTheBox EA', '20 SAP Integration Techniques channel post'),
  gd(9, 'OutofTheBox EA', 'Learn 20 SAP Integration Techniques poster'),
  gd(13, 'OutofTheBox EA', 'OutofTheBox EA live webinar poster on SAP FPSL'),
  gd(17, 'OutofTheBox EA', 'YouTube thumbnail: Code less SAP ABAP, do more'),
  gd(22, 'OutofTheBox EA', 'YouTube thumbnail: SAP ABAP and HANA integrations in Hindi'),
  gd(21, 'OutofTheBox EA', 'Knowledge is Divine thumbnail'),
  gd(6, 'PRMIA', 'PRMIA Financial Risk Conclave standee'),
  gd(24, 'Ohi Medicals', 'Ohi Medicals Ugadi festival post'),
  gd(23, 'Uga Films', 'Poster for the short film The Past'),
  gd(16, 'Uga Films', 'Thumbnail for the short film KIBO'),
];
export const videos = [
  { id: 'YCVEtGj8S2g', title: 'SAP CPI + n8n integration: five automation use cases' },
  { id: 'OQfXEvbqkk4', title: '20 SAP ABAP HANA integration techniques' },
  { id: 'S_mWnenBhnc', title: 'Basics of integration, with a funny example' },
  { id: 'rxA1nh74oek', title: 'Unboxing SAP FPSL' },
  { id: 'LT6bf2WU1PU', title: 'How to get an onsite job' },
  { id: 'v30WfsBch4I', title: 'Channel introduction' },
  { id: '0s2SboEDZD8', title: 'OutofTheBox EA introduction video' },
];
export const films = [
  { id: 'hjrs6d-lBlE', title: 'KIBO', note: 'Telugu fantasy short film, 2022' },
  { id: 'SoQf4uG-tMg', title: 'The Day Before Diwali', note: 'Short film in English, 2021' },
  { id: 'yEu3Ax1HCYI', title: "Repati Bharatham (Tomorrow's India)", note: 'Short film' },
];
