export type UserRole = 'USER' | 'MANAGER' | 'ADMIN';

export type ApplicantStatus = 'PENDING' | 'REVIEWED' | 'APPROVED' | 'REJECTED';

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  base_role: UserRole;
  is_active: boolean;
  date_joined: string;
}

export interface Applicant {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone_number?: string | null;
  status: ApplicantStatus;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  has_dspi_certificate: boolean;
  resume?: string | null;
  resume_url?: string | null;
  house_number?: string | null;
  town?: string | null;
  postcode?: string | null;
  skills?: string[];
  language?: string[];
  translation_skills?: string[];
  languages_spoken?: string[];
  created_at: string;
  updated_at?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface ApplicantFilters {
  search?: string;
  status?: string;
  gender?: string;
  has_dspi_certificate?: boolean | string;
  page?: number;
  page_size?: number;
  ordering?: string;
}
