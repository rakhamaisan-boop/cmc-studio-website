export interface PortfolioPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  aspect: 'portrait' | 'landscape';
  caption: string;
}

export interface BrandingAsset {
  id: string;
  src: string;
  title: string;
  format: string;
  aspectClass: string;
  description: string;
}

export interface PreVisStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

export const PORTFOLIO_PHOTOS: PortfolioPhoto[] = [
  {
    id: 'frame-01',
    src: '/assets/photography/100-2.png',
    alt: 'Couple walking hand in hand up minimalist white architectural stairs',
    title: 'Architectural Ascent',
    aspect: 'portrait',
    caption: 'Symmetry and clean vertical lines framing a quiet, forward-looking moment.',
  },
  {
    id: 'frame-02',
    src: '/assets/photography/IMG_4107.jpg',
    alt: 'Wide editorial shot of couple standing beside a reflective pool and white tiered steps',
    title: 'Reflections & Scale',
    aspect: 'landscape',
    caption: 'Wide environmental framing balancing water reflections, geometry, and natural stillness.',
  },
  {
    id: 'frame-03',
    src: '/assets/photography/IMG_3822.jpg',
    alt: 'Man kneeling with a floral bouquet while partner reacts joyfully in front of a stone monument wall',
    title: 'The Gesture',
    aspect: 'landscape',
    caption: 'A candid emotional beat captured against carved stone typography and hanging greenery.',
  },
  {
    id: 'frame-04',
    src: '/assets/photography/IMG_3802.jpg',
    alt: 'Couple standing face to face holding hands and bouquet before carved stone wall',
    title: 'Quiet Connection',
    aspect: 'landscape',
    caption: 'Balanced profile composition emphasizing posture, expression, and natural contrast.',
  },
  {
    id: 'frame-05',
    src: '/assets/photography/IMG_3756.jpg',
    alt: 'Couple walking along a white bridge railing with modern Jakarta skyline behind trees',
    title: 'Urban Promenade',
    aspect: 'landscape',
    caption: 'Natural movement along an urban walkway with soft depth separating subject and skyline.',
  },
  {
    id: 'frame-06',
    src: '/assets/photography/IMG_4000-1.jpg',
    alt: 'Couple playfully peeking around a large tree trunk in a green park',
    title: 'Among The Trees',
    aspect: 'landscape',
    caption: 'Warm, unscripted interaction framed beneath the park canopy.',
  },
];

export const BRANDING_ASSETS: BrandingAsset[] = [
  {
    id: 'poster',
    src: '/assets/branding/poster-cmc-studio.jpg',
    title: 'Official Studio Services Poster',
    format: 'A-Series Portrait Poster',
    aspectClass: 'aspect-[3/4]',
    description:
      'Editorial film-strip collage poster introducing CMC STUDIO’s core photography, video production, AI pre-visualization, and content creation services.',
  },
  {
    id: 'x-banner',
    src: '/assets/branding/x-banner-cmc-studio.jpg',
    title: 'Official Studio X-Banner',
    format: 'Vertical Standing Display',
    aspectClass: 'aspect-[2/5]',
    description:
      'Exhibition X-Banner showcasing service categories, sample visual frames, and direct QR access to WhatsApp, Instagram, and TikTok.',
  },
];

export const PRE_VIS_STAGES: PreVisStage[] = [
  {
    number: '01',
    title: 'Client Brief',
    subtitle: 'Ideas, Purpose & References',
    description:
      'We start by listening to your goals, mood, location, and story—translating raw ideas into a clear creative direction.',
    detail: 'Understanding who the visual is for and what emotion it needs to carry.',
  },
  {
    number: '02',
    title: 'AI Concept',
    subtitle: 'Moodboard, Pose References & Storyboard',
    description:
      'Using AI pre-visualization, we map out atmosphere, color tone, pose references, and shot sequences before stepping on set.',
    detail: 'Visual clarity that aligns client and creative team before production day.',
  },
  {
    number: '03',
    title: 'Visual Production',
    subtitle: 'Intentional Capture & Storytelling',
    description:
      'With every reference aligned, production flows smoothly—giving room for authentic expression, natural light, and cinematic framing.',
    detail: 'Confident execution on location or in studio across Jabodetabek.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Understanding client needs, ideas, references, and project objectives.',
  },
  {
    number: '02',
    title: 'Creative Concept',
    description: 'Developing the visual direction and creative approach.',
  },
  {
    number: '03',
    title: 'AI Pre-Visualization',
    description: 'Creating moodboards, pose references, and storyboards.',
  },
  {
    number: '04',
    title: 'Production',
    description: 'Executing photography and videography sessions.',
  },
  {
    number: '05',
    title: 'Post-Production',
    description: 'Editing and refining the final visual materials.',
  },
  {
    number: '06',
    title: 'Final Delivery',
    description: 'Delivering the completed creative work.',
  },
];
