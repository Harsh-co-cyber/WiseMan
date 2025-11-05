import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Questionnaire } from './components/Questionnaire';
import { Results } from './components/Results';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Privacy } from './components/Privacy';
import { Feedback } from './components/Feedback';
import { Reviews } from './components/Reviews';
import { Login } from './components/Login';
import { RoleRecommendation, JobOpening, UserAnswers } from './types/jobTypes';

type Page = 'home' | 'questionnaire' | 'results' | 'about' | 'contact' | 'privacy' | 'feedback' | 'reviews' | 'login';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [recommendations, setRecommendations] = useState<RoleRecommendation[]>([]);
  const [openings, setOpenings] = useState<Record<string, JobOpening[]>>({});
  const [userAnswers, setUserAnswers] = useState<UserAnswers | null>(null);

  const handleStartQuestionnaire = () => {
    setCurrentPage('questionnaire');
  };

  const handleQuestionnaireComplete = (
    recs: RoleRecommendation[],
    jobOpenings: Record<string, JobOpening[]>,
    answers: UserAnswers
  ) => {
    setRecommendations(recs);
    setOpenings(jobOpenings);
    setUserAnswers(answers);
    setCurrentPage('results');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setRecommendations([]);
    setOpenings({});
    setUserAnswers(null);
  };

  const handleNavigate = (page: string) => {
    if (page === 'home') {
      handleBackToHome();
    } else {
      setCurrentPage(page as Page);
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onStartQuestionnaire={handleStartQuestionnaire} />;
      case 'questionnaire':
        return (
          <Questionnaire 
            onComplete={handleQuestionnaireComplete} 
            onBack={handleBackToHome}
          />
        );
      case 'results':
        return recommendations.length > 0 && userAnswers ? (
          <Results 
            recommendations={recommendations}
            openings={openings}
            userAnswers={userAnswers}
            onBack={handleBackToHome}
          />
        ) : (
          <Home onStartQuestionnaire={handleStartQuestionnaire} />
        );
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'privacy':
        return <Privacy />;
      case 'feedback':
        return <Feedback />;
      case 'reviews':
        return <Reviews />;
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      default:
        return <Home onStartQuestionnaire={handleStartQuestionnaire} />;
    }
  };

  // Hide header and footer on login page
  const showHeaderFooter = currentPage !== 'login';

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        {showHeaderFooter && <Header currentPage={currentPage} onNavigate={handleNavigate} />}
        <main className="flex-1">
          {renderCurrentPage()}
        </main>
        {showHeaderFooter && <Footer onNavigate={handleNavigate} />}
      </div>
    </AuthProvider>
  );
}

export default App;