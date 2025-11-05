import { QuestionnaireData, AIResponse } from '../types';

// Mock AI service - In production, replace with actual AI API call
export const getCareerSuggestions = async (data: QuestionnaireData): Promise<AIResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock response based on user input
  const mockResponse: AIResponse = {
    careers: [
      {
        title: "Software Engineer",
        description: "Design and develop software applications using various programming languages and frameworks.",
        matchPercentage: 92
      },
      {
        title: "Data Scientist", 
        description: "Analyze complex data sets to extract insights and build predictive models.",
        matchPercentage: 85
      },
      {
        title: "UX Designer",
        description: "Create user-centered designs for digital products and interfaces.",
        matchPercentage: 78
      }
    ],
    learningPath: [
      {
        step: 1,
        title: "Master Programming Fundamentals",
        description: "Start with a programming language like Python or JavaScript",
        resources: [
          "freeCodeCamp.org",
          "Codecademy",
          "MDN Web Docs"
        ]
      },
      {
        step: 2,
        title: "Build Projects",
        description: "Create portfolio projects to demonstrate your skills",
        resources: [
          "GitHub",
          "CodePen",
          "Personal Portfolio Website"
        ]
      },
      {
        step: 3,
        title: "Learn Industry Tools",
        description: "Familiarize yourself with professional development tools",
        resources: [
          "Git/GitHub",
          "VS Code",
          "Docker Basics"
        ]
      }
    ],
    summary: `Based on your interests in ${data.fieldOfInterest} and your ${data.socialPreference} working preference, you show strong potential for technology-focused careers. Your analytical mindset aligns well with problem-solving roles.`
  };

  return mockResponse;
};

// In production, replace with actual OpenAI API call:
/*
export const getCareerSuggestions = async (data: QuestionnaireData): Promise<AIResponse> => {
  const prompt = `
    Based on the following user preferences, suggest 3 suitable careers with learning paths:
    - Field of Interest: ${data.fieldOfInterest}
    - Favorite Subjects: ${data.subjects.join(', ')}
    - Hobbies: ${data.hobbies}
    - Working Style: ${data.workingStyle}
    - Social Preference: ${data.socialPreference}
    - View on People: ${data.peoplePerception}
    
    Please respond in JSON format with careers, learningPath, and summary.
  `;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000
    })
  });

  const result = await response.json();
  return JSON.parse(result.choices[0].message.content);
};
*/