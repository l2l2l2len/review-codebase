import React from 'react';
import Image from 'next/image';

/**
 * FooterBar component
 * Clones the bottom footer bar with social icons, copyright text, and policies button.
 * Uses neubrutalist styles: bold borders, hard shadows, and specific colors.
 */
const FooterBar = () => {
  return (
    <footer className="w-full h-auto min-h-[80px] px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0 bg-transparent border-t border-brand-dark/10">
      {/* Left side: Social Icons */}
      <div className="flex items-center gap-3">
        {/* Instagram Icon - Pink background */}
        <a
          href="https://www.instagram.com/the.maggie.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-[44px] h-[36px] bg-[#FFCAD4] border-2 border-[#064E44] rounded-[100px] flex items-center justify-center shadow-[2px 2px 0px #064E44] transition-transform hover:scale-105 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
          aria-label="Instagram"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#064E44"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        </a>

        {/* TikTok Icon - Cyan background */}
        <a
          href="https://www.tiktok.com/@the.maggie.app?is_from_webapp=1&sender_device=pc"
          target="_blank"
          rel="noopener noreferrer"
          className="w-[44px] h-[36px] bg-[#ACF5F8] border-2 border-[#064E44] rounded-[100px] flex items-center justify-center shadow-[2px 2px 0px #064E44] transition-transform hover:scale-105 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
          aria-label="TikTok"
        >
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/avLbBGlIqIRsBuh00tzExZ3Ymo-7.svg"
            alt="TikTok"
            width={20}
            height={20}
            className="w-5 h-5"
          />
        </a>
      </div>

      {/* Middle: Copyright Text */}
      <div className="flex items-center justify-center">
        <span 
          className="font-handwriting text-[24px] text-[#064E44]"
          style={{ letterSpacing: '0.01em' }}
        >
          © 2025 Maggie
        </span>
      </div>

      {/* Right side: Policies Button */}
      <div className="flex items-center">
        <a
          href="/policies"
          className="px-6 py-2 bg-[#FFBC67] border-2 border-[#064E44] rounded-[100px] shadow-[4px 4px 0px #064E44] transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px 6px 0px #064E44] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          <span className="font-display font-black text-[14px] leading-none uppercase tracking-[0.1em] text-[#064E44]">
            POLICIES
          </span>
        </a>
      </div>
    </footer>
  );
};

export default FooterBar;