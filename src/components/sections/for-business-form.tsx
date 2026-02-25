import React from 'react';

/**
 * ForBusinessForm Component
 * 
 * A pixel-perfect clone of the "ADD YOUR VENUE TO MAGGIE!" section.
 * Features a Neo-Brutalist inspired design with rounded cards, 
 * bold typography, and a distinct shadow-effect submit button.
 */

export default function ForBusinessForm() {
  return (
    <section className="bg-mint min-h-screen py-10 md:py-20 flex items-center justify-center px-4">
      <div className="container max-w-[720px] mx-auto">
        <form 
          className="neo-card flex flex-col items-center bg-cream w-full"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Main Headline */}
          <div className="mb-10 w-full">
            <h1 className="font-display text-jungle uppercase text-center leading-[0.9] mb-4">
              Add your<br />venue to maggie!
            </h1>
            <div className="w-full h-[1px] bg-jungle/10 my-8" />
          </div>

          {/* Subtext Section */}
          <div className="space-y-6 mb-12 max-w-[580px]">
            <h2 className="font-display text-jungle uppercase text-2xl md:text-[32px] leading-tight text-center">
              Got a venue that kids love? We&apos;re all ears.
            </h2>
            <p className="font-body text-jungle text-lg md:text-[18px] font-medium text-center">
              Enter your details below and we&apos;ll get back to you quicker than your kid can lose a shoe in the car.
            </p>
          </div>

          {/* Form Fields */}
          <div className="w-full space-y-8 text-left">
            <div className="space-y-2">
              <label className="text-jungle/50 font-bold text-sm uppercase px-1">
                What&apos;s your name?
              </label>
              <input 
                type="text" 
                className="neo-input"
                autoComplete="name"
              />
            </div>

            <div className="space-y-2">
              <label className="text-jungle/50 font-bold text-sm uppercase px-1">
                Venue&apos;s name
              </label>
              <input 
                type="text" 
                className="neo-input"
              />
            </div>

            <div className="space-y-2">
              <label className="text-jungle/50 font-bold text-sm uppercase px-1">
                Your email
              </label>
              <input 
                type="email" 
                className="neo-input"
                autoComplete="email"
              />
            </div>

            <div className="space-y-4 pt-4">
              <p className="font-body font-bold text-jungle">
                Send us a message (Optional)
              </p>
              <textarea 
                placeholder="Enter"
                className="neo-textarea min-h-[120px] resize-none text-jungle"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6 flex justify-center w-full">
              <button 
                type="submit" 
                className="neo-button bg-spring w-full py-4 text-jungle tracking-widest text-sm"
              >
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}