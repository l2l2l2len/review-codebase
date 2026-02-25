"use client";

import React from 'react';
import { 
  Star, 
  Quote,
  TrendingUp,
  Building2
} from 'lucide-react';

const testimonials = [
  {
    quote: "ReviewForge increased our Google rating from 4.1 to 4.8 in just 3 months. The AI responses save us hours every week.",
    author: "Maria Santos",
    role: "Owner, Bella Luna Restaurant",
    rating: 4.8,
    improvement: "+0.7 stars",
    avatar: "MS",
    color: "#82E9A8"
  },
  {
    quote: "We went from 50 reviews to over 400 in 6 months. The automated collection campaigns are incredibly effective.",
    author: "James Chen",
    role: "Manager, Pacific Auto Repair",
    rating: 4.9,
    improvement: "+350 reviews",
    avatar: "JC",
    color: "#FEFF9F"
  },
  {
    quote: "Finally, a tool that actually works! Response time went from 2 days to 2 hours. Our customers feel heard.",
    author: "Sarah Williams",
    role: "Director, Sunrise Dental",
    rating: 4.7,
    improvement: "95% faster",
    avatar: "SW",
    color: "#FBCFE0"
  },
  {
    quote: "The competitor tracking feature helped us identify exactly what we needed to improve. Game changer for our strategy.",
    author: "Mike Johnson",
    role: "Owner, Urban Fitness Studio",
    rating: 4.8,
    improvement: "#1 in area",
    avatar: "MJ",
    color: "#A1EEF3"
  }
];

const logos = [
  "Joe's Coffee", "Bella Luna", "Pacific Auto", "Sunrise Dental", 
  "Urban Fitness", "Green Leaf Spa", "Metro Pizza", "City Bakery"
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6 bg-[#005446] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#82E9A8] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#FEFF9F] rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[#FEFF9F] border-2 border-[#005446] rounded-full text-[#005446] font-bold text-sm uppercase tracking-wider mb-6 shadow-[2px_2px_0px_#005446]">
            Success Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#F8F7F3] uppercase tracking-tight mb-4">
            Trusted by 2,000+<br/>Local Businesses
          </h2>
          <p className="text-[#F8F7F3]/70 text-lg max-w-2xl mx-auto">
            See how businesses like yours transformed their online reputation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl p-6 shadow-[6px_6px_0px_#005446] hover:shadow-[8px_8px_0px_#005446] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                <Quote className="w-8 h-8 text-[#005446]/20 flex-shrink-0" />
                <p className="text-[#005446] text-lg leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-[#005446]/10">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-xl border-2 border-[#005446] flex items-center justify-center"
                    style={{ backgroundColor: testimonial.color }}
                  >
                    <span className="text-[#005446] font-black">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <p className="text-[#005446] font-bold">{testimonial.author}</p>
                    <p className="text-[#005446]/60 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(testimonial.rating) ? 'fill-[#FEFF9F] text-[#005446]' : 'text-[#005446]/20'}`} 
                      />
                    ))}
                    <span className="text-[#005446] font-bold ml-1">{testimonial.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#82E9A8]">
                    <TrendingUp className="w-3 h-3" />
                    <span className="text-xs font-bold">{testimonial.improvement}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#F8F7F3]/10 border-2 border-[#F8F7F3]/20 rounded-2xl p-8">
          <p className="text-center text-[#F8F7F3]/60 text-sm uppercase tracking-wider mb-6">
            Trusted by leading local businesses
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {logos.map((logo, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 text-[#F8F7F3]/60 hover:text-[#F8F7F3] transition-colors"
              >
                <Building2 className="w-5 h-5" />
                <span className="font-bold text-sm">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}