"use client";

import React from 'react';
import { 
  Sparkles, 
  MessageSquare, 
  Zap, 
  Target,
  ArrowRight,
  Check,
  Star
} from 'lucide-react';

const steps = [
  {
    number: "01",
    title: "Connect Your Platforms",
    description: "Link your Google, Yelp, Facebook, and TripAdvisor accounts in under 2 minutes. We pull in all your reviews automatically.",
    color: "#82E9A8",
    features: ["One-click integration", "Real-time sync", "All platforms unified"]
  },
  {
    number: "02",
    title: "AI Analyzes Every Review",
    description: "Our AI instantly reads each review, understands the sentiment, and identifies key topics mentioned by customers.",
    color: "#FEFF9F",
    features: ["Sentiment analysis", "Topic extraction", "Urgency detection"]
  },
  {
    number: "03",
    title: "Get Perfect Responses Instantly",
    description: "Click a button and get a personalized, on-brand response. Edit if you want, or publish directly to the platform.",
    color: "#A1EEF3",
    features: ["Multiple tone options", "Brand voice learning", "One-click publish"]
  },
  {
    number: "04",
    title: "Collect More 5-Star Reviews",
    description: "Automatically request reviews from happy customers via SMS, email, or QR codes. Watch your rating climb.",
    color: "#FBCFE0",
    features: ["Smart timing", "Multi-channel outreach", "A/B testing built-in"]
  }
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 px-6 bg-[#F8F7F3] relative overflow-hidden" id="features">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#82E9A8]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FEFF9F]/30 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[#82E9A8] border-2 border-[#005446] rounded-full text-[#005446] font-bold text-sm uppercase tracking-wider mb-6 shadow-[2px_2px_0px_#005446]">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#005446] uppercase tracking-tight mb-4">
            From Chaos to Control<br/>in 4 Simple Steps
          </h2>
          <p className="text-[#005446]/70 text-lg max-w-2xl mx-auto">
            No technical skills required. No complicated setup. Just results.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1">
                <div 
                  className="bg-white border-2 border-[#005446] rounded-2xl p-8 shadow-[6px_6px_0px_#005446] hover:shadow-[8px_8px_0px_#005446] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div 
                      className="w-16 h-16 rounded-2xl border-2 border-[#005446] flex items-center justify-center font-black text-2xl text-[#005446]"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.number}
                    </div>
                    <h3 className="text-[#005446] font-black text-2xl">{step.title}</h3>
                  </div>
                  <p className="text-[#005446]/70 text-lg mb-6">{step.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {step.features.map((feature, i) => (
                      <span 
                        key={i}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#005446]/5 border border-[#005446]/20 rounded-full text-[#005446] text-sm font-medium"
                      >
                        <Check className="w-3 h-3 text-[#82E9A8]" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="hidden md:flex items-center justify-center w-24">
                {index < steps.length - 1 && (
                  <div className="w-1 h-24 bg-gradient-to-b from-[#82E9A8] to-[#FEFF9F] rounded-full" />
                )}
              </div>
              
              <div className="flex-1 hidden md:block">
                <div 
                  className="aspect-video rounded-2xl border-2 border-[#005446] overflow-hidden shadow-[4px_4px_0px_#005446]"
                  style={{ backgroundColor: step.color + '30' }}
                >
                  <div className="w-full h-full flex items-center justify-center p-8">
                    {index === 0 && (
                      <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
                        {['Google', 'Yelp', 'Facebook', 'TripAdvisor'].map((platform) => (
                          <div key={platform} className="bg-white border-2 border-[#005446] rounded-xl p-3 flex items-center gap-2 shadow-[2px_2px_0px_#005446]">
                            <div className="w-8 h-8 bg-[#82E9A8] border border-[#005446] rounded-lg flex items-center justify-center">
                              <Check className="w-4 h-4 text-[#005446]" />
                            </div>
                            <span className="text-[#005446] text-xs font-bold">{platform}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {index === 1 && (
                      <div className="space-y-3 w-full max-w-xs">
                        <div className="bg-white border-2 border-[#005446] rounded-xl p-4 shadow-[2px_2px_0px_#005446]">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex">
                              {[1,2,3,4,5].map((s) => (
                                <Star key={s} className="w-4 h-4 fill-[#FEFF9F] text-[#005446]" />
                              ))}
                            </div>
                            <span className="text-[#82E9A8] text-xs font-bold">Positive</span>
                          </div>
                          <p className="text-[#005446] text-xs">&ldquo;Amazing coffee!&rdquo;</p>
                        </div>
                        <div className="flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-[#005446] animate-pulse" />
                        </div>
                        <div className="flex gap-2 justify-center">
                          <span className="px-2 py-1 bg-[#82E9A8] border border-[#005446] rounded text-[10px] font-bold">coffee</span>
                          <span className="px-2 py-1 bg-[#A1EEF3] border border-[#005446] rounded text-[10px] font-bold">service</span>
                          <span className="px-2 py-1 bg-[#FBCFE0] border border-[#005446] rounded text-[10px] font-bold">atmosphere</span>
                        </div>
                      </div>
                    )}
                    {index === 2 && (
                      <div className="space-y-3 w-full max-w-xs">
                        <div className="bg-white border-2 border-[#005446] rounded-xl p-4 shadow-[2px_2px_0px_#005446]">
                          <p className="text-[#005446] text-sm mb-3">&ldquo;Thank you so much for your wonderful feedback! We&apos;re thrilled you loved the coffee...&rdquo;</p>
                          <div className="flex gap-2">
                            <span className="px-2 py-1 bg-[#82E9A8] border border-[#005446] rounded text-[10px] font-bold">Professional</span>
                            <span className="px-2 py-1 bg-[#F8F7F3] border border-[#005446] rounded text-[10px] font-bold">Friendly</span>
                          </div>
                        </div>
                        <button className="w-full py-2 bg-[#FEFF9F] border-2 border-[#005446] rounded-xl text-[#005446] font-bold text-sm shadow-[2px_2px_0px_#005446]">
                          Publish Response →
                        </button>
                      </div>
                    )}
                    {index === 3 && (
                      <div className="space-y-3 w-full max-w-xs">
                        <div className="flex gap-2 justify-center">
                          <div className="w-12 h-12 bg-[#82E9A8] border-2 border-[#005446] rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#005446]">
                            <MessageSquare className="w-5 h-5 text-[#005446]" />
                          </div>
                          <div className="w-12 h-12 bg-[#FBCFE0] border-2 border-[#005446] rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#005446]">
                            <Zap className="w-5 h-5 text-[#005446]" />
                          </div>
                          <div className="w-12 h-12 bg-[#A1EEF3] border-2 border-[#005446] rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#005446]">
                            <Target className="w-5 h-5 text-[#005446]" />
                          </div>
                        </div>
                        <div className="bg-white border-2 border-[#005446] rounded-xl p-3 text-center shadow-[2px_2px_0px_#005446]">
                          <p className="text-[#005446] font-black text-2xl">4.8 → 4.9</p>
                          <p className="text-[#82E9A8] text-xs font-bold">Rating improved!</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}