import React from 'react';
import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for testing the waters',
    color: '#F8F7F3',
    features: [
      '1 location',
      '50 review requests/month',
      'Google Business only',
      'Basic analytics',
      'Email support',
    ],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Growth',
    price: '$49',
    period: '/month',
    description: 'For growing businesses',
    color: '#82E9A8',
    features: [
      '1 location',
      'Unlimited review requests',
      '5 platforms (Google, Yelp, FB, etc.)',
      'AI review generation',
      'AI response suggestions',
      'QR codes & widgets',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: '$99',
    period: '/month',
    description: 'Most popular for serious businesses',
    color: '#FEFF9F',
    features: [
      '3 locations',
      'All 20+ platforms',
      'Competitor tracking (3)',
      'Voice-to-review',
      'Advanced analytics',
      'All integrations',
      'Custom branding',
      'Dedicated support',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Business',
    price: '$199',
    period: '/month',
    description: 'For multi-location brands',
    color: '#A1EEF3',
    features: [
      '10 locations',
      'Unlimited competitors',
      'White-label widgets',
      'Team management',
      'Approval workflows',
      'API access',
      'Revenue attribution',
      'Account manager',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
];

const Statistics = () => {
  return (
    <section id="pricing" className="w-full bg-[#F5F5DC] py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FBCFE0] border-2 border-[#005446] rounded-full px-4 py-2 shadow-[2px_2px_0px_#005446] mb-6">
            <Sparkles className="w-4 h-4 text-[#005446]" />
            <span className="text-[#005446] font-bold text-sm uppercase tracking-wider">Simple Pricing</span>
          </div>
          
          <h2 className="text-[#005446] font-black text-[clamp(32px,6vw,64px)] leading-[0.9] tracking-tighter uppercase mb-6">
            Plans That Scale
            <br />
            With Your Business
          </h2>
          
          <p className="text-[#005446]/70 text-lg md:text-xl max-w-2xl mx-auto">
            Start free, upgrade when you&apos;re ready. No contracts, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-[#F8F7F3] border-2 border-[#005446] rounded-[24px] p-6 shadow-[4px_4px_0px_#005446] flex flex-col ${plan.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#005446] text-[#F8F7F3] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div 
                className="w-full h-3 rounded-full mb-6"
                style={{ backgroundColor: plan.color }}
              />
              
              <h3 className="text-[#005446] font-black text-2xl uppercase mb-2">{plan.name}</h3>
              <p className="text-[#005446]/60 text-sm mb-4">{plan.description}</p>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-[#005446] font-black text-4xl">{plan.price}</span>
                <span className="text-[#005446]/60 font-bold text-sm">{plan.period}</span>
              </div>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#82E9A8] border border-[#005446] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#005446]" />
                    </div>
                    <span className="text-[#005446] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link
                href="/signup"
                className={`w-full py-3 text-center font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full transition-all ${
                  plan.popular 
                    ? 'bg-[#005446] text-[#F8F7F3] hover:bg-[#003d33]' 
                    : 'bg-[#F8F7F3] text-[#005446] hover:bg-[#82E9A8]'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

          <div className="mt-16 text-center">
            <p className="text-[#005446]/60 text-sm mb-4">
              Need unlimited locations, full white-label, or custom features?
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-[#FFB347] border-2 border-[#005446] rounded-full px-6 py-3 shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
            >
              <span className="text-[#005446] font-black uppercase tracking-wider">Contact for Enterprise</span>
            </Link>
          </div>
      </div>
    </section>
  );
};

export default Statistics;