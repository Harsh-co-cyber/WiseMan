import { UserAnswers, RoleRecommendation, JobOpening } from '../types/jobTypes';
import { JobListing } from '../types';

// Mock job openings dataset
const MOCK_OPENINGS: Record<string, JobOpening[]> = {
  "Data Scientist": [
    {
      id: "ds-001",
      title: "Data Scientist",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Explore current remote data science roles across trusted boards.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remoteok.com/remote-data-scientist-jobs",
      postedDate: "2025-01-12",
      source: "RemoteOK"
    },
    {
      id: "ml-001",
      title: "Machine Learning Engineer",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Active ML roles, updated frequently.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remotive.com/remote-jobs/data",
      postedDate: "2025-01-15",
      source: "Remotive"
    },
    {
      id: "ds-002",
      title: "Data Analyst / Scientist",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Security/data roles depending on tag filters.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://weworkremotely.com/remote-jobs/search?term=data%20scientist",
      postedDate: "2025-01-09",
      source: "WeWorkRemotely"
    }
  ],
  "Frontend Engineer (React)": [
    {
      id: "fe-001",
      title: "Frontend Engineer (React)",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Remote React/Frontend roles on RemoteOK.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remoteok.com/remote-react-jobs",
      postedDate: "2025-01-14",
      source: "RemoteOK"
    },
    {
      id: "fe-002",
      title: "Senior Frontend Developer",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Curated remote frontend positions.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://weworkremotely.com/remote-jobs/search?term=frontend",
      postedDate: "2025-01-11",
      source: "WeWorkRemotely"
    },
    {
      id: "fe-003",
      title: "Frontend / JavaScript Engineer",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Remotive software-dev roles filtered for frontend.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remotive.com/remote-jobs/software-dev?search=frontend",
      postedDate: "2025-01-07",
      source: "Remotive"
    }
  ],
  "Backend Engineer": [
    {
      id: "be-001",
      title: "Backend Engineer - Node.js",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Remote backend roles on RemoteOK.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remoteok.com/remote-backend-jobs",
      postedDate: "2025-01-13",
      source: "RemoteOK"
    },
    {
      id: "be-002",
      title: "Backend Engineer - Python",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "WeWorkRemotely backend job search.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://weworkremotely.com/remote-jobs/search?term=backend",
      postedDate: "2025-01-10",
      source: "WeWorkRemotely"
    },
    {
      id: "be-003",
      title: "Backend Engineer - Java",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Remotive backend listings.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remotive.com/remote-jobs/software-dev?search=backend",
      postedDate: "2025-01-06",
      source: "Remotive"
    }
  ],
  "DevOps Engineer": [
    {
      id: "devops-001",
      title: "DevOps Engineer",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "RemoteOK DevOps listings.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remoteok.com/remote-devops-jobs",
      postedDate: "2025-01-14",
      source: "RemoteOK"
    },
    {
      id: "devops-002",
      title: "Site Reliability Engineer",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "WeWorkRemotely SRE/DevOps listings.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://weworkremotely.com/remote-jobs/search?term=devops",
      postedDate: "2025-01-11",
      source: "WeWorkRemotely"
    },
    {
      id: "devops-003",
      title: "Cloud Infrastructure Engineer",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Remotive DevOps roles.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remotive.com/remote-jobs/devops",
      postedDate: "2025-01-08",
      source: "Remotive"
    }
  ],
  "Cybersecurity Engineer": [
    {
      id: "sec-001",
      title: "Cybersecurity Engineer",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Remote security jobs on RemoteOK.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remoteok.com/remote-cybersecurity-jobs",
      postedDate: "2025-01-12",
      source: "RemoteOK"
    },
    {
      id: "sec-002",
      title: "Security Analyst",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "WeWorkRemotely security category.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://weworkremotely.com/categories/remote-security-jobs",
      postedDate: "2025-01-09",
      source: "WeWorkRemotely"
    },
    {
      id: "sec-003",
      title: "Red Team / AppSec",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Remotive IT/security listings.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remotive.com/remote-jobs/it?search=security",
      postedDate: "2025-01-05",
      source: "Remotive"
    }
  ],
  "Product Manager": [
    {
      id: "pm-001",
      title: "Product Manager",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Remote product manager roles on RemoteOK.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remoteok.com/remote-product-manager-jobs",
      postedDate: "2025-01-13",
      source: "RemoteOK"
    },
    {
      id: "pm-002",
      title: "Senior Product Manager",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "WeWorkRemotely PM listings.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://weworkremotely.com/remote-jobs/search?term=product%20manager",
      postedDate: "2025-01-10",
      source: "WeWorkRemotely"
    },
    {
      id: "pm-003",
      title: "Product Manager - FinTech",
      company: "Various Companies",
      location: "Remote",
      descriptionShort: "Remotive product roles.",
      salary: "",
      experienceRequired: "",
      applyLink: "https://remotive.com/remote-jobs/product",
      postedDate: "2025-01-07",
      source: "Remotive"
    }
  ]
};

