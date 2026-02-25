"use client";

import React from 'react';

/**
 * BusinessForm section for Maggie website.
 * Features a Neubrutalist cream card on a cyan background with a venue addition form.
 */
export default function BusinessForm() {
  return (
    <section className="bg-brand-cyan min-h-screen py-[80px] px-6 flex flex-col items-center">
      <div className="container max-w-[720px] w-full">
        {/* Main Form Card */}
        <div className="neo-card bg-brand-cream border-2 border-brand-dark rounded-[40px] shadow-neo p-0 overflow-hidden">
          {/* Header Section */}
          <div className="px-10 pt-12 pb-10 text-center border-b-2 border-brand-dark">
            <h1 className="h1-hero text-brand-dark text-[clamp(60px,10vw,110px)] leading-[0.85] font-[900] uppercase tracking-[-0.02em]">
              Add your<br />venue to maggie!
            </h1>
          </div>

          {/* Subheader Section */}
          <div className="px-10 py-10 text-center border-b-2 border-brand-dark space-y-4">
            <h2 className="text-brand-dark text-[clamp(28px,4vw,36px)] leading-[1] font-[900] uppercase">
              Got a venue that kids love? We&apos;re all ears.
            </h2>
            <p className="text-brand-dark font-body font-medium text-[16px] leading-[1.4] max-w-[500px] mx-auto">
              Enter your details below and we&apos;ll get back to you quicker than your kid can lose a shoe in the car.
            </p>
          </div>

          {/* Form Fields Section */}
          <div className="px-10 py-10">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="label-small uppercase" htmlFor="name">
                  What&apos;s your name?
                </label>
                <input
                  type="text"
                  id="name"
                  className="neo-input"
                  placeholder=""
                />
              </div>

              <div>
                <label className="label-small uppercase" htmlFor="venue-name">
                  Venue&apos;s name
                </label>
                <input
                  type="text"
                  id="venue-name"
                  className="neo-input"
                  placeholder=""
                />
              </div>

              <div>
                <label className="label-small uppercase" htmlFor="email">
                  Your email
                </label>
                <input
                  type="email"
                  id="email"
                  className="neo-input"
                  placeholder=""
                />
              </div>

              <div className="space-y-2">
                <label className="label-small uppercase" htmlFor="message">
                  Send us a message (Optional)
                </label>
                <textarea
                  id="message"
                  className="neo-textarea w-full bg-[#f9f9f9] border-2 border-brand-dark rounded-[12px] p-4 font-body outline-none min-h-[120px]"
                  placeholder="Enter"
                />
              </div>

              <div className="pt-4 pb-2">
                <button
                  type="submit"
                  className="btn-primary w-full bg-brand-green border-2 border-brand-dark rounded-[20px] shadow-neo py-4 text-[16px] font-bold uppercase tracking-[0.1em]"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Branding Space (Placeholder for the giant Maggie text) */}
      <div className="mt-[120px] w-full overflow-hidden select-none pointer-events-none">
        <div className="footer-maggie opacity-100 flex justify-center">
            {/* 
              Note: The giant 'MAGGIE' text is an SVG/Display text in the design.
              Handled via the CSS .footer-maggie class provided in globals.css.
            */}
            MAGGIE
        </div>
      </div>
      
      {/* Small Bottom Bar */}
      <div className="w-full flex justify-between items-center mt-[-40px] px-10 pb-10">
        <div className="flex gap-4">
          <a href="#" className="social-icon bg-brand-pink">
             <span className="sr-only">Instagram</span>
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#" className="social-icon bg-brand-cyan border-2 border-brand-dark">
             <span className="sr-only">TikTok</span>
             <svg width="20" height="20" viewBox="0 0 41 40" fill="currentColor"><path d="M30.5 10c-2.3 0-4.3-1.4-5.2-3.4V22.5c0 4.1-3.4 7.5-7.5 7.5s-7.5-3.4-7.5-7.5 3.4-7.5 7.5-7.5v3.8c-2.1 0-3.8 1.7-3.8 3.8s1.7 3.8 3.8 3.8 3.8-1.7 3.8-3.8V0h3.8c0 3.3 2.7 6 6 6v4z" /></svg>
          </a>
        </div>
        
        <div className="copyright-text font-handwriting text-[24px]">
          © 2025 Maggie
        </div>

        <div>
          <a href="#" className="btn-primary py-2 px-6 bg-brand-orange text-[14px] rounded-[100px] shadow-[2px_2px_0px_#064E44]">
            POLICIES
          </a>
        </div>
      </div>
    </section>
  );
}