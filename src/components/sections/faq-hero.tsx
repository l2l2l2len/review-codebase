import React from 'react';

const FAQHero = () => {
  return (
    <section 
      className="w-full flex flex-col items-center pt-[100px] md:pt-[120px] pb-10"
      style={{
        backgroundColor: 'var(--background)',
      }}
    >
      <div className="container max-w-[1200px] px-6 text-center">
        {/* Main Heading Container */}
        <div className="mb-8 md:mb-12">
          <h1 
            className="font-display font-black text-forest uppercase tracking-tighter"
            style={{
              fontSize: 'clamp(60px, 12vw, 100px)',
              lineHeight: '0.85',
              paddingBottom: '20px'
            }}
          >
            OUR FAQS
          </h1>
        </div>

        {/* Horizontal Divider Line */}
        <div 
          className="w-full max-w-[800px] mx-auto h-[1px]" 
          style={{ 
            backgroundColor: 'var(--color-forest)', 
            opacity: 0.2 
          }}
        />
      </div>
    </section>
  );
};

export default FAQHero;