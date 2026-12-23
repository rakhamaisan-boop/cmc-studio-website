export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  offerings: string[];
  image?: string;
  imageAlt?: string;
  visualType: 'photo' | 'video' | 'ai' | 'content';
}

export interface PackageItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  suitableFor: string;
  featured?: boolean;
}

export const STUDIO_CONTACT = {
  brand: 'CMC STUDIO',
  tagline: 'Where Intelligence Meets Aesthetics.',
  positioning: 'AI-Powered Creative Studio',
  serviceArea: 'Jabodetabek, Indonesia',
  whatsappDisplay: '+62 878-8068-9007',
  whatsappUrl: 'https://wa.me/6287880689007',
  whatsappNumber: '6287880689007',
  instagramHandle: '@cmcstudioo',
  instagramUrl: 'https://www.instagram.com/cmcstudioo/',
  tiktokHandle: '@cmcstudioo',
  tiktokUrl: 'https://www.tiktok.com/@cmcstudioo',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'photography',
    number: '01',
    title: 'Photography',
    subtitle: 'Studio & Outdoor Sessions',
    description:
      'Capturing authentic moments and visual stories through thoughtful framing, natural light, and intentional direction.',
    offerings: [
      'Portrait Photography',
      'Couples Photography',
      'Family Photography',
      'Maternity Photography',
      'Event Photography',
      'Personal Branding',
      'Product Photography',
      'Studio & Outdoor Sessions',
    ],
    image: '/assets/photography/IMG_3802.jpg',
    imageAlt: 'Outdoor couple portrait in front of heritage stone wall by CMC STUDIO',
    visualType: 'photo',
  },
  {
    id: 'video-production',
    number: '02',
    title: 'Video Production',
    subtitle: 'Short-Form & Promotional Motion',
    description:
      'Crafting rhythmic visual stories for short-form reels, event highlights, and promotional campaigns.',
    offerings: [
      'Short Video Production',
      'Promotional Videos',
      'Instagram Reels',
      'Event Highlights',
      'Creative Video Production',
    ],
    visualType: 'video',
  },
  {
    id: 'ai-pre-visualization',
    number: '03',
    title: 'AI Pre-Visualization',
    subtitle: 'Clarity Before Production',
    description:
      'Turning rough ideas into visual references—moodboards, pose guides, and storyboards—before the camera rolls.',
    offerings: [
      'AI Moodboard',
      'Pose References',
      'Storyboard',
      'Visual Concept Development',
      'Creative Direction',
    ],
    visualType: 'ai',
  },
  {
    id: 'content-creation',
    number: '04',
    title: 'Content Creation',
    subtitle: 'Digital Presence & Brand Identity',
    description:
      'Producing cohesive visual content tailored for personal brands, local businesses, and creative communities.',
    offerings: [
      'Social Media Content',
      'Behind The Scenes',
      'Branding Content',
      'Promotional Content',
      'Short-Form Videos',
    ],
    image: '/assets/photography/IMG_3756.jpg',
    imageAlt: 'Urban outdoor lifestyle photography session in Jakarta by CMC STUDIO',
    visualType: 'content',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'basic-photoshoot',
    number: '01',
    name: 'Basic Photoshoot',
    tagline: 'Sesi foto terarah untuk kebutuhan personal & momen spesial',
    description:
      'Ideal untuk mahasiswa, pasangan, atau individu yang menginginkan hasil foto profesional dengan arahan konsep yang jelas sejak awal.',
    suitableFor: 'University students, couples, portrait & casual outdoor sessions',
  },
  {
    id: 'personal-branding',
    number: '02',
    name: 'Personal Branding',
    tagline: 'Bangun citra visual yang konsisten dan berkarakter',
    description:
      'Dirancang untuk kreator pemula, profesional, dan personal branding clients agar tampil meyakinkan di portofolio maupun media sosial.',
    suitableFor: 'Beginner content creators, personal branding clients, creative professionals',
    featured: true,
  },
  {
    id: 'umkm-branding',
    number: '03',
    name: 'UMKM Branding',
    tagline: 'Visual produk dan promosi untuk bisnis lokal',
    description:
      'Membantu pemilik UMKM dan brand lokal di Jabodetabek menampilkan produk dan identitas usaha dengan estetika yang lebih kuat.',
    suitableFor: 'UMKM business owners, local brands, digital storefronts',
  },
  {
    id: 'custom-photoshoot',
    number: '04',
    name: 'Custom Photoshoot',
    tagline: 'Produksi fleksibel sesuai brief dan kebutuhan proyek',
    description:
      'Kombinasi fotografi, video pendek, serta AI pre-visualization yang disesuaikan sepenuhnya dengan tujuan acara, komunitas, atau kampanye Anda.',
    suitableFor: 'Creative communities, events, family, maternity & multi-format briefs',
  },
];
