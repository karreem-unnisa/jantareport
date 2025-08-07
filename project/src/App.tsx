import React, { useState, useEffect } from 'react';
import { Mic, MessageSquare, MapPin, User, Settings, Home, List, Plus } from 'lucide-react';
import HomePage from './components/HomePage';
import SubmitIssue from './components/SubmitIssue';
import PublicFeed from './components/PublicFeed';
import AdminPanel from './components/AdminPanel';
import LanguageSelector from './components/LanguageSelector';
import { Issue, Language } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'submit' | 'feed' | 'admin'>('home');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('english');
  const [issues, setIssues] = useState<Issue[]>([]);
  const [currentRegion, setCurrentRegion] = useState<string>('telangana');
  const [showLanguageSelector, setShowLanguageSelector] = useState(true);

  // Load issues from localStorage on startup
  useEffect(() => {
    const savedIssues = localStorage.getItem('janta-report-issues');
    if (savedIssues) {
      setIssues(JSON.parse(savedIssues));
    }

    const savedLanguage = localStorage.getItem('janta-report-language') as Language;
    if (savedLanguage) {
      setSelectedLanguage(savedLanguage);
      setShowLanguageSelector(false);
    }

    const savedRegion = localStorage.getItem('janta-report-region');
    if (savedRegion) {
      setCurrentRegion(savedRegion);
    }
  }, []);

  // Save issues to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('janta-report-issues', JSON.stringify(issues));
  }, [issues]);

  const addIssue = (issue: Omit<Issue, 'id' | 'timestamp'>) => {
    const newIssue: Issue = {
      ...issue,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setIssues(prev => [newIssue, ...prev]);
  };

  const updateIssueStatus = (issueId: string, status: Issue['status']) => {
    setIssues(prev => prev.map(issue => 
      issue.id === issueId ? { ...issue, status } : issue
    ));
  };

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language);
    localStorage.setItem('janta-report-language', language);
    setShowLanguageSelector(false);
  };

  const handleRegionSelect = (region: string) => {
    setCurrentRegion(region);
    localStorage.setItem('janta-report-region', region);
  };

  if (showLanguageSelector) {
    return <LanguageSelector onLanguageSelect={handleLanguageSelect} />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage 
            language={selectedLanguage}
            onNavigate={setCurrentPage}
            region={currentRegion}
            onRegionChange={handleRegionSelect}
          />
        );
      case 'submit':
        return (
          <SubmitIssue 
            language={selectedLanguage}
            region={currentRegion}
            onSubmit={addIssue}
            onBack={() => setCurrentPage('home')}
          />
        );
      case 'feed':
        return (
          <PublicFeed 
            language={selectedLanguage}
            issues={issues.filter(issue => issue.region === currentRegion)}
            region={currentRegion}
            onBack={() => setCurrentPage('home')}
          />
        );
      case 'admin':
        return (
          <AdminPanel 
            language={selectedLanguage}
            issues={issues}
            onUpdateStatus={updateIssueStatus}
            onBack={() => setCurrentPage('home')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {renderCurrentPage()}
      
      {/* Bottom Navigation */}
      {currentPage !== 'home' && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
          <div className="flex justify-around items-center max-w-md mx-auto">
            <button
              onClick={() => setCurrentPage('home')}
              className={`flex flex-col items-center p-2 rounded-lg ${
                currentPage === 'home' ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <Home size={20} />
              <span className="text-xs mt-1">Home</span>
            </button>
            <button
              onClick={() => setCurrentPage('submit')}
              className={`flex flex-col items-center p-2 rounded-lg ${
                currentPage === 'submit' ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <Plus size={20} />
              <span className="text-xs mt-1">Submit</span>
            </button>
            <button
              onClick={() => setCurrentPage('feed')}
              className={`flex flex-col items-center p-2 rounded-lg ${
                currentPage === 'feed' ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <List size={20} />
              <span className="text-xs mt-1">Issues</span>
            </button>
            <button
              onClick={() => setCurrentPage('admin')}
              className={`flex flex-col items-center p-2 rounded-lg ${
                currentPage === 'admin' ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              <Settings size={20} />
              <span className="text-xs mt-1">Admin</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}

export default App;