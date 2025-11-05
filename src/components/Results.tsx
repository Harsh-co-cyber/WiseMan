import React from 'react';
import { ArrowLeft, Target, Briefcase, MapPin, ExternalLink, User, Sparkles, BookOpenCheck } from 'lucide-react';
import { RoleRecommendation, JobOpening, UserAnswers } from '../types/jobTypes';
import { JobListings } from './JobListings';

interface ResultsProps {
  recommendations: RoleRecommendation[];
  openings: Record<string, JobOpening[]>;
  userAnswers: UserAnswers;
  onBack: () => void;
}

/**
 * Generate personalized profile text based on user answers
 */
function generatePersonalizedProfile(answers: UserAnswers): {
  skills: string[];
  proficiencies: string[];
  capabilities: string[];
  summary: string;
} {
  const skills: string[] = [];
  const proficiencies: string[] = [];
  const capabilities: string[] = [];

  // Skills (what you're good at)
  if (answers.likes_math) {
    skills.push('mathematical analysis');
    skills.push('statistical modeling');
  }
  if (answers.likes_coding) {
    skills.push('software development');
    skills.push('programming');
  }
  if (answers.likes_design) {
    skills.push('UI/UX design');
    skills.push('visual design');
  }
  if (answers.likes_systems) {
    skills.push('system architecture');
    skills.push('technical design');
  }
  if (answers.likes_infra) {
    skills.push('cloud infrastructure');
    skills.push('DevOps practices');
  }
  if (answers.likes_security_offense || answers.likes_security_defense) {
    skills.push('cybersecurity');
  }
  if (answers.likes_product) {
    skills.push('product strategy');
  }
  if (answers.pref_business_facing) {
    skills.push('stakeholder communication');
  }

  // Proficiencies (what you excel at)
  if (answers.likes_math && answers.likes_coding) {
    proficiencies.push('data science and machine learning');
  }
  if (answers.likes_coding && answers.likes_design) {
    proficiencies.push('full-stack development with a design focus');
  }
  if (answers.likes_coding && answers.likes_systems) {
    proficiencies.push('backend systems development');
  }
  if (answers.likes_infra && answers.likes_systems) {
    proficiencies.push('cloud infrastructure and DevOps');
  }
  if (answers.likes_security_offense && answers.likes_security_defense) {
    proficiencies.push('offensive and defensive security');
  }
  if (answers.likes_product && answers.pref_business_facing) {
    proficiencies.push('product management and business strategy');
  }

  // If no specific combinations, add individual proficiencies
  if (proficiencies.length === 0) {
    if (answers.likes_math) proficiencies.push('quantitative analysis');
    if (answers.likes_coding) proficiencies.push('software engineering');
    if (answers.likes_design) proficiencies.push('user experience design');
    if (answers.likes_infra) proficiencies.push('infrastructure management');
    if (answers.likes_product) proficiencies.push('product development');
  }

  // Capabilities (what you can do)
  if (answers.likes_coding) {
    capabilities.push('build scalable software applications');
  }
  if (answers.likes_math && answers.likes_coding) {
    capabilities.push('analyze complex data and extract insights');
  }
  if (answers.likes_design) {
    capabilities.push('create intuitive and beautiful user interfaces');
  }
  if (answers.likes_systems) {
    capabilities.push('design robust system architectures');
  }
  if (answers.likes_infra) {
    capabilities.push('manage cloud infrastructure and deployments');
  }
  if (answers.likes_security_offense || answers.likes_security_defense) {
    capabilities.push('identify and mitigate security vulnerabilities');
  }
  if (answers.likes_product) {
    capabilities.push('define product roadmaps and strategy');
  }
  if (answers.pref_business_facing) {
    capabilities.push('bridge technical and business requirements');
  }

  // Generate summary
  const skillPhrases = skills.slice(0, 3);
  const proficiencyPhrases = proficiencies.slice(0, 2);
  
  let summary = '';
  if (skillPhrases.length > 0) {
    summary = `You are skilled in ${skillPhrases.join(', ')}`;
    if (proficiencyPhrases.length > 0) {
      summary += `, and proficient in ${proficiencyPhrases.join(' and ')}`;
    }
  } else {
    summary = 'You have a diverse technical profile';
  }

  return { skills, proficiencies, capabilities, summary };
}

