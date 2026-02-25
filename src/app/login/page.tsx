"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <main className="min-h-screen bg-[#82E9A8] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-14 h-14 bg-[#FEFF9F] border-2 border-[#005446] rounded-2xl flex items-center justify-center shadow-[3px_3px_0px_#005446]">
              <span className="text-[#005446] font-black text-2xl">R</span>
            </div>
            <span className="text-[#005446] font-black text-3xl tracking-tight">ReviewForge</span>
          </Link>
        </div>

        <div className="bg-[#F8F7F3] border-2 border-[#005446] rounded-[32px] p-8 shadow-[6px_6px_0px_#005446]">
          <h1 className="text-[#005446] font-black text-3xl uppercase tracking-tight mb-2 text-center">
            Welcome Back
          </h1>
          <p className="text-[#005446]/60 text-center mb-8">
            Sign in to your account to continue
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[#005446] font-bold text-sm uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8]"
                placeholder="you@company.com"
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8F7F3] border-2 border-[#005446] rounded-xl text-[#005446] font-medium focus:outline-none focus:ring-2 focus:ring-[#82E9A8] pr-12"
                  placeholder="••••••••"
                  required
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

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 border-2 border-[#005446] rounded" />
                <span className="text-[#005446] text-sm">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-[#005446] text-sm font-bold hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#FEFF9F] text-[#005446] font-black text-lg uppercase tracking-wider border-2 border-[#005446] rounded-full shadow-[4px_4px_0px_#005446] hover:shadow-[5px_5px_0px_#005446] hover:translate-x-[-1px] hover:translate-y-[-1px] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#005446]/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-[#F8F7F3] text-[#005446]/60">Or continue with</span>
              </div>
            </div>

            <button className="w-full mt-4 py-3 bg-[#F8F7F3] text-[#005446] font-bold border-2 border-[#005446] rounded-xl flex items-center justify-center gap-3 hover:bg-[#82E9A8]/20 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#005446" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#005446" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#005446" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#005446" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>

            <button className="w-full mt-3 py-3 bg-[#F8F7F3] text-[#005446] font-bold border-2 border-[#005446] rounded-xl flex items-center justify-center gap-3 hover:bg-[#82E9A8]/20 transition-colors">
              <Mail className="w-5 h-5" />
              Sign in with Magic Link
            </button>
          </div>

          <p className="mt-8 text-center text-[#005446]/60 text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-[#005446] font-bold hover:underline">
              Start free trial
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}