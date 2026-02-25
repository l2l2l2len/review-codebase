"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Star, 
  MessageSquare, 
  TrendingUp, 
  Zap, 
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Sparkles,
  Clock,
  Send
} from 'lucide-react';

const stats = [
  { label: 'Total Reviews', value: '1,284', change: '+12%', trend: 'up', icon: MessageSquare, color: '#82E9A8' },
  { label: 'Avg Rating', value: '4.7', change: '+0.2', trend: 'up', icon: Star, color: '#FEFF9F' },
  { label: 'Response Rate', value: '94%', change: '+8%', trend: 'up', icon: Zap, color: '#A1EEF3' },
  { label: 'This Month', value: '47', change: '-3', trend: 'down', icon: TrendingUp, color: '#FBCFE0' },
];

const recentReviews = [
  { id: 1, name: 'Sarah M.', rating: 5, text: 'Amazing coffee and even better service! The barista remembered my usual order. Will definitely be back!', platform: 'Google', time: '2 hours ago', responded: false },
  { id: 2, name: 'Mike R.', rating: 4, text: 'Great atmosphere for working. WiFi is fast and the pastries are delicious. Only wish they had more seating.', platform: 'Yelp', time: '5 hours ago', responded: true },
  { id: 3, name: 'Emily L.', rating: 5, text: 'Best latte in town! The staff is so friendly and the space is beautiful. My new favorite spot.', platform: 'Facebook', time: '1 day ago', responded: false },
  { id: 4, name: 'David K.', rating: 3, text: 'Coffee was good but service was slow during rush hour. Had to wait 15 minutes for my order.', platform: 'Google', time: '2 days ago', responded: true },
];

const pendingActions = [
  { type: 'response', count: 3, label: 'Reviews need responses' },
  { type: 'campaign', count: 1, label: 'Campaign ready to send' },
  { type: 'alert', count: 2, label: 'Competitor alerts' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-1">Dashboard</h1>
          <p className="text-[#005446]/60 text-sm">Welcome back! Here&apos;s what&apos;s happening with your reviews.</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/dashboard/campaigns"
            className="px-5 py-2.5 bg-[#FEFF9F] text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            New Campaign
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-5 shadow-[3px_3px_0px_#005446]"
          >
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
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <p className="text-[#005446]/60 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="text-[#005446] font-black text-2xl">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[4px_4px_0px_#005446] overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b-2 border-[#005446]">
            <h2 className="text-[#005446] font-black text-lg uppercase">Recent Reviews</h2>
            <Link href="/dashboard/reviews" className="text-[#005446] text-sm font-bold hover:underline">
              View All →
            </Link>
          </div>
          <div className="divide-y divide-[#005446]/10">
            {recentReviews.map((review) => (
              <div key={review.id} className="px-6 py-4 hover:bg-[#82E9A8]/10 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#FBCFE0] border-2 border-[#005446] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-[#005446] font-bold text-sm">{review.name[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-bold text-[#005446] text-sm">{review.name}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-[#FEFF9F] text-[#005446]' : 'text-[#005446]/20'}`} 
                          />
                        ))}
                      </div>
                      <span className="px-2 py-0.5 bg-[#A1EEF3] border border-[#005446] rounded-full text-[10px] font-bold text-[#005446]">
                        {review.platform}
                      </span>
                      <span className="text-[#005446]/40 text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {review.time}
                      </span>
                    </div>
                    <p className="text-[#005446]/70 text-sm line-clamp-2">{review.text}</p>
                    <div className="mt-2 flex items-center gap-2">
                      {review.responded ? (
                        <span className="text-[#82E9A8] text-xs font-bold flex items-center gap-1">
                          <Zap className="w-3 h-3" /> Responded
                        </span>
                      ) : (
                        <button className="px-3 py-1 bg-[#82E9A8] border border-[#005446] rounded-full text-[#005446] text-xs font-bold hover:bg-[#82E9A8]/80 transition-colors flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          Generate Response
                        </button>
                      )}
                    </div>
                  </div>
                  <button className="text-[#005446]/40 hover:text-[#005446]">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#82E9A8] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <h3 className="text-[#005446] font-black text-lg uppercase mb-4">Action Items</h3>
            <div className="space-y-3">
              {pendingActions.map((action, i) => (
                <div key={i} className="flex items-center justify-between bg-[#F8F7F3] border-2 border-[#005446] rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#FEFF9F] border-2 border-[#005446] rounded-lg flex items-center justify-center">
                      <span className="text-[#005446] font-black text-sm">{action.count}</span>
                    </div>
                    <span className="text-[#005446] text-sm font-medium">{action.label}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#005446]" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <h3 className="text-[#005446] font-black text-lg uppercase mb-4">Rating Distribution</h3>
            <div className="space-y-3">
              {[
                { stars: 5, count: 847, percent: 66 },
                { stars: 4, count: 284, percent: 22 },
                { stars: 3, count: 98, percent: 8 },
                { stars: 2, count: 35, percent: 3 },
                { stars: 1, count: 20, percent: 1 },
              ].map((item) => (
                <div key={item.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-16">
                    <span className="text-[#005446] font-bold text-sm">{item.stars}</span>
                    <Star className="w-4 h-4 fill-[#FEFF9F] text-[#005446]" />
                  </div>
                  <div className="flex-1 h-3 bg-[#005446]/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#FEFF9F] rounded-full"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                  <span className="text-[#005446]/60 text-xs font-bold w-12 text-right">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FBCFE0] border-2 border-[#005446] rounded-2xl p-6 shadow-[4px_4px_0px_#005446]">
            <h3 className="text-[#005446] font-black text-lg uppercase mb-2">Platform Mix</h3>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { name: 'Google', count: 724, color: '#82E9A8' },
                { name: 'Yelp', count: 312, color: '#FF6B6B' },
                { name: 'Facebook', count: 186, color: '#A1EEF3' },
                { name: 'TripAdvisor', count: 62, color: '#FEFF9F' },
              ].map((platform) => (
                <div 
                  key={platform.name}
                  className="bg-[#F8F7F3] border-2 border-[#005446] rounded-xl p-3 text-center"
                >
                  <div 
                    className="w-8 h-8 rounded-lg border-2 border-[#005446] mx-auto mb-2"
                    style={{ backgroundColor: platform.color }}
                  />
                  <p className="text-[#005446] font-bold text-xs">{platform.name}</p>
                  <p className="text-[#005446] font-black text-lg">{platform.count}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}