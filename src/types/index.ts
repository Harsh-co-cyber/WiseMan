export interface QuestionnaireData {
  fieldOfInterest: string;
  subjects: string[];
  hobbies: string;
  workingStyle: string;
  socialPreference: string;
  peoplePerception: string;
}

export interface CareerSuggestion {
  title: string;
  description: string;
  matchPercentage: number;
}

export interface LearningPath {
  step: number;
  title: string;
  description: string;
  resources: string[];
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  datePosted: string;
  source: string;
  link: string;
  location: string;
}

export interface AIResponse {
  careers: CareerSuggestion[];
  learningPath: LearningPath[];
  summary: string;
}

// Export job recommendation types
export type { UserAnswers, RoleRecommendation, JobOpening } from './jobTypes';