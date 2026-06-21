
export type Page = 'HOME' | 'ABOUT' | 'WORK' | 'CONTACT';
export type WorkCategory = 'RESIDENTIAL' | 'HOSPITALITY' | 'COMMERCIAL' | 'HEALTHCARE';
export type AppTheme = 'classic' | 'stone' | 'midnight';

export interface Project {
  id: string;
  title: string;
  category: WorkCategory;
  imageUrl: string;
  location: string;
  year: string;
  surface: string;
  materials: string[];
  description: string;
  secondaryImages: string[];
}
