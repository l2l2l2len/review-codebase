thoughtfulness
import React from 'react';
import Image from 'next/image';

const FooterBottom = () => {
  return (
    <footer className="w-full bg-[#82E9A6] border-t-2 border-[#004D40] py-6 px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center justify-between gap-6 md:flex-row">
        {/* Social Media Support */}
        <div className="flex items-center gap-4">
          {/* Instagram Button */}
          <a
            href="https://www.instagram.com/the.maggie.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex h-10 w-12 items-center justify-center rounded-full border-2 border-[#004D40] bg-[#FFB3BA] shadow-[3px_3px_0px_0px_#004D40] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#004D40"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>

          {/* TikTok Button */}
          <a
            href="https://www.tiktok.com/@the.maggie.app?is_from_webapp=1&sender_device=pc"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex h-10 w-12 items-center justify-center rounded-full border-2 border-[#004D40] bg-[#BAE1FF] shadow-[3px_3px_0px_0px_#004D40] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none overflow-hidden"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/avLbBGlIqIRsBuh00tzExZ3Ymo-7.svg"
                alt="TikTok"
                width={20}
                height={20}
                className="object-contain"
              />
            </div>
          </a>
        </div>

        {/* Copyright Text */}
        <div className="cursive-copy select-none text-center">
          © 2025 Maggie
        </div>

        {/* Policies Button */}
        <div className="flex items-center">
          <a
            href="/policies"
            className="inline-flex h-10 items-center justify-center px-6 rounded-full border-2 border-[#004D40] bg-[#FFC568] shadow-[3px_3px_0px_0px_#004D40] transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <h4 className="font-display text-xs uppercase tracking-wider text-[#004D40]">
              POLICIES
            </h4>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default FooterBottom;