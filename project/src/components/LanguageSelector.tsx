import React, { useEffect } from 'react';
import { Languages, Volume2 } from 'lucide-react';
import { Language } from '../types';
import { SpeechUtils } from '../utils/speechUtils';

interface LanguageSelectorProps {
  onLanguageSelect: (language: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onLanguageSelect }) => {
  const languages: { code: Language; name: string; nativeName: string }[] = [
    { code: 'english', name: 'English', nativeName: 'English' },
    { code: 'hindi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'telugu', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'tamil', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'bengali', name: 'Bengali', nativeName: 'বাংলা' },
    { code: 'marathi', name: 'Marathi', nativeName: 'मराठी' },
  ];

  useEffect(() => {
    // Voice welcome message in English
    SpeechUtils.speakText("Welcome to JantaReport. Please select your preferred language to continue.", 'english');
  }, []);

  const handleLanguageSelect = async (language: Language) => {
    // Speak welcome in selected language
    const welcomeMessages = {
      english: "You have selected English. Welcome to JantaReport!",
      hindi: "आपने हिंदी चुनी है। जंताReport में आपका स्वागत है!",
      telugu: "మీరు తెలుగు ఎంచుకున్నారు। JantaReport కి స్వాగతం!",
      tamil: "நீங்கள் தமிழைத் தேர்ந்தெடுத்துள்ளீர்கள். JantaReport க்கு வரவேற்கிறோம்!",
      bengali: "আপনি বাংলা নির্বাচন করেছেন। JantaReport-এ স্বাগতম!",
      marathi: "तुम्ही मराठी निवडली आहे। JantaReport मध्ये आपले स्वागत आहे!"
    };

    await SpeechUtils.speakText(welcomeMessages[language], language);
    onLanguageSelect(language);
  };

  const playLanguageSample = (language: Language) => {
    const samples = {
      english: "This is how English sounds",
      hindi: "यह हिंदी कैसी लगती है",
      telugu: "తెలుగు ఎలా ఉంటుందో ఇదే",
      tamil: "தமிழ் எப்படி ஒலிக்கிறது என்பது இதுதான்",
      bengali: "বাংলা কেমন শোনায় এটাই",
      marathi: "मराठी कशी वाटते हेच"
    };

    SpeechUtils.speakText(samples[language], language);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Languages className="text-blue-600" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">JantaReport</h1>
          <p className="text-gray-600">Choose your preferred language</p>
          <p className="text-sm text-gray-500 mt-2">भाषा चुनें | భాష ఎంచుకోండి</p>
        </div>

        <div className="space-y-3">
          {languages.map((language) => (
            <div key={language.code} className="flex items-center gap-3">
              <button
                onClick={() => handleLanguageSelect(language.code)}
                className="flex-1 bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-300 rounded-xl p-4 text-left transition-all duration-200 hover:shadow-md"
              >
                <div className="font-semibold text-gray-800">{language.name}</div>
                <div className="text-gray-600 text-sm">{language.nativeName}</div>
              </button>
              <button
                onClick={() => playLanguageSample(language.code)}
                className="p-3 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors duration-200"
                title="Listen to sample"
              >
                <Volume2 size={20} className="text-blue-600" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Voice-first civic issue reporting platform
          </p>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;