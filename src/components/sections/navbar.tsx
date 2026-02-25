import React from 'react';
import Image from 'next/image';

const Navbar = () => {
  const leftLinks = [
    { label: 'FAQS', href: '/faqs' },
    { label: 'ABOUT', href: '/about' },
  ];

  const rightLinks = [
    { label: 'ADD VENUE', href: '/forbusiness' },
    { label: 'CONTACT', href: '/contact' },
  ];

  const logoUrl = "https://framerusercontent.com/images/U3eklzblYN0OjgoZYP0NopGM.svg?width=121&height=170";

  return (
    <nav className="sticky top-0 z-[100] w-full h-[80px] bg-transparent pointer-events-none">
      <div className="container h-full mx-auto px-6 flex items-center justify-between pointer-events-auto">
        
        {/* Left Side Menu */}
        <div className="flex items-center gap-4 flex-1 justify-start">
          {leftLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative flex items-center justify-center min-w-[113px] h-[40px] px-1 rounded-full border-2 border-[#045041] bg-[#82E9A5] transition-all hover:bg-[#045041]"
            >
              <h4 className="text-[#045041] font-display font-bold text-[12px] uppercase tracking-wider group-hover:text-[#F9F8F1] transition-colors">
                {link.label}
              </h4>
            </a>
          ))}
        </div>

        {/* Centered Logo */}
        <div className="flex-none mx-8">
          <a
            href="/"
            className="flex items-center justify-center group"
          >
            <div className="relative w-[56px] h-[40px] overflow-visible">
              <Image
                src={logoUrl}
                alt="Maggie Logo"
                fill
                className="object-contain transform transition-transform group-hover:scale-110"
                priority
              />
            </div>
          </a>
        </div>

        {/* Right Side Menu */}
        <div className="flex items-center gap-4 flex-1 justify-end">
          {rightLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative flex items-center justify-center min-w-[113px] h-[40px] px-1 rounded-full border-2 border-[#045041] bg-[#82E9A5] transition-all hover:bg-[#045041]"
            >
              <h4 className="text-[#045041] font-display font-bold text-[12px] uppercase tracking-wider group-hover:text-[#F9F8F1] transition-colors">
                {link.label}
              </h4>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;