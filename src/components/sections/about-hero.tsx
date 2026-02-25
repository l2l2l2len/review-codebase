import React from 'react';
import Image from 'next/image';

const AboutHero = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#FBC2D4] pt-20 pb-10 px-4 md:px-0 flex flex-col items-center overflow-x-hidden">
      {/* Central Floating Container */}
      <div className="w-full max-w-[720px] bg-[#F7F7F0] border-2 border-[#035243] rounded-[40px] overflow-hidden flex flex-col">
        
        {/* Our Story Label Section */}
        <div className="pt-10 px-6 md:px-12 pb-6 border-b-2 border-[#035243]/10">
          <h2 className="text-[#035243] font-display font-black uppercase text-[16px] md:text-[20px] tracking-tight leading-none">
            Our story
          </h2>
        </div>

        {/* Main Hero Headline Section */}
        <div className="px-6 md:px-12 pt-10 pb-16">
          <h1 className="text-[#035243] font-display font-black uppercase text-[48px] md:text-[80px] leading-[0.9] tracking-[-0.04em] text-balance">
            made by mums, powered by tech, built for real life.
          </h1>
        </div>

        {/* Team Photo Section */}
        <div className="px-6 md:px-12 pb-16">
          <div className="relative w-full aspect-[1930/1443] border-2 border-[#035243] rounded-[24px] overflow-hidden tilted-right bg-white">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/images/WCn3CbpRCNs38IBs8OyssfNTjw-1.jpg"
              alt="Liv Luker and Eimear Colleran"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 720px"
            />
          </div>
        </div>

        {/* Story Content Section */}
        <div className="px-6 md:px-12 pb-20 space-y-8">
          <div className="text-[#035243] font-body text-[18px] leading-[1.6] space-y-6">
            <p>
              Liv Luker (left) and Eimear Colleran (right) met in 2017 at a tech startup — Liv’s a whiz with numbers, operations and finance, while Eimear’s all things marketing, brand and storytelling. Different strengths, same goal. What they share is a deep love of tech, clever apps, and finding smart solutions to everyday problems.
            </p>
            <p>
              They entered motherhood around the same time and quickly realised: You can have it all just not at once and that&apos;s ok.
            </p>
            <p>
              Between park hangs and late-night texts, they kept circling the same question:
            </p>
          </div>

          {/* Secondary Impact Statement - Why is it so hard? */}
          <div className="py-10 border-y-2 border-[#035243]">
            <h2 className="text-[#035243] font-display font-black uppercase text-[36px] md:text-[64px] leading-[0.9] tracking-[-0.04em]">
              why is it so hard to find free, fun THINGS to do with kids?
            </h2>
          </div>

          {/* Final Build Statement */}
          <div className="text-[#035243] font-body text-[18px] leading-[1.6]">
            <p>
              One evening armed with wine and a laptop they mapped out the app they wished existed. Now they’ve built it.
            </p>
          </div>
        </div>
      </div>

      {/* Spacer for potential following sections */}
      <div className="h-20" />
    </section>
  );
};

export default AboutHero;