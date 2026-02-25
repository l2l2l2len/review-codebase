"use client";

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "How does the 14-day free trial work?",
    answer: "You get full access to all Professional plan features for 14 days. No credit card required. If you love it, pick a plan that fits. If not, no hard feelings!"
  },
  {
    question: "Can I connect multiple review platforms?",
    answer: "Yes! Depending on your plan, you can connect Google, Yelp, Facebook, TripAdvisor, and 20+ other platforms. All your reviews appear in one unified inbox."
  },
  {
    question: "How does the AI response generation work?",
    answer: "Our AI analyzes each review's sentiment, tone, and content, then generates personalized responses in your brand voice. You can choose from Professional, Friendly, Enthusiastic, or Apologetic tones. Every response is editable before publishing."
  },
  {
    question: "Will customers know the responses are AI-generated?",
    answer: "No! Our AI creates human-like, unique responses for each review. They're personalized based on what the customer wrote, so they feel authentic and genuine."
  },
  {
    question: "Can I manage multiple business locations?",
    answer: "Absolutely! Our Professional plan supports up to 3 locations, and Enterprise offers unlimited locations. You can view aggregate stats or drill down to individual locations."
  },
  {
    question: "What happens if I exceed my plan limits?",
    answer: "We'll notify you before you hit any limits. You can upgrade anytime, or we'll work with you to find a solution. We never cut off access mid-month."
  },
  {
    question: "Is my data secure?",
    answer: "Yes! We use bank-level encryption (256-bit SSL), never share your data with third parties, and are fully GDPR compliant. Your reviews and customer data are yours alone."
  },
  {
    question: "Can I cancel anytime?",
    answer: "Yes, no contracts or hidden fees. Cancel anytime from your dashboard. If you cancel, you'll retain access until the end of your billing period."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 bg-[#005446] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#82E9A8] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FEFF9F] rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[#A1EEF3] border-2 border-[#F8F7F3] rounded-full text-[#005446] font-bold text-sm uppercase tracking-wider mb-6 shadow-[2px_2px_0px_rgba(0,0,0,0.2)]">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#F8F7F3] uppercase tracking-tight mb-4">
            Got Questions?
          </h2>
          <p className="text-[#F8F7F3]/70 text-lg">
            We&apos;ve got answers. If you don&apos;t see your question here, just reach out!
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl overflow-hidden shadow-[4px_4px_0px_rgba(0,0,0,0.3)]"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-[#82E9A8]/10 transition-colors"
                aria-expanded={openIndex === index}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#82E9A8] border-2 border-[#005446] rounded-xl flex items-center justify-center flex-shrink-0">
                    <HelpCircle className="w-5 h-5 text-[#005446]" />
                  </div>
                  <span className="text-[#005446] font-black text-lg">{faq.question}</span>
                </div>
                <ChevronDown 
                  className={`w-6 h-6 text-[#005446] transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6 pl-20">
                  <p className="text-[#005446]/70 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#F8F7F3]/70 mb-4">Still have questions?</p>
          <a 
            href="mailto:support@reviewforge.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#FEFF9F] border-2 border-[#F8F7F3] rounded-full text-[#005446] font-black uppercase tracking-wider shadow-[3px_3px_0px_rgba(255,255,255,0.2)] hover:shadow-[4px_4px_0px_rgba(255,255,255,0.2)] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
}
