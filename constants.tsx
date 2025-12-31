
import React from 'react';
import { Heart, Baby, Users, Activity, GraduationCap, HandHelping } from 'lucide-react';
import { Program, Testimonial, GalleryImage } from './types';

export const PROGRAMS: Program[] = [
  {
    id: 'elder-care',
    title: 'Elder Care & Old Age Home',
    description: 'Providing a dignified and loving environment for the elderly with specialized medical and emotional support.',
    icon: <Heart className="w-8 h-8 text-blue-600" />,
    imageUrl: 'https://picsum.photos/seed/elder/800/600'
  },
  {
    id: 'orphan-welfare',
    title: 'Orphanage & Child Welfare',
    description: 'Creating a safe haven for orphaned children with access to quality education, healthcare, and nutrition.',
    icon: <Baby className="w-8 h-8 text-green-600" />,
    imageUrl: 'https://picsum.photos/seed/child/800/600'
  },
  {
    id: 'nursing',
    title: 'Home Nursing Services',
    description: 'Professional healthcare services at the doorstep for those recovering from illness or living with disabilities.',
    icon: <Activity className="w-8 h-8 text-red-500" />,
    imageUrl: 'https://picsum.photos/seed/nursing/800/600'
  },
  {
    id: 'women-empowerment',
    title: 'Women Empowerment',
    description: 'Skill development programs and legal aid for women in distress to help them achieve financial independence.',
    icon: <Users className="w-8 h-8 text-purple-600" />,
    imageUrl: 'https://picsum.photos/seed/women/800/600'
  },
  {
    id: 'differently-abled',
    title: 'Differently Abled Support',
    description: 'Rehabilitation and vocational training for individuals with physical or mental challenges.',
    icon: <HandHelping className="w-8 h-8 text-amber-500" />,
    imageUrl: 'https://picsum.photos/seed/special/800/600'
  },
  {
    id: 'education',
    title: 'Education for All',
    description: 'Ensuring that financial barriers do not stop a bright mind from pursuing their dreams and schooling.',
    icon: <GraduationCap className="w-8 h-8 text-sky-600" />,
    imageUrl: 'https://picsum.photos/seed/education/800/600'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rajesh Sharma',
    role: 'Volunteer',
    message: "Seeing the smiles on the elderly residents' faces at Samprati Foundation is the most rewarding experience of my life.",
    avatar: 'https://picsum.photos/seed/p1/100/100'
  },
  {
    id: '2',
    name: 'Priya Mehta',
    role: 'Donor',
    message: "I've visited many foundations, but the transparency and genuine care at Samprati is truly unmatched.",
    avatar: 'https://picsum.photos/seed/p2/100/100'
  },
  {
    id: '3',
    name: 'Amit Patel',
    role: 'Beneficiary',
    message: "The foundation gave me the training and confidence to stand on my own feet when I thought all doors were closed.",
    avatar: 'https://picsum.photos/seed/p3/100/100'
  }
];

export const GALLERY: GalleryImage[] = [
  { id: '1', url: 'https://picsum.photos/seed/g1/800/600', category: 'Events', title: 'Community Dinner' },
  { id: '2', url: 'https://picsum.photos/seed/g2/800/600', category: 'Medical', title: 'Health Checkup Camp' },
  { id: '3', url: 'https://picsum.photos/seed/g3/800/600', category: 'Children', title: 'Education Drive' },
  { id: '4', url: 'https://picsum.photos/seed/g4/800/600', category: 'Elder Care', title: 'Recreational Activities' },
  { id: '5', url: 'https://picsum.photos/seed/g5/800/600', category: 'Women', title: 'Skill Workshop' },
  { id: '6', url: 'https://picsum.photos/seed/g6/800/600', category: 'Volunteers', title: 'Plantation Drive' }
];
