import React, { useState } from 'react';
import { ArrowLeft, Eye, CheckCircle, Clock, RefreshCw, Play, Trash2, Filter } from 'lucide-react';
import { Language, Issue } from '../types';
import { getTranslation } from '../utils/translations';

interface AdminPanelProps {
  language: Language;
  issues: Issue[];
  onUpdateStatus: (issueId: string, status: Issue['status']) => void;
  onBack: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  language, 
  issues, 
  onUpdateStatus, 
  onBack 
}) => {
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [filterRegion, setFilterRegion] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<Issue['status'] | 'all'>('all');
  const [filterPriority, setFilterPriority] = useState<Issue['priority'] | 'all'>('all');

  const regions = [...new Set(issues.map(issue => issue.region))];

  const filteredIssues = issues.filter(issue => {
    if (filterRegion !== 'all' && issue.region !== filterRegion) return false;
    if (filterStatus !== 'all' && issue.status !== filterStatus) return false;
    if (filterPriority !== 'all' && issue.priority !== filterPriority) return false;
    return true;
  });

  const getStatusStats = () => {
    const stats = {
      total: issues.length,
      pending: issues.filter(i => i.status === 'pending').length,
      inProgress: issues.filter(i => i.status === 'in-progress').length,
      resolved: issues.filter(i => i.status === 'resolved').length,
      urgent: issues.filter(i => i.priority === 'urgent').length,
      high: issues.filter(i => i.priority === 'high').length
    };
    return stats;
  };

  const stats = getStatusStats();

  const getStatusIcon = (status: Issue['status']) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} className="text-yellow-600" />;
      case 'in-progress':
        return <RefreshCw size={16} className="text-blue-600" />;
      case 'resolved':
        return <CheckCircle size={16} className="text-green-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 p-4 pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6 pt-4">
          <button
            onClick={onBack}
            className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
          >
            <ArrowLeft size={24} className="text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-md">
            <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
            <div className="text-xs text-gray-600">Total</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md">
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            <div className="text-xs text-gray-600">Pending</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md">
            <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
            <div className="text-xs text-gray-600">Resolved</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md">
            <div className="text-2xl font-bold text-red-600">{stats.urgent}</div>
            <div className="text-xs text-gray-600">Urgent</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md">
            <div className="text-2xl font-bold text-orange-600">{stats.high}</div>
            <div className="text-xs text-gray-600">High Priority</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-md">
            <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
            <div className="text-xs text-gray-600">In Progress</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Filter size={16} className="text-gray-600" />
            <span className="font-medium text-gray-800">Filters</span>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Region</label>
              <select
                value={filterRegion}
                onChange={(e) => setFilterRegion(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="all">All Regions</option>
                {regions.map(region => (
                  <option key={region} value={region}>
                    {region.charAt(0).toUpperCase() + region.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as typeof filterStatus)}
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Priority</label>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value as typeof filterPriority)}
                className="w-full p-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="all">All Priority</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Issues List */}
        <div className="space-y-4">
          {filteredIssues.map((issue) => (
            <div key={issue.id} className="bg-white rounded-2xl shadow-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                      {getTranslation(`categories.${issue.category}`, language)}
                    </span>
                    {issue.priority && (
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        issue.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                        issue.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                        issue.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {issue.priority.toUpperCase()}
                      </span>
                    )}
                    <span className="text-xs text-gray-500">
                      {issue.region.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-gray-800 text-sm leading-relaxed line-clamp-2">
                    {issue.summary || issue.issueText}
                  </p>
                  
                  {/* Show AI insights */}
                  {issue.sentiment && (
                    <div className="mt-2 text-xs text-gray-500">
                      Sentiment: <span className={`font-medium ${
                        issue.sentiment.label === 'NEGATIVE' ? 'text-red-600' :
                        issue.sentiment.label === 'POSITIVE' ? 'text-green-600' : 'text-gray-600'
                      }`}>
                        {issue.sentiment.label}
                      </span>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => setSelectedIssue(issue)}
                  className="p-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg"
                >
                  <Eye size={16} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <button
                    onClick={() => onUpdateStatus(issue.id, 'pending')}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      issue.status === 'pending'
                        ? 'bg-yellow-500 text-white'
                        : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                    }`}
                  >
                    Pending
                  </button>
                  <button
                    onClick={() => onUpdateStatus(issue.id, 'in-progress')}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      issue.status === 'in-progress'
                        ? 'bg-blue-500 text-white'
                        : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                    }`}
                  >
                    In Progress
                  </button>
                  <button
                    onClick={() => onUpdateStatus(issue.id, 'resolved')}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      issue.status === 'resolved'
                        ? 'bg-green-500 text-white'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    Resolved
                  </button>
                </div>
                
                <span className="text-xs text-gray-500">
                  {new Date(issue.timestamp).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Issue Detail Modal */}
        {selectedIssue && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full max-h-96 overflow-y-auto">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">Issue Details</h3>
                <button
                  onClick={() => setSelectedIssue(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Category</label>
                  <p className="text-gray-800">
                    {getTranslation(`categories.${selectedIssue.category}`, language)}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-600">Region</label>
                  <p className="text-gray-800">
                    {selectedIssue.region.charAt(0).toUpperCase() + selectedIssue.region.slice(1).replace('-', ' ')}
                  </p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-600">Description</label>
                  <p className="text-gray-800">{selectedIssue.issueText}</p>
                  {selectedIssue.summary && selectedIssue.summary !== selectedIssue.issueText && (
                    <div className="mt-2">
                      <label className="text-sm font-medium text-gray-600">AI Summary</label>
                      <p className="text-gray-600 text-sm italic">{selectedIssue.summary}</p>
                    </div>
                  )}
                </div>
                
                {selectedIssue.priority && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Priority</label>
                    <span className={`inline-block px-2 py-1 rounded text-sm ${
                      selectedIssue.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                      selectedIssue.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                      selectedIssue.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {selectedIssue.priority.toUpperCase()}
                    </span>
                  </div>
                )}
                
                {selectedIssue.keywords && selectedIssue.keywords.length > 0 && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Keywords</label>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedIssue.keywords.map((keyword, index) => (
                        <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {selectedIssue.sentiment && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Sentiment Analysis</label>
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${
                        selectedIssue.sentiment.label === 'NEGATIVE' ? 'text-red-600' :
                        selectedIssue.sentiment.label === 'POSITIVE' ? 'text-green-600' : 'text-gray-600'
                      }`}>
                        {selectedIssue.sentiment.label}
                      </span>
                      <span className="text-sm text-gray-500">
                        ({Math.round(selectedIssue.sentiment.score * 100)}% confidence)
                      </span>
                    </div>
                  </div>
                )}
                
                <div>
                  <label className="text-sm font-medium text-gray-600">Status</label>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(selectedIssue.status)}
                    <span>{getTranslation(selectedIssue.status, language)}</span>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-600">Submitted</label>
                  <p className="text-gray-800">
                    {new Date(selectedIssue.timestamp).toLocaleString()}
                  </p>
                </div>
                
                {selectedIssue.audioUrl && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Audio</label>
                    <audio controls className="w-full mt-1">
                      <source src={selectedIssue.audioUrl} type="audio/wav" />
                    </audio>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;