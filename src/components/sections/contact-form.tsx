"use client";

import React from 'react';
import { Copy } from 'lucide-react';

const ContactForm = () => {
  return (
    <section className="w-full min-h-screen bg-[#82E9A6] flex flex-col items-center justify-start pt-20 px-4 pb-32">
      {/* Contact Card Container */}
      <div className="w-full max-w-[740px] bg-[#F9F8F2] rounded-[40px] border-2 border-[#004D40] shadow-[4px_4px_0px_#004D40] overflow-hidden flex flex-col">
        {/* Card Header Content */}
        <div className="pt-14 pb-1">
          <h1 className="font-display text-[#004D40] text-center uppercase tracking-tight leading-[0.85] text-[clamp(48px,10vw,96px)]">
            Get in touch!
          </h1>
        </div>

        {/* Email Section */}
        <div className="w-full px-4 mb-4">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] flex-1 bg-[#E5E4DE]"></div>
            <h2 className="font-display text-[#004D40] text-lg uppercase tracking-wider">
              VIA EMAIL
            </h2>
            <div className="h-[1px] flex-1 bg-[#E5E4DE]"></div>
          </div>
          
          <div className="flex justify-center">
            <a 
              href="mailto:hello@maggie-app.com"
              className="inline-flex items-center gap-3 bg-[#82E9A6] border-2 border-[#004D40] rounded-full px-6 py-2 shadow-[2px_2px_0px_#004D40] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
            >
              <span className="font-body font-black text-[#004D40] text-xs uppercase tracking-[0.1em]">
                hello@maggie-app.com
              </span>
              <div className="w-4 h-4 flex items-center justify-center text-[#004D40]">
                <Copy size={14} strokeWidth={3} />
              </div>
            </a>
          </div>
        </div>

        {/* Enquiry Section Header */}
        <div className="w-full px-4 mt-4">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] flex-1 bg-[#E5E4DE]"></div>
            <h2 className="font-display text-[#004D40] text-lg uppercase tracking-wider">
              Or Enquiry
            </h2>
            <div className="h-[1px] flex-1 bg-[#E5E4DE]"></div>
          </div>
          
          <h3 className="font-display text-[#004D40] text-center text-xl uppercase leading-tight mb-8 max-w-[450px] mx-auto">
            We’ll get back to you faster than a toddler can spill a drink.
          </h3>
        </div>

        {/* Form Body */}
        <form className="w-full flex flex-col">
          <div className="h-[1px] w-full bg-[#E5E4DE] mb-10"></div>
          
          <div className="px-10 pb-12 space-y-8">
            {/* Name Input */}
            <div className="relative">
              <input 
                type="text" 
                id="name"
                placeholder="What's your name?"
                className="w-full bg-transparent border-b border-[#E5E4DE] py-4 focus:outline-none focus:border-[#004D40] placeholder:text-[#999999] placeholder:font-bold placeholder:text-sm font-semibold text-[#004D40]"
              />
            </div>

            {/* Email Input */}
            <div className="relative">
              <input 
                type="email" 
                id="email"
                placeholder="Your email"
                className="w-full bg-transparent border-b border-[#E5E4DE] py-4 focus:outline-none focus:border-[#004D40] placeholder:text-[#999999] placeholder:font-bold placeholder:text-sm font-semibold text-[#004D40]"
              />
            </div>

            {/* Message Area */}
            <div className="relative pt-2">
              <label htmlFor="message" className="block text-[#004D40] font-bold text-sm mb-3">
                Send us a message (Optional)
              </label>
              <textarea 
                id="message"
                placeholder="Enter"
                rows={4}
                className="w-full bg-[#F5F5F5] border border-[#E5E4DE] rounded-2xl p-4 focus:outline-none focus:border-[#004D40] placeholder:text-[#004D40] placeholder:font-semibold text-[#004D40] font-medium resize-none shadow-inner"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button 
                type="submit" 
                className="w-full bg-[#82E9A6] border-2 border-[#004D40] rounded-full py-4 shadow-[4px_4px_0px_#004D40] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center text-[#004D40]"
              >
                <span className="font-display text-lg uppercase tracking-wider">
                  Submit
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Decorative Brand Text Placeholder (to match visual weight if needed in context) */}
      <div className="mt-20 w-full overflow-hidden opacity-0 pointer-events-none">
        <span className="footer-logo-text block">MAGGIE</span>
      </div>
    </section>
  );
};

export default ContactForm;