import React from 'react';
import Image from 'next/image';
import { Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full relative overflow-hidden bg-mint pb-4">
      {/* Massive Maggie Wordmark Section */}
      <div className="w-full flex justify-center items-end px-4 md:px-10 pointer-events-none select-none">
        <div className="flex items-center gap-0 md:gap-1">
          {/* M */}
          <div className="relative w-[120px] h-[110px] md:w-[240px] md:h-[220px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/beRD3GspL4CtViI5XxsxyjhzrE-2.svg"
              alt="M"
              fill
              className="object-contain"
            />
          </div>
          
          {/* A (Mascot) */}
          <div className="relative w-[78px] h-[110px] md:w-[156px] md:h-[220px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/vtwimOjN8mdoo0BlX8nVurOdo-3.svg"
              alt="A Mascot"
              fill
              className="object-contain"
            />
            {/* Eye Tracking Simulation (Simplified for CSS) */}
            <div className="absolute top-[38%] left-[28%] w-[44%] h-[15%] flex justify-between px-[5%]">
              <div className="w-[8px] h-[8px] md:w-[16px] md:h-[16px] bg-forest rounded-full" />
              <div className="w-[8px] h-[8px] md:w-[16px] md:h-[16px] bg-forest rounded-full" />
            </div>
          </div>

          {/* G */}
          <div className="relative w-[89px] h-[110px] md:w-[178px] md:h-[220px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/KIXGpte2ooJFu3HJ3q0ps06H7gE-4.svg"
              alt="G"
              fill
              className="object-contain"
            />
          </div>

          {/* G */}
          <div className="relative w-[89px] h-[110px] md:w-[178px] md:h-[220px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/KIXGpte2ooJFu3HJ3q0ps06H7gE-4.svg"
              alt="G"
              fill
              className="object-contain"
            />
          </div>

          {/* I */}
          <div className="relative w-[38px] h-[110px] md:w-[76px] md:h-[220px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/KiI1QgQs5MpJ2l2kkxUVIWTQajE-5.svg"
              alt="I"
              fill
              className="object-contain"
            />
          </div>

          {/* E */}
          <div className="relative w-[78px] h-[110px] md:w-[156px] md:h-[220px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/320Sna3uL920WVs7TcJrjiaVFc-6.svg"
              alt="E"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* Bottom Interface Bar */}
      <div className="w-full border-t-2 border-forest mt-4 pt-6 pb-2 px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Social Icons */}
        <div className="flex items-center gap-3">
          <a 
            href="https://www.instagram.com/the.maggie.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center bg-[#FFCAD4] border-2 border-forest rounded-full shadow-brutalist hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <Instagram size={20} className="text-forest" strokeWidth={2.5} />
          </a>
          <a 
            href="https://www.tiktok.com/@the.maggie.app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center bg-[#B0F3F1] border-2 border-forest rounded-full shadow-brutalist hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            <div className="relative w-5 h-5">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/avLbBGlIqIRsBuh00tzExZ3Ymo-7.svg"
                alt="TikTok"
                fill
                className="object-contain"
              />
            </div>
          </a>
        </div>

        {/* Copyright Text */}
        <div className="text-center">
          <p className="font-handwriting text-[24px] text-forest">
            © 2025 Maggie
          </p>
        </div>

        {/* Policies Button */}
        <div className="flex justify-end">
          <a 
            href="/policies"
            className="inline-flex items-center justify-center px-6 py-2 bg-highlight-orange bg-[#FFB347] border-2 border-forest rounded-full font-display font-black uppercase text-[12px] tracking-[0.1em] shadow-brutalist hover:bg-[#FFCAD4] transition-colors active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            POLICIES
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;