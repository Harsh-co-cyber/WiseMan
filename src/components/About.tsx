import React from 'react';
import { Brain, Heart, Code, Users, Target, Lightbulb } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 relative overflow-hidden">
      {/* Gradient blur effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-bl from-yellow-400/20 to-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-yellow-500/15 to-amber-400/20 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="relative z-10 text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-yellow-100 dark:bg-yellow-900 rounded-full">
              <Brain className="w-12 h-12 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About WiseMen.com
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Empowering individuals to discover meaningful career paths through 
            intelligent assessment , personalized guidance and AI.
          </p>
        </div>

        {/* Mission Section */}
        <div className="relative z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-12">
          <div className="flex items-center mb-6">
            <Target className="w-6 h-6 text-yellow-500 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h2>
          </div>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            At WiseMen, we believe that everyone deserves to find work that aligns with 
            their passions, strengths, and values. Our mission is to democratize career guidance 
            by making professional-grade career assessment tools accessible to everyone, regardless 
            of their background or resources.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            We combine cutting-edge artificial intelligence (Gemini 1.5) with proven psychological assessment methods to provide personalized career recommendations that go beyond generic advice, offering actionable steps and real opportunities.
          </p>
        </div>

        {/* How It Works */}
        <div className="relative z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-12">
          <div className="flex items-center mb-6">
            <Lightbulb className="w-6 h-6 text-yellow-500 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">How It Works</h2>
          </div>
          
          <div className="space-y-6">
            <div className="border-l-4 border-yellow-500 pl-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                1. Comprehensive Assessment
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Our questionnaire examines your interests, values, working style, and personality 
                traits using evidence-based assessment techniques.
              </p>
            </div>
            
            <div className="border-l-4 border-yellow-500 pl-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                2. AI-Powered Analysis
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Advanced machine learning algorithms analyze your responses against a vast database 
                of career profiles and success patterns to identify optimal matches.
              </p>
            </div>
            
            <div className="border-l-4 border-yellow-500 pl-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                3. Personalized Recommendations
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Receive tailored career suggestions with detailed learning paths, skill requirements, 
                and curated resources to help you achieve your goals.
              </p>
            </div>
            
            <div className="border-l-4 border-yellow-500 pl-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                4. Real-Time Opportunities
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                Access current job listings from trusted platforms, filtered and organized 
                based on your career interests and location preferences.
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Heart className="w-6 h-6 text-red-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Free & Accessible
              </h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              WiseMen.com is completely free to use. We believe career guidance should be 
              accessible to everyone, regardless of economic circumstances.
            </p>
          </div>

          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Code className="w-6 h-6 text-blue-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Privacy-First
              </h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              Your personal information and assessment results are never stored or shared. 
              All processing happens securely and anonymously.
            </p>
          </div>

          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Users className="w-6 h-6 text-green-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Evidence-Based
              </h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              Our methodology is grounded in established career development theories and 
              validated through extensive user feedback and outcome tracking.
            </p>
          </div>

          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Target className="w-6 h-6 text-purple-500 mr-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Actionable Results
              </h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              Beyond career suggestions, we provide concrete steps, learning resources, 
              and job opportunities to help you take immediate action.
            </p>
          </div>
        </div>

        {/* Development Team */}
        <div className="relative z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Meet Our Development Team
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">AP</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Anurag Patel</h3>
              <div className="flex justify-center space-x-3">
                <a href="https://www.linkedin.com/in/anurag-patel-9075502bb/" target="_blank" rel="noopener noreferrer" 
                   className="text-blue-600 hover:text-blue-800 transition-colors">
                  LinkedIn
                </a>
                <a href="https://github.com/aaeeragh" target="_blank" rel="noopener noreferrer"
                   className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                  GitHub
                </a>
              </div>
            </div>
            
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">JK</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Jitendra Kumar</h3>
              <div className="flex justify-center space-x-3">
                <a href="https://www.linkedin.com/in/jitendrakrr" target="_blank" rel="noopener noreferrer"
                   className="text-blue-600 hover:text-blue-800 transition-colors">
                  LinkedIn
                </a>
                <a href="https://github.com/Zonedout101" target="_blank" rel="noopener noreferrer"
                   className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                  GitHub
                </a>
              </div>
            </div>
            
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">HP</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Harsh Pahariya</h3>
              <div className="flex justify-center space-x-3">
                <a href="https://www.linkedin.com/in/harsh-pahariya-b68703251/" target="_blank" rel="noopener noreferrer"
                   className="text-blue-600 hover:text-blue-800 transition-colors">
                  LinkedIn
                </a>
                <a href="https://github.com/Harsh-co-cyber" target="_blank" rel="noopener noreferrer"
                   className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                  GitHub
                </a>
              </div>
            </div>
            
            <div className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">KP</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Ksitij Pathak</h3>
              <div className="flex justify-center space-x-3">
                <a href="https://linkedin.com/in/kshitijpathak22" target="_blank" rel="noopener noreferrer"
                   className="text-blue-600 hover:text-blue-800 transition-colors">
                  LinkedIn
                </a>
                <a href="https://github.com/KshitijPathak222" target="_blank" rel="noopener noreferrer"
                   className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Version History */}
        <div className="relative z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Version History
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium mr-4 mt-1">
                v1.0
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Initial Release (January 2025)
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Launched with core questionnaire, AI-powered career matching, and job listings integration.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="relative z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Questions or Feedback?
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            We'd love to hear from you! Your feedback helps us improve WiseMen 
            for everyone.
          </p>
          <div className="space-y-2">
            <p className="text-gray-600 dark:text-gray-400">
              <strong>Email:</strong> hello@wisemen.com
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              <strong>Support:</strong> support@wisemen.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};