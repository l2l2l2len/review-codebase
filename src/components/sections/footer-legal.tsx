import React from 'react';
import { Instagram } from 'lucide-react';

const FooterLegal = () => {
  return (
    <div className="w-full bg-[#85E8A7] pb-10 px-6">
      <div className="max-w-[1920px] mx-auto border-t-2 border-[#0D5245] pt-10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
        {/* Social Media Icons (Left) */}
        <div className="flex items-center gap-4 order-2 md:order-1">
          {/* Instagram Button */}
          <a
            href="https://www.instagram.com/the.maggie.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center w-[48px] h-[48px] bg-[#FFC2D1] border-2 border-[#0D5245] rounded-full shadow-[3px_3px_0px_#0D5245] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#0D5245] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <Instagram size={20} strokeWidth={2.5} className="text-[#0D5245]" />
          </a>

          {/* TikTok Button */}
          <a
            href="https://www.tiktok.com/@the.maggie.app?is_from_webapp=1&sender_device=pc"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center w-[48px] h-[48px] bg-[#D9F9FF] border-2 border-[#0D5245] rounded-full shadow-[3px_3px_0px_#0D5245] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#0D5245] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <img
              src="https://framerusercontent.com/images/avLbBGlIqIRsBuh00tzExZ3Ymo.svg?width=41&height=40"
              alt="TikTok"
              className="w-5 h-5 object-contain"
            />
          </a>
        </div>

        {/* Copyright Text (Center) */}
        <div className="order-1 md:order-2">
          <p className="font-handwriting text-2xl text-[#0D5245] select-none">
            © 2025 Maggie
          </p>
        </div>

        {/* Policies Button (Right) */}
        <div className="order-3">
          <a
            href="/policies"
            className="inline-flex items-center justify-center px-6 py-2 bg-[#FFBC66] border-2 border-[#0D5245] rounded-full font-display font-black uppercase text-xs tracking-wider shadow-[3px_3px_0px_#0D5245] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#0D5245] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none text-[#0D5245]"
          >
            POLICIES
          </a>
        </div>
      </div>
    </div>
  );
};

export default FooterLegal;