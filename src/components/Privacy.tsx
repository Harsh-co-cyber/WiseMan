import React from 'react';
import { Shield, Eye, Lock, Database, UserCheck, AlertTriangle } from 'lucide-react';

export const Privacy: React.FC = () => {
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
              <Shield className="w-12 h-12 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Your privacy is important to us. Learn how WiseMen collects, uses, and protects your information.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-4">
            Last updated: January 2025
          </p>
        </div>

        <div className="relative z-10 space-y-8">
          {/* Information We Collect */}
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Database className="w-6 h-6 text-yellow-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Information We Collect</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Information You Provide
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Career questionnaire responses (interests, subjects, hobbies, working preferences)</li>
                  <li>Contact information when you reach out for support</li>
                  <li>Feedback and reviews you submit</li>
                  <li>Email address for communication (optional)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Automatically Collected Information
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Usage analytics (pages visited, time spent, features used)</li>
                  <li>Device information (browser type, operating system)</li>
                  <li>IP address and general location (for analytics purposes)</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </div>

          {/* How We Use Information */}
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Eye className="w-6 h-6 text-yellow-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">How We Use Your Information</h2>
            </div>
            
            <div className="space-y-4">
              <div className="border-l-4 border-yellow-500 pl-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Career Recommendations
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Your questionnaire responses are processed by AI to generate personalized career suggestions and learning paths.
                </p>
              </div>
              
              <div className="border-l-4 border-yellow-500 pl-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Service Improvement
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  We analyze usage patterns to improve our platform, fix bugs, and develop new features.
                </p>
              </div>
              
              <div className="border-l-4 border-yellow-500 pl-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Communication
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  We may contact you regarding support requests, important updates, or service announcements.
                </p>
              </div>
            </div>
          </div>

          {/* Data Protection */}
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <Lock className="w-6 h-6 text-yellow-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Data Protection & Security</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Encryption</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  All data transmission is encrypted using industry-standard SSL/TLS protocols.
                </p>
              </div>
              
              <div className="p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Access Control</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Access to personal data is restricted to authorized personnel only.
                </p>
              </div>
              
              <div className="p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <h3 className="font-semibent text-gray-900 dark:text-white mb-3">Data Minimization</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  We collect only the information necessary to provide our services.
                </p>
              </div>
              
              <div className="p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Regular Audits</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Our security practices are regularly reviewed and updated.
                </p>
              </div>
            </div>
          </div>

          {/* Your Rights */}
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <UserCheck className="w-6 h-6 text-yellow-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Rights</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-4"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Access</h3>
                  <p className="text-gray-700 dark:text-gray-300">Request a copy of the personal data we hold about you.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-4"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Correction</h3>
                  <p className="text-gray-700 dark:text-gray-300">Request correction of inaccurate or incomplete data.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-4"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Deletion</h3>
                  <p className="text-gray-700 dark:text-gray-300">Request deletion of your personal data (subject to legal requirements).</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-4"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Opt-out</h3>
                  <p className="text-gray-700 dark:text-gray-300">Opt-out of non-essential communications and data processing.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Beta Notice */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-8">
            <div className="flex items-center mb-4">
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-3" />
              <h2 className="text-xl font-bold text-yellow-800 dark:text-yellow-300">Beta Phase Notice</h2>
            </div>
            <p className="text-yellow-700 dark:text-yellow-300 mb-4">
              WiseMen is currently in beta phase. During this period:
            </p>
            <ul className="list-disc list-inside space-y-2 text-yellow-700 dark:text-yellow-300">
              <li>Our privacy practices may evolve as we improve the platform</li>
              <li>We may collect additional feedback and usage data to enhance user experience</li>
              <li>Users will be notified of any significant changes to this privacy policy</li>
              <li>Data retention periods may be adjusted based on platform development needs</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Questions About Privacy?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              If you have any questions about this privacy policy or how we handle your data, 
              please don't hesitate to contact us.
            </p>
            <div className="space-y-2">
              <p className="text-gray-600 dark:text-gray-400">
                <strong>Privacy Officer:</strong> privacy@wisemen.com
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <strong>General Support:</strong> support@wisemen.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};