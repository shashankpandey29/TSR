import { ContactInquiry, CareerApplication, Profile } from '../types';

const INITIAL_INQUIRIES: ContactInquiry[] = [
  {
    id: 'inq-101',
    full_name: 'Vikram Malhotra',
    corporate_email: 'v.malhotra@fintechcorp.in',
    phone: '+91 98765 43210',
    organization: 'FinTech Corp India',
    service_requested: 'Software Development & Enterprise Architecture',
    budget_range: '₹20 Lakh - ₹50 Lakh',
    message: 'Looking to modernize our legacy core banking API integration with real-time microservices.',
    status: 'new',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'inq-102',
    full_name: 'Ananya Rao',
    corporate_email: 'ananya@healthtech.org',
    phone: '+91 98111 22334',
    organization: 'CareHealth Solutions',
    service_requested: 'Enterprise AI & Chatbot Integration',
    budget_range: '₹5 Lakh - ₹20 Lakh',
    message: 'Need an intelligent RAG assistant trained on hospital SOPs for internal support.',
    status: 'in_review',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

const INITIAL_APPLICATIONS: CareerApplication[] = [
  {
    id: 'app-201',
    full_name: 'Siddharth Verma',
    email: 'siddharth.v@gmail.com',
    phone: '+91 97112 33445',
    position: 'Senior Java Enterprise Architect',
    experience: '8+ Years',
    resume_path: 'siddharth_verma_resume.pdf',
    cover_letter: 'Experienced in Spring Boot 3, Microservices, and Kafka event streaming.',
    status: 'new',
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'app-202',
    full_name: 'Priya Sharma',
    email: 'priya.sharma@techmail.com',
    phone: '+91 96500 11223',
    position: 'AI Engineer - LLM & RAG Systems',
    experience: '5+ Years',
    resume_path: 'priya_sharma_resume.pdf',
    cover_letter: 'Built production RAG pipelines with Python, LangChain, and vector embeddings.',
    status: 'under_review',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
];

const INITIAL_PROFILES: Profile[] = [
  {
    id: 'admin-001',
    full_name: 'TechSR Executive Admin',
    email: 'admin@techsrsolution.in',
    phone: '+91 120 4567890',
    company_name: 'TechSR Solution',
    role: 'admin',
    created_at: new Date('2025-01-01').toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'user-002',
    full_name: 'Vikram Malhotra',
    email: 'v.malhotra@fintechcorp.in',
    phone: '+91 98765 43210',
    company_name: 'FinTech Corp India',
    role: 'user',
    created_at: new Date('2025-02-10').toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const getStoredInquiries = (): ContactInquiry[] => {
  try {
    const saved = localStorage.getItem('techsr_inquiries');
    return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
  } catch {
    return INITIAL_INQUIRIES;
  }
};

export const addStoredInquiry = (inquiry: Omit<ContactInquiry, 'id' | 'created_at' | 'status'>) => {
  const list = getStoredInquiries();
  const newItem: ContactInquiry = {
    ...inquiry,
    id: `inq-${Date.now()}`,
    status: 'new',
    created_at: new Date().toISOString(),
  };
  const updated = [newItem, ...list];
  try {
    localStorage.setItem('techsr_inquiries', JSON.stringify(updated));
  } catch {}
  return newItem;
};

export const updateInquiryStatus = (id: string, status: string) => {
  const list = getStoredInquiries();
  const updated = list.map((i) => (i.id === id ? { ...i, status } : i));
  try {
    localStorage.setItem('techsr_inquiries', JSON.stringify(updated));
  } catch {}
  return updated;
};

export const getStoredApplications = (): CareerApplication[] => {
  try {
    const saved = localStorage.getItem('techsr_applications');
    return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
  } catch {
    return INITIAL_APPLICATIONS;
  }
};

export const addStoredApplication = (app: Omit<CareerApplication, 'id' | 'created_at' | 'status'>) => {
  const list = getStoredApplications();
  const newItem: CareerApplication = {
    ...app,
    id: `app-${Date.now()}`,
    status: 'new',
    created_at: new Date().toISOString(),
  };
  const updated = [newItem, ...list];
  try {
    localStorage.setItem('techsr_applications', JSON.stringify(updated));
  } catch {}
  return newItem;
};

export const updateApplicationStatus = (id: string, status: string) => {
  const list = getStoredApplications();
  const updated = list.map((a) => (a.id === id ? { ...a, status } : a));
  try {
    localStorage.setItem('techsr_applications', JSON.stringify(updated));
  } catch {}
  return updated;
};

export const getStoredProfiles = (): Profile[] => {
  try {
    const saved = localStorage.getItem('techsr_profiles');
    return saved ? JSON.parse(saved) : INITIAL_PROFILES;
  } catch {
    return INITIAL_PROFILES;
  }
};

export const saveStoredProfile = (profile: Profile) => {
  const list = getStoredProfiles();
  const existingIdx = list.findIndex((p) => p.id === profile.id || p.email === profile.email);
  let updatedList: Profile[];
  if (existingIdx >= 0) {
    updatedList = [...list];
    updatedList[existingIdx] = { ...updatedList[existingIdx], ...profile, updated_at: new Date().toISOString() };
  } else {
    updatedList = [profile, ...list];
  }
  try {
    localStorage.setItem('techsr_profiles', JSON.stringify(updatedList));
  } catch {}
  return updatedList;
};
