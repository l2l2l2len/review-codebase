"use client";

import React from 'react';
import { 
  Star, 
  TrendingUp,
  TrendingDown,
  MessageSquare,
  Users,
  BarChart3,
  Calendar,
  Download
} from 'lucide-react';

export default function AnalyticsPage() {
  const weeklyData = [
    { day: 'Mon', reviews: 12, rating: 4.8 },
    { day: 'Tue', reviews: 8, rating: 4.6 },
    { day: 'Wed', reviews: 15, rating: 4.9 },
    { day: 'Thu', reviews: 10, rating: 4.7 },
    { day: 'Fri', reviews: 18, rating: 4.8 },
    { day: 'Sat', reviews: 22, rating: 4.5 },
    { day: 'Sun', reviews: 14, rating: 4.7 },
  ];

  const topics = [
    { name: 'Service Quality', count: 342, sentiment: 92, trend: 'up' },
    { name: 'Coffee Quality', count: 289, sentiment: 95, trend: 'up' },
    { name: 'Atmosphere', count: 234, sentiment: 88, trend: 'up' },
    { name: 'Wait Time', count: 156, sentiment: 62, trend: 'down' },
    { name: 'Pricing', count: 98, sentiment: 71, trend: 'neutral' },
    { name: 'Staff', count: 187, sentiment: 94, trend: 'up' },
  ];

  const maxReviews = Math.max(...weeklyData.map(d => d.reviews));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-1">Analytics</h1>
          <p className="text-[#005446]/60 text-sm">Deep insights into your review performance.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl text-[#005446] font-bold text-sm flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </button>
          <button className="px-4 py-2 bg-[#FEFF9F] border-2 border-[#005446] rounded-xl text-[#005446] font-bold text-sm flex items-center gap-2 shadow-[2px_2px_0px_#005446]">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Reviews', value: '1,284', change: '+12%', trend: 'up', icon: MessageSquare, color: '#82E9A8' },
          { label: 'Avg Rating', value: '4.7', change: '+0.2', trend: 'up', icon: Star, color: '#FEFF9F' },
          { label: 'Response Rate', value: '94%', change: '+8%', trend: 'up', icon: Users, color: '#A1EEF3' },
          { label: 'Sentiment Score', value: '87%', change: '+5%', trend: 'up', icon: BarChart3, color: '#FBCFE0' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-5 shadow-[3px_3px_0px_#005446]">
            <div className="flex items-start justify-between mb-3">
              <div 
                className="w-11 h-11 rounded-xl border-2 border-[#005446] flex items-center justify-center"
                style={{ backgroundColor: stat.color }}
              >
                <stat.icon className="w-5 h-5 text-[#005446]" />
              </div>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                stat.trend === 'up' ? 'bg-[#82E9A8]/20 text-[#005446]' : 'bg-[#FBCFE0]/40 text-[#005446]'
              }`}>
                {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <p className="text-[#005446]/60 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-[#005446] font-black text-2xl">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
          <h3 className="text-[#005446] font-black text-lg uppercase mb-6">Reviews This Week</h3>
          <div className="flex items-end justify-between gap-2 h-48">
            {weeklyData.map((day, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col items-center justify-end h-36">
                  <div 
                    className="w-full bg-[#82E9A8] border-2 border-[#005446] rounded-t-lg transition-all hover:bg-[#FEFF9F]"
                    style={{ height: `${(day.reviews / maxReviews) * 100}%`, minHeight: '20px' }}
                  >
                    <div className="text-center pt-1">
                      <span className="text-[#005446] font-black text-sm">{day.reviews}</span>
                    </div>
                  </div>
                </div>
                <span className="text-[#005446] font-bold text-xs">{day.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
          <h3 className="text-[#005446] font-black text-lg uppercase mb-6">Rating Trend</h3>
          <div className="relative h-48">
            <div className="absolute inset-0 flex flex-col justify-between">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-2 h-0">
                  <span className="text-[#005446]/40 text-xs font-bold w-4">{rating}</span>
                  <div className="flex-1 border-t border-dashed border-[#005446]/10" />
                </div>
              ))}
            </div>
            <svg className="w-full h-full" viewBox="0 0 700 180" preserveAspectRatio="none">
              <path
                d="M 0,36 L 100,54 L 200,27 L 300,45 L 400,36 L 500,63 L 600,45"
                fill="none"
                stroke="#82E9A8"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {weeklyData.map((day, i) => (
                <circle
                  key={i}
                  cx={i * 100}
                  cy={180 - ((day.rating - 1) / 4) * 180}
                  r="8"
                  fill="#FEFF9F"
                  stroke="#005446"
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>
          <div className="flex justify-between mt-4">
            {weeklyData.map((day, i) => (
              <span key={i} className="text-[#005446] font-bold text-xs">{day.day}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#82E9A8] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
        <h3 className="text-[#005446] font-black text-lg uppercase mb-6">Topic Analysis</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((topic, i) => (
            <div key={i} className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[#005446] font-black">{topic.name}</span>
                <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                  topic.trend === 'up' ? 'bg-[#82E9A8]' : topic.trend === 'down' ? 'bg-[#FBCFE0]' : 'bg-[#FEFF9F]'
                } border border-[#005446]`}>
                  {topic.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : topic.trend === 'down' ? <TrendingDown className="w-3 h-3" /> : '—'}
                </div>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#005446]/60 text-sm">{topic.count} mentions</span>
                <span className="text-[#005446] font-bold text-sm">{topic.sentiment}% positive</span>
              </div>
              <div className="w-full h-2 bg-[#005446]/10 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${topic.sentiment >= 80 ? 'bg-[#82E9A8]' : topic.sentiment >= 60 ? 'bg-[#FEFF9F]' : 'bg-[#FBCFE0]'}`}
                  style={{ width: `${topic.sentiment}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
          <h3 className="text-[#005446] font-black text-lg uppercase mb-6">Platform Performance</h3>
          <div className="space-y-4">
            {[
              { name: 'Google', reviews: 724, rating: 4.8, color: '#82E9A8' },
              { name: 'Yelp', reviews: 312, rating: 4.5, color: '#FF6B6B' },
              { name: 'Facebook', reviews: 186, rating: 4.7, color: '#A1EEF3' },
              { name: 'TripAdvisor', reviews: 62, rating: 4.6, color: '#FEFF9F' },
            ].map((platform, i) => (
              <div key={i} className="flex items-center gap-4">
                <div 
                  className="w-10 h-10 rounded-lg border-2 border-[#005446] flex items-center justify-center"
                  style={{ backgroundColor: platform.color }}
                >
                  <span className="text-[#005446] font-black text-sm">{platform.name[0]}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[#005446] font-bold">{platform.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#005446]/60 text-sm">{platform.reviews} reviews</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[#FEFF9F] text-[#005446]" />
                        <span className="text-[#005446] font-bold">{platform.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-[#005446]/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full"
                      style={{ width: `${(platform.reviews / 724) * 100}%`, backgroundColor: platform.color }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#FBCFE0] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
          <h3 className="text-[#005446] font-black text-lg uppercase mb-6">Response Performance</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
              <p className="text-[#005446] font-black text-3xl mb-1">2.4h</p>
              <p className="text-[#005446]/60 text-sm font-bold">Avg Response Time</p>
            </div>
            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
              <p className="text-[#005446] font-black text-3xl mb-1">94%</p>
              <p className="text-[#005446]/60 text-sm font-bold">Response Rate</p>
            </div>
            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
              <p className="text-[#005446] font-black text-3xl mb-1">847</p>
              <p className="text-[#005446]/60 text-sm font-bold">Total Responses</p>
            </div>
            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-4 text-center">
              <p className="text-[#005446] font-black text-3xl mb-1">91%</p>
              <p className="text-[#005446]/60 text-sm font-bold">AI-Generated</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}