// Role definitions with scoring weights
interface RoleWeights {
  likes_math: number;
  likes_coding: number;
  likes_design: number;
  likes_systems: number;
  likes_infra: number;
  likes_security_offense: number;
  likes_security_defense: number;
  likes_product: number;
  pref_business_facing: number;
}

const ROLE_DEFINITIONS: Record<string, { weights: RoleWeights; reason: string }> = {
  data_science: {
    weights: {
      likes_math: 0.9,
      likes_coding: 0.7,
      likes_design: 0.1,
      likes_systems: 0.3,
      likes_infra: 0.2,
      likes_security_offense: 0.0,
      likes_security_defense: 0.1,
      likes_product: 0.2,
      pref_business_facing: 0.3,
    },
    reason: "Strong match for data science given your math and coding interests. Perfect for analytical problem-solving."
  },
  frontend_dev: {
    weights: {
      likes_math: 0.2,
      likes_coding: 0.9,
      likes_design: 0.8,
      likes_systems: 0.2,
      likes_infra: 0.1,
      likes_security_offense: 0.0,
      likes_security_defense: 0.2,
      likes_product: 0.3,
      pref_business_facing: 0.4,
    },
    reason: "Excellent fit for frontend development combining your coding skills with design sensibility."
  },
  backend_dev: {
    weights: {
      likes_math: 0.4,
      likes_coding: 0.95,
      likes_design: 0.1,
      likes_systems: 0.7,
      likes_infra: 0.5,
      likes_security_offense: 0.2,
      likes_security_defense: 0.4,
      likes_product: 0.2,
      pref_business_facing: 0.2,
    },
    reason: "Strong backend engineering match with your systems and coding expertise."
  },
  devops_cloud: {
    weights: {
      likes_math: 0.3,
      likes_coding: 0.6,
      likes_design: 0.0,
      likes_systems: 0.9,
      likes_infra: 0.95,
      likes_security_offense: 0.1,
      likes_security_defense: 0.6,
      likes_product: 0.1,
      pref_business_facing: 0.2,
    },
    reason: "Perfect for DevOps/Cloud engineering with your infrastructure and systems interests."
  },
  cybersecurity: {
    weights: {
      likes_math: 0.4,
      likes_coding: 0.7,
      likes_design: 0.1,
      likes_systems: 0.8,
      likes_infra: 0.6,
      likes_security_offense: 0.95,
      likes_security_defense: 0.9,
      likes_product: 0.1,
      pref_business_facing: 0.2,
    },
    reason: "Ideal cybersecurity role matching your security and systems interests."
  },
  product_management: {
    weights: {
      likes_math: 0.3,
      likes_coding: 0.5,
      likes_design: 0.6,
      likes_systems: 0.4,
      likes_infra: 0.2,
      likes_security_offense: 0.1,
      likes_security_defense: 0.2,
      likes_product: 0.95,
      pref_business_facing: 0.9,
    },
    reason: "Great product management fit with your business-facing and product interests."
  },
};

const ROLE_TITLES: Record<string, string> = {
  data_science: "Data Scientist",
  frontend_dev: "Frontend Engineer (React)",
  backend_dev: "Backend Engineer",
  devops_cloud: "DevOps Engineer",
  cybersecurity: "Cybersecurity Engineer",
  product_management: "Product Manager",
};

/**
 * Calculate role score based on user answers
 * Uses a match-based scoring system:
 * - Adds points for matches (user likes what role requires)
 * - Subtracts points for mismatches (user dislikes what role requires)
 */
