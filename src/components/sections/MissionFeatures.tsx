import React from 'react';
import { Star, Sparkles, ArrowRight } from 'lucide-react';

const MissionFeatures = () => {
  return (
    <section className="w-full bg-[#FBCFE0] py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#005446] font-black text-[clamp(32px,6vw,64px)] leading-[0.9] tracking-tighter uppercase mb-6">
            AI That Sounds Human
            <br />
            <span className="text-[#005446]/60">Not Like a Robot</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[32px] p-8 shadow-[6px_6px_0px_#005446]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#A1EEF3] border-2 border-[#005446] rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#005446]" />
              </div>
              <div>
                <p className="text-[#005446] font-black text-lg">Customer Input</p>
                <p className="text-[#005446]/60 text-sm">Voice Recording + Rating</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-[#005446] font-bold">Rating:</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FEFF9F] text-[#005446]" />
                  ))}
                </div>
              </div>
              
              <div className="bg-[#82E9A8]/30 border-2 border-dashed border-[#005446] rounded-xl p-4">
                <p className="text-[#005446]/60 text-xs font-bold uppercase mb-2">Voice Transcription</p>
                <p className="text-[#005446] text-sm italic">
                  &ldquo;The coffee was amazing, really loved the atmosphere. Staff was super friendly, especially the barista named Mike. Great latte art too!&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#82E9A8] border border-[#005446] rounded-full text-[#005446] text-xs font-bold">Great Coffee</span>
                <span className="px-3 py-1 bg-[#A1EEF3] border border-[#005446] rounded-full text-[#005446] text-xs font-bold">Friendly Staff</span>
                <span className="px-3 py-1 bg-[#FEFF9F] border border-[#005446] rounded-full text-[#005446] text-xs font-bold">Nice Atmosphere</span>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="w-12 h-12 bg-[#005446] rounded-full flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-[#F8F7F3]" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[24px] p-6 shadow-[4px_4px_0px_#005446]">
              <div className="flex items-center gap-2 mb-4">
                <div className="px-3 py-1 bg-[#82E9A8] border border-[#005446] rounded-full text-[#005446] text-xs font-bold">Casual</div>
                <span className="text-[#005446]/60 text-xs font-bold">For Google</span>
              </div>
              <p className="text-[#005446] text-sm leading-relaxed">
                &ldquo;Honestly one of the best coffee spots I&apos;ve found! The vibe is super chill and welcoming. Mike made me the most beautiful latte - the art was almost too pretty to drink 😄 If you&apos;re looking for great coffee and even better service, this is your place!&rdquo;
              </p>
              <div className="flex items-center gap-2 mt-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FEFF9F] text-[#005446]" />
                  ))}
                </div>
                <span className="text-[#005446]/60 text-xs">SEO Score: 94%</span>
              </div>
            </div>

            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[24px] p-6 shadow-[4px_4px_0px_#005446]">
              <div className="flex items-center gap-2 mb-4">
                <div className="px-3 py-1 bg-[#FEFF9F] border border-[#005446] rounded-full text-[#005446] text-xs font-bold">Professional</div>
                <span className="text-[#005446]/60 text-xs font-bold">For Yelp</span>
              </div>
              <p className="text-[#005446] text-sm leading-relaxed">
                &ldquo;I visited this coffee shop on a recent business trip and was thoroughly impressed. The quality of the espresso-based drinks is exceptional, with particular attention to detail in presentation. The staff, especially the barista Mike, demonstrated excellent knowledge of their craft. The ambiance strikes a perfect balance between professional and welcoming. Highly recommended for both casual visits and business meetings.&rdquo;
              </p>
              <div className="flex items-center gap-2 mt-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FEFF9F] text-[#005446]" />
                  ))}
                </div>
                <span className="text-[#005446]/60 text-xs">SEO Score: 91%</span>
              </div>
            </div>

            <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[24px] p-6 shadow-[4px_4px_0px_#005446]">
              <div className="flex items-center gap-2 mb-4">
                <div className="px-3 py-1 bg-[#FBCFE0] border border-[#005446] rounded-full text-[#005446] text-xs font-bold">Enthusiastic</div>
                <span className="text-[#005446]/60 text-xs font-bold">For TripAdvisor</span>
              </div>
              <p className="text-[#005446] text-sm leading-relaxed">
                &ldquo;WOW! This place absolutely exceeded my expectations! From the moment I walked in, I knew this was going to be special. The aroma of freshly roasted beans, the cozy atmosphere, and Mike&apos;s incredible latte art - everything was PERFECT! This hidden gem deserves way more recognition. If you love coffee, you NEED to visit!&rdquo;
              </p>
              <div className="flex items-center gap-2 mt-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FEFF9F] text-[#005446]" />
                  ))}
                </div>
                <span className="text-[#005446]/60 text-xs">SEO Score: 89%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#005446] font-bold text-lg mb-4">
            Customer picks their favorite → Published in seconds
          </p>
          <div className="inline-flex items-center gap-2 bg-[#FEFF9F] border-2 border-[#005446] rounded-full px-6 py-3 shadow-[3px_3px_0px_#005446]">
            <span className="text-[#005446] font-black uppercase tracking-wider">Zero typing required</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionFeatures;