// Job Recommendation System Types

export interface UserAnswers {
  // Core interests
  likes_math: boolean;
  likes_coding: boolean;
  likes_design: boolean;
  likes_systems: boolean;
  likes_infra: boolean;
  likes_security_offense: boolean;
  likes_security_defense: boolean;
  likes_product: boolean;
  pref_business_facing: boolean;
  
  // Optional fields
  // User's chosen target field to pursue
  targetField?: 'data_science' | 'frontend_dev' | 'backend_dev' | 'devops_cloud' | 'cybersecurity' | 'product_management' | 'other';
  // If targetField is 'other', allow a custom free-text entry
  customTargetField?: string;
  preferredLocation?: string;
  experienceYears?: number;
  techStack?: string[];
}

export interface RoleRecommendation {
  title: string;
  score: number; // 0-1 normalized score
  reason: string; // Short explanation why this role fits
  category: 'data_science' | 'frontend_dev' | 'backend_dev' | 'devops_cloud' | 'cybersecurity' | 'product_management';
}

export interface JobOpening {
  id: string;
  title: string;
  company: string;
  location: string;
  descriptionShort: string;
  salary?: string;
  experienceRequired?: string;
  applyLink: string;
  postedDate?: string;
  source?: string;
}

