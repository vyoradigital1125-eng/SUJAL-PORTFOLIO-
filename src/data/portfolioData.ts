export type ProjectCategory =
  | 'Posts / Graphic Design'
  | 'Reels'
  | 'Video Editing'
  | 'Website Development';

export type ProjectMediaType = 'image' | 'gallery' | 'reel' | 'video' | 'website';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  clientName?: string;
  clientUrl?: string;
  clientType?: 'instagram' | 'website';
  description: string;
  mediaType: ProjectMediaType;
  mediaUrl: string;
  thumbnailUrl: string;
  videoUrl?: string;
  galleryImages?: string[];
  websiteUrl?: string;
  externalUrl?: string;
  featured?: boolean;
  order: number;
}

export interface ClientCollaboration {
  id: string;
  name: string;
  type: 'Instagram' | 'Website';
  url: string;
  tagline: string;
  projectsCount: number;
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'smile-design-comparison',
    title: 'Normal vs Ultimate Smile Design',
    category: 'Video Editing',
    clientName: 'Advance Dental Export',
    clientType: 'website',
    description:
      'A cinematic side-by-side video presentation and professional edit comparing normal dental smile planning with Ultimate Smile Design precision workflows.',
    mediaType: 'video',
    mediaUrl: '/assets/videos/smile-design-comparison.mp4',
    videoUrl: '/assets/videos/smile-design-comparison.mp4',
    thumbnailUrl: '/assets/thumbnails/smile-design-comparison.jpg',
    featured: true,
    order: 1,
  },
  {
    id: 'midwich-coming-soon',
    title: 'MidWich Vadodara Coming Soon Ad',
    category: 'Reels',
    clientName: 'Crazy Cheesy Cafe',
    clientUrl: 'https://www.instagram.com/crazycheesycafe/',
    clientType: 'instagram',
    description:
      'High-energy vertical Instagram Reel reveal and social media hype video for MidWich Vadodara opening, blending hand-drawn architectural style with dynamic animation.',
    mediaType: 'reel',
    mediaUrl: '/assets/videos/midwich-coming-soon.mp4',
    videoUrl: '/assets/videos/midwich-coming-soon.mp4',
    thumbnailUrl: '/assets/thumbnails/midwich-coming-soon.jpg',
    featured: true,
    order: 2,
  },
  {
    id: 'rajasthan-royal-trio',
    title: 'Royal Rajasthan Trio (5-Day Campaign)',
    category: 'Posts / Graphic Design',
    clientName: 'GrowVentur',
    clientUrl: 'https://www.instagram.com/growventur.co/',
    clientType: 'instagram',
    description:
      'Complete 7-part premium social media carousel campaign showcasing an exclusive 4-night 5-day royal journey through Jodhpur, Jaisalmer, and Udaipur.',
    mediaType: 'gallery',
    mediaUrl: '/assets/posts/growventur-slide-1.jpg',
    thumbnailUrl: '/assets/posts/growventur-slide-1.jpg',
    galleryImages: [
      '/assets/posts/growventur-slide-1.jpg',
      '/assets/posts/growventur-slide-2.jpg',
      '/assets/posts/growventur-slide-3.jpg',
      '/assets/posts/growventur-slide-4.jpg',
      '/assets/posts/growventur-slide-5.jpg',
      '/assets/posts/growventur-slide-6.jpg',
      '/assets/posts/growventur-slide-7.jpg',
    ],
    featured: true,
    order: 3,
  },
  {
    id: 'khadke-amavasya-creatives',
    title: 'Amavasya & Festive Social Series',
    category: 'Posts / Graphic Design',
    clientName: 'Khadke & Company',
    clientUrl: 'https://www.instagram.com/khadkeandcompany/?hl=en',
    clientType: 'instagram',
    description:
      'Editorial brand creatives and festive greeting posters crafted for Khadke & Company (since 1940), balancing heritage aesthetics with modern minimalism.',
    mediaType: 'image',
    mediaUrl: '/assets/posts/khadke-amavasya.jpg',
    thumbnailUrl: '/assets/posts/khadke-amavasya.jpg',
    featured: false,
    order: 4,
  },
  {
    id: 'f-solution-web',
    title: 'F-Solution',
    category: 'Website Development',
    clientName: 'F-Solution',
    clientUrl: 'https://f-solution.onrender.com/',
    clientType: 'website',
    description:
      'High-performance responsive business web application developed with modern architecture, sleek typography, and optimized asset delivery.',
    mediaType: 'website',
    mediaUrl: 'https://f-solution.onrender.com/',
    thumbnailUrl: '',
    websiteUrl: 'https://f-solution.onrender.com/',
    externalUrl: 'https://f-solution.onrender.com/',
    featured: true,
    order: 5,
  },
  {
    id: 'marco-ai-workspace',
    title: 'Marco AI',
    category: 'Website Development',
    clientName: 'Marco AI',
    clientUrl: 'https://marco-ai-4uc5.onrender.com/',
    clientType: 'website',
    description:
      'Advanced multi-model AI workspace integrating generative text, vision, and custom agentic workflows into a seamless dark-mode UI.',
    mediaType: 'website',
    mediaUrl: 'https://marco-ai-4uc5.onrender.com/',
    thumbnailUrl: '',
    websiteUrl: 'https://marco-ai-4uc5.onrender.com/',
    externalUrl: 'https://marco-ai-4uc5.onrender.com/',
    featured: true,
    order: 6,
  },
];