export const Results: React.FC<ResultsProps> = ({ recommendations, openings, userAnswers, onBack }) => {
  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Questionnaire
          </button>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              No recommendations found. Please try again with different answers.
            </p>
            <button
              onClick={onBack}
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-all duration-200 hover:scale-105"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const profile = generatePersonalizedProfile(userAnswers);

  type RoadmapResource = { label: string; url: string };
  type RoadmapStep = { title: string; description: string; resources: RoadmapResource[] };

  function buildRoadmap(answers: UserAnswers): RoadmapStep[] {
    const target = answers.targetField;
    const knowsCoding = !!answers.likes_coding;

    const commonBasics: RoadmapStep = {
      title: 'Programming Foundations',
      description: 'Strengthen problem solving, data structures, and algorithms with a primary language.',
      resources: [
        { label: 'freeCodeCamp – JavaScript Algorithms', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/' },
        { label: 'GeeksforGeeks – DSA Guide', url: 'https://www.geeksforgeeks.org/learn-data-structures-and-algorithms-dsa-tutorial/' },
      ],
    };

    const steps: RoadmapStep[] = [];

    switch (target) {
      case 'data_science':
        steps.push(
          knowsCoding ? commonBasics : {
            title: 'Start with Python Basics',
            description: 'Get comfortable with Python syntax, control flow, and libraries.',
            resources: [
              { label: 'freeCodeCamp – Python', url: 'https://www.freecodecamp.org/learn/scientific-computing-with-python/' },
              { label: 'Python Docs – Tutorial', url: 'https://docs.python.org/3/tutorial/' },
            ],
          },
          {
            title: 'Math for Data Science',
            description: 'Cover statistics, probability, linear algebra essentials.',
            resources: [
              { label: 'Khan Academy – Statistics', url: 'https://www.khanacademy.org/math/statistics-probability' },
              { label: '3Blue1Brown – Linear Algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
            ],
          },
          {
            title: 'Data Analysis & Visualization',
            description: 'Work with NumPy, pandas, Matplotlib/Seaborn on real datasets.',
            resources: [
              { label: 'pandas – Getting Started', url: 'https://pandas.pydata.org/docs/getting_started/index.html' },
              { label: 'Kaggle – Datasets', url: 'https://www.kaggle.com/datasets' },
            ],
          },
          {
            title: 'Machine Learning Foundations',
            description: 'Learn supervised/unsupervised learning and model evaluation.',
            resources: [
              { label: 'Andrew Ng – ML (Coursera)', url: 'https://www.coursera.org/learn/machine-learning' },
              { label: 'scikit-learn – Tutorials', url: 'https://scikit-learn.org/stable/tutorial/' },
            ],
          },
          {
            title: 'Portfolio & Projects',
            description: 'Build notebooks and end-to-end projects; publish on GitHub/Kaggle.',
            resources: [
              { label: 'Made With ML – Project Ideas', url: 'https://madewithml.com/' },
              { label: 'Kaggle – Competitions', url: 'https://www.kaggle.com/competitions' },
            ],
          }
        );
        break;
      case 'frontend_dev':
        steps.push(
          knowsCoding ? commonBasics : {
            title: 'Web Fundamentals',
            description: 'HTML, CSS, JavaScript basics with responsive layouts.',
            resources: [
              { label: 'MDN – Learn Web Dev', url: 'https://developer.mozilla.org/en-US/docs/Learn' },
              { label: 'freeCodeCamp – Responsive Web Design', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/' },
            ],
          },
          {
            title: 'Modern React + TypeScript',
            description: 'Hooks, state management, routing, forms, testing.',
            resources: [
              { label: 'React Docs', url: 'https://react.dev/learn' },
              { label: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
            ],
          },
          {
            title: 'Styling & UI Systems',
            description: 'Tailwind CSS, component patterns, accessibility (a11y).',
            resources: [
              { label: 'Tailwind CSS Docs', url: 'https://tailwindcss.com/docs' },
              { label: 'WebAIM – Accessibility', url: 'https://webaim.org/intro/' },
            ],
          },
          {
            title: 'Build & Deploy',
            description: 'Vite/Next.js builds, CI/CD, Netlify/Vercel deployments.',
            resources: [
              { label: 'Vite Guide', url: 'https://vitejs.dev/guide/' },
              { label: 'Vercel – Deploy', url: 'https://vercel.com/docs/deployments' },
            ],
          }
        );
        break;
      case 'backend_dev':
        steps.push(
          knowsCoding ? commonBasics : {
            title: 'Programming Basics',
            description: 'Pick one: Node.js, Python, or Java fundamentals.',
            resources: [
              { label: 'Node.js Guide', url: 'https://nodejs.org/en/learn' },
              { label: 'Python Tutorial', url: 'https://docs.python.org/3/tutorial/' },
            ],
          },
          {
            title: 'APIs & Databases',
            description: 'REST design, authentication, SQL/NoSQL, ORMs.',
            resources: [
              { label: 'Express – Guide', url: 'https://expressjs.com/en/guide/routing.html' },
              { label: 'PostgreSQL Tutorial', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
            ],
          },
          {
            title: 'Architecture & Testing',
            description: 'Clean architecture, logging, integration tests, queues.',
            resources: [
              { label: 'NestJS – Fundamentals', url: 'https://docs.nestjs.com/' },
              { label: '12-Factor App', url: 'https://12factor.net/' },
            ],
          }
        );
        break;
      case 'devops_cloud':
        steps.push(
          {
            title: 'Linux & Networking Basics',
            description: 'Shell, processes, networking fundamentals, monitoring.',
            resources: [
              { label: 'Linux Journey', url: 'https://linuxjourney.com/' },
              { label: 'Julia Evans – Networking', url: 'https://jvns.ca/networking-zine.pdf' },
            ],
          },
          {
            title: 'Cloud & Containers',
            description: 'AWS core services, Docker, Kubernetes foundations.',
            resources: [
              { label: 'AWS Skill Builder – Cloud Practitioner', url: 'https://skillbuilder.aws/' },
              { label: 'Kubernetes Docs – Basics', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' },
            ],
          },
          {
            title: 'CI/CD & IaC',
            description: 'Pipelines, GitHub Actions, Terraform basics.',
            resources: [
              { label: 'GitHub Actions – Docs', url: 'https://docs.github.com/actions' },
              { label: 'Terraform – Learn', url: 'https://developer.hashicorp.com/terraform/intro' },
            ],
          }
        );
        break;
      case 'cybersecurity':
        steps.push(
          {
            title: 'Security Fundamentals',
            description: 'Networking, OS, security principles, threat modeling.',
            resources: [
              { label: 'TryHackMe – Intro', url: 'https://tryhackme.com/' },
              { label: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
            ],
          },
          {
            title: 'Blue vs Red Basics',
            description: 'SIEM/monitoring vs pentesting – pick a track and go deep.',
            resources: [
              { label: 'Blue Team Labs', url: 'https://blueteamlabs.online/' },
              { label: 'Hack The Box', url: 'https://www.hackthebox.com/' },
            ],
          },
          {
            title: 'Certifications & Labs',
            description: 'Hands-on labs; consider Security+, CEH, or OSCP based on level.',
            resources: [
              { label: 'CompTIA Security+', url: 'https://www.comptia.org/certifications/security' },
              { label: 'OffSec – OSCP', url: 'https://www.offsec.com/courses/pen-200/' },
            ],
          }
        );
        break;
      case 'product_management':
        steps.push(
          {
            title: 'PM Foundations',
            description: 'Product discovery, user research, prioritization, metrics.',
            resources: [
              { label: 'SVPG Articles', url: 'https://www.svpg.com/articles/' },
              { label: 'Reforge – PM Concepts', url: 'https://www.reforge.com/blog' },
            ],
          },
          {
            title: 'Execution & Delivery',
            description: 'Writing PRDs, roadmapping, stakeholder comms, agile practices.',
            resources: [
              { label: 'Atlassian – Agile', url: 'https://www.atlassian.com/agile' },
              { label: 'Amplitude – North Star Metric', url: 'https://amplitude.com/blog/north-star-metric' },
            ],
          },
          {
            title: 'Portfolio & Case Studies',
            description: 'Create case studies and product teardowns to showcase impact.',
            resources: [
              { label: 'Product Teardowns', url: 'https://teardowns.co/' },
              { label: 'ProductPlan – Roadmaps', url: 'https://www.productplan.com/learn/product-roadmap/' },
            ],
          }
        );
        break;
      case 'other':
      default:
        steps.push(commonBasics);
        break;
    }

    return steps;
  }

  const roadmap = buildRoadmap(userAnswers);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 relative overflow-hidden">
      {/* Gradient blur effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-bl from-yellow-400/15 to-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-yellow-500/10 to-amber-400/15 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-to-r from-yellow-300/10 to-yellow-500/15 rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4">
        <button
          onClick={onBack}
          className="relative z-10 flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Start Over
        </button>

        {/* Header */}
        <div className="relative z-10 mb-8">
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-4">
              <Target className="w-8 h-8 text-yellow-500 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Your Career Recommendations
              </h1>
              </div>
            <p className="text-gray-600 dark:text-gray-400">
              Based on your interests, here are the top career paths that match your profile.
              </p>
          </div>
            </div>

        {/* Personalized About Section */}
        <div className="relative z-10 mb-8">
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-yellow-200 dark:border-yellow-800">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-yellow-500 rounded-lg">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center mb-4">
                  <Sparkles className="w-5 h-5 text-yellow-500 mr-2" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Your Profile Summary
                  </h2>
              </div>

                {/* Summary Statement */}
                <p className="text-lg text-gray-800 dark:text-gray-200 mb-6 font-medium">
                  {profile.summary}.
                </p>

                {/* Skills Section */}
                {profile.skills.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      You are skilled in:
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill, index) => (
                        <span
                    key={index}
                          className="px-4 py-2 bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Proficiencies Section */}
                {profile.proficiencies.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      You are proficient in:
                    </h3>
                    <ul className="space-y-2">
                      {profile.proficiencies.map((prof, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                          <span className="text-yellow-500 mt-1">✓</span>
                          <span>{prof}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Capabilities Section */}
                {profile.capabilities.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      You can:
                    </h3>
                    <ul className="space-y-2">
                      {profile.capabilities.map((cap, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                          <span className="text-yellow-500 mt-1">•</span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap Section */}
        <div className="relative z-10 mb-8">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-4">
              <BookOpenCheck className="w-6 h-6 text-yellow-500 mr-2" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Personalized Roadmap
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Tailored steps to reach your goal in {userAnswers.targetField === 'other' ? (userAnswers.customTargetField || 'your chosen field') : (
                userAnswers.targetField?.replace('_', ' ')
              )}.
            </p>
            <ol className="space-y-6 list-decimal list-inside">
              {roadmap.map((step, idx) => (
                <li key={idx} className="bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                  <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{step.title}</div>
                  <div className="text-gray-700 dark:text-gray-300 mb-3">{step.description}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Recommended resources:
                    <ul className="mt-2 space-y-1 list-disc list-inside">
                      {step.resources.map((r, i) => (
                        <li key={i}>
                          <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-yellow-600 dark:text-yellow-400 hover:underline">
                            {r.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Recommendations */}
        <div className="relative z-10 space-y-6">
          {recommendations.map((rec, index) => {
            const roleOpenings = openings[rec.title] || [];
            
            return (
              <div
                key={index}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8"
              >
                {/* Role Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {rec.title}
                </h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {rec.reason}
                    </p>
                  </div>
                  <div className="ml-4 flex items-center bg-yellow-100 dark:bg-yellow-900 px-4 py-2 rounded-full">
                    <span className="text-lg font-bold text-yellow-800 dark:text-yellow-200">
                      {Math.round(rec.score * 100)}%
                    </span>
                    <span className="ml-2 text-sm text-yellow-700 dark:text-yellow-300">match</span>
                  </div>
                </div>

                {/* Job Openings */}
                <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6">
                  <div className="flex items-center mb-4">
                    <Briefcase className="w-5 h-5 text-yellow-500 mr-2" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Job Openings
                    </h3>
              </div>

                  {roleOpenings.length > 0 ? (
                    <div className="space-y-4">
                      {roleOpenings.map((job) => (
                        <div
                          key={job.id}
                          className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-yellow-300 dark:hover:border-yellow-600 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                                {job.title}
                              </h4>
                              <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                                <span className="font-medium">{job.company}</span>
                                <span className="mx-2">•</span>
                                <MapPin className="w-4 h-4 mr-1 inline" />
                                <span>{job.location}</span>
                              </div>
                              <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                                {job.descriptionShort}
                              </p>
                              <div className="flex flex-wrap gap-2 text-sm text-gray-600 dark:text-gray-400">
                                {job.salary && (
                                  <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                                    💰 {job.salary}
                                  </span>
                                )}
                                {job.experienceRequired && (
                                  <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                                    📅 {job.experienceRequired}
                                  </span>
                                )}
                                {job.source && (
                                  <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                                    📋 {job.source}
                                  </span>
                                )}
                              </div>
                            </div>
                            <a
                              href={job.applyLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ml-4 flex items-center px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition-all duration-200 hover:scale-105 transform whitespace-nowrap"
                            >
                              Apply
                              <ExternalLink className="w-4 h-4 ml-2" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                      <Briefcase className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 dark:text-gray-400">
                        No current openings found for this role.
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                        Check back later or search on job boards.
                      </p>
                    </div>
                  )}
                  </div>
              </div>
            );
          })}
        </div>

        {/* Final Job Openings Section */}
        <div className="relative z-10 mt-8">
          <JobListings
            keywords={(() => {
              const tf = userAnswers.targetField;
              if (tf === 'data_science') return ['data scientist', 'machine learning'];
              if (tf === 'frontend_dev') return ['frontend', 'react'];
              if (tf === 'backend_dev') return ['backend', 'node', 'python'];
              if (tf === 'devops_cloud') return ['devops', 'cloud', 'sre'];
              if (tf === 'cybersecurity') return ['cybersecurity', 'security analyst', 'red team'];
              if (tf === 'product_management') return ['product manager', 'product'];
              return [userAnswers.customTargetField || 'software'];
            })()}
          />
        </div>
      </div>
    </div>
  );
};
