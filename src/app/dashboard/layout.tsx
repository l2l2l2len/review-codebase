"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Send, 
  BarChart3, 
  Settings, 
  Users,
  Bell,
  Search,
  ChevronDown,
  LogOut,
  Menu,
  X,
  Target,
  Building2,
  QrCode,
  Sparkles,
  Keyboard
} from 'lucide-react';
import { useKeyboardShortcuts, KeyboardShortcutsHelp } from '@/hooks/useKeyboardShortcuts';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Reviews', href: '/dashboard/reviews', icon: MessageSquare },
  { name: 'Collect', href: '/dashboard/collect', icon: QrCode },
  { name: 'Campaigns', href: '/dashboard/campaigns', icon: Send },
  { name: 'Competitors', href: '/dashboard/competitors', icon: Target },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Locations', href: '/dashboard/locations', icon: Building2 },
  { name: 'Team', href: '/dashboard/team', icon: Users },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { showHelp, setShowHelp } = useKeyboardShortcuts();

  const isActiveLink = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F3]">
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`fixed top-0 left-0 h-full w-72 bg-[#005446] z-50 transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-5">
            <div className="flex items-center justify-between mb-6">
              <Link href="/dashboard" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#82E9A8] border-2 border-[#F8F7F3] rounded-xl flex items-center justify-center">
                  <span className="text-[#005446] font-black text-lg">R</span>
                </div>
                <span className="text-[#F8F7F3] font-black text-xl tracking-tight">ReviewForge</span>
              </Link>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-[#F8F7F3] hover:text-[#82E9A8]"
                aria-label="Close sidebar"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="space-y-1" role="navigation" aria-label="Main navigation">
              {navigation.map((item) => {
                const isActive = isActiveLink(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-sm ${
                      isActive 
                        ? 'bg-[#82E9A8] text-[#005446] shadow-[2px_2px_0px_rgba(0,0,0,0.2)]' 
                        : 'text-[#F8F7F3] hover:bg-[#F8F7F3]/10'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-5 border-t border-[#F8F7F3]/10">
            <div className="bg-gradient-to-br from-[#82E9A8]/20 to-[#FEFF9F]/10 rounded-xl p-4 border border-[#F8F7F3]/10">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[#FEFF9F]" />
                <p className="text-[#82E9A8] font-bold text-sm">Pro Plan</p>
              </div>
              <p className="text-[#F8F7F3]/60 text-xs mb-3">2 of 3 locations used</p>
              <div className="w-full h-2 bg-[#F8F7F3]/10 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-gradient-to-r from-[#82E9A8] to-[#FEFF9F] rounded-full" />
              </div>
              <Link 
                href="/dashboard/settings" 
                className="mt-3 block text-center text-xs text-[#82E9A8] hover:text-[#FEFF9F] font-semibold transition-colors"
              >
                Upgrade Plan →
              </Link>
            </div>
          </div>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 bg-[#F8F7F3] border-b-2 border-[#005446]">
          <div className="flex items-center justify-between px-4 md:px-8 h-16">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden w-10 h-10 bg-[#82E9A8] border-2 border-[#005446] rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#005446] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5 text-[#005446]" />
              </button>
              
              <div className="hidden md:flex items-center gap-2 bg-white border-2 border-[#005446] rounded-xl px-4 py-2 shadow-[2px_2px_0px_#005446]">
                <Search className="w-4 h-4 text-[#005446]/60" />
                <input 
                  type="text" 
                  placeholder="Search reviews, campaigns..."
                  className="bg-transparent border-none outline-none text-[#005446] text-sm w-64 placeholder:text-[#005446]/40"
                  aria-label="Search"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button 
                className="relative w-10 h-10 bg-[#FEFF9F] border-2 border-[#005446] rounded-xl flex items-center justify-center shadow-[2px_2px_0px_#005446] hover:shadow-[3px_3px_0px_#005446] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all"
                aria-label="Notifications (3 unread)"
              >
                <Bell className="w-5 h-5 text-[#005446]" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FF6B6B] border-2 border-[#005446] rounded-full text-[10px] text-white font-bold flex items-center justify-center">3</span>
              </button>

              <div className="relative">
                <button 
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 bg-white border-2 border-[#005446] rounded-xl px-3 py-2 shadow-[2px_2px_0px_#005446] hover:shadow-[3px_3px_0px_#005446] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all"
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                >
                  <div className="w-8 h-8 bg-[#FBCFE0] border-2 border-[#005446] rounded-lg flex items-center justify-center">
                    <span className="text-[#005446] font-bold text-sm">JD</span>
                  </div>
                  <span className="hidden md:block text-[#005446] font-bold text-sm">Joe&apos;s Coffee</span>
                  <ChevronDown className={`w-4 h-4 text-[#005446] transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border-2 border-[#005446] rounded-xl shadow-[4px_4px_0px_#005446] overflow-hidden">
                    <div className="p-4 border-b-2 border-[#005446]/10 bg-[#82E9A8]/10">
                      <p className="text-[#005446] font-bold">Joe&apos;s Coffee</p>
                      <p className="text-[#005446]/60 text-sm">joe@joescoffee.com</p>
                    </div>
                    <div className="p-2">
                      <Link 
                        href="/dashboard/settings" 
                        className="flex items-center gap-3 px-3 py-2 text-[#005446] text-sm font-medium hover:bg-[#82E9A8]/20 rounded-lg transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <Settings className="w-4 h-4" />
                        Settings
                      </Link>
                      <Link 
                        href="/" 
                        className="flex items-center gap-3 px-3 py-2 text-[#005446] text-sm font-medium hover:bg-[#FBCFE0]/30 rounded-lg transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 md:p-8">
          {children}
        </main>
      </div>

      <KeyboardShortcutsHelp isOpen={showHelp} onClose={() => setShowHelp(false)} />

      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-6 right-6 w-12 h-12 bg-[#005446] text-[#F8F7F3] rounded-xl border-2 border-[#F8F7F3] shadow-[3px_3px_0px_rgba(0,0,0,0.3)] hover:shadow-[4px_4px_0px_rgba(0,0,0,0.3)] hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all flex items-center justify-center"
        title="Keyboard shortcuts (?)"
        aria-label="Show keyboard shortcuts"
      >
        <Keyboard className="w-5 h-5" />
      </button>
    </div>
  );
}