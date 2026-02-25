import React from 'react';
import Link from 'next/link';
import { Star, Zap, MessageSquare, TrendingUp, Shield, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#82E9A8] pt-32 pb-20 overflow-hidden">
      <div className="absolute top-40 left-10 w-20 h-20 bg-[#FEFF9F] border-2 border-[#005446] rounded-full opacity-60 animate-float" />
      <div className="absolute top-60 right-20 w-16 h-16 bg-[#FBCFE0] border-2 border-[#005446] rounded-2xl opacity-60 animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-[#A1EEF3] border-2 border-[#005446] rounded-xl opacity-60 animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#FEFF9F] border-2 border-[#005446] rounded-full px-4 py-2 shadow-[2px_2px_0px_#005446] mb-8">
            <Sparkles className="w-4 h-4 text-[#005446]" />
            <span className="text-[#005446] font-bold text-sm uppercase tracking-wider">AI-Powered Review Management</span>
          </div>
          
          <h1 className="text-[#005446] font-black text-[clamp(40px,8vw,100px)] leading-[0.9] tracking-tighter uppercase mb-6">
            Turn Customer
            <br />
            <span className="relative inline-block">
              Feedback
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 8C50 2 150 2 198 8" stroke="#FEFF9F" strokeWidth="6" strokeLinecap="round"/>
              </svg>
            </span>
            <br />
            Into Revenue
          </h1>
          
          <p className="text-[#005446] text-xl md:text-2xl font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
            Collect, generate, and manage reviews across 20+ platforms with AI. 
            <span className="font-bold"> 10x your reviews in 30 days.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-10 py-4 bg-[#FEFF9F] text-[#005446] font-black text-lg uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[4px_4px_0px_#005446] hover:shadow-[6px_6px_0px_#005446] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
            >
              Start Free Trial
            </Link>
            <Link
              href="#demo"
              className="w-full sm:w-auto px-10 py-4 bg-[#F8F7F3] text-[#005446] font-black text-lg uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[4px_4px_0px_#005446] hover:bg-[#005446] hover:text-[#F8F7F3] transition-all"
            >
              Watch Demo
            </Link>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-[#005446]">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#FEFF9F] text-[#005446]" />
                ))}
              </div>
              <span className="font-bold">4.9/5 rating</span>
            </div>
            <div className="w-px h-6 bg-[#005446]/30 hidden sm:block" />
            <span className="font-bold">2,500+ businesses</span>
            <div className="w-px h-6 bg-[#005446]/30 hidden sm:block" />
            <span className="font-bold">1M+ reviews managed</span>
          </div>
        </div>
        
        <div className="relative mt-16">
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[32px] shadow-[8px_8px_0px_#005446] p-4 md:p-8 max-w-5xl mx-auto">
            <div className="bg-[#005446] rounded-[24px] p-6 md:p-8">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-[#FF6B6B]" />
                <div className="w-3 h-3 rounded-full bg-[#FEFF9F]" />
                <div className="w-3 h-3 rounded-full bg-[#82E9A8]" />
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Total Reviews', value: '12,847', change: '+23%', icon: MessageSquare, color: '#82E9A8' },
                  { label: 'Avg Rating', value: '4.8', change: '+0.3', icon: Star, color: '#FEFF9F' },
                  { label: 'Response Rate', value: '98%', change: '+5%', icon: Zap, color: '#A1EEF3' },
                  { label: 'Revenue Impact', value: '$847K', change: '+34%', icon: TrendingUp, color: '#FBCFE0' },
                ].map((stat, i) => (
                  <div key={i} className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 border-[#005446]`} style={{ backgroundColor: stat.color }}>
                        <stat.icon className="w-5 h-5 text-[#005446]" />
                      </div>
                      <span className="text-[#82E9A8] font-bold text-sm bg-[#005446] px-2 py-0.5 rounded-full">{stat.change}</span>
                    </div>
                    <p className="text-[#005446]/60 text-xs font-bold uppercase mb-1">{stat.label}</p>
                    <p className="text-[#005446] font-black text-2xl">{stat.value}</p>
                  </div>
                ))}
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-4">
                  <p className="text-[#005446]/60 text-xs font-bold uppercase mb-3">Recent Reviews</p>
                  {[
                    { name: 'Sarah M.', rating: 5, text: 'Amazing service! The AI suggestions were spot on...', platform: 'Google' },
                    { name: 'Mike R.', rating: 5, text: 'Best coffee in town. Will definitely come back!', platform: 'Yelp' },
                  ].map((review, i) => (
                    <div key={i} className="flex items-start gap-3 py-3 border-b border-[#005446]/10 last:border-0">
                      <div className="w-10 h-10 bg-[#FBCFE0] border-2 border-[#005446] rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-[#005446] font-bold text-sm">{review.name[0]}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-[#005446] text-sm">{review.name}</span>
                          <div className="flex">
                            {[...Array(review.rating)].map((_, j) => (
                              <Star key={j} className="w-3 h-3 fill-[#FEFF9F] text-[#005446]" />
                            ))}
                          </div>
                          <span className="text-[#005446]/50 text-xs font-bold">{review.platform}</span>
                        </div>
                        <p className="text-[#005446]/70 text-sm truncate">{review.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-4">
                  <p className="text-[#005446]/60 text-xs font-bold uppercase mb-3">AI Response Suggestion</p>
                  <div className="bg-[#82E9A8]/20 border-2 border-dashed border-[#005446] rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-[#005446]" />
                      <span className="text-[#005446] font-bold text-sm">Generated Response</span>
                    </div>
                    <p className="text-[#005446] text-sm leading-relaxed">
                      &ldquo;Thank you so much for your wonderful review, Sarah! We&apos;re thrilled to hear that our AI suggestions helped enhance your experience. Your feedback means the world to us!&rdquo;
                    </p>
                    <button className="mt-3 px-4 py-2 bg-[#82E9A8] text-[#005446] font-bold text-xs uppercase border-2 border-[#005446] rounded-full">
                      Publish Response
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;