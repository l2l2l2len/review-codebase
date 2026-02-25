import React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, Twitter, Linkedin } from 'lucide-react';

const FooterCTA = () => {
  return (
    <footer className="w-full bg-[#82E9A8]">
      <div className="py-24 px-4 md:px-8 border-b-2 border-[#005446]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[#005446] font-black text-[clamp(32px,6vw,64px)] leading-[0.9] tracking-tighter uppercase mb-6">
            Ready to Dominate
            <br />
            Your Reviews?
          </h2>
          
          <p className="text-[#005446]/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Join 2,500+ businesses using ReviewForge to turn customer feedback into their #1 growth engine.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-10 py-4 bg-[#FEFF9F] text-[#005446] font-black text-lg uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[4px_4px_0px_#005446] hover:shadow-[6px_6px_0px_#005446] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all flex items-center justify-center gap-2"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="#demo"
              className="w-full sm:w-auto px-10 py-4 bg-[#F8F7F3] text-[#005446] font-black text-lg uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[4px_4px_0px_#005446] hover:bg-[#005446] hover:text-[#F8F7F3] transition-all text-center"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>

      <div className="py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12 mb-12">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#FEFF9F] border-2 border-[#005446] rounded-2xl flex items-center justify-center shadow-[2px_2px_0px_#005446]">
                  <span className="text-[#005446] font-black text-xl">R</span>
                </div>
                <span className="text-[#005446] font-black text-2xl tracking-tight">ReviewForge</span>
              </Link>
              <p className="text-[#005446]/70 text-sm mb-6 max-w-xs">
                The AI-powered review management platform that helps businesses collect, generate, and respond to reviews at scale.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl flex items-center justify-center hover:bg-[#FBCFE0] transition-colors">
                  <Twitter className="w-4 h-4 text-[#005446]" />
                </a>
                <a href="#" className="w-10 h-10 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl flex items-center justify-center hover:bg-[#A1EEF3] transition-colors">
                  <Linkedin className="w-4 h-4 text-[#005446]" />
                </a>
                <a href="#" className="w-10 h-10 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl flex items-center justify-center hover:bg-[#FEFF9F] transition-colors">
                  <Mail className="w-4 h-4 text-[#005446]" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-[#005446] font-black text-sm uppercase tracking-wider mb-4">Product</h4>
              <ul className="space-y-2">
                {['Features', 'Pricing', 'Integrations', 'API Docs', 'Changelog'].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-[#005446]/70 text-sm hover:text-[#005446] transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[#005446] font-black text-sm uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-2">
                {['About', 'Blog', 'Careers', 'Press', 'Contact'].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-[#005446]/70 text-sm hover:text-[#005446] transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[#005446] font-black text-sm uppercase tracking-wider mb-4">Legal</h4>
              <ul className="space-y-2">
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security'].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-[#005446]/70 text-sm hover:text-[#005446] transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#005446]/20 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#005446]/60 text-sm">
              © 2025 ReviewForge. All rights reserved.
            </p>
            <p className="font-[Caveat,cursive] text-[#005446] text-xl">
              Made with ❤️ for businesses everywhere
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterCTA;