"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

/**
 * FooterLogoMascot Section
 * Features the large "MAGGIE" wordmark with a mascot character 'A' that has tracking eyes.
 * Each letter is an individual SVG asset provided in the prompt.
 */
export default function FooterLogoMascot() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const mascotRef = useRef<HTMLDivElement>(null);

  // Mouse tracking logic for the eyes
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (mascotRef.current) {
        const rect = mascotRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Calculate normalized vector from mascot center to mouse
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Limit eye movement distance
        const maxMove = 4;
        const moveX = distance > 0 ? (dx / distance) * maxMove : 0;
        const moveY = distance > 0 ? (dy / distance) * maxMove : 0;
        
        setMousePos({ x: moveX, y: moveY });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="w-full bg-mint flex flex-col items-center justify-end overflow-hidden pt-20">
      {/* MAGGIE Logo Section */}
      <div className="flex items-end justify-center w-full px-4 sm:px-10 gap-0 select-none">
        {/* M */}
        <div className="relative flex-shrink-0 w-[15.5%] aspect-[121/110]">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/beRD3GspL4CtViI5XxsxyjhzrE-2.svg"
            alt="M"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Mascot 'A' */}
        <div 
          ref={mascotRef}
          className="relative flex-shrink-0 w-[10%] aspect-[78/110] mx-[1%]"
        >
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/vtwimOjN8mdoo0BlX8nVurOdo-3.svg"
            alt="A-Mascot"
            fill
            className="object-contain"
            priority
          />
          {/* Tracking eyes - replicating the logic from the Framer structure */}
          <div className="absolute top-[28%] left-1/2 -translate-x-1/2 w-full flex justify-center gap-[10%]">
            {[0, 1].map((i) => (
              <div 
                key={i}
                className="w-[12%] aspect-square bg-forest rounded-full"
                style={{
                  transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
                  transition: 'transform 0.05s ease-out'
                }}
              />
            ))}
          </div>
        </div>

        {/* G */}
        <div className="relative flex-shrink-0 w-[11.5%] aspect-[89/110] mx-[1%]">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/KIXGpte2ooJFu3HJ3q0ps06H7gE-4.svg"
            alt="G"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* G */}
        <div className="relative flex-shrink-0 w-[11.5%] aspect-[89/110] mx-[1%]">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/KIXGpte2ooJFu3HJ3q0ps06H7gE-4.svg"
            alt="G"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* i */}
        <div className="relative flex-shrink-0 w-[4.8%] aspect-[38/110] mx-[1%] mb-[0.2%]">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/KiI1QgQs5MpJ2l2kkxUVIWTQajE-5.svg"
            alt="i"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* E */}
        <div className="relative flex-shrink-0 w-[10%] aspect-[78/110] mx-[1%]">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/320Sna3uL920WVs7TcJrjiaVFc-6.svg"
            alt="E"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Social and Info Bar */}
      <div className="w-full border-t border-forest/10 py-6 px-10 flex flex-row items-center justify-between">
        {/* Left: Socials */}
        <div className="flex gap-4">
          <a 
            href="https://www.instagram.com/the.maggie.app/" 
            className="w-10 h-10 flex items-center justify-center bg-pink border-2 border-forest rounded-full shadow-neo hover:-translate-y-1 transition-transform"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-forest">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </a>
          <a 
            href="https://www.tiktok.com/@the.maggie.app" 
            className="w-10 h-10 flex items-center justify-center bg-blue border-2 border-forest rounded-full shadow-neo hover:-translate-y-1 transition-transform"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-forest">
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
            </svg>
          </a>
        </div>

        {/* Center: Copyright */}
        <div className="cursive-copy text-forest text-center opacity-80">
          © 2025 Maggie
        </div>

        {/* Right: Policies */}
        <div>
          <a 
            href="/policies" 
            className="bg-orange px-6 py-2 border-2 border-forest rounded-full font-display uppercase text-xs tracking-wider shadow-neo hover:brightness-105 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          >
            Policies
          </a>
        </div>
      </div>
    </div>
  );
}