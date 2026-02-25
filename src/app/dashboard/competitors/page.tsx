"use client";

import React, { useState } from 'react';
import { 
  Target, 
  Plus,
  Star,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  MoreHorizontal,
  ExternalLink,
  Bell,
  BarChart3,
  X
} from 'lucide-react';

const competitors = [
  { 
    id: 1, 
    name: 'Brew House Coffee', 
    rating: 4.3, 
    totalReviews: 892, 
    recentTrend: 'down',
    sentiment: 72,
    lastNegative: '2 hours ago',
    platforms: ['Google', 'Yelp', 'Facebook']
  },
  { 
    id: 2, 
    name: 'Morning Grind Cafe', 
    rating: 4.6, 
    totalReviews: 1456, 
    recentTrend: 'up',
    sentiment: 85,
    lastNegative: '1 day ago',
    platforms: ['Google', 'Yelp', 'TripAdvisor']
  },
  { 
    id: 3, 
    name: 'Bean There Done That', 
    rating: 4.1, 
    totalReviews: 634, 
    recentTrend: 'down',
    sentiment: 68,
    lastNegative: '5 hours ago',
    platforms: ['Google', 'Facebook']
  },
];

const recentAlerts = [
  { competitor: 'Brew House Coffee', type: 'negative', message: '1-star review mentioning slow service', time: '2 hours ago' },
  { competitor: 'Bean There Done That', type: 'negative', message: '2-star review about cold coffee', time: '5 hours ago' },
  { competitor: 'Morning Grind Cafe', type: 'trend', message: 'Rating dropped 0.2 stars this week', time: '1 day ago' },
];

const topicComparison = [
  { topic: 'Coffee Quality', you: 94, avg: 82 },
  { topic: 'Service Speed', you: 78, avg: 71 },
  { topic: 'Staff Friendliness', you: 91, avg: 79 },
  { topic: 'Atmosphere', you: 88, avg: 83 },
  { topic: 'Value for Money', you: 72, avg: 68 },
];

