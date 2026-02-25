import React from 'react';
import Image from 'next/image';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full h-[80px] flex items-center bg-transparent px-6 select-none">
      <div className="w-full flex items-center justify-between">
        {/* Left Navigation */}
        <nav className="flex items-center gap-4 w-[290px]">
          <a
            href="/faqs"
            className="group relative inline-flex items-center justify-center rounded-full border-2 border-brand-dark bg-brand-cream px-6 py-2 transition-all hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_#064E44] active:translate-y-[2px] active:scale-[0.98]"
          >
            <span className="text-[14px] font-bold tracking-widest text-brand-dark uppercase">
              FAQS
            </span>
          </a>
          <a
            href="/about"
            className="group relative inline-flex items-center justify-center rounded-full border-2 border-brand-dark bg-brand-cream px-6 py-2 transition-all hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_#064E44] active:translate-y-[2px] active:scale-[0.98]"
          >
            <span className="text-[14px] font-bold tracking-widest text-brand-dark uppercase">
              ABOUT
            </span>
          </a>
        </nav>

        {/* Center Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <a href="/" className="block transition-transform hover:scale-105 active:scale-95">
            <div className="relative w-[121px] h-[170px] mt-20">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/49264d4a-5bf3-432b-8d63-b19db8c0a8d9-maggie-app-com/assets/svgs/U3eklzblYN0OjgoZYP0NopGM-1.svg"
                alt="Maggie Logo"
                fill
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>
          </a>
        </div>

        {/* Right Navigation */}
        <nav className="flex items-center gap-4 w-[290px] justify-end">
          <a
            href="/forbusiness"
            className="group relative inline-flex items-center justify-center rounded-full border-2 border-brand-dark bg-brand-orange px-6 py-2 shadow-[2px_2px_0px_#064E44] transition-all hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_#064E44] active:translate-y-[2px] active:shadow-none"
          >
            <span className="text-[14px] font-bold tracking-widest text-brand-dark uppercase">
              ADD VENUE
            </span>
          </a>
          <a
            href="/contact"
            className="group relative inline-flex items-center justify-center rounded-full border-2 border-brand-dark bg-brand-cream px-6 py-2 transition-all hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_#064E44] active:translate-y-[2px] active:scale-[0.98]"
          >
            <span className="text-[14px] font-bold tracking-widest text-brand-dark uppercase">
              CONTACT
            </span>
          </a>
        </nav>
      </div>

      <style jsx global>{`
        .bg-brand-orange {
          background-color: #FFBC67;
        }
        .bg-brand-cream {
          background-color: #F7F6F0;
        }
        .text-brand-dark {
          color: #064E44;
        }
        .border-brand-dark {
          border-color: #064E44;
        }
      `}</style>
    </header>
  );
};

export default Header;