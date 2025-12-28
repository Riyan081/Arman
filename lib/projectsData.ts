// lib/projectsData.ts

export interface Project {
  id: number;
  title: string;
  projsdesc?: string;
  subtitle: string;
  img: string;
  bannerImage: string;
  overview: string;
  year: string;
  category: string;
  duration?: string;
  team: {
    director?: string;
    designer?: string;
    editor?: string;
    soundDesign?: string;
    artDirector?: string;
    producer?: string;
    developer?: string;
    photographer?: string;
  };
  images: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Cosmic Deli',
    subtitle: 'Character Design',
    projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    img: '/images/work-items/work-item-1.jpg',
    bannerImage: '/images/work-items/work-item-1.jpg',
    overview: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    year: '2024',
    category: 'Character Design',
    duration: '3 months',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-1.jpg',
      '/images/work-items/work-item-2.jpg',
      '/images/work-items/work-item-3.jpg',
      '/images/work-items/work-item-4.jpg',
      '/images/work-items/work-item-5.jpg',
    ]
  },
  {
    id: 2,
    title: 'Skull Pop 7',
    subtitle: 'Color Exploration',
     projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    img: '/images/work-items/work-item-2.jpg',
    bannerImage: '/images/work-items/work-item-2.jpg',
    overview: 'An experimental color study combining punk aesthetics with pop art sensibilities.',
    year: '2024',
    category: 'Illustration',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-2.jpg',
      '/images/work-items/work-item-3.jpg',
      '/images/work-items/work-item-4.jpg',
      '/images/work-items/work-item-5.jpg',
      '/images/work-items/work-item-6.jpg',
    ]
  },
  {
    id: 3,
    title: 'Room 404',
    subtitle: '3D Composition',
    projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    img: '/images/work-items/work-item-3.jpg',
    bannerImage: '/images/work-items/work-item-3.jpg',
    overview: 'A surreal 3D environment exploring digital spaces and error states as artistic concepts.',
    year: '2024',
    category: '3D Design',
    duration: '2 months',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-3.jpg',
      '/images/work-items/work-item-4.jpg',
      '/images/work-items/work-item-5.jpg',
      '/images/work-items/work-item-6.jpg',
      '/images/work-items/work-item-7.jpg',
      '/images/work-items/work-item-8.jpg',
    ]
  },
  {
    id: 4,
    title: 'Red Dot Mission',
    subtitle: 'Narrative Design',
     projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    img: '/images/work-items/work-item-4.jpg',
    bannerImage: '/images/work-items/work-item-4.jpg',
    overview: 'A narrative-driven design project creating an immersive storytelling experience.',
    year: '2024',
    category: 'Interactive Design',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-4.jpg',
      '/images/work-items/work-item-5.jpg',
      '/images/work-items/work-item-6.jpg',
      '/images/work-items/work-item-7.jpg',
      '/images/work-items/work-item-8.jpg',
    ]
  },
  {
    id: 5,
    title: 'Sweetbones',
    subtitle: 'Editorial Illustration',
    img: '/images/work-items/work-item-5.jpg',
    projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    bannerImage: '/images/work-items/work-item-5.jpg',
    overview: 'Editorial illustrations blending sweet and macabre themes for a lifestyle magazine.',
    year: '2023',
    category: 'Illustration',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-5.jpg',
      '/images/work-items/work-item-6.jpg',
      '/images/work-items/work-item-7.jpg',
      '/images/work-items/work-item-8.jpg',
      '/images/work-items/work-item-9.jpg',
    ]
  },
  {
    id: 6,
    title: 'Carnival Bloom 31',
    subtitle: 'Pattern Design',
    projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    img: '/images/work-items/work-item-6.jpg',
    bannerImage: '/images/work-items/work-item-6.jpg',
    overview: 'Intricate pattern designs inspired by carnival aesthetics and botanical elements.',
    year: '2023',
    category: 'Pattern Design',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-6.jpg',
      '/images/work-items/work-item-7.jpg',
      '/images/work-items/work-item-8.jpg',
      '/images/work-items/work-item-9.jpg',
      '/images/work-items/work-item-10.jpg',
    ]
  },
  {
    id: 7,
    title: 'Soft Noise',
    subtitle: 'Typography Play',
    img: '/images/work-items/work-item-7.jpg',
    projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    bannerImage: '/images/work-items/work-item-7.jpg',
    overview: 'Experimental typography exploring the intersection of digital noise and soft aesthetics.',
    year: '2023',
    category: 'Typography',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-7.jpg',
      '/images/work-items/work-item-8.jpg',
      '/images/work-items/work-item-9.jpg',
      '/images/work-items/work-item-10.jpg',
      '/images/work-items/work-item-1.jpg',
    ]
  },
  {
    id: 8,
    title: 'Cloud Valley Echo',
    subtitle: 'Creative Direction',
    projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    img: '/images/work-items/work-item-8.jpg',
    bannerImage: '/images/work-items/work-item-8.jpg',
    overview: 'Complete creative direction for a wellness brand inspired by natural landscapes.',
    year: '2023',
    category: 'Branding',
    duration: '4 months',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-8.jpg',
      '/images/work-items/work-item-9.jpg',
      '/images/work-items/work-item-10.jpg',
      '/images/work-items/work-item-1.jpg',
      '/images/work-items/work-item-2.jpg',
    ]
  },
  {
    id: 9,
    title: 'Heartbyte',
    subtitle: 'Logo Concept',
    projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    img: '/images/work-items/work-item-9.jpg',
    bannerImage: '/images/work-items/work-item-9.jpg',
    overview: 'Logo design merging digital and emotional concepts for a tech wellness startup.',
    year: '2023',
    category: 'Logo Design',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-9.jpg',
      '/images/work-items/work-item-10.jpg',
      '/images/work-items/work-item-1.jpg',
      '/images/work-items/work-item-2.jpg',
      '/images/work-items/work-item-3.jpg',
    ]
  },
  {
    id: 10,
    title: 'Orbit Quilt',
    subtitle: 'Digital Collage',
    projsdesc: 'A vibrant character design project exploring cosmic themes and deli aesthetics in a unique fusion of styles.',
    img: '/images/work-items/work-item-10.jpg',
    bannerImage: '/images/work-items/work-item-10.jpg',
    overview: 'Digital collage work exploring orbital patterns and textile traditions.',
    year: '2024',
    category: 'Digital Art',
    team: {
      designer: 'Otis Valen',
      artDirector: 'Sarah Chen',
      director: "Liam Brooks",
      editor: "Mia Thompson",
      soundDesign: "Ethan White",
      producer: "Olivia Harris",
      developer: "Alex Turner",
      photographer: "Sophia Lee",
      
    },
    images: [
      '/images/work-items/work-item-10.jpg',
      '/images/work-items/work-item-1.jpg',
      '/images/work-items/work-item-2.jpg',
      '/images/work-items/work-item-3.jpg',
      '/images/work-items/work-item-4.jpg',
    ]
  },
];

export const getProjectById = (id: number): Project | undefined => {
  return projects.find(project => project.id === id);
};

export const getNextProject = (currentId: number): Project => {
  const currentIndex = projects.findIndex(project => project.id === currentId);
  const nextIndex = (currentIndex + 1) % projects.length;
  return projects[nextIndex];
};