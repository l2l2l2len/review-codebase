"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, X, Sparkles, Zap, Building2, Crown } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: 29,
    description: 'Perfect for small businesses just getting started',
    icon: Zap,
    color: '#82E9A8',
    popular: false,
    features: [
      { text: '1 Location', included: true },
      { text: '3 Review Platforms', included: true },
      { text: '100 AI Responses/month', included: true },
      { text: 'Basic Analytics', included: true },
      { text: 'Email Support', included: true },
      { text: 'QR Code Generation', included: true },
      { text: 'Competitor Tracking', included: false },
      { text: 'Team Members', included: false },
      { text: 'API Access', included: false },
      { text: 'White Label', included: false },
    ]
  },
  {
    name: 'Professional',
    price: 99,
    description: 'For growing businesses serious about reviews',
    icon: Building2,
    color: '#FEFF9F',
    popular: true,
    features: [
      { text: '3 Locations', included: true },
      { text: '20+ Review Platforms', included: true },
      { text: 'Unlimited AI Responses', included: true },
      { text: 'Advanced Analytics', included: true },
      { text: 'Priority Support', included: true },
      { text: 'QR Code Generation', included: true },
      { text: '3 Competitors Tracking', included: true },
      { text: '5 Team Members', included: true },
      { text: 'API Access', included: false },
      { text: 'White Label', included: false },
    ]
  },
  {
    name: 'Enterprise',
    price: 299,
    description: 'For agencies and multi-location businesses',
    icon: Crown,
    color: '#FBCFE0',
    popular: false,
    features: [
      { text: 'Unlimited Locations', included: true },
      { text: '50+ Review Platforms', included: true },
      { text: 'Unlimited AI Responses', included: true },
      { text: 'Custom Analytics', included: true },
      { text: 'Dedicated Support', included: true },
      { text: 'Custom QR Codes', included: true },
      { text: 'Unlimited Competitors', included: true },
      { text: 'Unlimited Team Members', included: true },
      { text: 'Full API Access', included: true },
      { text: 'White Label Option', included: true },
    ]
  }
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="py-24 px-6 bg-[#F8F7F3] relative overflow-hidden" id="pricing">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#82E9A8]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FEFF9F]/30 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[#FEFF9F] border-2 border-[#005446] rounded-full text-[#005446] font-bold text-sm uppercase tracking-wider mb-6 shadow-[2px_2px_0px_#005446]">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#005446] uppercase tracking-tight mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-[#005446]/70 text-lg max-w-2xl mx-auto mb-8">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>
          
          <div className="inline-flex items-center bg-white border-2 border-[#005446] rounded-full p-1 shadow-[2px_2px_0px_#005446]">
            <button
              onClick={() => setAnnual(false)}
              className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
                !annual ? 'bg-[#82E9A8] text-[#005446]' : 'text-[#005446]/60 hover:text-[#005446]'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-6 py-2 rounded-full font-bold text-sm transition-all flex items-center gap-2 ${
                annual ? 'bg-[#82E9A8] text-[#005446]' : 'text-[#005446]/60 hover:text-[#005446]'
              }`}
            >
              Annual
              <span className="px-2 py-0.5 bg-[#FEFF9F] border border-[#005446] rounded-full text-[10px] font-black">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl overflow-hidden transition-all hover:-translate-y-1 ${
                plan.popular 
                  ? 'shadow-[8px_8px_0px_#005446]' 
                  : 'shadow-[4px_4px_0px_#005446]'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-[#005446] py-2 text-center">
                  <span className="text-[#82E9A8] font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className={`p-6 ${plan.popular ? 'pt-14' : ''}`} style={{ backgroundColor: plan.color + '30' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-12 h-12 rounded-xl border-2 border-[#005446] flex items-center justify-center"
                    style={{ backgroundColor: plan.color }}
                  >
                    <plan.icon className="w-6 h-6 text-[#005446]" />
                  </div>
                  <div>
                    <h3 className="text-[#005446] font-black text-xl">{plan.name}</h3>
                    <p className="text-[#005446]/60 text-sm">{plan.description}</p>
                  </div>
                </div>
                
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-[#005446] font-black text-5xl">
                    ${annual ? Math.round(plan.price * 0.8) : plan.price}
                  </span>
                  <span className="text-[#005446]/60 font-bold">/month</span>
                </div>
                
                {annual && (
                  <p className="text-[#005446]/60 text-sm mb-4">
                    Billed annually (${(plan.price * 0.8 * 12).toFixed(0)}/year)
                  </p>
                )}
                
                <Link
                  href="/signup"
                  className={`block w-full py-3 text-center font-black uppercase tracking-wider border-2 border-[#005446] rounded-xl transition-all ${
                    plan.popular
                      ? 'bg-[#005446] text-[#F8F7F3] hover:bg-[#005446]/90'
                      : 'bg-white text-[#005446] hover:bg-[#82E9A8]'
                  } shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:-translate-x-[1px] hover:-translate-y-[1px]`}
                >
                  Start Free Trial
                </Link>
              </div>
              
              <div className="p-6 space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    {feature.included ? (
                      <div className="w-5 h-5 bg-[#82E9A8] border border-[#005446] rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-[#005446]" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 bg-[#FBCFE0]/30 border border-[#005446]/30 rounded-full flex items-center justify-center flex-shrink-0">
                        <X className="w-3 h-3 text-[#005446]/30" />
                      </div>
                    )}
                    <span className={`text-sm ${feature.included ? 'text-[#005446] font-medium' : 'text-[#005446]/40'}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-[#005446] border-2 border-[#005446] rounded-2xl p-8 text-center shadow-[6px_6px_0px_rgba(0,0,0,0.3)]">
          <h3 className="text-[#F8F7F3] font-black text-2xl uppercase mb-4">
            Not sure which plan is right?
          </h3>
          <p className="text-[#F8F7F3]/70 text-lg mb-6 max-w-xl mx-auto">
            Book a free 15-minute demo and we&apos;ll help you find the perfect fit for your business.
          </p>
          <Link
            href="#demo"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#FEFF9F] border-2 border-[#F8F7F3] rounded-full text-[#005446] font-black uppercase tracking-wider shadow-[4px_4px_0px_rgba(255,255,255,0.3)] hover:shadow-[6px_6px_0px_rgba(255,255,255,0.3)] hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all"
          >
            <Sparkles className="w-5 h-5" />
            Book Free Demo
          </Link>
        </div>
      </div>
    </section>
  );
}
