import React, { useEffect } from 'react';
import { Mic, MessageSquare, MapPin, Volume2, Settings } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../utils/translations';
import { SpeechUtils } from '../utils/speechUtils';

interface HomePageProps {
  language: Language;
  onNavigate: (page: 'submit' | 'feed' | 'admin') => void;
  region: string;
  onRegionChange: (region: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ 
  language, 
  onNavigate, 
  region, 
  onRegionChange 
}) => {
  const regions = [
    'telangana', 'andhra-pradesh', 'karnataka', 'tamil-nadu', 
    'maharashtra', 'gujarat', 'rajasthan', 'uttar-pradesh', 'bihar', 'west-bengal'
  ];

  useEffect(() => {
    // Voice welcome message when entering home page
    const welcomeText = getTranslation('welcome', language);
    SpeechUtils.speakText(`${welcomeText}. You can report issues by voice or text, and view public issues in your region.`, language);
  }, [language]);

  const handleVoiceIntro = () => {
    const introText = `Welcome to JantaReport, your voice-first platform for reporting civic issues. 
    You can submit issues using voice recording or by typing. 
    View issues reported by others in your region. 
    All reports are public to ensure transparency and accountability.`;
    
    SpeechUtils.speakText(introText, language);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <div className="bg-white p-4 rounded-full w-20 h-20 mx-auto mb-4 shadow-lg">
            <Mic className="text-blue-600 mx-auto" size={48} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {getTranslation('welcome', language)}
          </h1>
          <p className="text-gray-600 mb-4">Voice-first civic reporting platform</p>
          
          <button
            onClick={handleVoiceIntro}
            className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-full flex items-center gap-2 mx-auto transition-colors duration-200"
          >
            <Volume2 size={16} />
            <span className="text-sm">Listen to Introduction</span>
          </button>
        </div>

        {/* Region Selection */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="text-blue-600" size={24} />
            <h2 className="text-lg font-semibold text-gray-800">
              {getTranslation('selectRegion', language)}
            </h2>
          </div>
          
          <select
            value={region}
            onChange={(e) => onRegionChange(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg bg-gray-50 focus:bg-white focus:border-blue-500 outline-none transition-all duration-200"
          >
            {regions.map((r) => (
              <option key={r} value={r}>
                {r.charAt(0).toUpperCase() + r.slice(1).replace('-', ' ')}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => onNavigate('submit')}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
          >
            <div className="flex items-center justify-center gap-4">
              <Mic size={32} />
              <div className="text-left">
                <div className="text-xl font-bold">
                  {getTranslation('reportIssue', language)}
                </div>
                <div className="text-blue-100 text-sm">
                  Voice or text submission
                </div>
              </div>
            </div>
          </button>

          <button
            onClick={() => onNavigate('feed')}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
          >
            <div className="flex items-center justify-center gap-4">
              <MessageSquare size={32} />
              <div className="text-left">
                <div className="text-xl font-bold">
                  {getTranslation('viewIssues', language)}
                </div>
                <div className="text-green-100 text-sm">
                  Public issues in your region
                </div>
              </div>
            </div>
          </button>

          <button
            onClick={() => onNavigate('admin')}
            className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
          >
            <div className="flex items-center justify-center gap-4">
              <Settings size={32} />
              <div className="text-left">
                <div className="text-xl font-bold">Admin Panel</div>
                <div className="text-purple-100 text-sm">
                  Manage and track issues
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Empowering communities through transparent governance</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;