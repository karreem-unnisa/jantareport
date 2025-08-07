import React, { useState, useRef } from 'react';
import { Mic, MicOff, Play, Square, Send, ArrowLeft, Type, Image } from 'lucide-react';
import { Language, Issue } from '../types';
import { getTranslation } from '../utils/translations';
import { useVoiceRecording } from '../hooks/useVoiceRecording';
import { SpeechUtils } from '../utils/speechUtils';
import { NLPUtils } from '../utils/nlpUtils';

interface SubmitIssueProps {
  language: Language;
  region: string;
  onSubmit: (issue: Omit<Issue, 'id' | 'timestamp'>) => void;
  onBack: () => void;
}

const SubmitIssue: React.FC<SubmitIssueProps> = ({ 
  language, 
  region, 
  onSubmit, 
  onBack 
}) => {
  const [issueText, setIssueText] = useState('');
  const [category, setCategory] = useState<Issue['category']>('roads');
  const [isListening, setIsListening] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<{
    category?: string;
    priority?: string;
    keywords?: string[];
  }>({});
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const { 
    isRecording, 
    recording, 
    startRecording, 
    stopRecording, 
    clearRecording 
  } = useVoiceRecording();

  const categories: Issue['category'][] = [
    'roads', 'water', 'electricity', 'sanitation', 'education', 'healthcare', 'other'
  ];

  const handleStartListening = async () => {
    try {
      setIsListening(true);
      const transcript = await SpeechUtils.startListening(language);
      setIssueText(prev => prev + ' ' + transcript);
    } catch (error) {
      console.error('Speech recognition error:', error);
    } finally {
      setIsListening(false);
    }
  };

  const handleStopListening = () => {
    SpeechUtils.stopListening();
    setIsListening(false);
  };

  // AI Analysis when text changes
  const analyzeIssueText = async (text: string) => {
    if (text.length < 10) return; // Skip analysis for very short text
    
    setIsAnalyzing(true);
    try {
      const [categoryResult, sentiment, keywords, language] = await Promise.all([
        NLPUtils.categorizeIssue(text),
        NLPUtils.analyzeSentiment(text),
        NLPUtils.extractKeywords(text),
        NLPUtils.detectLanguage(text)
      ]);

      const priority = NLPUtils.calculatePriority(sentiment, keywords, categoryResult.category);
      
      setAiSuggestions({
        category: categoryResult.category,
        priority,
        keywords
      });

      // Auto-suggest category if confidence is high
      if (categoryResult.confidence > 0.7) {
        setCategory(categoryResult.category as Issue['category']);
      }
    } catch (error) {
      console.error('AI analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Debounced analysis
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (issueText.trim()) {
        analyzeIssueText(issueText);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [issueText]);
  const handleSubmit = async () => {
    if (!issueText.trim() && !recording) {
      alert('Please provide issue details either by voice recording or text');
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // Enhanced AI analysis for submission
      const [sentiment, keywords, summary] = await Promise.all([
        NLPUtils.analyzeSentiment(issueText),
        NLPUtils.extractKeywords(issueText),
        NLPUtils.summarizeIssue(issueText)
      ]);

      const priority = NLPUtils.calculatePriority(sentiment, keywords, category);

      const issue: Omit<Issue, 'id' | 'timestamp'> = {
        region,
        issueText: issueText.trim(),
        audioBlob: recording?.blob,
        audioUrl: recording?.url,
        status: 'pending',
        category,
        priority,
        sentiment,
        keywords,
        summary: summary !== issueText ? summary : undefined
      };

      onSubmit(issue);
    } catch (error) {
      console.error('AI processing failed, submitting without AI features:', error);
      
      // Fallback submission without AI features
      const issue: Omit<Issue, 'id' | 'timestamp'> = {
        region,
        issueText: issueText.trim(),
        audioBlob: recording?.blob,
        audioUrl: recording?.url,
        status: 'pending',
        category
      };

      onSubmit(issue);
    } finally {
      setIsAnalyzing(false);
    }
    // Voice confirmation
    const confirmationText = getTranslation('submit', language) + 
      '. Your issue has been submitted successfully. Thank you for reporting.';
    await SpeechUtils.speakText(confirmationText, language);
    
    onBack();
  };

  const playRecording = () => {
    if (audioRef.current && recording?.url) {
      audioRef.current.src = recording.url;
      audioRef.current.play();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6 pt-4">
          <button
            onClick={onBack}
            className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
          >
            <ArrowLeft size={24} className="text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">
            {getTranslation('reportIssue', language)}
          </h1>
        </div>

        {/* Category Selection */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Select Category</h2>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                  category === cat
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-300'
                }`}
              >
                <div className="text-sm font-medium">
                  {getTranslation(`categories.${cat}`, language)}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Voice Recording Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Mic size={20} />
            Voice Recording
          </h2>
          
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`p-6 rounded-full transition-all duration-300 ${
                isRecording
                  ? 'bg-red-500 hover:bg-red-600 text-white scale-110 shadow-lg'
                  : 'bg-blue-500 hover:bg-blue-600 text-white hover:scale-105 shadow-md'
              }`}
            >
              {isRecording ? <MicOff size={32} /> : <Mic size={32} />}
            </button>
            
            <p className="text-center text-gray-600">
              {isRecording 
                ? 'Recording... Tap to stop'
                : recording 
                ? 'Recording saved. Tap to record again'
                : getTranslation('recordVoice', language)
              }
            </p>

            {recording && (
              <div className="flex gap-2">
                <button
                  onClick={playRecording}
                  className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg"
                >
                  <Play size={16} />
                </button>
                <button
                  onClick={clearRecording}
                  className="bg-gray-500 hover:bg-gray-600 text-white p-2 rounded-lg"
                >
                  <Square size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Speech-to-Text Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Type size={20} />
            Speech to Text
          </h2>
          
          <button
            onClick={isListening ? handleStopListening : handleStartListening}
            disabled={isRecording}
            className={`w-full p-4 rounded-xl border-2 border-dashed transition-all duration-200 ${
              isListening
                ? 'border-red-400 bg-red-50 text-red-700'
                : 'border-blue-300 bg-blue-50 text-blue-700 hover:border-blue-400'
            } ${isRecording ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isListening ? 'Listening... Tap to stop' : 'Tap to speak and convert to text'}
          </button>
        </div>

        {/* Text Input Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            {getTranslation('typeMessage', language)}
          </h2>
          
          <textarea
            value={issueText}
            onChange={(e) => setIssueText(e.target.value)}
            placeholder="Describe your issue in detail..."
            className="w-full p-4 border-2 border-gray-200 rounded-xl resize-none h-32 text-lg focus:border-blue-500 focus:outline-none transition-colors duration-200"
          />
          
          {/* AI Analysis Results */}
          {(isAnalyzing || Object.keys(aiSuggestions).length > 0) && (
            <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-blue-700">
                  {isAnalyzing ? 'AI Analysis in progress...' : 'AI Suggestions'}
                </span>
              </div>
              
              {aiSuggestions.category && (
                <p className="text-sm text-blue-600 mb-1">
                  Suggested Category: <strong>{aiSuggestions.category}</strong>
                </p>
              )}
              
              {aiSuggestions.priority && (
                <p className="text-sm text-blue-600 mb-1">
                  Priority Level: <strong className={`${
                    aiSuggestions.priority === 'urgent' ? 'text-red-600' :
                    aiSuggestions.priority === 'high' ? 'text-orange-600' :
                    aiSuggestions.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                  }`}>{aiSuggestions.priority}</strong>
                </p>
              )}
              
              {aiSuggestions.keywords && aiSuggestions.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {aiSuggestions.keywords.slice(0, 3).map((keyword, index) => (
                    <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                      {keyword}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={(!issueText.trim() && !recording) || isAnalyzing}
          className={`w-full p-4 rounded-2xl font-bold text-lg transition-all duration-200 ${
            ((!issueText.trim() && !recording) || isAnalyzing)
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </>
            ) : (
              <>
                <Send size={24} />
                {getTranslation('submit', language)}
              </>
            )}
          </div>
        </button>

        {/* Audio element for playback */}
        <audio ref={audioRef} className="hidden" />
      </div>
    </div>
  );
};

export default SubmitIssue;