function calculateRoleScore(
  answers: UserAnswers,
  weights: RoleWeights
): number {
  let matchScore = 0;
  
  // Calculate maximum possible score (sum of all weights for this role)
  const maxScore = 
    weights.likes_math +
    weights.likes_coding +
    weights.likes_design +
    weights.likes_systems +
    weights.likes_infra +
    weights.likes_security_offense +
    weights.likes_security_defense +
    weights.likes_product +
    weights.pref_business_facing;

  // Score each attribute
  // Match: user says yes AND role has high weight -> add full weight
  // Mismatch: user says no AND role has high weight -> subtract partial weight (penalty)
  // Neutral: role has low weight -> minimal impact
  
  const mismatchPenalty = 0.3; // Penalty factor for mismatches
  
  matchScore += answers.likes_math ? weights.likes_math : -weights.likes_math * mismatchPenalty;
  matchScore += answers.likes_coding ? weights.likes_coding : -weights.likes_coding * mismatchPenalty;
  matchScore += answers.likes_design ? weights.likes_design : -weights.likes_design * mismatchPenalty;
  matchScore += answers.likes_systems ? weights.likes_systems : -weights.likes_systems * mismatchPenalty;
  matchScore += answers.likes_infra ? weights.likes_infra : -weights.likes_infra * mismatchPenalty;
  matchScore += answers.likes_security_offense ? weights.likes_security_offense : -weights.likes_security_offense * mismatchPenalty;
  matchScore += answers.likes_security_defense ? weights.likes_security_defense : -weights.likes_security_defense * mismatchPenalty;
  matchScore += answers.likes_product ? weights.likes_product : -weights.likes_product * mismatchPenalty;
  matchScore += answers.pref_business_facing ? weights.pref_business_facing : -weights.pref_business_facing * mismatchPenalty;

  // Normalize score: 
  // Possible range: [-maxScore * penalty, maxScore]
  // Normalize to [0, 1] range
  const minPossibleScore = -maxScore * mismatchPenalty;
  const scoreRange = maxScore - minPossibleScore;
  
  if (scoreRange === 0) return 0;
  
  // Shift and normalize: (score - min) / range
  const normalizedScore = (matchScore - minPossibleScore) / scoreRange;
  
  // Ensure score is between 0 and 1
  return Math.max(0, Math.min(1, normalizedScore));
}

/**
 * Recommend roles based on user answers
 */
export function recommendRoles(
  answers: UserAnswers,
  topN: number = 5
): RoleRecommendation[] {
  const recommendations: RoleRecommendation[] = [];

  // Calculate scores for each role
  for (const [category, definition] of Object.entries(ROLE_DEFINITIONS)) {
    const score = calculateRoleScore(answers, definition.weights);
    
    recommendations.push({
      title: ROLE_TITLES[category],
      score,
      reason: definition.reason,
      category: category as RoleRecommendation['category'],
    });
  }

  // Sort by score (descending) and return top N
  return recommendations
    .sort((a, b) => b.score - a.score)
    .slice(0, topN)
    .filter(rec => rec.score > 0); // Only return roles with positive scores
}

/**
 * Get mock job openings for a specific role
 */
export async function getOpeningsForRole(
  roleTitle: string,
  options?: { location?: string; max?: number }
): Promise<JobOpening[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const openings = MOCK_OPENINGS[roleTitle] || [];
  
  // Filter by location if provided
  let filtered = openings;
  if (options?.location) {
    filtered = openings.filter(job => 
      job.location.toLowerCase().includes(options.location!.toLowerCase()) ||
      job.location.toLowerCase() === 'remote'
    );
  }

  // Limit results
  const max = options?.max || 10;
  return filtered.slice(0, max);
}

/**
 * Get job openings for multiple role recommendations
 */
export async function getOpeningsForRecommendations(
  recs: RoleRecommendation[],
  opts?: { perRole?: number }
): Promise<Record<string, JobOpening[]>> {
  const perRole = opts?.perRole || 3;
  const result: Record<string, JobOpening[]> = {};

  // Fetch jobs for each role in parallel
  const promises = recs.map(async (rec) => {
    const jobs = await getOpeningsForRole(rec.title, { max: perRole });
    return { role: rec.title, jobs };
  });

  const results = await Promise.all(promises);
  
  results.forEach(({ role, jobs }) => {
    result[role] = jobs;
  });

  return result;
}

/**
 * Generic job listings API used by the JobListings component.
 * Flattens mock role-specific openings into a single list and filters by keywords.
 */
export async function getJobListings(keywords: string[] = []): Promise<JobListing[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 400));

  const all: JobListing[] = Object.values(MOCK_OPENINGS)
    .flat()
    .map<JobListing>((job) => ({
      id: job.id,
      title: job.title,
      company: job.company,
      datePosted: job.postedDate || new Date().toISOString(),
      source: job.source || 'LinkedIn',
      link: job.applyLink,
      location: job.location,
    }));

  if (!keywords || keywords.length === 0) return all;

  const kw = keywords.map(k => k.toLowerCase());
  return all.filter(j => {
    const haystack = `${j.title} ${j.company} ${j.location}`.toLowerCase();
    return kw.some(k => haystack.includes(k));
  });
}

export default {
  recommendRoles,
  getOpeningsForRole,
  getOpeningsForRecommendations,
  getJobListings,
};
