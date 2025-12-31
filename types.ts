// Added React import to resolve "Cannot find namespace 'React'" for React.ReactNode
import React from 'react';

export interface Program {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  message: string;
  avatar: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  category: string;
  title: string;
}