"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Features', href: '/#features' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Dashboard', href: '/dashboard' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#F8F7F3]/90 backdrop-blur-md border-b-2 border-[#005446]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-[#82E9A8] border-2 border-[#005446] rounded-2xl flex items-center justify-center shadow-[2px_2px_0px_#005446] group-hover:shadow-[3px_3px_0px_#005446] transition-all">
              <span className="text-[#005446] font-black text-xl">R</span>
            </div>
            <span className="text-[#005446] font-black text-2xl tracking-tight hidden sm:block">ReviewForge</span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-5 py-2 text-[#005446] font-bold text-sm uppercase tracking-wider hover:bg-[#82E9A8]/30 rounded-full transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="px-6 py-2.5 text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full hover:bg-[#005446] hover:text-[#F8F7F3] transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="px-6 py-2.5 bg-[#FEFF9F] text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[3px_3px_0px_#005446] hover:shadow-[4px_4px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
            >
              Start Free
            </Link>
          </div>

          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-12 h-12 bg-[#FEFF9F] border-2 border-[#005446] rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#005446]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6 text-[#005446]" /> : <Menu className="w-6 h-6 text-[#005446]" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#F8F7F3] border-t-2 border-[#005446] px-4 py-6">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-[#005446] font-bold text-lg bg-[#82E9A8]/20 rounded-xl"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 mt-4">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="px-6 py-3 text-center text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                onClick={() => setMobileOpen(false)}
                className="px-6 py-3 text-center bg-[#FEFF9F] text-[#005446] font-black text-sm uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[3px_3px_0px_#005446]"
              >
                Start Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;