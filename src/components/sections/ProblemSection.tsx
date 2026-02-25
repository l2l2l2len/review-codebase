"use client";

import React from 'react';
import { 
  Frown, 
  Clock, 
  AlertTriangle, 
  TrendingDown,
  ArrowRight,
  CheckCircle,
  Sparkles
} from 'lucide-react';

const problems = [
  {
    icon: Frown,
    title: "Negative Reviews Go Viral",
    description: "One bad review can cost you 30 potential customers. Without proper management, your reputation suffers silently.",
    stat: "94%",
    statLabel: "of customers avoid businesses with bad reviews"
  },
  {
    icon: Clock,
    title: "Hours Wasted on Manual Responses",
    description: "Crafting thoughtful responses takes time you don't have. Most businesses take 24+ hours to respond, if at all.",
    stat: "24h",
    statLabel: "average response time without automation"
  },
  {
    icon: AlertTriangle,
    title: "Competitors Are Winning",
    description: "While you're busy running your business, competitors with better review strategies are stealing your customers.",
    stat: "72%",
    statLabel: "of customers check reviews before visiting"
  },
  {
    icon: TrendingDown,
    title: "Revenue Leaking Daily",
    description: "Every day without a review strategy costs you money. Low ratings mean lower search rankings and fewer customers.",
    stat: "$8,000",
    statLabel: "average monthly revenue lost to bad reviews"
  }
];

export default function ProblemSection() {
  return (
    <section className="py-24 px-6 bg-[#005446] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF6B6B] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FBCFE0] rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[#FF6B6B]/20 border-2 border-[#FF6B6B] rounded-full text-[#FF6B6B] font-bold text-sm uppercase tracking-wider mb-6">
            The Problem
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#F8F7F3] uppercase tracking-tight mb-4">
            Your Reputation Is Under Attack
          </h2>
          <p className="text-[#F8F7F3]/70 text-lg max-w-2xl mx-auto">
            In today&apos;s digital world, a single negative review can undo years of hard work. 
            Here&apos;s what&apos;s happening to businesses without review management:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[6px_6px_0px_#FF6B6B] hover:shadow-[8px_8px_0px_#FF6B6B] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-[#FF6B6B]/20 border-2 border-[#005446] rounded-xl flex items-center justify-center flex-shrink-0">
                  <problem.icon className="w-7 h-7 text-[#FF6B6B]" />
                </div>
                <div>
                  <h3 className="text-[#005446] font-black text-xl mb-2">{problem.title}</h3>
                  <p className="text-[#005446]/70 text-sm mb-4">{problem.description}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-[#FF6B6B] font-black text-2xl">{problem.stat}</span>
                    <span className="text-[#005446]/50 text-xs">{problem.statLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-[#82E9A8]/20 border-2 border-[#82E9A8] rounded-full px-6 py-3">
            <Sparkles className="w-5 h-5 text-[#82E9A8]" />
            <span className="text-[#F8F7F3] font-bold">But there&apos;s a solution...</span>
            <ArrowRight className="w-5 h-5 text-[#82E9A8]" />
          </div>
        </div>
      </div>
    </section>
  );
}