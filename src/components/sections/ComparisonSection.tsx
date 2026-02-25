"use client";

import React from 'react';
import Link from 'next/link';
import { 
  X, 
  Check,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const competitors = [
  { name: "Podium", weaknesses: ["$399/mo minimum", "Long contracts", "Complex setup"] },
  { name: "Birdeye", weaknesses: ["$299/mo starting", "Per-location fees", "No AI responses"] },
  { name: "Reputation.com", weaknesses: ["Enterprise only", "6-month minimum", "Hidden fees"] },
];

const ourAdvantages = [
  { feature: "AI-Powered Responses", us: true, others: "Manual only" },
  { feature: "Real-Time Competitor Tracking", us: true, others: "Basic or none" },
  { feature: "Multi-Platform QR Codes", us: true, others: "Single platform" },
  { feature: "Sentiment Analysis", us: true, others: "Limited" },
  { feature: "No Long-Term Contracts", us: true, others: "6-12 month lock-in" },
  { feature: "Starting Price", us: "$49/mo", others: "$200-400/mo" },
  { feature: "Free Trial", us: "14 days", others: "Demo only" },
  { feature: "Setup Time", us: "5 minutes", others: "Days to weeks" },
];

export default function ComparisonSection() {
  return (
    <section className="py-24 px-6 bg-[#F8F7F3] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#005446]/5 to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[#A1EEF3] border-2 border-[#005446] rounded-full text-[#005446] font-bold text-sm uppercase tracking-wider mb-6 shadow-[2px_2px_0px_#005446]">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#005446] uppercase tracking-tight mb-4">
            ReviewForge vs<br/>The Competition
          </h2>
          <p className="text-[#005446]/70 text-lg max-w-2xl mx-auto">
            We built ReviewForge because existing solutions were overpriced, overcomplicated, and underwhelming.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-[#FF6B6B]/10 border-2 border-[#FF6B6B] rounded-2xl p-8">
            <h3 className="text-[#005446] font-black text-xl uppercase mb-6 flex items-center gap-2">
              <X className="w-6 h-6 text-[#FF6B6B]" />
              What&apos;s Wrong With Others
            </h3>
            <div className="space-y-6">
              {competitors.map((comp, index) => (
                <div key={index} className="bg-white border-2 border-[#005446] rounded-xl p-4">
                  <p className="text-[#005446] font-bold mb-2">{comp.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {comp.weaknesses.map((w, i) => (
                      <span key={i} className="inline-flex items-center gap-1 px-2 py-1 bg-[#FF6B6B]/10 border border-[#FF6B6B] rounded-full text-[#FF6B6B] text-xs font-medium">
                        <X className="w-3 h-3" />
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#82E9A8]/20 border-2 border-[#82E9A8] rounded-2xl p-8">
            <h3 className="text-[#005446] font-black text-xl uppercase mb-6 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#82E9A8]" />
              Why ReviewForge Wins
            </h3>
            <div className="space-y-3">
              {[
                "AI that actually understands context and tone",
                "One flat price, no per-location fees",
                "Cancel anytime, no contracts",
                "Setup takes 5 minutes, not 5 days",
                "Real competitor intelligence, not just rankings",
                "Human support when you need it",
                "Built for small businesses, not enterprise"
              ].map((benefit, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-white border-2 border-[#005446] rounded-xl">
                  <div className="w-6 h-6 bg-[#82E9A8] border border-[#005446] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-[#005446]" />
                  </div>
                  <span className="text-[#005446] font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border-2 border-[#005446] rounded-2xl shadow-[6px_6px_0px_#005446] overflow-hidden">
          <div className="bg-[#005446] px-6 py-4">
            <h3 className="text-[#F8F7F3] font-black text-lg uppercase">Feature Comparison</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F8F7F3]">
                <tr>
                  <th className="text-left px-6 py-4 text-[#005446] font-bold">Feature</th>
                  <th className="text-center px-6 py-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#82E9A8] border-2 border-[#005446] rounded-full text-[#005446] font-black">
                      ReviewForge
                    </span>
                  </th>
                  <th className="text-center px-6 py-4 text-[#005446]/60 font-bold">Others</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#005446]/10">
                {ourAdvantages.map((row, i) => (
                  <tr key={i} className="hover:bg-[#82E9A8]/5">
                    <td className="px-6 py-4 text-[#005446] font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-center">
                      {typeof row.us === 'boolean' ? (
                        <Check className="w-6 h-6 text-[#82E9A8] mx-auto" />
                      ) : (
                        <span className="font-black text-[#005446]">{row.us}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-[#005446]/50">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#FEFF9F] border-2 border-[#005446] rounded-full text-[#005446] font-black uppercase tracking-wider shadow-[4px_4px_0px_#005446] hover:shadow-[6px_6px_0px_#005446] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
          >
            Start Your Free Trial
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="mt-4 text-[#005446]/60 text-sm">No credit card required. Cancel anytime.</p>
        </div>
      </div>
    </section>
  );
}