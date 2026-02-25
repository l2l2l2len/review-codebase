import React from 'react';
import Image from 'next/image';

const FounderStory = () => {
  return (
    <section className="bg-canvas flex flex-col items-center px-4 py-16 md:py-24">
      <div className="bg-surface w-full max-w-[720px] rounded-[40px] border-2 border-forest relative overflow-hidden flex flex-col pt-16 md:pt-20">
        
        {/* Header Section */}
        <div className="px-8 md:px-14">
          <div className="mb-6">
            <h2 className="text-[#035243] font-display font-black uppercase text-[32px] tracking-[-0.02em] leading-[0.9]">
              Our story
            </h2>
          </div>
          
          <div className="mb-10">
            <h1 className="text-[#035243] font-display font-black uppercase text-[48px] md:text-[64px] leading-[0.9] tracking-[-0.04em] text-balance">
              made by mums, powered by tech, built for real life.
            </h1>
          </div>
        </div>

        {/* Founder Photograph Section */}
        <div className="px-5 md:px-10 mb-12">
          <div className="border-2 border-forest rounded-[24px] overflow-hidden tilted-right bg-white aspect-[1.33/1] relative">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/images/WCn3CbpRCNs38IBs8OyssfNTjw-1.jpg"
              alt="Liv Luker and Eimear Colleran"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Bio Text Content */}
        <div className="px-8 md:px-14 flex flex-col gap-6 mb-16">
          <p className="text-[#035243] font-body text-[18px] leading-[1.5]">
            Liv Luker (left) and Eimear Colleran (right) met in 2017 at a tech startup — Liv’s a whiz with numbers, operations and finance, while Eimear’s all things marketing, brand and storytelling. Different strengths, same goal. What they share is a deep love of tech, clever apps, and finding smart solutions to everyday problems.
          </p>
          <p className="text-[#035243] font-body text-[18px] leading-[1.5]">
            They entered motherhood around the same time and quickly realised: You can have it all just not at once and that's ok.
          </p>
          <p className="text-[#035243] font-body text-[18px] leading-[1.5]">
            Between park hangs and late-night texts, they kept circling the same question:
          </p>
        </div>

        {/* Oversized Why Question */}
        <div className="px-8 md:px-14 mb-16 border-l-2 border-forest/20 ml-2 md:ml-4">
          <h1 className="text-[#035243] font-display font-black uppercase text-[48px] md:text-[64px] leading-[0.9] tracking-[-0.04em] text-balance">
            why is it so hard to find free, fun THINGS to do with kids?
          </h1>
        </div>

        {/* Conclusion Text */}
        <div className="px-8 md:px-14 mb-20">
          <p className="text-[#035243] font-body text-[18px] leading-[1.5]">
            One evening armed with wine and a laptop they mapped out the app they wished existed. Now they’ve built it.
          </p>
        </div>

        {/* CTA Block */}
        <div className="px-8 md:px-10 pb-10">
          <div className="bg-secondary border-2 border-forest rounded-[24px] p-10 flex flex-col items-center gap-6 text-center">
            <div className="w-10 h-10 mb-2">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-forest">
                <path d="M20 5C11.7157 5 5 11.7157 5 20V30C5 32.7614 7.23858 35 10 35H30C32.7614 35 35 32.7614 35 30V20C35 11.7157 28.2843 5 20 5Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2"/>
                <circle cx="20" cy="18" r="3" stroke="currentColor" strokeWidth="2"/>
                <path d="M15 28C15 28 17 31 20 31C23 31 25 28 25 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            
            <h3 className="text-[#035243] font-display font-black text-[24px] uppercase leading-none tracking-tight text-balance">
              Got questions, feedback, or just want to say hi?
            </h3>
            
            <a 
              href="/contact" 
              className="bg-transparent border-2 border-forest rounded-full px-8 py-2 font-display font-black uppercase text-sm hover:scale-105 transition-transform"
            >
              REACH OUT
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderStory;