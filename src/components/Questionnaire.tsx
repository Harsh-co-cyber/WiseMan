import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { UserAnswers } from '../types/jobTypes';
import { recommendRoles, getOpeningsForRecommendations } from '../utils/jobService';
import { RoleRecommendation, JobOpening } from '../types/jobTypes';

interface QuestionnaireProps {
  onComplete: (recommendations: RoleRecommendation[], openings: Record<string, JobOpening[]>, userAnswers: UserAnswers) => void;
  onBack: () => void;
}

export const Questionnaire: React.FC<QuestionnaireProps> = ({ onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<UserAnswers>({
    likes_math: false,
    likes_coding: false,
    likes_design: false,
    likes_systems: false,
    likes_infra: false,
    likes_security_offense: false,
    likes_security_defense: false,
    likes_product: false,
    pref_business_facing: false,
    targetField: undefined,
    customTargetField: undefined,
  });

  const fieldOptions: Array<{ label: string; value: NonNullable<UserAnswers['targetField']>; description: string }> = [
    { label: 'Data Science', value: 'data_science', description: 'Analytics, ML, statistics, insights' },
    { label: 'Frontend Development', value: 'frontend_dev', description: 'Web UI, React, design systems' },
    { label: 'Backend Development', value: 'backend_dev', description: 'APIs, databases, services' },
    { label: 'DevOps / Cloud', value: 'devops_cloud', description: 'AWS, Kubernetes, CI/CD' },
    { label: 'Cybersecurity', value: 'cybersecurity', description: 'Red/Blue team, security engineering' },
    { label: 'Product Management', value: 'product_management', description: 'Strategy, roadmaps, execution' },
    { label: 'Other', value: 'other', description: 'Another field — specify below' },
  ];

  const questions = [
    {
      title: "Do you enjoy math & statistics?",
      key: "likes_math" as keyof UserAnswers,
      description: "Do you find solving mathematical problems and analyzing data interesting?"
    },
    {
      title: "Do you like coding?",
      key: "likes_coding" as keyof UserAnswers,
      description: "Do you enjoy writing code and building software applications?"
    },
    {
      title: "Do you enjoy UI/UX design?",
      key: "likes_design" as keyof UserAnswers,
      description: "Are you interested in creating beautiful and user-friendly interfaces?"
    },
    {
      title: "Do you like systems/infrastructure work?",
      key: "likes_systems" as keyof UserAnswers,
      description: "Do you enjoy working with system architecture and technical infrastructure?"
    },
    {
      title: "Are you interested in infrastructure & cloud platforms?",
      key: "likes_infra" as keyof UserAnswers,
      description: "Do you like working with cloud platforms, containers, and infrastructure automation?"
    },
    {
      title: "Are you interested in offensive security (penetration testing, ethical hacking)?",
      key: "likes_security_offense" as keyof UserAnswers,
      description: "Do you enjoy finding vulnerabilities and testing security systems?"
    },
    {
      title: "Are you interested in defensive security (monitoring, incident response)?",
      key: "likes_security_defense" as keyof UserAnswers,
      description: "Do you prefer protecting systems and responding to security incidents?"
    },
    {
      title: "Do you like product management?",
      key: "likes_product" as keyof UserAnswers,
      description: "Are you interested in defining product strategy and working with cross-functional teams?"
    },
    {
      title: "Do you prefer business-facing roles?",
      key: "pref_business_facing" as keyof UserAnswers,
      description: "Do you enjoy working closely with business stakeholders and customers?"
    },
  ];

  const handleToggle = (key: keyof UserAnswers) => {
    setData(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Ensure target field is selected
      if (!data.targetField) {
        setLoading(false);
        return;
      }
      // Get recommendations
      const recommendations = recommendRoles(data, 5);
      
      // Get job openings for top 3 recommendations
      const openings = await getOpeningsForRecommendations(
        recommendations.slice(0, 3),
        { perRole: 3 }
      );

      onComplete(recommendations, openings, data);
    } catch (error) {
      console.error('Error generating recommendations:', error);
      // Fallback: still show recommendations even if jobs fail
      const recommendations = recommendRoles(data, 5);
      onComplete(recommendations, {}, data);
    } finally {
      setLoading(false);
    }
  };

  const totalSteps = 1 + questions.length; // 1 for field selection

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  const isFieldStep = currentStep === 0;
  const currentQuestion = !isFieldStep ? questions[currentStep - 1] : null;
  const progress = ((currentStep + 1) / totalSteps) * 100;
  const isChecked = currentQuestion ? (data[currentQuestion.key] as boolean) : false;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Generating Recommendations
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Finding the perfect career matches for you...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 relative overflow-hidden">
      {/* Gradient blur effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-bl from-yellow-400/20 to-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-gradient-to-tr from-yellow-500/15 to-amber-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4">
        <div className="relative z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span>Step {currentStep + 1} of {questions.length}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-yellow-500 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Step Content */}
          <div className="mb-8">
            {isFieldStep ? (
              <>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Choose your target field
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Tell us what you want to pursue so we can tailor your roadmap.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {fieldOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setData(prev => ({ ...prev, targetField: opt.value }))}
                      className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                        data.targetField === opt.value
                          ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-yellow-300'
                      }`}
                    >
                      <div className="font-semibold text-gray-900 dark:text-white">{opt.label}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{opt.description}</div>
                    </button>
                  ))}
                </div>
                {data.targetField === 'other' && (
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Specify your field</label>
                    <input
                      type="text"
                      value={data.customTargetField || ''}
                      onChange={(e) => setData(prev => ({ ...prev, customTargetField: e.target.value }))}
                      className="w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      placeholder="e.g., Mobile Development, AI Research"
                    />
                  </div>
                )}
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {currentQuestion!.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {currentQuestion!.description}
                </p>

                {/* Toggle Switch */}
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => handleToggle(currentQuestion!.key)}
                    className={`relative inline-flex h-14 w-32 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 ${
                      isChecked
                        ? 'bg-yellow-500'
                        : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-10 w-10 transform rounded-full bg-white transition-transform duration-200 ${
                        isChecked ? 'translate-x-20' : 'translate-x-2'
                      }`}
                    />
                    <span className={`absolute inset-y-0 flex items-center text-sm font-semibold transition-colors duration-200 ${
                      isChecked ? 'left-3 text-white' : 'right-3 text-gray-700 dark:text-gray-300'
                    }`}>
                      {isChecked ? 'Yes' : 'No'}
                    </span>
                  </button>
                </div>

                {/* Visual Feedback */}
                <div className="mt-8 text-center">
                  <div className={`inline-flex items-center px-6 py-3 rounded-lg ${
                    isChecked
                      ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {isChecked ? (
                      <>
                        <Check className="w-5 h-5 mr-2" />
                        <span>This interests you</span>
                      </>
                    ) : (
                      <span>Not interested</span>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={prevStep}
              className="flex items-center px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </button>
            
            <button
              onClick={nextStep}
              disabled={isFieldStep && !data.targetField}
              className={`flex items-center px-8 py-3 rounded-lg font-semibold transition-all duration-200 text-white transform ${
                isFieldStep && !data.targetField
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-yellow-500 hover:bg-yellow-600 hover:scale-105'
              }`}
            >
              {currentStep < totalSteps - 1 ? 'Next' : 'Get Recommendations'}
              {currentStep < totalSteps - 1 ? (
                <ArrowRight className="w-5 h-5 ml-2" />
              ) : (
                <Check className="w-5 h-5 ml-2" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
