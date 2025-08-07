import React, { useState, useRef } from 'react';
import { ArrowLeft, Play, Pause, Clock, MapPin, AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';
import { Language, Issue } from '../types';
import { getTranslation } from '../utils/translations';
import { SpeechUtils } from '../utils/speechUtils';

interface PublicFeedProps {
  language: Language;
  issues: Issue[];
  region: string;
  onBack: () => void;
}

const PublicFeed: React.FC<PublicFeedProps> = ({ 
  language, 
  issues, 
  region, 
  onBack 
}) => {
  const [filter, setFilter] = useState<Issue['status'] | 'all'>('all');
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<Issue['priority'] | 'all'>('all');
  const audioRef = useRef<HTMLAudioElement>(null);

  const filteredIssues = issues.filter(issue => 
    (filter === 'all' || issue.status === filter) &&
    (priorityFilter === 'all' || issue.priority === priorityFilter)
  );

  const getPriorityColor = (priority?: Issue['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  const getStatusIcon = (status: Issue['status']) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} className="text-yellow-600" />;
      case 'in-progress':
        return <RefreshCw size={16} className="text-blue-600" />;
      case 'resolved':
        return <CheckCircle size={16} className="text-green-600" />;
      default:
        return <AlertCircle size={16} className="text-gray-600" />;
    }
  };

  const getStatusColor = (status: Issue['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const playAudio = (issue: Issue) => {
    if (issue.audioUrl && audioRef.current) {
      if (playingAudio === issue.id) {
        audioRef.current.pause();
        setPlayingAudio(null);
      } else {
        audioRef.current.src = issue.audioUrl;
        audioRef.current.play();
        setPlayingAudio(issue.id);
      }
    }
  };

  const speakIssue = async (issue: Issue) => {
    const text = `Issue in ${getTranslation(`categories.${issue.category}`, language)}. ${issue.issueText}. Status: ${getTranslation(issue.status, language)}`;
    await SpeechUtils.speakText(text, language);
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
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              {getTranslation('viewIssues', language)}
            </h1>
            <p className="text-gray-600 text-sm flex items-center gap-1">
              <MapPin size={14} />
              {region.charAt(0).toUpperCase() + region.slice(1).replace('-', ' ')}
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
          <div className="mb-3">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Status Filter</h3>
            <div className="flex gap-2 flex-wrap">
              {['all', 'pending', 'in-progress', 'resolved'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status as typeof filter)}
                  className={`px-3 py-1 rounded-lg font-medium text-sm transition-all duration-200 ${
                    filter === status
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {status === 'all' ? 'All' : getTranslation(status as Issue['status'], language)}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Priority Filter</h3>
            <div className="flex gap-2 flex-wrap">
              {['all', 'urgent', 'high', 'medium', 'low'].map((priority) => (
                <button
                  key={priority}
                  onClick={() => setPriorityFilter(priority as typeof priorityFilter)}
                  className={`px-3 py-1 rounded-lg font-medium text-sm transition-all duration-200 ${
                    priorityFilter === priority
                      ? 'bg-purple-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {priority === 'all' ? 'All' : priority.charAt(0).toUpperCase() + priority.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Issues List */}
        <div className="space-y-4">
          {filteredIssues.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <AlertCircle size={48} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No issues found for this region and filter.</p>
            </div>
          ) : (
            filteredIssues.map((issue) => (
              <div key={issue.id} className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-blue-600">
                        {getTranslation(`categories.${issue.category}`, language)}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(issue.status)}`}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(issue.status)}
                          {getTranslation(issue.status, language)}
                        </div>
                      </span>
                     {issue.priority && (
                       <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(issue.priority)}`}>
                         {issue.priority.toUpperCase()}
                       </span>
                     )}
                    </div>
                   <p className="text-gray-800 leading-relaxed">
                     {issue.summary || issue.issueText}
                   </p>
                   
                   {/* AI-generated keywords */}
                   {issue.keywords && issue.keywords.length > 0 && (
                     <div className="flex flex-wrap gap-1 mt-2">
                       {issue.keywords.slice(0, 3).map((keyword, index) => (
                         <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                           {keyword}
                         </span>
                       ))}
                     </div>
                   )}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-4">
                    {issue.audioUrl && (
                      <button
                        onClick={() => playAudio(issue)}
                        className="bg-blue-100 hover:bg-blue-200 text-blue-700 p-2 rounded-lg transition-colors duration-200"
                      >
                        {playingAudio === issue.id ? <Pause size={16} /> : <Play size={16} />}
                      </button>
                    )}
                    
                    <button
                      onClick={() => speakIssue(issue)}
                      className="bg-green-100 hover:bg-green-200 text-green-700 px-3 py-2 rounded-lg text-xs transition-colors duration-200"
                    >
                      Listen
                    </button>
                  </div>
                  
                  <span className="text-xs text-gray-500">
                    {new Date(issue.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Audio element for playback */}
        <audio
          ref={audioRef}
          onEnded={() => setPlayingAudio(null)}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default PublicFeed;