export default function CompetitorsPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCompetitor, setNewCompetitor] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-1">Competitors</h1>
          <p className="text-[#005446]/60 text-sm">Monitor and analyze your competition in real-time.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-2.5 bg-[#FEFF9F] text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Competitor
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tracking', value: '3', icon: Target, color: '#82E9A8' },
          { label: 'Your Rank', value: '#1', icon: TrendingUp, color: '#FEFF9F' },
          { label: 'Alerts Today', value: '3', icon: Bell, color: '#FBCFE0' },
          { label: 'Avg Competitor Rating', value: '4.3', icon: Star, color: '#A1EEF3' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-5 shadow-[3px_3px_0px_#005446]">
            <div className="flex items-center gap-3 mb-3">
              <div 
                className="w-10 h-10 rounded-xl border-2 border-[#005446] flex items-center justify-center"
                style={{ backgroundColor: stat.color }}
              >
                <stat.icon className="w-5 h-5 text-[#005446]" />
              </div>
            </div>
            <p className="text-[#005446]/60 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-[#005446] font-black text-2xl">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[4px_4px_0px_#005446] overflow-hidden">
            <div className="px-6 py-4 border-b-2 border-[#005446]">
              <h2 className="text-[#005446] font-black text-lg uppercase">Tracked Competitors</h2>
            </div>
            <div className="divide-y divide-[#005446]/10">
              {competitors.map((comp) => (
                <div key={comp.id} className="p-6 hover:bg-[#82E9A8]/5 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#FBCFE0] border-2 border-[#005446] rounded-xl flex items-center justify-center">
                        <span className="text-[#005446] font-black">{comp.name[0]}</span>
                      </div>
                      <div>
                        <h3 className="text-[#005446] font-black text-lg mb-1">{comp.name}</h3>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-[#FEFF9F] text-[#005446]" />
                            <span className="text-[#005446] font-bold">{comp.rating}</span>
                          </div>
                          <span className="text-[#005446]/60 text-sm">{comp.totalReviews} reviews</span>
                          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                            comp.recentTrend === 'up' ? 'bg-[#82E9A8]' : 'bg-[#FBCFE0]'
                          } border border-[#005446]`}>
                            {comp.recentTrend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {comp.recentTrend === 'up' ? 'Trending Up' : 'Trending Down'}
                          </div>
                        </div>
                        <div className="flex gap-2 mt-2">
                          {comp.platforms.map((p, i) => (
                            <span key={i} className="px-2 py-0.5 bg-[#A1EEF3]/50 border border-[#005446] rounded-full text-[10px] font-bold text-[#005446]">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <p className="text-[#005446]/60 text-xs font-bold">Sentiment</p>
                        <p className={`font-black text-lg ${comp.sentiment >= 80 ? 'text-[#82E9A8]' : comp.sentiment >= 60 ? 'text-[#FEFF9F]' : 'text-[#FF6B6B]'}`}>
                          {comp.sentiment}%
                        </p>
                      </div>
                      <button className="text-[#005446]/40 hover:text-[#005446]">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#82E9A8] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-[#005446]" />
              <h3 className="text-[#005446] font-black text-lg uppercase">Topic Comparison</h3>
            </div>
            <div className="space-y-4">
              {topicComparison.map((item, i) => (
                <div key={i} className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#005446] font-bold">{item.topic}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-[#005446] font-black">You: {item.you}%</span>
                      <span className="text-[#005446]/60">Avg: {item.avg}%</span>
                    </div>
                  </div>
                  <div className="relative h-3 bg-[#005446]/10 rounded-full overflow-hidden">
                    <div 
                      className="absolute h-full bg-[#FEFF9F] rounded-full"
                      style={{ width: `${item.avg}%` }}
                    />
                    <div 
                      className="absolute h-full bg-[#005446] rounded-full"
                      style={{ width: `${item.you}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#FBCFE0] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-[#005446]" />
              <h3 className="text-[#005446] font-black text-lg uppercase">Recent Alerts</h3>
            </div>
            <div className="space-y-3">
              {recentAlerts.map((alert, i) => (
                <div key={i} className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-[#005446] font-bold text-sm">{alert.competitor}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border border-[#005446] ${
                      alert.type === 'negative' ? 'bg-[#FF6B6B]/20' : 'bg-[#FEFF9F]'
                    }`}>
                      {alert.type === 'negative' ? 'Negative Review' : 'Trend Alert'}
                    </span>
                  </div>
                  <p className="text-[#005446]/70 text-sm mb-2">{alert.message}</p>
                  <p className="text-[#005446]/40 text-xs">{alert.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <h3 className="text-[#005446] font-black text-lg uppercase mb-4">Your Position</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-[#82E9A8] border-2 border-[#005446] rounded-xl">
                <span className="w-8 h-8 bg-[#FEFF9F] border-2 border-[#005446] rounded-lg flex items-center justify-center font-black">1</span>
                <div>
                  <p className="text-[#005446] font-bold">Joe&apos;s Coffee (You)</p>
                  <p className="text-[#005446]/70 text-sm">4.7 ★ • 1,284 reviews</p>
                </div>
              </div>
              {competitors.slice(0, 2).map((comp, i) => (
                <div key={comp.id} className="flex items-center gap-3 p-3 bg-white border-2 border-[#005446] rounded-xl">
                  <span className="w-8 h-8 bg-[#F8F7F3] border-2 border-[#005446] rounded-lg flex items-center justify-center font-bold">{i + 2}</span>
                  <div>
                    <p className="text-[#005446] font-bold">{comp.name}</p>
                    <p className="text-[#005446]/70 text-sm">{comp.rating} ★ • {comp.totalReviews} reviews</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[8px_8px_0px_#005446] w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b-2 border-[#005446]">
              <h2 className="text-[#005446] font-black text-xl uppercase">Add Competitor</h2>
              <button onClick={() => setShowAddModal(false)} className="text-[#005446]/60 hover:text-[#005446]">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                  Business Name
                </label>
                <input
                  type="text"
                  value={newCompetitor}
                  onChange={(e) => setNewCompetitor(e.target.value)}
                  className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium"
                  placeholder="e.g., Starbucks Downtown"
                />
              </div>
              <div>
                <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                  Google Business URL (Optional)
                </label>
                <input
                  type="url"
                  className="w-full px-4 py-3 bg-white border-2 border-[#005446] rounded-xl text-[#005446] font-medium"
                  placeholder="https://g.page/..."
                />
              </div>
              <div className="flex items-center gap-3 pt-4">
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 bg-[#FEFF9F] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl shadow-[3px_3px_0px_#005446]"
                >
                  Add & Track
                </button>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-3 bg-[#F8F7F3] text-[#005446] font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}