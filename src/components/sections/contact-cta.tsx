import React from 'react';
import Image from 'next/image';

const ContactCTA = () => {
  return (
    <section className="flex flex-col items-center justify-center w-full px-4 mb-20">
      <div className="relative w-full max-w-[580px] bg-[#82F0A4] border-2 border-[#035243] rounded-[24px] px-8 py-10 md:p-14 text-center">
        {/* Mascot Icon at the top - Positioned absolutely to overlap the border */}
        <div className="absolute left-1/2 -top-12 -translate-x-1/2 w-[72px] h-[72px] bg-[#035243] rounded-full flex items-center justify-center border-2 border-[#035243]">
          <div className="relative w-8 h-8">
            <Image
              src="https://framerusercontent.com/images/U3eklzblYN0OjgoZYP0NopGM.svg?width=121&height=170"
              alt="Maggie Mascot"
              fill
              className="object-contain brightness-0 invert"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="mt-4">
          <h2 
            className="text-[#035243] font-display font-black uppercase text-2xl md:text-[24px] leading-[1.1] tracking-[-0.02em] text-balance mb-8"
            style={{ fontFamily: '"Inter", sans-serif' }}
          >
            Got questions, feedback,<br className="hidden md:block" /> or just want to say hi?
          </h2>

          {/* REACH OUT button */}
          <a
            href="/contact"
            className="inline-flex items-center justify-center h-[34px] px-8 border-2 border-[#035243] rounded-full bg-transparent hover:bg-[#D9F9FF] transition-colors group"
          >
            <span 
              className="text-[#035243] font-display font-black uppercase text-[12px] tracking-[0.05em]"
              style={{ fontFamily: '"Inter", sans-serif' }}
            >
              REACH OUT
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;