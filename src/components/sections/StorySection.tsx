import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "ReviewForge increased our Google reviews by 400% in just 2 months. The AI-generated responses save us hours every week.",
    name: "Sarah Chen",
    role: "Owner, Bella's Bistro",
    color: "#82E9A8"
  },
  {
    quote: "The competitor intelligence feature alone is worth the price. We now know exactly what our rivals are doing wrong.",
    name: "Marcus Johnson",
    role: "Marketing Director, AutoLux",
    color: "#A1EEF3"
  },
  {
    quote: "We went from 3.8 to 4.7 stars in 90 days. The voice-to-review feature is genius - our customers actually enjoy leaving reviews now.",
    name: "Emily Rodriguez",
    role: "GM, Harbor Hotel",
    color: "#FEFF9F"
  }
];

const StorySection = () => {
  return (
    <section className="w-full bg-[#A1EEF3] py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#005446] font-black text-[clamp(32px,6vw,64px)] leading-[0.9] tracking-tighter uppercase mb-6">
            Loved By 2,500+
            <br />
            Businesses
          </h2>
          <p className="text-[#005446]/70 text-lg md:text-xl max-w-2xl mx-auto">
            From local coffee shops to enterprise brands, ReviewForge helps businesses of all sizes dominate their online reputation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[24px] p-6 shadow-[4px_4px_0px_#005446] flex flex-col"
            >
              <div 
                className="w-12 h-12 rounded-xl border-2 border-[#005446] flex items-center justify-center mb-4"
                style={{ backgroundColor: testimonial.color }}
              >
                <Quote className="w-6 h-6 text-[#005446]" />
              </div>
              
              <p className="text-[#005446] text-sm leading-relaxed mb-6 flex-grow">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              
              <div className="flex items-center gap-3 pt-4 border-t border-[#005446]/10">
                <div 
                  className="w-10 h-10 rounded-full border-2 border-[#005446] flex items-center justify-center"
                  style={{ backgroundColor: testimonial.color }}
                >
                  <span className="text-[#005446] font-bold text-sm">{testimonial.name[0]}</span>
                </div>
                <div>
                  <p className="text-[#005446] font-bold text-sm">{testimonial.name}</p>
                  <p className="text-[#005446]/60 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-[#005446] border-2 border-[#005446] rounded-[32px] p-8 md:p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: '2,500+', label: 'Active Businesses' },
              { value: '1M+', label: 'Reviews Managed' },
              { value: '4.8x', label: 'Avg Review Increase' },
              { value: '89%', label: 'Response Rate Lift' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-[#82E9A8] font-black text-4xl md:text-5xl mb-2">{stat.value}</p>
                <p className="text-[#F8F7F3]/70 font-bold text-sm uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;