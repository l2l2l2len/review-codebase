"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Check } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <main className="min-h-screen bg-[#FBCFE0] flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-14 h-14 bg-[#82E9A8] border-2 border-[#005446] rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_#005446]">
              <span className="text-[#005446] font-black text-2xl">R</span>
            </div>
            <span className="text-[#005446] font-black text-3xl tracking-tight">ReviewForge</span>
          </Link>
        </div>

        <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[32px] p-8 shadow-[6px_6px_0px_#005446]">
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-2 text-center">
            Start Free Trial
          </h1>
          <p className="text-[#005446]/60 text-center mb-8">
            14 days free. No credit card required.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                placeholder="John Smith"
                required
              />
            </div>

            <div>
              <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                Work Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                placeholder="you@company.com"
                required
              />
            </div>

            <div>
              <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                Company Name
              </label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-3 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                placeholder="Acme Inc."
                required
              />
            </div>

            <div>
              <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8] pr-12"
                  placeholder="Min 8 characters"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#005446]/60 hover:text-[#005446]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#FEFF9F] text-[#005446] font-black text-lg uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[4px_4px_0px_#005446] hover:shadow-[5px_5px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 space-y-3">
            {[
              '14-day free trial',
              'No credit card required',
              'Cancel anytime',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#82E9A8] border border-[#005446] flex items-center justify-center">
                  <Check className="w-3 h-3 text-[#005446]" />
                </div>
                <span className="text-[#005446]/70 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-[#005446]/60 text-xs">
            By creating an account, you agree to our{' '}
            <Link href="/terms" className="text-[#005446] font-bold hover:underline">Terms</Link>
            {' '}and{' '}
            <Link href="/privacy" className="text-[#005446] font-bold hover:underline">Privacy Policy</Link>
          </p>

          <p className="mt-6 text-center text-[#005446]/60 text-sm">
            Already have an account?{' '}
            <Link href="/login" className="text-[#005446] font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}