export const CLIENT_COLLABORATIONS: ClientCollaboration[] = [
  {
    id: 'khadke',
    name: 'Khadke & Company',
    type: 'Instagram',
    url: 'https://www.instagram.com/khadkeandcompany/?hl=en',
    tagline: 'The tastier & healthier treat since 1940',
    projectsCount: 1,
  },
  {
    id: 'crazy-cheesy',
    name: 'Crazy Cheesy Cafe',
    type: 'Instagram',
    url: 'https://www.instagram.com/crazycheesycafe/',
    tagline: 'Gourmet cafes, wraps, subs & desserts',
    projectsCount: 1,
  },
  {
    id: 'growventur',
    name: 'GrowVentur',
    type: 'Instagram',
    url: 'https://www.instagram.com/growventur.co/',
    tagline: 'Curated royal heritage tours & travel experiences',
    projectsCount: 1,
  },
  {
    id: 'f-solution',
    name: 'F-Solution',
    type: 'Website',
    url: 'https://f-solution.onrender.com/',
    tagline: 'Advanced digital solutions & web development',
    projectsCount: 1,
  },
];

export const SERVICES_LIST = [
  {
    number: '01',
    title: 'Video Editing',
    description:
      'Professional video editing for social media, promotional content and digital platforms with cinematic pacing, color grading and audio mastering.',
  },
  {
    number: '02',
    title: 'Motion Graphics',
    description:
      'Creative motion design, kinetic typography, 2D animations and visual storytelling that captivate audiences instantly.',
  },
  {
    number: '03',
    title: 'AI Video Creation',
    description:
      'AI-assisted video production, generative visual creation and synthetic media tools to push creative boundaries.',
  },
  {
    number: '04',
    title: 'UI/UX & Graphic Design',
    description:
      'Modern interface design, user experiences, branding, editorial layouts and high-impact visual communication.',
  },
  {
    number: '05',
    title: 'AI Website Development',
    description:
      'Building lightning-fast, responsive web applications using AI-powered development tools, React and modern frameworks.',
  },
  {
    number: '06',
    title: 'AI Agent Development',
    description:
      'Creating intelligent AI-powered agents, custom workflows and automated digital systems that optimize complex tasks.',
  },
  {
    number: '07',
    title: 'Creative Content Production',
    description:
      'End-to-end creative content development, brand storytelling and digital campaigns for businesses and creators.',
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'DISCOVER',
    description:
      'Understanding the core idea, technical requirements, audience demographics and project goals.',
  },
  {
    step: '02',
    title: 'DESIGN',
    description:
      'Developing the visual direction, wireframes, mood boards and high-end creative concept.',
  },
  {
    step: '03',
    title: 'CREATE',
    description:
      'Producing cinematic videos, motion graphics, clean websites or AI-powered agentic solutions.',
  },
  {
    step: '04',
    title: 'DELIVER',
    description:
      'Rigorous optimization, final polishing and seamless deployment of the completed project.',
  },
];

export const CREATIVE_TOOLS = [
  { name: 'Adobe Photoshop', category: 'Design' },
  { name: 'Adobe After Effects', category: 'Motion' },
  { name: 'CorelDRAW', category: 'Vector' },
  { name: 'Figma', category: 'UI/UX' },
  { name: 'Adobe Illustrator', category: 'Vector' },
  { name: 'Adobe Premiere Pro', category: 'Video' },
];

export const AI_DEV_TOOLS = [
  { name: 'Framer', category: 'Web' },
  { name: 'Claude', category: 'AI' },
  { name: 'Google Gemini', category: 'AI' },
  { name: 'Google AI Studio', category: 'AI' },
  { name: 'ChatGPT', category: 'AI' },
];

export const FEATURED_WEB_PROJECTS = [
  {
    id: 'marco-ai',
    title: 'MARCO AI',
    url: 'https://marco-ai-4uc5.onrender.com/',
    description:
      'An AI workspace project that connects multiple AI models and provides an AI-powered experience with blazing fast response times.',
    tag: 'AI Platform',
  },
  {
    id: 'f-solution',
    title: 'F-SOLUTION',
    url: 'https://f-solution.onrender.com/',
    description:
      'A professional client website developed with precision engineering, responsive layouts, and sophisticated editorial styling.',
    tag: 'Web Development',
  },
];
