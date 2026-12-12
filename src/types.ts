export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'industries'
  | 'careers'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'notfound';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  keyFeatures: string[];
  deliverables: string[];
  technologiesUsed: string[];
  imageUrl: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  complianceStandards: string[];
  imageUrl: string;
}

export interface TechnologyItem {
  id: string;
  name: string;
  category: 'Backend' | 'Frontend / Mobile' | 'Systems' | 'Cloud & DevOps' | 'AI & Data';
  description: string;
  keyCapabilities: string[];
  useCases: string[];
  iconName: string;
}

export interface CareerPosition {
  id: string;
  title: string;
  department: 'Engineering' | 'Cloud & DevOps' | 'AI Solutions' | 'Product & Design' | 'Quality Assurance';
  location: string;
  type: 'Full-time' | 'Hybrid' | 'Remote';
  experience: string;
  summary: string;
  requirements: string[];
  responsibilities: string[];
}

export interface OfficeLocation {
  city: string;
  country: string;
  address: string;
  email: string;
  phone: string;
  type: 'Office Location' | 'Corporate Headquarters' | 'Global R&D Center' | 'Regional Office';
}

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  role: 'user' | 'admin';
  company_name?: string | null;
  created_at: string;
  updated_at?: string;
}

export interface ContactInquiry {
  id: string;
  full_name: string;
  corporate_email: string;
  phone: string | null;
  organization: string | null;
  service_requested: string | null;
  budget_range?: string | null;
  message: string;
  status: string;
  created_at: string;
}

export interface CareerApplication {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  position: string;
  experience?: string | null;
  resume_path: string | null;
  cover_letter?: string | null;
  status: string;
  created_at: string;
}

export interface MockUser {
  id: string;
  email: string;
  user_metadata?: {
    full_name?: string;
    company_name?: string;
    phone?: string;
  };
}
