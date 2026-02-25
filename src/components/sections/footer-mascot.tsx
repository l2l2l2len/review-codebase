"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

/**
 * FooterMascot Component
 * Clones the oversized footer graphics featuring the large stylized "MAGGIE" text
 * composed of individual character SVG assets including a mascot character with tracking eyes.
 */
export default function FooterMascot() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const mascotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Calculate eye movement
  const getEyeStyle = () => {
    if (!mascotRef.current) return { transform: "translate(0px, 0px)" };

    const rect = mascotRef.current.getBoundingClientRect();
    const mascotCenterX = rect.left + rect.width / 2;
    const mascotCenterY = rect.top + rect.height / 2;

    const angle = Math.atan2(
      mousePosition.y - mascotCenterY,
      mousePosition.x - mascotCenterX
    );
    
    // Limits the movement range
    const distance = Math.min(
      4, 
      Math.hypot(mousePosition.x - mascotCenterX, mousePosition.y - mascotCenterY) / 50
    );

    const translateX = Math.cos(angle) * distance;
    const translateY = Math.sin(angle) * distance;

    return {
      transform: `translate(${translateX}px, ${translateY}px)`,
    };
  };

  return (
    <section className="relative w-full flex flex-col items-center bg-brand-cyan overflow-hidden pt-20">
      {/* Giant Stylized MAGGIE Lettering */}
      <div className="flex items-end justify-center w-full px-4 gap-0 lg:gap-1 pointer-events-none select-none max-w-[1920px]">
        {/* M */}
        <div className="relative flex-shrink-1 flex items-end">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/beRD3GspL4CtViI5XxsxyjhzrE-2.svg"
            alt="M"
            width={344}
            height={312}
            className="w-auto h-[12vh] sm:h-[18vh] md:h-[25vh] lg:h-[30vh] xl:h-[450px] object-contain"
            priority
          />
        </div>

        {/* A (The Mascot) */}
        <div 
          ref={mascotRef}
          className="relative flex-shrink-1 flex items-end group"
        >
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/vtwimOjN8mdoo0BlX8nVurOdo-3.svg"
            alt="A mascot"
            width={220}
            height={312}
            className="w-auto h-[12vh] sm:h-[18vh] md:h-[25vh] lg:h-[30vh] xl:h-[450px] object-contain"
            priority
          />
          
          {/* Tracking Eyes Overlay */}
          <div 
            className="absolute top-[32%] left-[40%] flex gap-[12%] w-[20%]"
            style={getEyeStyle()}
          >
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-5 md:h-5 bg-brand-dark rounded-full transition-transform duration-75 ease-out" />
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-5 md:h-5 bg-brand-dark rounded-full transition-transform duration-75 ease-out" />
          </div>
        </div>

        {/* G */}
        <div className="relative flex-shrink-1 flex items-end">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/KIXGpte2ooJFu3HJ3q0ps06H7gE-4.svg"
            alt="G"
            width={252}
            height={312}
            className="w-auto h-[12vh] sm:h-[18vh] md:h-[25vh] lg:h-[30vh] xl:h-[450px] object-contain"
            priority
          />
        </div>

        {/* G */}
        <div className="relative flex-shrink-1 flex items-end">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/KIXGpte2ooJFu3HJ3q0ps06H7gE-4.svg"
            alt="G"
            width={252}
            height={312}
            className="w-auto h-[12vh] sm:h-[18vh] md:h-[25vh] lg:h-[30vh] xl:h-[450px] object-contain"
            priority
          />
        </div>

        {/* i */}
        <div className="relative flex-shrink-1 flex items-end">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/KiI1QgQs5MpJ2l2kkxUVIWTQajE-5.svg"
            alt="i"
            width={108}
            height={312}
            className="w-auto h-[12vh] sm:h-[18vh] md:h-[25vh] lg:h-[30vh] xl:h-[450px] object-contain"
            priority
          />
        </div>

        {/* E */}
        <div className="relative flex-shrink-1 flex items-end">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/320Sna3uL920WVs7TcJrjiaVFc-6.svg"
            alt="E"
            width={220}
            height={312}
            className="w-auto h-[12vh] sm:h-[18vh] md:h-[25vh] lg:h-[30vh] xl:h-[450px] object-contain"
            priority
          />
        </div>
      </div>

      {/* Auxiliary Footer Bar */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between px-6 py-6 border-t-2 border-brand-dark bg-brand-cyan z-10 relative">
        <div className="flex gap-4 mb-4 md:mb-0">
          <a
            href="https://www.instagram.com/the.maggie.app/"
            className="social-icon bg-brand-pink"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/avLbBGlIqIRsBuh00tzExZ3Ymo.svg"
              alt="TikTok"
              width={20}
              height={20}
              className="opacity-0 absolute" // Placeholder handle for missing asset structure
            />
            {/* Using lucide-like fallback structure for Instagram as per screenshot */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 text-brand-dark"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a
            href="https://www.tiktok.com/@the.maggie.app"
            className="social-icon bg-brand-green"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/avLbBGlIqIRsBuh00tzExZ3Ymo.svg"
              alt="TikTok"
              width={41}
              height={40}
              className="w-5 h-5"
            />
          </a>
        </div>

        <div className="copyright-text mb-4 md:mb-0 translate-y-1">
          © 2025 Maggie
        </div>

        <a
          href="/policies"
          className="btn-primary py-2 px-6 h-auto min-h-0 text-[14px] bg-secondary"
        >
          POLICIES
        </a>
      </div>
    </section>
  );
}