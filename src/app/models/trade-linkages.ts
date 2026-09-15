export interface Vacancy {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  responsibilities: string;
  qualifications: string;
  submission_steps: string; // Matches column 11
  posted_date: string;       // Matches column 12
  source_url: string;        // Matches column 13
  status: string;            // Matches column 14
  created_at?: number;
}

// 1. Updated NetworkMember Interface (in your component.ts)
export interface NetworkMember {
  id: string;
  name: string;
  title: string;
  role: string;
  phone?: string;
  ratings?: number;
  bio: string;
  skills: string[] | string; // handles both array or comma-separated string from backend
  location: string;
}